"""
Download (or copy) ONNX models into <ai_runtime>/models, verified against setup/models.json.

Runs with ANY Python 3.8+ (TD launches it with its own interpreter, so it works before the
runtime is installed). Stdlib only.

  python -I fetch_models.py --source URL_OR_FOLDER --dest models_folder --manifest models.json
                            --names a.onnx,b.onnx [--progress progress.json]

--source  http(s) base URL (file = <source>/<name>, e.g. a GitHub release or
          https://huggingface.co/<user>/<repo>/resolve/main) or a local / network folder.
--progress JSON file rewritten while it runs:
          {"state": "running|done|error", "file", "i", "n", "bytes", "total", "msg"}
Files already present with the manifest size are skipped. New files are written to
<name>.part, checked (size + sha256), then renamed, so a broken download never looks valid.
"""
import os
if os.name != 'nt':                      # launched from TD: drop inherited fds (TD's sockets)
    for _fd in [int(f) for f in os.listdir('/dev/fd')]:
        if _fd > 2:
            try:
                os.close(_fd)
            except OSError:
                pass

import sys
import json
import time
import shutil
import hashlib
import argparse
import urllib.request

CHUNK = 1 << 20


def _ssl_context():
    # macOS python.org/TD builds have no system CA store wired in: use certifi when available
    import ssl
    try:
        import certifi
        return ssl.create_default_context(cafile=certifi.where())
    except ImportError:
        return ssl.create_default_context()


class Progress:
    def __init__(self, path, n):
        self.path, self.n, self.last = path, n, 0.0
        self.state = {'state': 'running', 'file': '', 'i': 0, 'n': n, 'bytes': 0, 'total': 0, 'msg': ''}

    def update(self, force=False, **kw):
        self.state.update(kw)
        now = time.time()
        if not self.path or (not force and now - self.last < 0.25):
            return
        self.last = now
        tmp = self.path + '.tmp'
        with open(tmp, 'w', encoding='utf-8') as f:
            json.dump(self.state, f)
        for _ in range(20):                   # the reader may hold the file for a moment (Windows)
            try:
                os.replace(tmp, self.path)
                return
            except PermissionError:
                time.sleep(0.05)
        print(self.state)


def _open(source, name):
    if source.startswith(('http://', 'https://')):
        url = source.rstrip('/') + '/' + name
        req = urllib.request.Request(url, headers={'User-Agent': 'td-ai-runtime'})
        resp = urllib.request.urlopen(req, timeout=60, context=_ssl_context())
        return resp, int(resp.headers.get('Content-Length') or 0)
    path = os.path.join(source, name)
    return open(path, 'rb'), os.path.getsize(path)


def fetch(source, dest, name, meta, prog):
    final = os.path.join(dest, name)
    want_size = meta.get('size')
    if os.path.isfile(final) and (want_size is None or os.path.getsize(final) == want_size):
        return 'present'
    part = final + '.part'
    h = hashlib.sha256()
    src, total = _open(source, name)
    total = total or want_size or 0
    done = 0
    with src, open(part, 'wb') as out:
        while True:
            b = src.read(CHUNK)
            if not b:
                break
            out.write(b)
            h.update(b)
            done += len(b)
            prog.update(file=name, bytes=done, total=total)
    if want_size is not None and done != want_size:
        os.remove(part)
        raise RuntimeError('%s: got %d bytes, expected %d' % (name, done, want_size))
    if meta.get('sha256') and h.hexdigest() != meta['sha256']:
        os.remove(part)
        raise RuntimeError('%s: sha256 mismatch' % name)
    os.replace(part, final)
    return 'downloaded'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--source', required=True)
    ap.add_argument('--dest', required=True)
    ap.add_argument('--manifest', default='')
    ap.add_argument('--names', required=True)
    ap.add_argument('--progress', default='')
    a = ap.parse_args()

    manifest = {}
    if a.manifest and os.path.isfile(a.manifest):
        with open(a.manifest, encoding='utf-8') as f:
            manifest = json.load(f).get('models', {})
    names = [n for n in a.names.split(',') if n]
    os.makedirs(a.dest, exist_ok=True)
    prog = Progress(a.progress, len(names))
    results = {}
    try:
        for i, name in enumerate(names):
            prog.update(force=True, file=name, i=i + 1, bytes=0, total=manifest.get(name, {}).get('size', 0))
            results[name] = fetch(a.source, a.dest, name, manifest.get(name, {}), prog)
            print(name, results[name], flush=True)
    except Exception as e:                    # report to TD, then fail
        prog.update(force=True, state='error', msg='%s: %s' % (type(e).__name__, e))
        print('error:', e, file=sys.stderr)
        return 1
    got = sum(1 for r in results.values() if r == 'downloaded')
    prog.update(force=True, state='done', msg='%d downloaded, %d already present' % (got, len(names) - got))
    return 0


if __name__ == '__main__':
    sys.exit(main())
