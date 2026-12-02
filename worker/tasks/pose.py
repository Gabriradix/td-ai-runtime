"""YOLO11 / YOLOv8 pose head: output [1, 5 + K*3, N] = (cx, cy, w, h in input px, person score,
K x (kx, ky, kconf)). The Ultralytics ONNX export already applies the sigmoid to kconf.

Keypoints are emitted as `kpts`: flat K*3 floats, x/y normalised 0..1 to the SENT image
(top-left origin, y down, same as boxes), third value = keypoint confidence 0..1.
"""
import ast

import numpy as np

from .detect import nms


def kpt_shape_from(metadata, channels):
    ks = (metadata or {}).get("kpt_shape")
    if ks:
        try:
            k, d = ast.literal_eval(ks)
            if 5 + k * d == channels:
                return int(k), int(d)
        except Exception:
            pass
    if channels > 5 and (channels - 5) % 3 == 0:
        return (channels - 5) // 3, 3
    raise ValueError(f"pose output has {channels} channels; cannot infer the keypoint layout")


class PoseTask:
    name = "pose"
    MAX_NMS = 3000

    @staticmethod
    def matches(outputs, metadata):
        shp = outputs[0].shape
        if len(outputs) != 1 or len(shp) != 3 or not isinstance(shp[1], int):
            return False
        if (metadata or {}).get("kpt_shape"):
            return True
        return shp[1] == 56        # 17 COCO keypoints x 3 (+5); anything else -> detect

    def __init__(self, args, labels, metadata, out_shape=None):
        self.score = args.score
        self.iou = args.iou
        self.topk = args.topk
        pre = getattr(args, "pre_nms_topk", 0) or 0
        self.max_nms = pre if pre > 0 else self.MAX_NMS
        ch = out_shape[1] if out_shape and isinstance(out_shape[1], int) else 56
        self.nk, self.kd = kpt_shape_from(metadata, ch)
        self.nc = 1

    def __call__(self, outputs, letterbox):
        out = outputs[0][0]                       # [5 + K*D, N]
        if out.dtype != np.float32:
            out = out.astype(np.float32)
        conf = out[4]
        m = conf >= self.score
        if not m.any():
            return (np.zeros((0, 4), np.float32), np.zeros((0,), np.int64),
                    np.zeros((0,), np.float32), [])
        sel = out[:, m]                           # [C, M]
        conf = conf[m]
        if len(conf) > self.max_nms:
            top = np.argpartition(-conf, self.max_nms)[:self.max_nms]
            sel, conf = sel[:, top], conf[top]
        cxcywh = sel[:4].T
        boxes = np.empty_like(cxcywh)
        boxes[:, :2] = cxcywh[:, :2] - cxcywh[:, 2:] * 0.5
        boxes[:, 2:] = cxcywh[:, :2] + cxcywh[:, 2:] * 0.5
        keep = nms(boxes, conf, self.iou, self.topk)
        boxes, conf = boxes[keep], conf[keep]

        # keypoints [M, K, D] in model-input px -> sent-image normalised 0..1, y down
        k = sel[5:5 + self.nk * self.kd, keep].T.reshape(len(keep), self.nk, self.kd)
        w, h = letterbox.image_size
        kx = (k[:, :, 0] - letterbox.left) / (letterbox.r * w)
        ky = (k[:, :, 1] - letterbox.top) / (letterbox.r * h)
        flat = np.empty((len(keep), self.nk, 3), np.float32)
        flat[:, :, 0] = np.clip(kx, 0.0, 1.0)
        flat[:, :, 1] = np.clip(ky, 0.0, 1.0)
        flat[:, :, 2] = np.clip(k[:, :, 2], 0.0, 1.0) if self.kd >= 3 else 1.0
        flat = np.round(flat.astype(np.float64), 4).reshape(len(keep), -1)
        extra = [{"kpts": row} for row in flat.tolist()]
        return (letterbox.to_image(boxes), np.zeros(len(keep), np.int64), conf, extra)
