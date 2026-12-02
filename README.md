# TD AI Runtime — local YOLO11 detection, tracking and pose for TouchDesigner

A drop-in TouchDesigner component (`gabriradix_yolo.tox`) that runs YOLO11 object detection,
persistent tracking and 17-keypoint pose estimation **locally, on the GPU, outside TouchDesigner's
main thread**.

- **Fast:** each frame costs TouchDesigner about 0.8 ms, a single memcpy into shared memory. Inference
  runs in a separate worker process on ONNX Runtime: DirectML on Windows (any DX12 GPU: NVIDIA, AMD or
  Intel), CoreML on Apple Silicon, with a CPU fallback. On an RTX 3050 the `n` models take about
  10–13 ms per frame (60–89 detections/s), while TouchDesigner keeps running at 60 fps.
- **No dependency hell:** the worker uses its own bundled Python 3.12, onnxruntime and numpy, installed
  from inside TouchDesigner with one button. It needs no system Python, CUDA or cuDNN, and leaves
  TouchDesigner's own Python untouched.
- **Ready-made outputs:**
  - detections and tracked objects (with stable ids) as table DATs;
  - pose keypoints as table DATs;
  - the video frame the boxes belong to (latency-compensated).

  It also has buttons that spawn ready-to-use *object tracking* and *pose tracking* UI components.
- **16 models:**
  - COCO with 80 classes;
  - VisDrone with 10 classes (pedestrians and vehicles seen from above or from far away);
  - face;
  - pose.

  Each family except face comes in five sizes, n / s / m / l / x.

```
TouchDesigner                                         worker process (bundled Python)
  TOP -> resize (GPU) -> numpyArray  --memcpy-->  [ shared memory ]  -->  ONNX Runtime (DirectML / CoreML / CPU)
  table DATs  <-------------------- JSON over UDP (localhost) ----------  decode + NMS + IoU tracker
```

## Quick start

1. Download `gabriradix_yolo.tox` from the [latest release](https://github.com/Gabriradix/td-ai-runtime/releases/latest).
   Drop it into your project.
2. Open its parameters, go to the **Install** page and pulse **Install All**.
   - This writes the worker into an `ai_runtime/` folder next to your `.toe`.
   - It downloads the Python runtime (about 340 MB, once per machine/folder).
   - It downloads the models selected in *Models To Download*: the selected model plus all `n` models and the face model, about 70 MB.

   **Install Status** shows the progress. When the install is done, the worker starts by itself if **Active** is on.
3. Connect any TOP to the component's input. Pick a model in **Model Preset** (models marked *(not downloaded)* need **Download Models** first).
4. Optional: pulse **Generate Object Tracking UI** or **Generate Pose Tracking UI** on the *Tracking UI* page.

Requirements:
- TouchDesigner 2025 (tested on 2025.33230).
- Windows 10/11 x64 with a DX12 GPU, or macOS on Apple Silicon. **The macOS path is untested.**

## Outputs

| # | output | content |
|---|---|---|
| 0 | frame | the image sent to the model |
| 1 | detections | `id, label, cls, x, y, width, height, score` — top-left origin, normalised 0..1, `id` = persistent track id |
| 2 | synced frame | the input frame delayed to match the detections (automatic latency compensation) |
| 3 | objects | same data in the layout of the old browser-based YOLO plugin (bottom-left origin, normalised by the long side) |
| 4 | pose | one row per person: box + 17 COCO keypoints (`x, y, score`) |
| 5 | joints | one row per person, old-plugin layout |
| 6 | pose flat | 17 rows per person (`x, y, score`), old-plugin layout |

Read-only parameters report `Status`, `Activeprovider`, `Inferencems`, `Workerfps`, `Tdcostms` (main-thread
cost per frame), `Detcount` and the auto-selected UDP port. Several components can run side by side
(e.g. one detector and one pose model): leave `Port` at 0 (auto).

## Models

All models take a 640×640 input. The image is letterboxed by the worker, so any aspect ratio works.
Timings come from an RTX 3050 laptop GPU with TouchDesigner rendering on the same GPU at the same time, so they are pessimistic.

| model | task / classes | inference (median) | detections/s |
|---|---|---|---|
| `yolo11{n,s,m,l,x}.onnx` | detect / 80 COCO | 13 / 19 / 37 / 46 / 86 ms | 60 / 43 / 24 / 20 / 11 |
| `yolo11{n,s,m,l,x}-v.onnx` | detect / 10 VisDrone | 11 / 17 / 36 / 47 / 84 ms | 81 / 51 / 26 / 21 / 11 |
| `facen.onnx` | detect / face | 10 ms | 89 |
| `yolo11{n,s,m,l,x}-pose.onnx` | pose / person + 17 keypoints | 13 / 19 / 38 / 48 / 87 ms | 73 / 47 / 25 / 20 / 11 |

The files are attached to the [release](https://github.com/Gabriradix/td-ai-runtime/releases).
`setup/models.json` lists the size and sha256 of each file, and every download is checked against them.
You can also point **Models URL / Folder** at a local or network folder that holds the `.onnx` files.
Any YOLO11/YOLOv8 detection or pose model exported to ONNX should work: set **Model Preset** to *Custom* and point **Model** at the file.
The class names come from the model's metadata.

## Shipping a project

The `.tox` contains the worker, the setup scripts, the labels and the model manifest (it is about 70 KB). It does not contain the models or the Python runtime.

To move a project to another machine, either:
- copy the `ai_runtime/` folder along with the `.toe`. The runtime folder is per-OS: on a Mac, run Install Runtime again;
- or ship only the `.toe` and pulse **Install All** on the target machine.

After you edit the worker, pulse *Advanced → Embed Files In Tox* before you export the component.

## Repository layout

| path | what |
|---|---|
| `td/gabriradix_yolo.tox` | the TouchDesigner component (also attached to each release) |
| `worker/` | the inference worker: shared-memory reader, letterbox, ONNX Runtime session, YOLO decode + NMS, pose decode, IoU tracker |
| `setup/` | `setup_win.ps1` / `setup_mac.sh` (bundled runtime), `fetch_models.py` (model download), `models.json` (manifest) |
| `PROTOCOL.md` | the shared-memory + UDP contract between TouchDesigner and the worker |
| `DEVELOPMENT.md` | setup from the command line, test harness, benchmarks, implementation notes |
| `tests/fake_td.py` | a harness that plays TouchDesigner's role, so the worker can be tested without TD |
| `reference/` | the previous browser-based plugin and its output samples, used to check output parity |

## License

AGPL-3.0 (see `LICENSE`). The YOLO11 models are derived from [Ultralytics YOLO11](https://github.com/ultralytics/ultralytics), which is AGPL-3.0.
`tests/people_cc0.jpg` is a CC0 photo from Wikimedia Commons ("Wikimedia NYC 400 Wiknic 2025 (12)").
