"""TD AI Runtime worker (protocol v1, see ../PROTOCOL.md).

    python worker.py --shm NAME --port 7400 --model PATH [--labels PATH]
                     [--score 0.25] [--iou 0.45] [--topk 200]
                     [--provider auto|dml|coreml|cuda|cpu]
                     [--track-ttl 30] [--track-iou 0.3] [--input-size 640]
                     [--task auto|detect|pose] [--log PATH]

Attaches to TD's shared-memory block, copies each new frame out, runs ONNX Runtime and sends
JSON results over UDP to 127.0.0.1:<port>. Runtime deps: numpy + onnxruntime only.
Never opens a console, never unlinks the shared memory block.
"""
import os

# On macOS TD launches us with close_fds=False (posix_spawn instead of forking all of TD),
# so we inherit TD's own sockets (MCP ports, websockets...). Close every fd above 2 first.
if os.name != "nt":
    for _fd in [int(f) for f in os.listdir("/dev/fd")]:
        if _fd > 2:
            try:
                os.close(_fd)
            except OSError:
                pass

import argparse
import json
import logging
import os
import socket
import sys
import threading
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:          # -I / -P do not put the script dir on sys.path
    sys.path.insert(0, str(HERE))

# With CREATE_NO_WINDOW / pythonw the std streams can be missing: never let a print crash us.
for _name in ("stdout", "stderr"):
    if getattr(sys, _name) is None:
        setattr(sys, _name, open(os.devnull, "w"))

import numpy as np  # noqa: E402

import shm as shmmod  # noqa: E402
from preprocess import Letterbox  # noqa: E402
from tracker import IoUTracker  # noqa: E402
from tasks import select_task  # noqa: E402

log = logging.getLogger("tdai")

HEARTBEAT_TIMEOUT = 5.0
STATUS_PERIOD = 1.0
IDLE_SLEEP = 0.0005
MAX_DGRAM = 60000

PROVIDER_NAMES = {
    "dml": "DmlExecutionProvider",
    "coreml": "CoreMLExecutionProvider",
    "cuda": "CUDAExecutionProvider",
    "cpu": "CPUExecutionProvider",
}


def parse_args(argv=None):
    p = argparse.ArgumentParser(description="TD AI runtime worker")
    p.add_argument("--shm", required=True)
    p.add_argument("--port", type=int, default=7400)
    p.add_argument("--host", default="127.0.0.1")
    p.add_argument("--model", required=True)
    p.add_argument("--labels", default=None)
    p.add_argument("--score", type=float, default=0.25)
    p.add_argument("--iou", type=float, default=0.45)
    p.add_argument("--topk", type=int, default=200)
    p.add_argument("--provider", default="auto", choices=["auto", "dml", "coreml", "cuda", "cpu"])
    p.add_argument("--track-ttl", type=int, default=30)
    p.add_argument("--track-iou", type=float, default=0.3)
    p.add_argument("--input-size", type=int, default=640)
    p.add_argument("--task", default="auto")
    # --- optional extras (not in PROTOCOL.md; defaults keep protocol behaviour) ---
    p.add_argument("--pad-value", type=float, default=114.0,
                   help="letterbox pad 0..255 (114 = Ultralytics; browser plugin used 0)")
    p.add_argument("--pre-nms-topk", type=int, default=0,
                   help="cap candidates before NMS (0 = 3000; browser plugin parity = --topk)")
    p.add_argument("--track-any-class", action="store_true",
                   help="class-agnostic track matching (browser plugin behaviour)")
    p.add_argument("--log", default=None)
    return p.parse_args(argv)


def setup_logging(path):
    log.setLevel(logging.INFO)
    log.propagate = False
    if path:
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        h = logging.FileHandler(path, mode="w", encoding="utf-8")  # truncate on start
        h.setFormatter(logging.Formatter("%(asctime)s.%(msecs)03d %(levelname)s %(message)s",
                                         "%H:%M:%S"))
        log.addHandler(h)
    else:
        log.addHandler(logging.NullHandler())


class Sender:
    def __init__(self, host, port):
        self.addr = (host, port)
        self.sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        try:
            self.sock.setsockopt(socket.SOL_SOCKET, socket.SO_SNDBUF, 1 << 20)
        except OSError:
            pass

    def send(self, obj):
        return self.send_raw(json.dumps(obj, separators=(",", ":")))

    def send_raw(self, text):
        data = text.encode("utf-8")
        try:
            self.sock.sendto(data, self.addr)
        except OSError as e:  # receiver not there yet / buffer full: drop, never die
            log.debug("udp send failed: %s", e)
        return len(data)


def metadata_labels(metadata):
    names = (metadata or {}).get("names")
    if names:
        try:  # Ultralytics stores a python dict literal: {0: 'person', ...}
            import ast
            d = ast.literal_eval(names)
            if isinstance(d, dict):
                return [str(d[k]) for k in sorted(d)]
            if isinstance(d, (list, tuple)):
                return [str(v) for v in d]
        except Exception:
            log.warning("could not parse metadata names %r", names[:200])
    return []


def load_labels(path, metadata, nc=None):
    """-> (labels, source, warning). --labels file wins; otherwise the model metadata.
    A file whose length does not match the model's class count is replaced by the metadata
    names when those do match (a wrong labels file would silently mislabel everything)."""
    meta = metadata_labels(metadata)
    warn = ""
    if path:
        if Path(path).is_file():
            lines = Path(path).read_text(encoding="utf-8").splitlines()
            labels = [ln.strip() for ln in lines if ln.strip()]
            if nc is None or len(labels) == nc:
                return labels, "file", ""
            if len(meta) == nc:
                return meta, "metadata", (f"labels file has {len(labels)} names but the model "
                                          f"has {nc} classes; using model metadata names")
            return labels, "file", f"labels file has {len(labels)} names but the model has {nc} classes"
        warn = f"labels file not found: {path}"
    if meta:
        if nc is not None and len(meta) != nc:
            warn = (warn + "; " if warn else "") + \
                f"metadata has {len(meta)} names but the model has {nc} classes"
        return meta, "metadata", warn
    return [], "none", warn


def provider_list(choice, available):
    if choice == "auto":
        if sys.platform == "win32":
            wanted = ["DmlExecutionProvider"]
        elif sys.platform == "darwin":
            wanted = ["CoreMLExecutionProvider"]
        else:
            wanted = ["CUDAExecutionProvider"]
    else:
        wanted = [PROVIDER_NAMES[choice]]
    out = [p for p in wanted if p in available and p != "CPUExecutionProvider"]
    return out + ["CPUExecutionProvider"]


def provider_options(name):
    if name == "CoreMLExecutionProvider":
        # ORT >= 1.20 option names; MLProgram supports more ops than NeuralNetwork
        return {"ModelFormat": "MLProgram", "MLComputeUnits": "ALL",
                "RequireStaticInputShapes": "1"}
    return {}


def create_session(model_path, choice, input_size):
    import onnxruntime as ort
    ort.set_default_logger_severity(3)
    available = ort.get_available_providers()
    providers = provider_list(choice, available)
    msg = ""
    if choice not in ("auto", "cpu") and PROVIDER_NAMES[choice] not in available:
        msg = f"{PROVIDER_NAMES[choice]} not available in this onnxruntime build"

    def make(provs):
        so = ort.SessionOptions()
        so.graph_optimization_level = ort.GraphOptimizationLevel.ORT_ENABLE_ALL
        so.log_severity_level = 3
        if "DmlExecutionProvider" in provs:
            so.enable_mem_pattern = False                      # required by DML
            so.execution_mode = ort.ExecutionMode.ORT_SEQUENTIAL
        # pin symbolic dims (batch/height/width) -> static shapes: faster on DML, needed by CoreML.
        # The probe session only reads input names/metadata: no graph optimisation (fast even
        # for the 230 MB x models).
        po = ort.SessionOptions()
        po.graph_optimization_level = ort.GraphOptimizationLevel.ORT_DISABLE_ALL
        po.log_severity_level = 3
        tmp = ort.InferenceSession(model_path, sess_options=po, providers=["CPUExecutionProvider"])
        inp = tmp.get_inputs()[0]
        meta = tmp.get_modelmeta().custom_metadata_map
        del tmp
        static = [1, 3, input_size, input_size]
        for i, d in enumerate(inp.shape):
            if isinstance(d, str) and d:
                so.add_free_dimension_override_by_name(d, static[i] if i < 4 else 1)
        return ort.InferenceSession(model_path, sess_options=so,
                                    providers=[(p, provider_options(p)) for p in provs]), meta

    def make_warm(provs):
        sess, meta = make(provs)
        # warm-up run (DML/CoreML compile on the first run; it can also fail here, not only at
        # session creation, e.g. out of VRAM for the big models)
        inp = sess.get_inputs()[0]
        dt = np.float16 if inp.type == "tensor(float16)" else np.float32
        x = np.zeros((1, 3, input_size, input_size), dt)
        sess.run([o.name for o in sess.get_outputs()], {inp.name: x})
        return sess, meta

    try:
        sess, meta = make_warm(providers)
    except Exception as e:
        if providers == ["CPUExecutionProvider"]:
            raise
        log.exception("session with %s failed, falling back to CPU", providers)
        msg = f"{providers[0]} failed ({e.__class__.__name__}: {str(e)[:200]}); using CPU"
        sess, meta = make_warm(["CPUExecutionProvider"])
    if not msg and sess.get_providers()[0] != providers[0]:
        msg = f"{providers[0]} not used by onnxruntime; running on {sess.get_providers()[0]}"
    return sess, meta, msg


class Worker:
    def __init__(self, args):
        self.args = args
        self.sender = Sender(args.host, args.port)
        self.model_name = Path(args.model).name
        self.provider = ""
        self.state = "loading"
        self.msg = ""
        self.fps = 0.0
        self._last_status = 0.0
        self._fps_count = 0
        self._fps_t0 = time.perf_counter()
        self.shm = None
        self.hdr = None
        self.task_name = ""
        self.labels = None        # list once the model is loaded -> sent in every status

    # ---- status -------------------------------------------------------------------------
    def status(self, state=None, msg=None, force=False):
        changed = (state is not None and state != self.state) or (msg is not None and msg != self.msg)
        if state is not None:
            self.state = state
        if msg is not None:
            self.msg = msg
        now = time.monotonic()
        if changed or force or now - self._last_status >= STATUS_PERIOD:
            self._last_status = now
            m = {"type": "status", "state": self.state, "provider": self.provider,
                 "model": self.model_name, "fps": round(self.fps, 1), "msg": self.msg}
            if self.labels is not None:
                m["task"] = self.task_name
                m["labels"] = self.labels
                if len(json.dumps(m, separators=(",", ":"))) > MAX_DGRAM:
                    m["labels"] = []
                    m["msg"] = (self.msg + "; " if self.msg else "") + "labels too long for UDP"
            self.sender.send(m)
            if changed:
                log.info("status %s %s %s", self.state, self.provider, self.msg)

    def _tick_fps(self):
        self._fps_count += 1
        now = time.perf_counter()
        dt = now - self._fps_t0
        if dt >= 1.0:
            self.fps = self._fps_count / dt
            self._fps_count = 0
            self._fps_t0 = now

    # ---- setup ----------------------------------------------------------------------------
    def attach(self):
        deadline = time.monotonic() + 5.0
        while True:
            try:
                self.shm = shmmod.attach(self.args.shm)
                break
            except FileNotFoundError:
                if time.monotonic() > deadline:
                    raise
                time.sleep(0.05)
        self.hdr = shmmod.Header(self.shm.buf)
        if self.hdr.magic != shmmod.MAGIC or self.hdr.version != shmmod.VERSION:
            raise RuntimeError(f"bad shm header magic=0x{self.hdr.magic:08x} "
                               f"version={self.hdr.version}")
        cap = (self.shm.size - shmmod.HEADER_SIZE) // 4
        self.payload = np.ndarray((cap,), dtype="<f4", buffer=self.shm.buf,
                                  offset=shmmod.HEADER_SIZE)
        self.frame_buf = np.empty((cap,), dtype=np.float32)   # the one memcpy target
        log.info("attached shm %s size=%d", self.args.shm, self.shm.size)

    def load(self):
        # DirectML session creation + warm-up of the big models takes seconds: keep a
        # "loading" status going so TD sees progress (and a late TD still learns the state)
        done = threading.Event()

        def ticker():
            while not done.wait(STATUS_PERIOD):
                self.status(force=True)
        th = threading.Thread(target=ticker, daemon=True)
        th.start()
        try:
            self._load()
        finally:
            done.set()
            th.join(2.0)

    def _load(self):
        a = self.args
        t0 = time.perf_counter()
        self.sess, meta, msg = create_session(a.model, a.provider, a.input_size)
        self.provider = self.sess.get_providers()[0]
        inp = self.sess.get_inputs()[0]
        self.in_name = inp.name
        self.out_names = [o.name for o in self.sess.get_outputs()]
        shp = inp.shape
        in_h = shp[2] if isinstance(shp[2], int) else a.input_size
        in_w = shp[3] if isinstance(shp[3], int) else a.input_size
        dtype = np.float16 if inp.type == "tensor(float16)" else np.float32
        self.letterbox = Letterbox(in_w, in_h, dtype, pad=a.pad_value / 255.0)
        task_cls = select_task(a.task, self.sess, meta)
        out_shape = self.sess.get_outputs()[0].shape
        # nc from the head: detect = output channels - 4, pose = 1
        task = task_cls(a, [], meta, out_shape=out_shape)
        nc = getattr(task, "nc", None)
        labels, src, warn = load_labels(a.labels, meta, nc)
        if nc is not None and len(labels) < nc:
            labels = labels + [str(i) for i in range(len(labels), nc)]
        if warn:
            log.warning("labels: %s", warn)
            msg = (msg + "; " if msg else "") + warn
        self.task = task
        self.tracker = IoUTracker(a.track_iou, a.track_ttl, per_class=not a.track_any_class)
        log.info("model %s input %s %s %s outputs %s provider %s (%s) labels=%d (%s) task=%s nc=%s",
                 a.model, inp.name, shp, inp.type,
                 [(o.name, o.shape) for o in self.sess.get_outputs()],
                 self.provider, self.sess.get_providers(), len(labels), src, task.name, nc)
        log.info("loaded + warm-up in %.2fs", time.perf_counter() - t0)
        self.msg = msg
        self.task_name = task.name
        self.labels = labels

    # ---- frame --------------------------------------------------------------------------
    def process(self, seq):
        a = self.args
        hdr = self.hdr
        t0 = time.perf_counter()
        w, h, c = hdr.width, hdr.height, hdr.channels
        flip = hdr.flip_y == 1
        n = w * h * c
        if hdr.dtype != shmmod.DTYPE_F32 or c < 3 or n <= 0 or n > len(self.payload):
            hdr.consumed_seq = seq
            self.status(msg=f"bad frame w={w} h={h} c={c} dtype={hdr.dtype}")
            return
        np.copyto(self.frame_buf[:n], self.payload[:n])     # the one memcpy
        hdr.consumed_seq = seq                               # TD may now write frame seq+1
        img = self.frame_buf[:n].reshape(h, w, c)
        tensor = self.letterbox(img, flip)
        t1 = time.perf_counter()
        outputs = self.sess.run(self.out_names, {self.in_name: tensor})
        t2 = time.perf_counter()
        boxes, cls, scores, extra = self.task(outputs, self.letterbox)
        ids = self.tracker.update(boxes, cls)
        dets = []
        inv_w, inv_h = 1.0 / w, 1.0 / h
        labels = self.labels
        nl = len(labels)
        for i in range(len(boxes)):
            x1, y1, x2, y2 = boxes[i].tolist()
            k = int(cls[i])
            d = {"id": int(ids[i]), "cls": k, "label": labels[k] if k < nl else str(k),
                 "score": round(float(scores[i]), 4),
                 "x": round(x1 * inv_w, 5), "y": round(y1 * inv_h, 5),
                 "width": round((x2 - x1) * inv_w, 5), "height": round((y2 - y1) * inv_h, 5)}
            if extra:
                d.update(extra[i])
            dets.append(d)
        t3 = time.perf_counter()
        msg = {"type": "det", "task": self.task_name, "seq": seq, "w": w, "h": h,
               "t_pre_ms": round((t1 - t0) * 1e3, 3), "t_infer_ms": round((t2 - t1) * 1e3, 3),
               "t_post_ms": round((t3 - t2) * 1e3, 3), "dets": dets}
        data = json.dumps(msg, separators=(",", ":"))
        while len(data) > MAX_DGRAM and dets:   # dets are score-sorted: drop the weakest
            del dets[int(len(dets) * 0.8):]
            data = json.dumps(msg, separators=(",", ":"))
        self.sender.send_raw(data)
        self._tick_fps()

    # ---- loop ---------------------------------------------------------------------------
    def run(self):
        hdr = self.hdr
        last_check = 0.0
        while True:
            seq = hdr.frame_seq
            if seq != 0 and seq != hdr.consumed_seq:
                self.process(seq)
                continue_idle = False
            else:
                continue_idle = True
            now = time.monotonic()
            if now - last_check >= 0.1:
                last_check = now
                if hdr.shutdown == 1:
                    log.info("shutdown flag set")
                    return
                hb = hdr.heartbeat
                if hb > 0 and time.time() - hb > HEARTBEAT_TIMEOUT:
                    log.info("heartbeat stale (%.1fs)", time.time() - hb)
                    return
                if not shmmod.block_exists(self.args.shm):
                    log.info("shm block gone")
                    return
                if self._fps_count == 0 and time.perf_counter() - self._fps_t0 > 1.0:
                    self.fps = 0.0
                    self._fps_t0 = time.perf_counter()
                self.status()
            if continue_idle:
                time.sleep(IDLE_SLEEP)

    def close(self):
        if self.hdr is not None:
            self.hdr.release()
        self.payload = None
        self.frame_buf = None
        if self.shm is not None:
            try:
                self.shm.close()      # close only - TD owns (and unlinks) the block
            except Exception:
                log.exception("shm close")


def main(argv=None):
    args = parse_args(argv)
    setup_logging(args.log)
    log.info("worker start pid=%d python=%s argv=%s", os.getpid(), sys.version.split()[0],
             sys.argv[1:])
    w = Worker(args)
    code = 0
    try:
        w.status("loading", force=True)
        w.attach()
        w.load()
        w.status("ready", msg=w.msg, force=True)
        w.run()
    except Exception as e:
        log.exception("fatal")
        w.status("error", msg=f"{e.__class__.__name__}: {e}"[:500], force=True)
        code = 1
    finally:
        w.status("exiting", force=True)
        w.close()
        log.info("worker exit %d", code)
        logging.shutdown()
    return code


if __name__ == "__main__":
    sys.exit(main())
