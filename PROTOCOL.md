# TD AI Runtime — protocol v1

Local ONNX inference for TouchDesigner, run in a **separate process** with its own
bundled Python, so TD's main thread only pays for one memcpy per frame.

```
TouchDesigner (TD 2025, Python 3.11)            worker process (bundled Python 3.12)
  TOP -> resize to fit model input (GPU)
  numpyArray(delayed=True)  --memcpy-->  [ shared memory block ]  --> preprocess -> ONNX Runtime
                                                                       (DirectML on Windows,
  UDP In DAT  <------------- JSON over UDP 127.0.0.1:<port> ---------   CoreML on macOS, CPU fallback)
```

## Folder layout (`ai_runtime/`, next to the .toe)

| path | what |
|---|---|
| `PROTOCOL.md` | this file — the contract between TD and the worker |
| `worker/worker.py` | worker entry point (CLI below); helper modules beside it |
| `models/*.onnx` | models (yolo11n-v = VisDrone 10 classes, yolo11n = COCO 80, yolo11n-pose) |
| `labels/*.txt` | one label per line (exported from the TD tables) |
| `setup/setup_win.ps1`, `setup/setup_mac.sh` | create the bundled runtime (no system Python needed) |
| `runtime/<platform>/python/` | bundled interpreter + packages, created by setup (NOT committed / not in the .tox) |
| `tests/` | offline harness that plays the TD side; sample frame |
| `reference/` | the original browser plugin bundle (JS) + sample outputs, for parity |

Platforms: `win-x64` (onnxruntime-directml), `mac-arm64` (onnxruntime, CoreML EP).

## Shared memory block

* Created and owned by **TD** (`multiprocessing.shared_memory.SharedMemory(create=True)`),
  name passed to the worker with `--shm`. Names must be <= 30 chars (macOS limit), e.g. `tdai_<pid>_<n>`.
* Size = 64-byte header + `MAX_W * MAX_H * 4 * 4` bytes (float32 RGBA), MAX_W = MAX_H = model input (640).
* All integers little-endian.

| offset | type | field | writer | meaning |
|---|---|---|---|---|
| 0 | u32 | magic | TD | `0x49414454` ("TDAI") |
| 4 | u32 | version | TD | 1 |
| 8 | u32 | width | TD | width of the frame currently in the payload (<= MAX_W) |
| 12 | u32 | height | TD | height (<= MAX_H) |
| 16 | u32 | channels | TD | 4 (RGBA) |
| 20 | u32 | dtype | TD | 1 = float32 in 0..1 |
| 24 | u64 | frame_seq | TD | written LAST, after payload + width/height. Monotonic, starts at 1. 0 = no frame yet |
| 32 | u64 | consumed_seq | worker | worker sets it = frame_seq right after copying the payload out |
| 40 | f64 | td_heartbeat | TD | `time.time()` written every TD frame |
| 48 | u32 | flip_y | TD | 1 = rows are bottom-to-top (TD numpyArray convention) |
| 52 | u32 | shutdown | TD | TD sets 1 -> worker exits cleanly |
| 56 | u64 | reserved | | |
| 64 | f32[] | payload | TD | `height * width * 4` floats, row-major, contiguous |

**Handshake (single slot, depth-1 pipelining):** TD writes a new frame only when
`consumed_seq == frame_seq` (worker has copied the previous one out). The worker copies the
payload immediately (one memcpy), writes `consumed_seq`, then runs inference, so TD can upload
frame N+1 while the worker infers frame N.

**Liveness:** the worker exits when `shutdown == 1`, when `td_heartbeat` is older than 5 s,
or when the block disappears. TD treats the worker as dead if the process exits
(`Popen.poll() is not None`).

**Image semantics:** TD sends the image at its own aspect ratio, scaled to fit inside the
model input (e.g. 1280x720 -> 640x360). The worker letterboxes it to the model input itself,
so it knows the exact mapping and returns coordinates normalised to the **sent image**
(identical to normalised coordinates of the original).

## Worker CLI

```
python worker.py --shm NAME --port 7400 --model PATH [--labels PATH]
                 [--score 0.25] [--iou 0.45] [--topk 200]
                 [--provider auto|dml|coreml|cuda|cpu]
                 [--track-ttl 30] [--track-iou 0.3] [--input-size 640]
                 [--log PATH]
```

`--provider auto`: Windows -> DmlExecutionProvider, macOS -> CoreMLExecutionProvider,
always with CPUExecutionProvider as fallback. The worker reports the provider actually used.

## UDP messages (worker -> TD), one JSON object per datagram, UTF-8

Detections, once per processed frame:

```json
{"type": "det", "seq": 1234, "w": 640, "h": 360,
 "t_pre_ms": 1.1, "t_infer_ms": 7.9, "t_post_ms": 0.6,
 "dets": [{"id": 12, "cls": 0, "label": "pedestrian", "score": 0.61,
           "x": 0.081, "y": 0.152, "width": 0.009, "height": 0.022}]}
```

* `x, y` = **top-left** corner, `width, height`, all normalised 0..1, **y measured from the top**
  of the image (same convention as the browser plugin's `objects` table — to be confirmed by
  the parity spec in `reference/PARITY.md`).
* `id` = persistent track id (IoU tracker, `--track-ttl` frames, `--track-iou` threshold).
* Keep a datagram under 60 KB: cap `dets` at `--topk`.

### Pose models (v1.1)

Models whose metadata says `task=pose` (yolo11*-pose, output `[1, 56, N]` = 4 box + 1 score +
17 x (x, y, visibility)) produce the same `"det"` message with `"task": "pose"` and, on every
detection, a `kpts` array of 17 x 3 floats, flat:

```json
{"id": 3, "cls": 0, "label": "person", "score": 0.88, "x": 0.41, "y": 0.20, "width": 0.12, "height": 0.55,
 "kpts": [0.47, 0.23, 0.98,  0.48, 0.22, 0.97,  ...]}
```

* keypoint `x, y` use the SAME convention as boxes: normalised 0..1 to the sent image,
  origin top-left, y down. Third value = keypoint confidence (0..1).
* Order = COCO: nose, left_eye, right_eye, left_ear, right_ear, left_shoulder, right_shoulder,
  left_elbow, right_elbow, left_wrist, right_wrist, left_hip, right_hip, left_knee, right_knee,
  left_ankle, right_ankle.
* Detection messages carry `"task": "detect"`.

### Labels

If `--labels` is omitted, the worker takes class names from the model metadata (`names`).
The `"status"` message carries `"task"` and `"labels"` (list of class names) once the model is loaded.

Status, on state changes and every ~1 s:

```json
{"type": "status", "state": "loading|ready|error|exiting", "provider": "DmlExecutionProvider",
 "model": "yolo11n-v.onnx", "fps": 31.5, "msg": ""}
```
