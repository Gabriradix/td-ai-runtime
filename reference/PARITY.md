# Parity spec — browser plugin (yolo-touchdesigner, `index-CwhO-rHR.js`) vs native worker

Sources analysed:

* `reference/index-CwhO-rHR.js` (413 338 bytes). The app logic runs from byte offset **~397 045** (`var yy="1.22.0"`) to the end of the file; everything before that is onnxruntime-web 1.22.0. Offsets below are **byte offsets in the minified file** (`grep -ob`). Code is quoted **de-minified** (prettier) with the original short names kept so it can be grepped.
* `reference/yolo-decoder.onnx`, parsed with `onnx` 1.23.2 and run with `onnxruntime` 1.32.0 (CPU) in a scratch venv.
* `reference/predictions_sample.json` and `reference/objects_table_sample.tsv`.
* The **live TD project** (`NewProject.yolo-flow.1.toe`, read only through the twozero MCP, nothing modified): `/project1/yolo/datexec1` (builds the `objects` table), `/project1/yolo/chopexec3` (packs and sends frames), and the TOP chain `in1 -> fit1 -> source2 -> switch1 -> flip1 -> source`.

Legend: **[CODE]** = read directly in code. **[RUN]** = checked by running it. **[INFERRED]** = my reasoning, not read in code.

---

## 0. Parameters (URL query) — offsets 399 407 – 401 000

```js
const Ee = new URLSearchParams(location.search),
  ni = (e, t=false) => e == null ? t : /^(1|true|on|yes)$/i.test(String(e)),   // bool parser
  Ft = (names, def, alias) => parseFloat(first present of names, then alias) ?? def,
  oi = (names, def, alias) => parseInt(..., 10) ?? def,
  Qa = si(["binary"], false);                                  // binary=1 -> TD tensor input
let Xa = si(["Objecttrackingenabled"], true),                  // detection model enabled
    Ya = si(["Posetrackingenabled","pose"], true),             // pose model enabled
    bh = On(["Obecttrackingmodel"], "yolo11n"),                // (sic, typo is the real key)
    wh = On(["Posemodel"], "yolo11n-pose");
const Ja = Ft(["Detscoret"], 0.4, "Scoret"),   // det score threshold
  en = Ft(["Detiout"],   0.45, "Iout"),        // det NMS IoU
  Lt = oi(["Dettopk"],   100, "Topk"),         // det top-k
  by = Ft(["Posescoret"],0.35, "Scoret"),
  wy = Ft(["Poseiout"],  0.45, "Iout"),
  Sd = oi(["Posetopk"],  50,  "Topk"),
  $y = Ft(["Detrkiou"],  0.5, "Trkiou"),       // det tracker IoU gate
  vy = oi(["Detrkttl"],  2,   "Trkttl"),       // det tracker TTL (integer, frames)
  xy = Ft(["Posetrkiou"],0.5, "Trkiou"),
  ky = oi(["Posetrkttl"],2,   "Trkttl"),
  $h = si(["flipHorizontal"], true),
  Ne = 640,   // model W
  Re = 640;   // model H
```

With the project's URL, the effective values are: detection on (`yolo11n-v`, VisDrone 10 classes), pose off, `Detscoret=0.024`, `Detiout=0.132`, `Dettopk=200`, `Detrkiou=0.0`, `Detrkttl=30`, `flipHorizontal=true` (has no effect in binary mode, see 1.3). These match the live `/project1/yolo` custom parameters. [CODE + live TD]

---

## 1. Input path (`binary=1`)

### 1.1 What TD sends — `/project1/yolo/chopexec3` (live TD) [CODE]

* TOP chain: `in1` (1280x720) -> `fit1` (Fit TOP, `fit=fitbest`, justify center/center, output 640x640, **bg colour 0,0,0,0**, linear filter) -> `source2` -> `switch1` (index = `resx != aspectx` = 1, so the GLSL planar path `glsl2` is **bypassed**) -> `flip1` (**`flipy=True`**) -> `source`.
* `numpyArray(delayed=True)` on `source`, then CPU path B `_pack_from_interleaved_rgb`: `u8 = trunc(float*255 + 0.5)` for each of R, G and B, written as **CHW planes R, G, B**. The 16-byte header is `<BBBBHHII` = (10, 1, 1, 0, H=640, W=640, seq=absTime.frame, td_frame=absTime.frame).
* `flip1` cancels TD's bottom-up `numpyArray` row order, so **row 0 of the payload is the TOP of the image**. That is the normal image order, which is what the model expects. [CODE; that the result is "upright" is INFERRED from the detections making sense]
* Letterbox is done by TD. A 1280x720 source becomes 640x360 content centred in 640x640, with **140 px black bars (value 0, not 114)** at the top and bottom. [CODE: fit1 pars; exact pixel placement of the Fit TOP is INFERRED]
* Flow control: TD keeps at most `MAX_IN_FLIGHT = 2` frames unacknowledged. The ack is the `frame` field of the returned JSON (`null1[0,0]`, which comes from `predictions` -> `json4`). A 0.5 s timeout resets it. [CODE]

### 1.2 What the page does with it — `Ry` @403 946, `Ny` @404 247, `onmessage` @412 482 [CODE]

```js
function Ry(buf) {                       // parse header
  if (buf.byteLength < 16) return null;
  const v = new DataView(buf);
  const type=v.getUint8(0), dtype=v.getUint8(1), layout=v.getUint8(2),
        H=v.getUint16(4,true), W=v.getUint16(6,true),
        seq=v.getUint32(8,true), td=v.getUint32(12,true);
  if (type!==10 || dtype!==1 || layout!==1) return null;
  return { H, W, seq, td, payload: new Uint8Array(buf, 16) };
}
function Ny(f) {                         // tensor -> model input
  const t = f.payload;
  for (let r = 0; r < 3*640*640; r++) bt[r] = t[r] * (1/255);   // bt = Float32Array, dims [1,3,640,640]
  return kh;
}
Ae.onmessage = (n) => {
  if (!(n.data instanceof ArrayBuffer)) return;
  const o = Ry(n.data);
  o && (o.H !== 640 || o.W !== 640 || ((Kr = o), Oh()));   // non-640x640 frames are silently dropped
};
```

* Normalisation is **`u8 / 255` only**. There is no mean/std, no channel swap (planes go in as R, G, B, which matches the model), no flip and **no letterbox in the page**. The tensor is used exactly as sent.
* `debug`, `flipY` and `swapRB` URL flags only affect the debug preview canvas (`By`), never the model input.
* Scheduling (`Oh` @409 726): there is a **single slot** `Kr`. A newer frame overwrites a pending one, and one inference runs at a time. Tracker "frames" therefore count **processed** frames, not TD frames.

### 1.3 `flipHorizontal` [CODE]

It is used only in the **webcam** path: by the CSS `transform:scaleX(-1)` on the `<video>` (`Ey`), and in `Wy` @410 047 (`$h && (t.translate(r,0), t.scale(-1,1))` before `drawImage`). The binary path (`Ny`) never reads `$h`. Its other call to `My(r, false)` also passes `false`. **flipHorizontal has no effect on frames sent by TD.** TD itself does not flip horizontally either (`flip1` only has `flipy`).

(Webcam path, for reference: `Wy` letterboxes into 640x640 with `fillStyle "#000"` (black, not 114), `Math.round` content size, `|0` offsets.)

---

## 2. Model output decoding (detection) — `Eh` @407 976, `Od` @404 710, `Ad` @406 043

### 2.1 Control flow [CODE]

```js
async function Eh(input) {
  const r = (await Pe.run({[Pe.inputNames[0]]: input}))[Pe.outputNames[0]];   // raw YOLO output
  let i = [];
  if (Qe) {                                   // yolo-decoder.onnx session loaded
    const s = jr ? await Qe.run(feeds, Et) : await Qe.run(feeds);   // feeds: r, topk, iou, score
    const outs = Qe.outputNames.map(c => s[c]);
    let o=null, l=null, d=null;
    for (const c of outs)  // o = [K,4] boxes, l = [K] float32 scores
      c.dims.length===2 && c.dims[1]===4 && !o ? (o=c) : c.dims.length===1 && c.type==="float32" && !l && (l=c);
    for (const c of outs)  // d = [K] labels
      c===o || c===l || (c.dims.length===1 && !d && (d=c));
    if (o && l && d) { /* boxes xyxy -> [x1,y1,max(1,x2-x1),max(1,y2-y1)], label=d[g], score=l[g] */ }
    else i = Ad(Od(r, Ja, Lt), en, Lt);      // <-- JS fallback
  } else i = Ad(Od(r, Ja, Lt), en, Lt);
  return i;
}
```

### 2.2 What `yolo-decoder.onnx` is, and why its output is ignored [RUN + CODE]

Graph `yolo_decoder_nms_v2`, opset 21:

* Inputs: `input` f32 `[1, C, N]`, `topk` i32 `[1]`, `iou_threshold` f32 `[1]`, `score_threshold` f32 `[1]`.
* Ops:
  1. `Transpose(0,2,1)` gives `[1,N,C]`.
  2. `boxes = [..., 0:4]` (cx, cy, w, h).
  3. `scores = ReduceMax([..., 4:], axis=2)`, then transpose to `[1,1,N]`. This is a **single "class"**, so the NMS is **class-agnostic**.
  4. `NonMaxSuppression(center_point_box=1, max_output_boxes_per_class=topk, iou, score)`.
  5. `Gather` box index (column 2).
  6. `Gather` the raw rows and `Squeeze`.
* **Single output** `output_selected` f32 `[1, K, C]`: the **raw undecoded rows** of the kept candidates. Verified: an input of `[1,14,8400]` returns `(1, 2, 14)`.

The JS expects **three** outputs (`[K,4]` xyxy boxes, `[K]` scores, `[K]` labels). Its one 3-D output matches none of them, so `o`, `l` and `d` stay `null` and **`Eh` always falls back to the JS path `Ad(Od(...))`**. The GPU pre-binding `Uy` @407 409 fails the same way: it finds 1 output with 3 dims, needs ≥2, sets `Et=null` and `jr=false`. The decoder therefore **runs every frame but its result is discarded**. It costs time and has no effect on the output.

Cross-check from the sample (supports the JS path): ids 2004 (class 9, "motor") and 2058 (class 0) overlap with IoU ≈ 0.73, which is well above `Detiout=0.132`. Both were emitted. Class-agnostic decoder NMS would have dropped one; class-aware JS NMS keeps both. [RUN on sample data]

**→ The native worker must reproduce `Od` + `Ad` below, not the decoder graph.**

### 2.3 `Od(tensor, scoreThr, topk)` — candidate decode [CODE]

```js
// layout detection: dims [1,84,N] or [1,N,84]; otherwise s=dims[2], n=dims[1], transposed=(dims[2]===n)
// For yolo11n-v: dims [1,14,8400] -> s=8400 candidates, n=14 channels, channel-major (CN)
for (let y = 0; y < s; y++) {
  const cx=ch(0,y), cy=ch(1,y), w=ch(2,y), h=ch(3,y);
  let label=-1, score=-1;
  for (let z = 4; z < n; z++) { const M = ch(z,y); if (M > score) { score = M; label = z-4; } }  // argmax, first max wins
  if (score < scoreThr) continue;                 // keep score >= Detscoret
  let x, yy, bw, bh;
  if (w>0 && h>0 && w<=1280 && h<=1280) { bw=w; bh=h; x=cx-w/2; yy=cy-h/2; }   // cxcywh (always for YOLO11)
  else { x=cx; yy=cy; bw=w-cx; bh=h-cy; }                                     // xyxy fallback
  x  = max(0, min(639, x));
  yy = max(0, min(639, yy));
  bw = max(1, min(640 - x,  bw));                 // NB: uses the ORIGINAL w after clamping x
  bh = max(1, min(640 - yy, bh));
  out.push({ box:[x, yy, bw, bh], label, score });
}
out.sort((a,b) => b.score - a.score);
if (out.length > topk) out.length = topk;         // PRE-NMS top-k truncation (!)
```

* **Score** = maximum over the raw class channels. There is **no sigmoid** in the JS; the Ultralytics ONNX export already outputs probabilities. There is no objectness channel (YOLO11). Label = argmax index, and ties go to the lowest class.
* Threshold: `score >= Detscoret` (strict `<` rejects).
* Boxes are in **640x640 letterboxed pixel space, top-left + size, y down**.
* **Clamp quirk:** a box sticking out on the left or top is **shifted**, not clipped. The width is kept and only x is moved to 0. Right and bottom overhang is clipped. The minimum size is 1 px. The clamp is against the **square** (0..639), not the content area, so a box can extend into the black bars.
* **Top-k is applied BEFORE NMS** (and again after). With `Detscoret=0.024` there are usually far more than 200 candidates. Only the 200 best-scoring raw candidates (many of them duplicates) reach NMS, so final counts are much smaller (31 in the sample). This affects which low-score objects survive, so it matters for parity.

### 2.4 `Ad(dets, iouThr, topk)` — NMS [CODE]

```js
const byLabel = new Map();                       // group by label (insertion order = first appearance)
for (const n of dets) (byLabel.get(n.label) ?? byLabel.set(n.label,[]).get(n.label)).push(n);
const a = [];
for (const group of byLabel.values()) {
  group.sort((l,d) => d.score - l.score);
  const keep = [];
  for (const l of group) {
    let ok = true;
    for (const c of keep) if (iou(l.box, c.box) > iouThr) { ok = false; break; }   // suppress if IoU > thr (strict)
    if (ok && (keep.push(l), keep.length >= topk)) break;                        // per-class cap = topk
  }
  a.push(...keep);
}
a.sort((n,o) => o.score - n.score); if (a.length > topk) a.length = topk;
function iou([x1,y1,w1,h1],[x2,y2,w2,h2]) {
  const iw = max(0, min(x1+w1,x2+w2) - max(x1,x2)), ih = max(0, min(y1+h1,y2+h2) - max(y1,y2));
  const I = iw*ih; return I / (w1*h1 + w2*h2 - I + 1e-9);
}
```

* **Class-aware greedy NMS**: suppress when IoU is **strictly greater than** `Detiout` (0.132). IoU is computed on the (clamped) pixel boxes in 640-space, with `+1e-9` in the denominator.
* The output is sorted by score descending and truncated to `Dettopk`.
* JS `Array.prototype.sort` is stable (ES2019). Python's `sorted` is stable too, so ties behave the same.

---

## 3. Tracker — `class Sh` @402 705, instances `Th = new Sh($y=Detrkiou, vy=Detrkttl)` @403 906 [CODE]

```js
class Sh {
  constructor(iouMatch=0.5, ttl=1) { this.iouMatch=iouMatch; this.ttl=ttl; this.nextId=1; this.tracks=new Map(); }
  update(dets) {                                   // dets = NMS output, score-descending
    const ids = [...this.tracks.keys()];           // Map order = creation order = ascending id
    for (const k of ids) this.tracks.get(k).miss++;
    const pairs = [];
    for (let n = 0; n < dets.length; n++)          // detection-major,
      for (const k of ids)                         //   then track id ascending
        pairs.push([iou(this.tracks.get(k).box, dets[n].box), k, n]);
    pairs.sort((a,b) => b[0] - a[0]);              // stable sort, IoU descending
    const usedT = new Set(), usedD = new Set();
    for (const [v, k, n] of pairs) {
      if (v < this.iouMatch) break;                // with Detrkiou = 0.0 this NEVER breaks
      if (usedT.has(k) || usedD.has(n)) continue;
      const t = this.tracks.get(k), d = dets[n];
      t.box = d.box; t.label = d.label; t.score = d.score; t.keypoints = d.keypoints;   // overwrite, no smoothing
      t.hits++; t.miss = 0; usedT.add(k); usedD.add(n);
    }
    for (let n = 0; n < dets.length; n++) if (!usedD.has(n)) {
      const id = this.nextId++;
      this.tracks.set(id, { box:dets[n].box, label:dets[n].label, score:dets[n].score,
                            keypoints:dets[n].keypoints, age:0, hits:1, miss:0 });
    }
    for (const k of [...this.tracks.keys()]) { const t = this.tracks.get(k); t.age++; if (t.miss > this.ttl) this.tracks.delete(k); }
    return [...this.tracks.entries()].filter(([k,t]) => t.miss === 0)
             .map(([k,t]) => ({ id:k, box:t.box, label:t.label, score:t.score, keypoints:t.keypoints }));
  }
  _iou(...)   // identical to the NMS IoU, +1e-9
}
```

Semantics:

* **Algorithm:** global greedy IoU matching. All (track, detection) pairs are sorted by IoU descending and taken in that order. It is not Hungarian and has no motion model. It is **class-agnostic**: the label is ignored when matching, and a track's label is overwritten by its matched detection's label, so a track can change class.
* **`Detrkiou = 0.0`:** the gate `v < 0` is never true, so **every pair can match, including pairs with IoU = 0**. Pairs that overlap match first, by IoU. Then the IoU-0 pairs are taken in stable order: detection index ascending (= score descending), then track id ascending. Each remaining detection therefore **takes the lowest free existing id**, including tracks that were not seen for up to 30 frames, wherever that track was. A new id is created only when there are more detections than live tracks. This explains why the sample has high ids (767 … 2059) and why ids "teleport". To reproduce this you must keep the exact pair order and a stable sort.
* **`Detrkttl = 30`:** counted in **tracker updates, i.e. processed inference frames** (not ms, not TD frames). `miss` is incremented at the start of every update. A track is deleted when `miss > ttl`, so it survives 30 consecutive misses and is deleted on the 31st. With IoU gate 0 a stale track is still a valid match target during that time.
* **Unmatched tracks are NOT emitted.** Only `miss === 0` tracks are returned, so there are no ghost boxes. TTL only keeps the **id** reservable.
* **No smoothing.** Box, score, label and keypoints are copied from the current detection.
* **Output order:** Map insertion order, i.e. **id ascending** (confirmed: the sample's ids are ascending). The ids are **global and monotonic** (`nextId` starts at 1 and never resets while the page lives). They are not per class.
* The tracker runs on pixel boxes in 640-letterbox space. IoU is invariant only under **uniform** scaling, so if the worker tracks in normalised coordinates it must scale x and y by the **same** factor.

---

## 4. Output message — `zh` @408 997, `Bd` @407 919 [CODE]

```js
function Bd([x, y, w, h], S /*=640*/) { return [x/S, (S - (y + h))/S, w/S, h/S]; }
// prediction object:
{ tx: d[0], ty: d[1], width: d[2], height: d[3], categoryName: [l.label], score: l.score, id: l.id }
// message (detection only):
JSON.stringify({ type:"yolo", frame: td>>>0, seq: seq>>>0, videoFrame: 0, width: 640, height: 640, predictions })
```

| field | meaning |
|---|---|
| `type` | `"yolo"` (det only), `"yolo_pose"` (pose only), or `"yolo_combined"` (both, with arrays in keys `yolo` and `yolo_pose` instead of `predictions`) |
| `frame` | `td_frame` from the TD header (`>>>0`). TD uses it as the **ack** for flow control. The webcam path sends `-1>>>0`. |
| `seq` | `seq` from the TD header (equals `frame` in this project) |
| `videoFrame` | always `0` in binary mode (webcam: `video.requestVideoFrameCallback` mediaTime) |
| `width`, `height` | constants 640, 640 (model size, **not** the source size) |
| `tx` | **left edge** / 640, in the 640x640 letterboxed square |
| `ty` | **bottom edge, measured from the BOTTOM** (y-up): `(640 - (y_top + h)) / 640`. So (`tx`,`ty`) is the **bottom-left corner in a y-up frame**, TD-style. It is not the centre and not the top-left. |
| `width`, `height` | box size / 640 |
| `categoryName` | `[classIndex]`: a one-element **array** holding the integer class id (not a name). The array is presumably for compatibility with MediaPipe-style `categories` [INFERRED]. TD reads `categoryName[0]`. |
| `score` | max class probability (raw float) |
| `id` | tracker id |

Every value is normalised by **640**, inside the **letterboxed square** (padding included).

### 4.1 How TD turns this into the `objects` table — `/project1/yolo/datexec1` (live TD) [CODE]

The chain is `webserver1_callbacks.onWebSocketReceiveText` (any text containing `'type'` goes into `yolo_server/predictions`) -> `predictions1` -> `null9` -> `null6` -> DAT Execute `datexec1.onTableChange` -> `_write_objects_like(...)` -> `objects` (tableDAT) -> `objects1` (out).

```python
def _compute_y_offset_once():          # Aspectcorrectionenabled = True, w = img_info resx (1280), h = resy (720)
    if w > h: return (h - w) / (2.0 * w)      # = -0.21875 for 1280x720  (= -140/640, the top/bottom bar)
    return 0.0
def _compute_x_offset_once():
    if h > w: return (w - h) / (2.0 * h)      # pillarbox case
    return 0.0
row = [id, label_from(Objectlabels DAT row categoryName[0], col 0), categoryName[0],
       tx + x_offset, ty + y_offset, width, height, score]
```

* TD **only adds an offset** (it removes the bottom bar). **It does not rescale.** Width, height, x and y stay normalised by **640 = the long side**.
* Cross-check (all 31 rows of the sample): `x == tx`, `y == ty - 0.21875`, and `width`, `height` and `score` are identical. Max absolute difference = 0. Row order = JSON order (id ascending). [RUN]
* Downstream (`object_tracking/script1_callbacks`) computes the centre as `x + width*0.5, y + height*0.5`. This is consistent with (x,y) being the **bottom-left corner in y-up coordinates**. [CODE]
* Resulting table convention for a W×H landscape source (L = max(W,H)): **x = left/L, y = (distance of the box's bottom edge from the image bottom)/L, width = w/L, height = h/L**. The y range is therefore `0 … H/L` (0 … 0.5625 for 16:9), not 0 … 1. Because the clamp happens in the square, y can be slightly negative or exceed H/L when a box extends into a bar. [derived from CODE, verified on sample]
* Labels: `Objectlabels` = `./visdrone_labels` when the model name contains `-v`, else `./yolo_labels`. The `object` column is `labels_dat[idx, 0]`.

---

## 5. Pose path (`yolo11n-pose`) — `Dy` @405 476, `Py` @406 626, `Ch` @408 855, `qy` @407 844 [CODE]

* Raw output `[1, 56, N]` (or transposed): `5 + 3*K` channels with K = 17. The layout is detected by `(c-5) % 3 == 0`.
* Score = channel 4, keep if `score > Posescoret` (**strict >**, unlike detection's `>=`). Box: cxcywh -> top-left (`x = cx - w/2`), **no clamping**. Keypoints `{x, y, score}` are in 640-pixel space (the score is the raw visibility channel, no sigmoid). `label = 0`.
* Sort by score, truncate to `Posetopk`, then `Py` (identical to `Ad`: class-aware greedy NMS with `IoU > Poseiout`). The decoder ONNX is not used for pose.
* Tracker `Ih = new Sh(Posetrkiou, Posetrkttl)`: same algorithm. The keypoints are copied from the matched detection.
* Message: each prediction = the detection fields (`Bd`, same conventions) + `keypoints: [{x: kx/640, y: (640 - ky)/640, score}] × 17`. The keypoint y is **y-up, normalised by 640**. Message `type: "yolo_pose"` with `predictions`, or `yolo_pose` inside `yolo_combined`.
* TD (`datexec1`): `pose_objects` gets the boxes, written like `objects` and using `Poselabels`. `pose`, `joints` (17 × `name:x|y|score`) and `players` are built from the keypoints with the **same x/y offset added** and no rescale.

---

## 6. Drop-in checklist for the native worker

Assumptions from PROTOCOL.md: the worker receives the sent image (e.g. 640x360, `W x H`), letterboxes it itself, and emits `x, y, width, height` normalised to the sent image, **top-left, y down**. Let `L = max(W, H)`.

**Preprocessing**

1. Flip rows if `flip_y == 1`, so that row 0 is the top of the image.
2. Optional, for bit-parity with TD's u8 transport: `u8 = trunc(f*255 + 0.5)`, then `/255`. Then use the RGB channels as-is, in CHW order, divided by 255. Do not mean/std-normalise and do not swap BGR.
3. Letterbox into 640x640 with pad value **0** (black, not 114), content centred: `pad = (640 - H*640/L)/2` (140 px for 16:9). [INFERRED: TD Fit TOP rounding/filtering is equivalent to a linear resize + centred placement]
4. **No horizontal flip** (`flipHorizontal` is irrelevant for TD-fed frames).

**Decode + NMS** (in **640-letterbox pixel space**)

5. score = max over the class channels (no sigmoid), label = first argmax. Keep `score >= score_thr` (0.024).
6. Convert cxcywh to top-left. Clamp `x, y` to `[0, 639]`, then `w = clamp(w, 1, 640 - x)` and `h = clamp(h, 1, 640 - y)`, using the original w/h. This keeps the left/top **shift** quirk.
7. Sort by score descending and **truncate to topk (200) BEFORE NMS**.
8. **Class-aware** greedy NMS: per label, ordered by score, suppress if `IoU > iou_thr` (0.132), with IoU `+1e-9`. Per-class cap = topk. Then merge, sort by score descending and truncate to topk.
9. Ignore `yolo-decoder.onnx` entirely. Its class-agnostic NMS is **not** what the plugin outputs.

**Tracker** (also in 640 pixel space, or any uniformly scaled space)

10. Reproduce `Sh.update` exactly:
    * Increment `miss` on all tracks.
    * Build all (det n, track k) pairs: det-major, then track id ascending.
    * Stable-sort by IoU descending.
    * Match greedily with `if iou < track_iou: break`. With **`track_iou = 0.0`** every pair is eligible.
    * Overwrite box/label/score, with no smoothing.
    * Unmatched detections get a new id (`next_id` starts at 1 and is global).
    * Delete tracks when `miss > ttl` (30, counted in processed frames).
    * **Emit only tracks matched this frame**, ordered by id ascending.

    PROTOCOL.md defaults (`--track-iou 0.3`) must be overridden to `0.0` / `--track-ttl 30` for parity.

**Coordinates**

11. Worker output (PROTOCOL, top-left, y down, normalised to the sent image `W x H`). With `x1, y1, w, h` the box in sent-image pixels: `x = x1/W`, `y = y1/H`, `width = w/W`, `height = h/H`.
12. To rebuild the **existing `objects` table** numerically equivalent, up to float rounding (TD side, after the worker):
    * `x_tab = x`
    * `width_tab = width * W / L`
    * `height_tab = height * H / L`
    * `y_tab = (1 - y - height) * H / L` (y-up bottom edge, normalised by the long side)

    For 1280x720 (L = W): `x_tab = x`, `width_tab = width`, `height_tab = height * 0.5625`, `y_tab = (1 - y - height) * 0.5625`.

    The equivalent plugin-JSON form is `tx = (pad_x + x1)/640` and `ty = (640 - pad_y - y1 - h)/640` in letterbox pixels, then TD adds `-pad/640` to the padded axis.
13. Because the plugin clamps in the square, values can fall slightly outside the content area (into the bars). If the worker clips to the image instead, there will be tiny differences at the image edges. [INFERRED impact: small]
14. `object_id` = class index and `object` = `labels[idx]`. `score` = raw max class probability.

**Messaging / timing**

15. The plugin answers once per processed frame and drops frames when busy (single slot). TD's current sender waits for the `frame` ack (max 2 in flight). With PROTOCOL's shared memory (depth 1), the tracker frame count is likewise "processed frames". The TTL wall-clock duration depends on the inference fps in both systems.
16. Pose (later): keypoints `kx/640`, `(640 - ky)/640` in the square, then the same TD offset. Strict `> Posescoret`. Boxes are not clamped.

**Places where I inferred rather than read code**

* That the WebGPU run of the decoder also returns its single 3-D output. The graph has only one output, so this is near-certain.
* That the Fit TOP's placement and filtering is equivalent to a centred linear resize with exactly 140 px bars.
* The motivation for `categoryName` being an array.
* That the clamp-into-bars difference at the image edges is small.

Everything else is read from code, and the coordinate transform was verified numerically on the 31-row sample.
