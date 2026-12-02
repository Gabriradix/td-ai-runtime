"""YOLO11 / YOLOv8 detection head: output [1, 4+nc, N] = (cx, cy, w, h in input px, class
scores), no objectness."""
import numpy as np


def nms(boxes, scores, iou_thr, max_keep):
    """Greedy NMS, vectorised per kept box. boxes [N,4] xyxy -> kept indices (score order)."""
    order = np.argsort(-scores, kind="stable")
    x1, y1, x2, y2 = boxes[:, 0], boxes[:, 1], boxes[:, 2], boxes[:, 3]
    areas = (x2 - x1) * (y2 - y1)
    keep = []
    while order.size and len(keep) < max_keep:
        i = order[0]
        keep.append(i)
        rest = order[1:]
        xx1 = np.maximum(x1[i], x1[rest])
        yy1 = np.maximum(y1[i], y1[rest])
        xx2 = np.minimum(x2[i], x2[rest])
        yy2 = np.minimum(y2[i], y2[rest])
        inter = np.clip(xx2 - xx1, 0, None) * np.clip(yy2 - yy1, 0, None)
        iou = inter / np.maximum(areas[i] + areas[rest] - inter, 1e-9)
        order = rest[iou <= iou_thr]
    return np.asarray(keep, dtype=np.int64)


class DetectTask:
    name = "detect"
    MAX_NMS = 3000    # candidates entering NMS (Ultralytics: 30000; 3000 is plenty at 640)
    MAX_WH = 7680.0   # per-class box offset -> class-aware NMS in a single pass

    @staticmethod
    def matches(outputs, metadata):
        shp = outputs[0].shape
        return len(outputs) == 1 and len(shp) == 3 and isinstance(shp[1], int) and shp[1] > 4

    def __init__(self, args, labels, metadata, out_shape=None):
        # nc = output channels - 4 (cross-checked against the labels by the worker)
        self.nc = out_shape[1] - 4 if out_shape and isinstance(out_shape[1], int) else None
        self.score = args.score
        self.iou = args.iou
        self.topk = args.topk
        pre = getattr(args, "pre_nms_topk", 0) or 0
        self.max_nms = pre if pre > 0 else self.MAX_NMS

    def __call__(self, outputs, letterbox):
        out = outputs[0][0]                       # [4+nc, N]
        if out.dtype != np.float32:
            out = out.astype(np.float32)
        scores_all = out[4:]                      # [nc, N]
        cls = scores_all.argmax(0)
        conf = np.take_along_axis(scores_all, cls[None], 0)[0]
        m = conf >= self.score
        if not m.any():
            return (np.zeros((0, 4), np.float32), np.zeros((0,), np.int64),
                    np.zeros((0,), np.float32), None)
        cxcywh = out[:4, m].T
        conf, cls = conf[m], cls[m]
        if len(conf) > self.max_nms:
            top = np.argpartition(-conf, self.max_nms)[:self.max_nms]
            cxcywh, conf, cls = cxcywh[top], conf[top], cls[top]
        boxes = np.empty_like(cxcywh)
        boxes[:, :2] = cxcywh[:, :2] - cxcywh[:, 2:] * 0.5
        boxes[:, 2:] = cxcywh[:, :2] + cxcywh[:, 2:] * 0.5
        keep = nms(boxes + cls[:, None].astype(np.float32) * self.MAX_WH, conf, self.iou, self.topk)
        return letterbox.to_image(boxes[keep]), cls[keep].astype(np.int64), conf[keep], None
