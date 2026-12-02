# Creates the bundled, relocatable Python runtime for the TD AI worker (Windows x64).
#   powershell -ExecutionPolicy Bypass -File setup/setup_win.ps1 [-Dev] [-Force]
# -Dev   also installs requirements-dev.txt (pillow, for tests/fake_td.py --draw)
# -Force wipes runtime/win-x64 and starts over
# Idempotent: re-running only (re)installs missing/mismatched packages.
param([switch]$Dev, [switch]$Force)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'   # Invoke-WebRequest is very slow with the progress bar

$PbsUrl = 'https://github.com/astral-sh/python-build-standalone/releases/download/20241016/cpython-3.12.7+20241016-x86_64-pc-windows-msvc-install_only.tar.gz'

$Root    = Split-Path -Parent $PSScriptRoot            # ai_runtime/
$RtDir   = Join-Path $Root 'runtime\win-x64'
$PyDir   = Join-Path $RtDir 'python'
$PyExe   = Join-Path $PyDir 'python.exe'
$Req     = Join-Path $Root 'requirements-win.txt'
$ReqDev  = Join-Path $Root 'requirements-dev.txt'

if ($Force -and (Test-Path $RtDir)) { Remove-Item -Recurse -Force $RtDir }
New-Item -ItemType Directory -Force $RtDir | Out-Null

if (-not (Test-Path $PyExe)) {
    $tgz = Join-Path $RtDir 'python.tar.gz'
    Write-Host "Downloading $PbsUrl"
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    Invoke-WebRequest -Uri $PbsUrl -OutFile $tgz -UseBasicParsing
    if (Test-Path $PyDir) { Remove-Item -Recurse -Force $PyDir }
    Write-Host "Extracting..."
    # tar.exe ships with Windows 10 1803+; the archive contains a top-level 'python/' folder
    & "$env:SystemRoot\System32\tar.exe" -xzf $tgz -C $RtDir
    if ($LASTEXITCODE -ne 0) { throw "tar failed ($LASTEXITCODE)" }
    Remove-Item -Force $tgz
    if (-not (Test-Path $PyExe)) { throw "python.exe not found after extraction" }
} else {
    Write-Host "Python already present: $PyExe"
}

# Never pick up user site-packages / env from the system
$env:PYTHONNOUSERSITE = '1'
Remove-Item Env:PYTHONPATH -ErrorAction SilentlyContinue
Remove-Item Env:PYTHONHOME -ErrorAction SilentlyContinue

& $PyExe -I -m pip --version | Out-Null
if ($LASTEXITCODE -ne 0) { & $PyExe -I -m ensurepip --upgrade; if ($LASTEXITCODE -ne 0) { throw 'ensurepip failed' } }

$pipArgs = @('-I', '-m', 'pip', 'install', '--disable-pip-version-check', '--no-warn-script-location', '-r', $Req)
if ($Dev) { $pipArgs += @('-r', $ReqDev) }
& $PyExe @pipArgs
if ($LASTEXITCODE -ne 0) { throw "pip install failed ($LASTEXITCODE)" }

& $PyExe -I -c "import sys, numpy, onnxruntime as ort; print('python', sys.version.split()[0], '| numpy', numpy.__version__, '| onnxruntime', ort.__version__, ort.get_available_providers())"
if ($LASTEXITCODE -ne 0) { throw 'runtime self-test failed' }
Write-Host "OK: $PyExe"
