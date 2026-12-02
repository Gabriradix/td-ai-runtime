"""Ultralytics-style letterbox into a preallocated NCHW tensor (numpy only)."""
import numpy as np

PAD = 114.0 / 255.0


class Letterbox:
    def __init__(self, in_w, in_h, dtype=np.float32, pad=PAD):
        self.in_w, self.in_h = in_w, in_h
        self.pad = pad
        self.tensor = np.full((1, 3, in_h, in_w), pad, dtype=dtype)
        self._last = None  # (w, h) of the last image -> padding geometry
        self.r = 1.0
        self.left = self.top = 0
        self.new_w = self.new_h = 0

    def _geometry(self, w, h):
        # same arithmetic as ultralytics.data.augment.LetterBox (center=True, auto=False)
        r = min(self.in_w / w, self.in_h / h)
        new_w, new_h = int(round(w * r)), int(round(h * r))
        dw, dh = (self.in_w - new_w) / 2.0, (self.in_h - new_h) / 2.0
        top, left = int(round(dh - 0.1)), int(round(dw - 0.1))
        self.r, self.new_w, self.new_h, self.top, self.left = r, new_w, new_h, top, left
        self.tensor[...] = self.pad  # reset the borders when the geometry changes
        self._last = (w, h)
        if (new_w, new_h) != (w, h):   # cache separable bilinear resize matrices
            self._ry = _interp_matrix(new_h, h)
            self._rxt = np.ascontiguousarray(_interp_matrix(new_w, w).T)
        else:
            self._ry = self._rxt = None

    def __call__(self, img, flip_y):
        """img: HxWxC float32 0..1 (C>=3, RGB first). flip_y: rows stored bottom-to-top."""
        h, w = img.shape[:2]
        if self._last != (w, h):
            self._geometry(w, h)
        src = img[::-1] if flip_y else img
        chw = src[:, :, :3].transpose(2, 0, 1)
        if self._ry is not None:   # (new_h,h) @ (3,h,w) @ (w,new_w): ~5 ms for 480x270->640x360
            chw = self._ry @ np.ascontiguousarray(chw) @ self._rxt
        dst = self.tensor[0, :, self.top:self.top + self.new_h, self.left:self.left + self.new_w]
        # one strided copy HWC -> CHW (casts to fp16 when the model wants it)
        np.copyto(dst, chw, casting="unsafe")
        return self.tensor

    def to_image(self, boxes_xyxy):
        """Map xyxy boxes from model-input pixels back to sent-image pixels (top-down rows)."""
        b = boxes_xyxy.astype(np.float32, copy=True)
        b[:, [0, 2]] -= self.left
        b[:, [1, 3]] -= self.top
        b /= self.r
        w, h = self._last
        b[:, [0, 2]] = np.clip(b[:, [0, 2]], 0, w)
        b[:, [1, 3]] = np.clip(b[:, [1, 3]], 0, h)
        return b

    @property
    def image_size(self):
        return self._last


def _interp_matrix(n_out, n_in):
    """Dense [n_out, n_in] half-pixel-centre linear interpolation matrix (2 taps per row)."""
    s = (np.arange(n_out, dtype=np.float64) + 0.5) * (n_in / n_out) - 0.5
    s = np.clip(s, 0, n_in - 1)
    i0 = np.floor(s).astype(np.int64)
    i1 = np.minimum(i0 + 1, n_in - 1)
    f = s - i0
    m = np.zeros((n_out, n_in), np.float64)
    rows = np.arange(n_out)
    np.add.at(m, (rows, i0), 1 - f)
    np.add.at(m, (rows, i1), f)
    return m.astype(np.float32)


def resize_bilinear(img, new_w, new_h):
    """Half-pixel-centre bilinear resize of an HxWxC image (cv2.INTER_LINEAR-like, no
    antialiasing). Reference/test helper; the Letterbox uses the cached matrix form."""
    h, w = img.shape[:2]
    ys = (np.arange(new_h, dtype=np.float32) + 0.5) * (h / new_h) - 0.5
    xs = (np.arange(new_w, dtype=np.float32) + 0.5) * (w / new_w) - 0.5
    np.clip(ys, 0, h - 1, out=ys)
    np.clip(xs, 0, w - 1, out=xs)
    y0 = np.floor(ys).astype(np.int32)
    y1 = np.minimum(y0 + 1, h - 1)
    wy = (ys - y0)[:, None, None]
    x0 = np.floor(xs).astype(np.int32)
    x1 = np.minimum(x0 + 1, w - 1)
    wx = (xs - x0)[None, :, None]
    top = img[y0]
    bot = img[y1]
    t = top[:, x0] * (1 - wx) + top[:, x1] * wx
    b = bot[:, x0] * (1 - wx) + bot[:, x1] * wx
    return (t * (1 - wy) + b * wy).astype(np.float32)
