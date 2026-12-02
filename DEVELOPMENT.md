# TD AI Runtime

This runs local ONNX inference (YOLO11 detection and pose) for TouchDesigner in a separate worker process. The worker uses its own bundled Python, so it needs no system Python, CUDA or cuDNN. TD copies each frame into shared memory (one memcpy) and receives detections as JSON over UDP. `PROTOCOL.md` is the contract.

```
worker/worker.py      entry point (CLI in PROTOCOL.md)
worker/shm.py         shared-memory header views, attach without ownership
worker/preprocess.py  letterbox -> NCHW tensor
worker/tasks/         task registry: detect.py = YOLO11 [1,4+nc,N] decode + NMS,
                      pose.py = YOLO11-pose [1,5+17*3,N] decode + NMS + keypoints
worker/tracker.py     IoU tracker (persistent ids)
tests/fake_td.py      harness that plays TD's role
```

## Setup (creates `runtime/<platform>/python/`, which is about 300 MB and not committed)

Windows x64 (CPython 3.12.7 from python-build-standalone, onnxruntime-directml 1.22.0, numpy 2.2.6):

```
powershell -ExecutionPolicy Bypass -File setup/setup_win.ps1          # add -Dev for pillow (harness --draw), -Force to rebuild
```

macOS Apple Silicon (onnxruntime 1.22.1, which includes the CoreML EP). **This script is untested.**

```
bash setup/setup_mac.sh            # --dev, --force
```

Both scripts are idempotent.

## Install from TouchDesigner (Install page of the COMP)

The .tox carries the worker, the setup scripts, the labels and `setup/models.json` in its VFS
(Advanced > Embed Files In Tox; pulse it before exporting the .tox). Models (1.4 GB) are not embedded.

| pulse | what it does |
|---|---|
| Install Runtime | writes the embedded files into `Runtimefolder` (missing ones only), then runs `setup_win.ps1` / `setup_mac.sh` in the background. Log: `logs/setup.log` |
| Download Models | `setup/fetch_models.py`, run with TD's own Python, fetches `Models To Download` (selected / n-size + face / all) from `Models URL / Folder` into `models/`, size + sha256 checked against `setup/models.json`. Log: `logs/fetch_models.log` |
| Install All | both at once |

`Models URL / Folder` is a base URL (`<url>/<name>.onnx`: a GitHub release, or
`https://huggingface.co/<user>/<repo>/resolve/main`) or a local / network folder.
Progress shows in `Install Status`. When a job ends and Active is on, the worker starts by itself.
The model menu also lists the models in the manifest that are not downloaded yet.

## Test harness

```
runtime\win-x64\python\python.exe -I tests\fake_td.py --draw tests\out.png             # auto provider (DML)
runtime\win-x64\python\python.exe -I tests\fake_td.py --provider cpu
runtime\win-x64\python\python.exe -I tests\fake_td.py --model models\yolo11n-pose.onnx --image tests\people_cc0.jpg --draw tests\pose.png
#  options: --model --labels (default: names from the model metadata) --image --frames 300 --rate 60
#           --score --send-width 480 --summary-json --extra "--track-iou 0 ..."
```

`--image` streams any picture instead of the sample frame (fitted inside 640x640 like TD does).
`--draw` draws boxes and labels, plus the COCO skeleton and keypoints (confidence > 0.5) for pose models.
The harness prints the `task` and `labels` that the worker reports in its ready status.

`tests/people_cc0.jpg` is "Wikimedia NYC 400 Wiknic 2025 (12)" from Wikimedia Commons (CC0, 960 px thumbnail).
It provides a pose test with full-body people. The pedestrians in the sample frame are only about 20 px tall, so the pose models find none at score 0.25.

The harness does the following:

1. Creates the shm block.
2. Launches the worker with `CREATE_NO_WINDOW`.
3. Streams the sample frame as 640x360 bottom-up float32 RGBA, just like TD's `numpyArray`.
4. Keeps the heartbeat going.
5. Prints the provider, the detections and the timings.
6. Draws the boxes on `tests/sample_frame.png`.
7. Stops the worker through the shutdown flag and checks that the shm block survived the worker. Only the creator unlinks it.

The worker log goes to `tests/worker_test.log`.

## Measured (yolo11n-v, 640x360 sent, letterboxed to 640x640, RTX 3050 8 GB / 16 threads, 300 frames, free-running)

| provider | t_pre median/p90 | t_infer median/p90 | t_post median/p90 | worker fps | TD memcpy (3.69 MB) |
|---|---|---|---|---|---|
| DirectML | 1.4 / 2.0 ms | 7.0 / 17.5 ms | 0.8 / 1.0 ms | ~79 | 0.47 ms median, 0.63 ms p90 |
| CPU | 1.6 / 2.1 ms | 37.6 / 40.3 ms | 1.3 / 1.6 ms | ~24 | 0.49 ms median, 0.64 ms p90 |

During these measurements the GPU was already about 89% busy with other applications, which explains the DML p90 tail. A bare `session.run` loop gave a mean of 9.0 ms and a median of 7.4 ms. If the sent frame needs resizing (for example 480x270), preprocessing costs about 5 ms more. The sample frame produces 14 pedestrian detections at score 0.25.

## All models (DirectML, RTX 3050 8 GB, sample frame 640x360 sent, score 0.25, 200 frames, free-running)

TouchDesigner was running live on the same GPU during this run (about 40% GPU busy). Absolute timings are therefore pessimistic. One earlier pass had a transient spike: yolo11m-v reached 1.3 s per frame for the whole run, then 36 ms on rerun.

* **load** is session creation plus the DML warm-up run, from the worker log.
* **ready** is the time from process launch to the `ready` status, including Python startup.
* **fps** is the harness end-to-end rate.
* **dets sample** counts detections on `tests/sample_frame.png` (night square, small pedestrians).
* **dets people** counts detections on `tests/people_cc0.jpg`.

| model | task / classes | load s | ready s | infer median / p90 ms | fps | dets sample | dets people |
|---|---|---|---|---|---|---|---|
| yolo11n | detect / 80 | 0.79 | 0.94 | 13.0 / 14.1 | 60 | 5 | 18 |
| yolo11s | detect / 80 | 0.75 | 0.91 | 18.7 / 24.5 | 43 | 12 | 22 |
| yolo11m | detect / 80 | 0.88 | 1.03 | 37.4 / 41.4 | 24 | 7 | 24 |
| yolo11l | detect / 80 | 1.06 | 1.21 | 46.1 / 48.0 | 20 | 11 | 26 |
| yolo11x | detect / 80 | 1.39 | 1.55 | 85.9 / 91.7 | 11 | 9 | 23 |
| yolo11n-v | detect / 10 | 0.72 | 0.88 | 10.8 / 12.6 | 81 | 14 | 3 |
| yolo11s-v | detect / 10 | 0.75 | 0.90 | 17.4 / 20.6 | 51 | 15 | 3 |
| yolo11m-v | detect / 10 | 0.87 | 1.03 | 35.5 / 40.5 | 26 | 13 | 5 |
| yolo11l-v | detect / 10 | 1.06 | 1.22 | 47.1 / 47.8 | 21 | 14 | 5 |
| yolo11x-v | detect / 10 | 1.42 | 1.58 | 84.4 / 90.4 | 11 | 15 | 2 |
| facen | detect / 1 (face) | 0.68 | 0.84 | 9.7 / 12.0 | 89 | 0 | 7 |
| yolo11n-pose | pose / 1 | 0.71 | 0.87 | 13.0 / 13.9 | 73 | 0 | 10 |
| yolo11s-pose | pose / 1 | 0.78 | 0.94 | 18.8 / 23.0 | 47 | 0 | 10 |
| yolo11m-pose | pose / 1 | 0.90 | 1.05 | 37.5 / 42.3 | 25 | 0 | 13 |
| yolo11l-pose | pose / 1 | 1.06 | 1.22 | 48.2 / 48.9 | 20 | 0 | 13 |
| yolo11x-pose | pose / 1 | 1.41 | 1.58 | 86.6 / 92.2 | 11 | 0 | 11 |

Detection counts are taken from the last frame at score 0.25.
* The COCO models find `person`, `backpack`, `handbag` and similar classes on the people photo.
* VisDrone models are trained on aerial views, so they mostly miss ground-level close-ups.
* facen finds 7 faces on the people photo. It finds none on the sample frame because the faces there are too small and facing away.
* The pose models find 0 people in the sample frame at 0.25. At 0.1 they return 1 to 2 low-score false positives.

## Labels and tasks

* The task comes from the metadata key `task` (`detect` / `pose`). If that key is missing, the output shape decides: 56 channels or `kpt_shape` means pose, anything else means detect.
* For detect, the number of classes is `nc = output channels - 4`. For pose it is 1.
* Without `--labels`, the class names come from the metadata `names`. With `--labels`, the file wins when its length equals `nc`. Otherwise the metadata names are used, the reason goes in the status `msg` and the log, and a missing name becomes `str(index)`.
* The status message carries `task` and `labels` once the model is loaded, in `ready` and in every periodic status after it.
* Model load is DirectML session creation plus a warm-up run. A `loading` status goes out every ~1 s while it runs. If DirectML fails at either step, the worker retries on CPU and puts `DmlExecutionProvider failed (...); using CPU` in the status `msg`.

## Extra worker flags (not in PROTOCOL.md; the defaults follow the protocol)

`reference/PARITY.md` documents how the browser plugin behaves. These flags reproduce that behaviour:

| flag | browser plugin value |
|---|---|
| `--pad-value` | 0 (black bars) |
| `--pre-nms-topk` | 200 (it truncates before NMS) |
| `--track-any-class` | set (class-agnostic matching) |
| `--track-iou` | 0 |
| `--score` | 0.024 |
| `--iou` | 0.132 |
| `--task` | `auto` (otherwise forces a task: `detect` or `pose`) |
