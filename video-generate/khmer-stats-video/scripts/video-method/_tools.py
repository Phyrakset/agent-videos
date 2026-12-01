"""Shared tool locator for the video-method scripts (FFmpeg, FFprobe, project paths).

Two FFmpeg builds exist on this laptop:
  * FULL build 9.1 (Gyan, installed 2026-11-22 with `winget install Gyan.FFmpeg --scope user`):
    on PATH in new shells; every filter (overlay, xfade, drawtext, tile, select, afade,
    sidechaincompress, ebur128, subtitles). Preferred.
  * Remotion's MINIMAL build: node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe.
    Enough for the final mux (libx264, aac, scale, format, loudnorm, volume, amix, adelay),
    but NO overlay/xfade/drawtext/tile/select/fps/afade/sidechaincompress.
Resolution order: $FFMPEG / $FFPROBE -> PATH -> WinGet package folder -> Remotion bundled.
"""
import glob, os, shutil, subprocess, sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]          # .../khmer-stats-video
BUNDLED = PROJECT / 'node_modules' / '@remotion'
WINGET = Path(os.environ.get('LOCALAPPDATA', '')) / 'Microsoft' / 'WinGet' / 'Packages'


def _find(name: str, env: str) -> str:
    if os.environ.get(env) and Path(os.environ[env]).exists():
        return os.environ[env]
    exe = name + ('.exe' if os.name == 'nt' else '')
    p = shutil.which(name)
    if p and 'remotion' not in p.lower():
        return p
    hits = sorted(glob.glob(str(WINGET / 'Gyan.FFmpeg*' / '*' / 'bin' / exe)))
    if hits:
        return hits[-1]
    for sub in ('compositor-win32-x64-msvc', 'compositor-linux-x64-gnu', 'compositor-darwin-arm64', 'compositor-darwin-x64'):
        b = BUNDLED / sub / exe
        if b.exists():
            return str(b)
    sys.exit(f'{name} not found. Install: winget install Gyan.FFmpeg --scope user  (or set ${env}).')


def ffmpeg() -> str:
    return _find('ffmpeg', 'FFMPEG')


def ffprobe() -> str:
    return _find('ffprobe', 'FFPROBE')


def is_full(path: str | None = None) -> bool:
    out = subprocess.run([path or ffmpeg(), '-hide_banner', '-filters'], capture_output=True, text=True, errors='replace').stdout
    return all(f' {f} ' in out for f in ('overlay', 'xfade', 'drawtext', 'sidechaincompress'))


def run(args, **kw):
    return subprocess.run(args, check=True, capture_output=True, text=True, encoding='utf-8', errors='replace', **kw)


if __name__ == '__main__':
    f = ffmpeg()
    print('ffmpeg ', f, '(full build)' if is_full(f) else '(MINIMAL build: no overlay/xfade/drawtext)')
    print('ffprobe', ffprobe())
