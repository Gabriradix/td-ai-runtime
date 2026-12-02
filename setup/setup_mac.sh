#!/usr/bin/env bash
# Creates the bundled, relocatable Python runtime for the TD AI worker (macOS Apple Silicon).
#   bash setup/setup_mac.sh [--dev] [--force]
# --dev   also installs requirements-dev.txt (pillow, for tests/fake_td.py --draw)
# --force wipes runtime/mac-arm64 and starts over
# Idempotent: re-running only (re)installs missing/mismatched packages.
# UNTESTED on real hardware (written on Windows) - see README.
set -euo pipefail

PBS_URL='https://github.com/astral-sh/python-build-standalone/releases/download/20241016/cpython-3.12.7+20241016-aarch64-apple-darwin-install_only.tar.gz'

DEV=0; FORCE=0
for a in "$@"; do
  case "$a" in
    --dev) DEV=1 ;;
    --force) FORCE=1 ;;
    *) echo "unknown option $a" >&2; exit 2 ;;
  esac
done

if [ "$(uname -s)" != "Darwin" ] || [ "$(uname -m)" != "arm64" ]; then
  echo "This script is for macOS on Apple Silicon (arm64). Got $(uname -s) $(uname -m)." >&2
  exit 1
fi

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"   # ai_runtime/
RT_DIR="$ROOT/runtime/mac-arm64"
PY_DIR="$RT_DIR/python"
PY="$PY_DIR/bin/python3"

if [ "$FORCE" = 1 ]; then rm -rf "$RT_DIR"; fi
mkdir -p "$RT_DIR"

if [ ! -x "$PY" ]; then
  TGZ="$RT_DIR/python.tar.gz"
  echo "Downloading $PBS_URL"
  curl -L --fail --retry 3 -o "$TGZ" "$PBS_URL"
  rm -rf "$PY_DIR"
  echo "Extracting..."
  tar -xzf "$TGZ" -C "$RT_DIR"          # archive contains a top-level python/ folder
  rm -f "$TGZ"
  [ -x "$PY" ] || { echo "python3 not found after extraction" >&2; exit 1; }
else
  echo "Python already present: $PY"
fi

# Gatekeeper: downloaded binaries carry the quarantine attribute -> strip it (no-op if absent)
xattr -dr com.apple.quarantine "$RT_DIR" 2>/dev/null || true

export PYTHONNOUSERSITE=1
unset PYTHONPATH PYTHONHOME || true

"$PY" -I -m pip --version >/dev/null 2>&1 || "$PY" -I -m ensurepip --upgrade

REQS=(-r "$ROOT/requirements-mac.txt")
if [ "$DEV" = 1 ]; then REQS+=(-r "$ROOT/requirements-dev.txt"); fi
"$PY" -I -m pip install --disable-pip-version-check --no-warn-script-location "${REQS[@]}"

# pip-installed native libs (onnxruntime .so/.dylib) are new files: strip quarantine again
xattr -dr com.apple.quarantine "$RT_DIR" 2>/dev/null || true

"$PY" -I -c "import sys, numpy, onnxruntime as ort; print('python', sys.version.split()[0], '| numpy', numpy.__version__, '| onnxruntime', ort.__version__, ort.get_available_providers())"
"$PY" -I -c "import onnxruntime as ort, sys; sys.exit(0 if 'CoreMLExecutionProvider' in ort.get_available_providers() else 3)" \
  || echo "WARNING: CoreMLExecutionProvider not available; the worker will fall back to CPU" >&2
echo "OK: $PY"
