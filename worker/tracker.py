"""Minimal IoU tracker: greedy per-class IoU matching, ttl in processed frames, monotonic ids."""
import numpy as np


def iou_matrix(a, b):
    """a: [N,4], b: [M,4] xyxy -> [N,M]"""
    if len(a) == 0 or len(b) == 0:
        return np.zeros((len(a), len(b)), dtype=np.float32)
    ix1 = np.maximum(a[:, None, 0], b[None, :, 0])
    iy1 = np.maximum(a[:, None, 1], b[None, :, 1])
    ix2 = np.minimum(a[:, None, 2], b[None, :, 2])
    iy2 = np.minimum(a[:, None, 3], b[None, :, 3])
    inter = np.clip(ix2 - ix1, 0, None) * np.clip(iy2 - iy1, 0, None)
    area_a = (a[:, 2] - a[:, 0]) * (a[:, 3] - a[:, 1])
    area_b = (b[:, 2] - b[:, 0]) * (b[:, 3] - b[:, 1])
    return inter / np.maximum(area_a[:, None] + area_b[None, :] - inter, 1e-9)


class IoUTracker:
    def __init__(self, iou_thr=0.3, ttl=30, per_class=True):
        self.iou_thr = iou_thr
        self.ttl = ttl
        self.per_class = per_class
        self.next_id = 1
        self.boxes = np.zeros((0, 4), np.float32)
        self.cls = np.zeros((0,), np.int64)
        self.ids = np.zeros((0,), np.int64)
        self.age = np.zeros((0,), np.int64)  # processed frames since the last match

    def update(self, boxes, cls):
        """boxes [N,4] xyxy (any consistent unit), cls [N] -> track ids [N]"""
        n = len(boxes)
        ids = np.zeros((n,), np.int64)
        matched_t = np.zeros((len(self.boxes),), bool)
        matched_d = np.zeros((n,), bool)
        if n and len(self.boxes):
            iou = iou_matrix(boxes, self.boxes)
            if self.per_class:
                iou[cls[:, None] != self.cls[None, :]] = -1.0   # never eligible, even at thr 0
            # pairs in (det-major, track-creation) order + stable sort = browser plugin order
            di, ti = np.nonzero(iou >= self.iou_thr)
            if len(di):
                order = np.argsort(-iou[di, ti], kind="stable")
                for d, t in zip(di[order].tolist(), ti[order].tolist()):
                    if matched_d[d] or matched_t[t]:
                        continue
                    matched_d[d] = matched_t[t] = True
                    ids[d] = self.ids[t]
                    self.boxes[t] = boxes[d]
                    self.cls[t] = cls[d]
                    self.age[t] = 0
        self.age[~matched_t] += 1
        new = np.nonzero(~matched_d)[0]
        if len(new):
            new_ids = np.arange(self.next_id, self.next_id + len(new), dtype=np.int64)
            self.next_id += len(new)
            ids[new] = new_ids
            self.boxes = np.concatenate([self.boxes, boxes[new].astype(np.float32)])
            self.cls = np.concatenate([self.cls, cls[new].astype(np.int64)])
            self.ids = np.concatenate([self.ids, new_ids])
            self.age = np.concatenate([self.age, np.zeros(len(new), np.int64)])
        keep = self.age <= self.ttl
        if not keep.all():
            self.boxes, self.cls = self.boxes[keep], self.cls[keep]
            self.ids, self.age = self.ids[keep], self.age[keep]
        return ids
