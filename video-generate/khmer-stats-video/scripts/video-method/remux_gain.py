"""Loudness fix after `vp.py qa` warns (VIDEO-METHOD §7: apply suggestedMuxGainDb as -af volume=XdB in the single mux, re-run).
Archives the old final/preview/audio-qa (never deletes), re-muxes from the same video-only.mp4 + mix.wav, re-verifies with
export-lesson.ps1 -VerifyExisting (sync, effects, validation) and re-runs vp.py qa.

  python scripts/video-method/remux_gain.py <slug> [--gain 2.9]     (default: suggestedMuxGainDb from <slug>-audio-qa.json)
Refuses when the gain would push the true peak above -1.0 dBTP.
"""
import argparse, datetime, json, os, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]
sys.path.insert(0, str(HERE))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('slug'); ap.add_argument('--gain', type=float)
    a = ap.parse_args()
    out = PROJECT / 'out' / a.slug
    qa = json.loads((out / f'{a.slug}-audio-qa.json').read_text(encoding='utf-8'))
    gain = a.gain if a.gain is not None else qa.get('loudness', {}).get('suggestedMuxGainDb')
    peak = qa.get('loudness', {}).get('truePeakDbtp')
    if not gain:
        sys.exit('no gain suggested; nothing to do')
    if peak is not None and peak + gain > -1.0:
        sys.exit(f'gain {gain} dB would push the true peak to {peak + gain:.2f} dBTP (> -1.0); fix the mix instead')
    arch = PROJECT / '_archive' / f'{datetime.date.today()}-{a.slug}-pre-loudness-fix'
    arch.mkdir(parents=True, exist_ok=True)
    for n in (f'{a.slug}-final.mp4', f'{a.slug}-preview.mp4', f'{a.slug}-audio-qa.json'):
        if (out / n).exists():
            shutil.move(str(out / n), str(arch / n))
    lufs = qa.get('loudness', {}).get('integratedLufs')
    (arch / 'MANIFEST.txt').write_text(f'Moved here {datetime.datetime.now():%Y-%m-%d %H:%M} by remux_gain.py: export measured {lufs} LUFS '
                                       f'(gate -20..-13). Re-muxed with volume={gain}dB from the same video-only.mp4 + mix.wav.\n', encoding='utf-8')
    ff = str(PROJECT / 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe')
    final, prev = out / f'{a.slug}-final.mp4', out / f'{a.slug}-preview.mp4'
    color = ['-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
    subprocess.run([ff, '-y', '-v', 'error', '-r', '30', '-i', str(out / 'video-only.mp4'), '-i', str(out / 'mix.wav'), '-map', '0:v', '-map', '1:a',
                    '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-r', '30', '-fps_mode', 'cfr',
                    '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', *color, '-af', f'volume={gain}dB', '-c:a', 'aac', '-b:a', '192k',
                    '-ar', '48000', '-movflags', '+faststart', str(final)], check=True)
    subprocess.run([ff, '-y', '-v', 'error', '-i', str(final), '-vf', 'scale=540:960', '-c:v', 'libx264', '-preset', 'fast', '-crf', '24',
                    *color, '-c:a', 'copy', '-movflags', '+faststart', str(prev)], check=True)
    import vp  # noqa: E402
    comp = vp.comp_of(a.slug)
    subprocess.run([vp.find_pwsh(), '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', str(HERE / 'export-lesson.ps1'),
                    '-Lesson', a.slug, '-Composition', comp, '-VerifyExisting'], cwd=PROJECT, check=True)
    env = dict(os.environ, VP_AGENT=os.environ.get('VP_AGENT', 'claude-code'))
    rc = subprocess.run([sys.executable, str(HERE / 'vp.py'), 'qa', a.slug], cwd=PROJECT, env=env).returncode
    new = json.loads((out / f'{a.slug}-audio-qa.json').read_text(encoding='utf-8')).get('loudness', {})
    print(f'{a.slug}: re-muxed +{gain} dB → {new.get("integratedLufs")} LUFS / {new.get("truePeakDbtp")} dBTP · qa exit {rc}')
    sys.exit(rc)


if __name__ == '__main__':
    main()
