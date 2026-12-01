"""Audio quality gate for a finished video: loudness, voice clarity, music bed and SFX.

    python scripts/video-method/audio_qa.py out/<slug>/<slug>-final.mp4 \
        public/audio/<slug>/narration.wav src/videos/<slug>/timeline.json \
        [--cues src/videos/<slug>/sfx-cues.json] [--json out/<slug>/<slug>-audio-qa.json]

Checks (fail = must fix before delivery, warn = mention in the delivery report):
  1. Voiceover present: the narration correlates with the final mix (fail if r < 0.6).
  2. Loudness (FFmpeg loudnorm measurement): integrated -20..-13 LUFS warn outside,
     true peak <= -1.0 dBTP (fail above 0). Prints suggestedMuxGainDb: a static
     gain toward -16 LUFS that keeps true peak <= -1.5 dBTP.
  3. Voice over background: the mix minus the fitted narration = music + SFX.
     Median speech-to-background over say spans >= 15 dB (fail < 12).
  4. Music/ambience present during holds (warn if the background is below -55 dBFS,
     i.e. silent holds feel unfinished).
  5. Each SFX cue is audible: background energy in the 100 ms after the cue is
     >= 3 dB above the 300 ms before it (warn per missing cue).
Run sync.py first; this script assumes the audio is in sync (it still searches +-10 ms).
"""
import argparse, json, math, re, subprocess, sys, tempfile, wave
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _tools import ffmpeg  # noqa: E402

SR = 48000


def decode(path, tmp):
    out = Path(tmp) / 'mix.wav'
    subprocess.run([ffmpeg(), '-v', 'error', '-y', '-i', str(path), '-vn', '-ac', '1', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out)], check=True)
    return read(out)


def read(p):
    w = wave.open(str(p))
    a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    if w.getnchannels() > 1:
        a = a.reshape(-1, w.getnchannels()).mean(1)
    assert w.getframerate() == SR, f'{p}: expected {SR} Hz'
    return a


def loudness(path):
    r = subprocess.run([ffmpeg(), '-hide_banner', '-nostats', '-i', str(path), '-vn', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace')
    m = re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr, re.S)
    j = json.loads(m.group(0))
    return float(j['input_i']), float(j['input_tp']), float(j['input_lra'])


def dbfs(x):
    return 20 * math.log10(math.sqrt(np.mean(x ** 2)) + 1e-12)


for _s in (sys.stdout, sys.stderr):          # Khmer / accented names on the Windows console
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video'); ap.add_argument('narration'); ap.add_argument('timeline')
    ap.add_argument('--cues'); ap.add_argument('--json')
    a = ap.parse_args()
    tl = json.loads(Path(a.timeline).read_text(encoding='utf-8'))
    fps = tl.get('fps', 30); spf = SR / fps
    res = {'fail': [], 'warn': []}

    with tempfile.TemporaryDirectory() as tmp:
        mix = decode(a.video, tmp)
    nar = read(a.narration)
    n = min(len(mix), len(nar)); mix, nar = mix[:n], nar[:n]

    # lag search +-10 ms on the first 30 s
    seg = slice(0, min(n, 30 * SR)); L = 480
    xc = [np.dot(mix[seg][L + k:len(mix[seg]) - L + k], nar[seg][L:len(nar[seg]) - L]) for k in range(-L, L + 1)]
    lag = int(np.argmax(xc)) - L
    nar_s = np.roll(nar, lag)
    g = float(np.dot(mix, nar_s) / (np.dot(nar_s, nar_s) + 1e-12))
    bg = mix - g * nar_s
    r = float(np.corrcoef(mix, nar_s)[0, 1])
    res['voice'] = dict(correlation=round(r, 3), lagMs=round(lag / SR * 1000, 2), narrationGainInMix=round(g, 3))
    if r < 0.6:
        res['fail'].append(f'voiceover weak or missing in mix (r={r:.2f})')

    i_lufs, tp, lra = loudness(a.video)
    # static gain that reaches -16 LUFS without pushing true peak above -1.5 dBTP (apply as volume=XdB in the single AAC mux)
    res['loudness'] = dict(integratedLufs=i_lufs, truePeakDbtp=tp, lra=lra,
                           suggestedMuxGainDb=round(min(-16 - i_lufs, -1.5 - tp), 1))
    if tp > 0:
        res['fail'].append(f'true peak {tp} dBTP clips')
    elif tp > -1.0:
        res['warn'].append(f'true peak {tp} dBTP above -1.0')
    if not -20 <= i_lufs <= -13:
        res['warn'].append(f'integrated loudness {i_lufs} LUFS outside -20..-13')

    ratios, holds = [], []
    for it in tl['items']:
        s = int(it['startFrame'] * spf)
        if it['kind'] == 'say':
            e = int((it['startFrame'] + it.get('speechFrames', it['durationFrames'])) * spf)
            if e - s > SR // 2:
                ratios.append(dbfs(g * nar_s[s:e]) - dbfs(bg[s:e]))
        else:
            e = int((it['startFrame'] + it['durationFrames']) * spf)
            holds.append(dbfs(bg[s:e]))
    med = float(np.median(ratios)) if ratios else float('nan')
    res['speechToBackgroundDb'] = dict(median=round(med, 1), min=round(min(ratios), 1) if ratios else None, spans=len(ratios))
    if med < 12:
        res['fail'].append(f'music/SFX too loud under voice (median {med:.1f} dB, need >= 15)')
    elif med < 15:
        res['warn'].append(f'speech-to-background {med:.1f} dB (target >= 15)')
    bg_all = dbfs(bg)
    res['background'] = dict(overallDbfs=round(bg_all, 1), holdsMedianDbfs=round(float(np.median(holds)), 1) if holds else None)
    if bg_all < -55:
        res['warn'].append('no audible music bed or ambience (background below -55 dBFS)')

    if a.cues:
        cues = json.loads(Path(a.cues).read_text(encoding='utf-8'))['cues']
        missing = []
        for c in cues:
            s = int(c['frame'] * spf)
            pre, post = bg[max(0, s - int(.3 * SR)):s], bg[s:s + int(.1 * SR)]
            if len(pre) and len(post) and dbfs(post) - dbfs(pre) < 3:
                missing.append(f"f{c['frame']} {c['sfx']}")
        res['sfx'] = dict(cues=len(cues), audible=len(cues) - len(missing), notDetected=missing)
        if missing:
            res['warn'].append(f'{len(missing)} SFX cue(s) not clearly audible: listen and fix or remove')
    else:
        res['warn'].append('no --cues file given: SFX presence not checked')

    res['status'] = 'FAIL' if res['fail'] else ('PASS with warnings' if res['warn'] else 'PASS')
    txt = json.dumps(res, ensure_ascii=False, indent=1)
    print(txt)
    if a.json:
        Path(a.json).write_text(txt, encoding='utf-8')
    sys.exit(1 if res['fail'] else 0)


if __name__ == '__main__':
    main()
