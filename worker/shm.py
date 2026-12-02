"""Shared-memory block (protocol v1) - attach side used by the worker (and the test harness).

Layout (little-endian), see PROTOCOL.md:
  0 u32 magic | 4 u32 version | 8 u32 width | 12 u32 height | 16 u32 channels | 20 u32 dtype
  24 u64 frame_seq | 32 u64 consumed_seq | 40 f64 td_heartbeat | 48 u32 flip_y | 52 u32 shutdown
  56 u64 reserved | 64 f32[] payload
"""
import os
import sys
from multiprocessing import shared_memory

import numpy as np

MAGIC = 0x49414454  # "TDAI"
VERSION = 1
HEADER_SIZE = 64
DTYPE_F32 = 1


def block_size(max_w, max_h, channels=4):
    return HEADER_SIZE + max_w * max_h * channels * 4


def _untrack(name):
    """POSIX + Python < 3.13: attaching registers the block with resource_tracker, which
    would shm_unlink() it when this process exits. The block belongs to TD: unregister."""
    if os.name != "posix":
        return
    try:
        from multiprocessing import resource_tracker
        resource_tracker.unregister(name, "shared_memory")
    except Exception:
        pass


def attach(name):
    """Attach to an existing block without ever taking ownership (never unlinks)."""
    if sys.version_info >= (3, 13):
        return shared_memory.SharedMemory(name=name, create=False, track=False)
    shm = shared_memory.SharedMemory(name=name, create=False)
    _untrack(shm._name)  # _name carries the leading '/' on POSIX, as registered
    return shm


class Header:
    """Typed numpy views over the 64-byte header."""

    def __init__(self, buf):
        self.u32 = np.ndarray((16,), dtype="<u4", buffer=buf, offset=0)
        self.u64 = np.ndarray((8,), dtype="<u8", buffer=buf, offset=0)
        self.f64 = np.ndarray((8,), dtype="<f8", buffer=buf, offset=0)

    # u32 idx: magic 0, version 1, width 2, height 3, channels 4, dtype 5, flip_y 12, shutdown 13
    # u64 idx: frame_seq 3, consumed_seq 4 ; f64 idx: heartbeat 5
    magic = property(lambda s: int(s.u32[0]))
    version = property(lambda s: int(s.u32[1]))
    width = property(lambda s: int(s.u32[2]))
    height = property(lambda s: int(s.u32[3]))
    channels = property(lambda s: int(s.u32[4]))
    dtype = property(lambda s: int(s.u32[5]))
    frame_seq = property(lambda s: int(s.u64[3]))
    heartbeat = property(lambda s: float(s.f64[5]))
    flip_y = property(lambda s: int(s.u32[12]))
    shutdown = property(lambda s: int(s.u32[13]))

    @property
    def consumed_seq(self):
        return int(self.u64[4])

    @consumed_seq.setter
    def consumed_seq(self, v):
        self.u64[4] = v

    def release(self):
        """Drop the views (required before SharedMemory.close(), else BufferError)."""
        self.u32 = self.u64 = self.f64 = None


def block_exists(name):
    """Best-effort check that the named block still exists (POSIX: TD may have unlinked it).
    On Windows a mapping lives as long as any handle is open (ours included), so TD's death
    is detected through the heartbeat instead: always True there."""
    if os.name != "posix":
        return True
    try:
        import _posixshmem
        fd = _posixshmem.shm_open("/" + name.lstrip("/"), os.O_RDONLY, mode=0o600)
        os.close(fd)
        return True
    except FileNotFoundError:
        return False
    except Exception:
        return True
