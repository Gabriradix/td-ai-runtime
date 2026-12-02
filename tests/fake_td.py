"""Plays TouchDesigner's side of PROTOCOL.md against worker/worker.py.

Run with the BUNDLED python, e.g. on Windows:
    runtime\\win-x64\\python\\python.exe -I tests\\fake_td.py [--provider auto|dml|cpu|coreml]
        [--model models/yolo11n-v.onnx] [--labels labels/visdrone_labels.txt]
        [--frames 300] [--rate 0] [--draw out.png] [--image photo.jpg] [--summary-json s.json]

--labels omitted -> the worker takes the class names from the model metadata.
--image: stream any picture instead of the sample frame (scaled to fit 640, like TD does).
--draw: boxes + labels; for pose models also the COCO skeleton and keypoints.

Creates the shm block (owner), launches the worker (no console window), streams the sample
frame (bottom-up float32 RGBA 640x360, like TD numpyArray), keeps the heartbeat, collects the
UDP JSON, prints stats, shuts the worker down via the flag, then unlinks the block itself.
--rate 0 = send a new frame as soon as the worker consumed the previous one (max throughput);
--rate 60 = at most 60 frames/s like a TD timeline.
"""
import argparse
import json
import os
import socket
import subprocess
import sys
import threading
import time
from multiprocessing import shared_memory
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "worker"))
import shm as shmmod  # noqa: E402


def pct(a, q):
    return float(np.percentile(np.asarray(a, dtype=np.float64), q)) if len(a) else float("nan")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default=str(ROOT / "models" / "yolo11n-v.onnx"))
    ap.add_argument("--labels", default=None, help="labels file (default: model metadata)")
    ap.add_argument("--image", default=None, help="image to stream instead of the sample frame")
    ap.add_argument("--summary-json", default=None, help="write the measured numbers here")
    ap.add_argument("--provider", default="auto")
    ap.add_argument("--frames", type=int, default=300)
    ap.add_argument("--rate", type=float, default=0.0)
    ap.add_argument("--score", type=float, default=0.25)
    ap.add_argument("--draw", default=None)
    ap.add_argument("--send-width", type=int, default=640, help="width of the sent frame (<=640)")
    ap.add_argument("--extra", default="", help="extra worker args, e.g. \"--track-iou 0\"")
    ap.add_argument("--log", default=str(ROOT / "tests" / "worker_test.log"))
    a = ap.parse_args()

    # --- frame like TD gives it: float32 RGBA 0..1, bottom-up, scaled to fit 640 -> 640x360
    if not a.image and not (ROOT / "tests" / "sample_frame_rgba_f32_bottomup.npy").is_file():
        a.image = str(ROOT / "tests" / "people_cc0.jpg")   # the public repo ships only the CC0 photo
    if a.image:
        full = load_image_rgba_bottomup(a.image)
    else:
        full = np.load(ROOT / "tests" / "sample_frame_rgba_f32_bottomup.npy")  # 720x1280x4
    H, W = full.shape[:2]
    if a.image:  # fit inside 640x640 at its own aspect (TD: resize TOP, fit)
        from preprocess import resize_bilinear
        r = min(640 / W, 640 / H, a.send_width / W)
        frame = np.ascontiguousarray(resize_bilinear(full, max(1, round(W * r)),
                                                     max(1, round(H * r))))
    elif a.send_width == 640:
        frame = np.ascontiguousarray(full.reshape(H // 2, 2, W // 2, 2, 4).mean((1, 3)),
                                     dtype=np.float32)                          # 360x640x4
    else:  # exercise the worker's resize path (sent image smaller than the model input)
        from preprocess import resize_bilinear
        frame = np.ascontiguousarray(resize_bilinear(full, a.send_width,
                                                     round(H * a.send_width / W)))
    fh, fw = frame.shape[:2]
    flat = frame.reshape(-1)

    # --- shm block (TD = owner)
    name = f"tdai_{os.getpid()}_1"
    size = shmmod.block_size(640, 640)
    block = shared_memory.SharedMemory(name=name, create=True, size=size)
    hdr = shmmod.Header(block.buf)
    hdr.u32[:] = 0
    hdr.u32[0], hdr.u32[1], hdr.u32[4], hdr.u32[5] = shmmod.MAGIC, shmmod.VERSION, 4, 1
    hdr.u32[12] = 1                       # flip_y: bottom-up rows
    hdr.f64[5] = time.time()
    payload = np.ndarray(((size - 64) // 4,), dtype="<f4", buffer=block.buf, offset=64)

    stop = threading.Event()

    def heartbeat():
        while not stop.is_set():
            hdr.f64[5] = time.time()
            time.sleep(1 / 60)
    threading.Thread(target=heartbeat, daemon=True).start()

    # --- UDP in
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_RCVBUF, 4 << 20)
    sock.bind(("127.0.0.1", 0))
    sock.settimeout(0.2)
    port = sock.getsockname()[1]
    dets, statuses = [], []
    max_dgram = [0]

    def receiver():
        while not stop.is_set():
            try:
                data, _ = sock.recvfrom(65535)
            except (socket.timeout, OSError):
                continue
            max_dgram[0] = max(max_dgram[0], len(data))
            m = json.loads(data.decode("utf-8"))
            m["_t"] = time.perf_counter()
            (dets if m["type"] == "det" else statuses).append(m)
    threading.Thread(target=receiver, daemon=True).start()

    # --- launch worker (bundled python = this interpreter), no console window
    cmd = [sys.executable, "-I", str(ROOT / "worker" / "worker.py"), "--shm", name,
           "--port", str(port), "--model", a.model,
           "--provider", a.provider, "--score", str(a.score), "--log", a.log] + a.extra.split()
    if a.labels:
        cmd += ["--labels", a.labels]
    flags = subprocess.CREATE_NO_WINDOW if sys.platform == "win32" else 0
    t_launch = time.perf_counter()
    proc = subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                            stderr=subprocess.DEVNULL, creationflags=flags, close_fds=True)
    print(f"worker pid {proc.pid}, shm {name}, udp port {port}")

    try:
        while True:
            st = statuses[-1]["state"] if statuses else None
            if st == "ready":
                break
            if st == "error" or proc.poll() is not None or time.perf_counter() - t_launch > 120:
                print("worker failed to start:", statuses[-1:] or proc.poll())
                print(Path(a.log).read_text(errors="replace")[-3000:])
                return 1
            time.sleep(0.01)
        ready = statuses[-1]
        t_ready = time.perf_counter() - t_launch
        loading = [s for s in statuses if s["state"] == "loading"]
        print(f"ready in {t_ready:.2f}s  provider={ready['provider']} "
              f"model={ready['model']} msg={ready['msg']!r}  ({len(loading)} loading status msgs)")
        labels = ready.get("labels")
        print(f"task={ready.get('task')!r}  labels ({len(labels) if labels is not None else None}): "
              f"{labels if labels is None or len(labels) <= 12 else labels[:12] + ['...']}")

        # --- stream frames
        n = flat.size
        memcpy_ms, sent_t = [], {}
        seq = 0
        warm = 10
        t_start = None
        period = 1.0 / a.rate if a.rate > 0 else 0.0
        next_t = time.perf_counter()
        while len(dets) < a.frames + warm:
            if proc.poll() is not None:
                print("worker died", proc.returncode)
                break
            if hdr.consumed_seq == hdr.frame_seq and time.perf_counter() >= next_t:
                t0 = time.perf_counter()
                payload[:n] = flat                         # TD-side cost: one memcpy
                t1 = time.perf_counter()
                hdr.u32[2], hdr.u32[3] = fw, fh
                seq += 1
                hdr.u64[3] = seq                           # frame_seq written last
                memcpy_ms.append((t1 - t0) * 1e3)
                sent_t[seq] = t0
                if len(dets) >= warm and t_start is None:
                    t_start, d0 = time.perf_counter(), len(dets)
                next_t = (next_t + period) if period else 0.0
            else:
                time.sleep(0.0002)
        t_end = time.perf_counter()
        meas = dets[warm:]
        e2e = (len(dets) - d0) / (t_end - t_start) if t_start else float("nan")
        lat = [(m["_t"] - sent_t[m["seq"]]) * 1e3 for m in meas if m["seq"] in sent_t]

        # --- report
        last = dets[-1]
        print(f"\nprovider: {ready['provider']}   task: {last.get('task')}   frames measured: "
              f"{len(meas)}   detections in last frame: {len(last['dets'])}   "
              f"max datagram: {max_dgram[0]} B")
        for d in last["dets"][:8]:
            print(f"  id={d['id']:4d} {d['label']:<16s} {d['score']:.2f}  x={d['x']:.4f} "
                  f"y={d['y']:.4f} w={d['width']:.4f} h={d['height']:.4f}"
                  + (f"  kpts={len(d['kpts'])} vis>0.5:{sum(c > 0.5 for c in d['kpts'][2::3])}"
                     if "kpts" in d else ""))
        for k in ("t_pre_ms", "t_infer_ms", "t_post_ms"):
            v = [m[k] for m in meas]
            print(f"  {k:<11s} median {pct(v, 50):7.2f}  p90 {pct(v, 90):7.2f}")
        print(f"  latency    median {pct(lat, 50):7.2f}  p90 {pct(lat, 90):7.2f}  (write->UDP recv, ms)")
        print(f"  end-to-end {e2e:.1f} frames/s   worker-reported fps "
              f"{[s['fps'] for s in statuses if s['state'] == 'ready'][-1:]}")
        print(f"  TD memcpy  median {pct(memcpy_ms, 50):.3f} ms  p90 {pct(memcpy_ms, 90):.3f} ms "
              f"({flat.nbytes / 1e6:.2f} MB)")
        ids = [d["id"] for d in last["dets"]]
        print(f"  track ids stable: max id {max(ids) if ids else 0} after {len(dets)} frames "
              f"(n dets {len(ids)})")

        if a.summary_json:
            infer = [m["t_infer_ms"] for m in meas]
            Path(a.summary_json).write_text(json.dumps({
                "model": Path(a.model).name, "provider": ready["provider"], "msg": ready["msg"],
                "task": ready.get("task"), "n_labels": len(labels or []),
                "ready_s": round(t_ready, 2), "infer_med": round(pct(infer, 50), 2),
                "infer_p90": round(pct(infer, 90), 2), "fps": round(e2e, 1),
                "n_dets": len(last["dets"]), "max_dgram": max_dgram[0],
                "labels_seen": sorted({d["label"] for d in last["dets"]})}))

        if a.draw:
            draw(last["dets"], Path(a.draw), a.image)
            print(f"  drew {len(last['dets'])} boxes -> {a.draw}")

        # --- shutdown via flag
        t0 = time.perf_counter()
        hdr.u32[13] = 1
        try:
            rc = proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            proc.kill()
            rc = "KILLED (did not exit on shutdown flag)"
        time.sleep(0.3)
        print(f"\nshutdown: worker exit code {rc} after {(time.perf_counter() - t0) * 1e3:.0f} ms; "
              f"last status: {statuses[-1]['state'] if statuses else None}")
        # the worker must not have unlinked the block: re-attach by name from a fresh handle
        try:
            probe = shmmod.attach(name)
            probe.close()
            print("shm block still exists after worker exit (only the creator unlinks): OK")
        except FileNotFoundError:
            print("ERROR: shm block was unlinked by the worker")
        return 0 if rc == 0 else 1
    finally:
        stop.set()
        if proc.poll() is None:
            proc.kill()
        hdr.release()
        payload = None  # noqa: F841
        block.close()
        block.unlink()


def load_image_rgba_bottomup(path):
    """Any picture -> float32 RGBA 0..1, rows bottom-to-top (TD numpyArray layout)."""
    from PIL import Image
    rgb = np.asarray(Image.open(path).convert("RGB"), dtype=np.float32) / 255.0
    rgba = np.concatenate([rgb, np.ones(rgb.shape[:2] + (1,), np.float32)], axis=2)
    return np.ascontiguousarray(rgba[::-1])


# COCO-17 skeleton (Ultralytics order, 0-based)
SKELETON = [(15, 13), (13, 11), (16, 14), (14, 12), (11, 12), (5, 11), (6, 12), (5, 6), (5, 7),
            (6, 8), (7, 9), (8, 10), (1, 2), (0, 1), (0, 2), (1, 3), (2, 4), (3, 5), (4, 6)]


def draw(dets, out, image=None):
    from PIL import Image, ImageDraw
    img = Image.open(image or (ROOT / "tests" / "sample_frame.png")).convert("RGB")
    W, H = img.size
    dr = ImageDraw.Draw(img)
    lw = max(1, round(min(W, H) / 360))
    colors = [(255, 60, 60), (60, 255, 60), (60, 160, 255), (255, 220, 0), (255, 0, 255),
              (0, 255, 255), (255, 140, 0), (160, 80, 255), (255, 255, 255), (120, 255, 160)]
    for d in dets:
        x, y = d["x"] * W, d["y"] * H
        c = colors[d["cls"] % len(colors)]
        dr.rectangle([x, y, x + d["width"] * W, y + d["height"] * H], outline=c, width=2)
        dr.text((x, max(0, y - 11)), f"{d['label']} {d['id']}", fill=c)
        k = d.get("kpts")
        if k:
            pts = [(k[3 * i] * W, k[3 * i + 1] * H, k[3 * i + 2]) for i in range(len(k) // 3)]
            for i, j in SKELETON:
                if j < len(pts) and pts[i][2] > 0.5 and pts[j][2] > 0.5:
                    dr.line([pts[i][:2], pts[j][:2]], fill=(255, 255, 0), width=lw)
            r = lw + 1
            for px, py, pc in pts:
                if pc > 0.5:
                    dr.ellipse([px - r, py - r, px + r, py + r], fill=(0, 255, 255))
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out)


if __name__ == "__main__":
    sys.exit(main())
