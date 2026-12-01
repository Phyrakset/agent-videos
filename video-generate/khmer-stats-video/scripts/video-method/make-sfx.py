"""Generate the project's royalty-free sound-effect library and music beds.

Every sound is synthesized here from sine waves and seeded noise, so there is no
third-party audio and no licence to track. Output: public/audio/sfx/*.wav
(48 kHz PCM16, the narration format) plus public/audio/sfx/catalog.json with
each file's purpose, recommended gain under speech, duration and SHA-256.

Run from khmer-stats-video:  python scripts/video-method/make-sfx.py
Re-running reproduces identical files (fixed seeds). Add a sound by adding a
function to SOUNDS; never overwrite a file a finished video already used with
different content -- add a new id instead.
"""
import hashlib, json, wave
from pathlib import Path
import numpy as np

SR = 48000
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'audio' / 'sfx'


def t(sec):
    return np.arange(int(sec * SR)) / SR


def env(n, attack, decay_tau):
    """Exponential decay envelope with a linear attack (seconds)."""
    x = np.arange(n) / SR
    a = np.clip(x / max(attack, 1e-4), 0, 1)
    return a * np.exp(-np.maximum(x - attack, 0) / decay_tau)


def band_noise(n, lo, hi, seed):
    """White noise band-limited in the frequency domain (fast, no scipy)."""
    rng = np.random.default_rng(seed)
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(spec, n)
    return y / (np.max(np.abs(y)) + 1e-9)


def sweep_noise(n, f0, f1, width, seed):
    """Noise whose pass band slides f0 -> f1 (whoosh). Built from 24 overlapping bands."""
    out = np.zeros(n)
    k = 24
    win = np.hanning(2 * (n // k) + 2)
    for i in range(k):
        c = f0 * (f1 / f0) ** (i / (k - 1))
        seg = band_noise(n, max(20, c - width), c + width, seed + i)
        s = i * (n // k) - n // k
        w = np.zeros(n)
        a, b = max(0, s), min(n, s + len(win))
        w[a:b] = win[a - s:b - s]
        out += seg * w
    return out


def tone(freq, sec, partials=((1, 1.0),), phase=0.0):
    x = t(sec)
    return sum(amp * np.sin(2 * np.pi * freq * m * x + phase) for m, amp in partials)


def chirp(f0, f1, sec):
    x = t(sec)
    f = f0 * (f1 / f0) ** (x / sec)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def place(dst, src, at_sec):
    i = int(at_sec * SR)
    j = min(len(dst), i + len(src))
    dst[i:j] += src[:j - i]
    return dst


# ---------------------------------------------------------------- one-shots
def click():            # mouse button: press transient + lighter release
    y = np.zeros(int(0.12 * SR))
    for at, g, seed in ((0.0, 1.0, 1), (0.055, 0.45, 2)):
        n = int(0.018 * SR)
        hit = band_noise(n, 1800, 9000, seed) * env(n, 0.0005, 0.003) + 0.5 * tone(3200, n / SR) * env(n, 0.0003, 0.002)
        place(y, g * hit, at)
    return y


def click_soft():
    return 0.6 * band_noise(int(0.05 * SR), 1200, 6000, 3) * env(int(0.05 * SR), 0.0008, 0.004)


def double_click():
    y = np.zeros(int(0.3 * SR))
    place(y, click(), 0.0)
    return place(y, click(), 0.13)


def key():              # single keyboard key
    n = int(0.06 * SR)
    return band_noise(n, 900, 7000, 11) * env(n, 0.0005, 0.006) + 0.3 * tone(180, n / SR) * env(n, 0.001, 0.01)


def typing():           # ~2.4 s of irregular keystrokes (seeded)
    rng = np.random.default_rng(42)
    y = np.zeros(int(2.4 * SR))
    at = 0.02
    while at < 2.3:
        n = int(0.05 * SR)
        k = band_noise(n, 800 + rng.integers(0, 600), 7000, int(rng.integers(0, 10_000))) * env(n, 0.0004, 0.005)
        place(y, k * rng.uniform(0.5, 1.0), at)
        at += rng.uniform(0.07, 0.19) + (0.25 if rng.random() < 0.08 else 0)
    return y


def pop():              # bubbly pitch drop for checklist / badge pops
    n = int(0.14 * SR)
    return chirp(950, 260, n / SR) * env(n, 0.002, 0.035)


def tick():             # countdown / think-timer tick
    n = int(0.03 * SR)
    return (tone(1700, n / SR) + 0.4 * tone(3400, n / SR)) * env(n, 0.0005, 0.005)


def whoosh():           # zoom / transition
    n = int(0.7 * SR)
    y = sweep_noise(n, 300, 3500, 400, 21)
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return y * e


def whoosh_short():
    n = int(0.32 * SR)
    y = sweep_noise(n, 600, 5000, 600, 31)
    return y * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5


def swipe():            # card slide-in / b-roll overlay
    n = int(0.22 * SR)
    y = sweep_noise(n, 2500, 7000, 900, 41)
    return 0.8 * y * np.sin(np.pi * np.linspace(0, 1, n))


def riser():            # 1.6 s build into a title or reveal
    n = int(1.6 * SR)
    x = np.linspace(0, 1, n)
    y = 0.6 * sweep_noise(n, 400, 6000, 700, 51) + 0.5 * chirp(180, 900, n / SR)
    return y * x ** 2.2 * (1 - np.clip((x - 0.97) / 0.03, 0, 1))


def impact():           # soft cinematic hit for title / key result
    n = int(1.1 * SR)
    body = chirp(110, 42, n / SR) * env(n, 0.002, 0.28)
    thump = band_noise(n, 40, 900, 61) * env(n, 0.001, 0.05)
    return body + 0.5 * thump


def ding():             # correct answer / success
    y = np.zeros(int(1.2 * SR))
    for at, f in ((0.0, 1318.5), (0.09, 1975.5)):   # E6, B6
        n = int(1.1 * SR)
        place(y, tone(f, n / SR, ((1, 1), (2, .25), (3, .08))) * env(n, 0.003, 0.32), at)
    return y


def chime_reveal():     # C-E-G arpeggio for an answer or summary reveal
    y = np.zeros(int(1.4 * SR))
    for i, f in enumerate((1046.5, 1318.5, 1568.0)):
        n = int(1.0 * SR)
        place(y, tone(f, n / SR, ((1, 1), (2, .2))) * env(n, 0.004, 0.3), i * 0.11)
    return y


def error_soft():       # gentle "wrong" for a quiz option
    y = np.zeros(int(0.5 * SR))
    for at, f in ((0.0, 330), (0.16, 262)):
        n = int(0.3 * SR)
        place(y, tone(f, n / SR, ((1, 1), (3, .3), (5, .12))) * env(n, 0.004, 0.09), at)
    return y


def notification():     # phone / chat message arrives
    y = np.zeros(int(0.8 * SR))
    for at, f in ((0.0, 1567.98), (0.12, 2093.0)):
        n = int(0.6 * SR)
        place(y, tone(f, n / SR, ((1, 1), (2, .15))) * env(n, 0.002, 0.12), at)
    return y


def shutter():          # screenshot / photo appears
    y = np.zeros(int(0.35 * SR))
    for at, seed in ((0.0, 71), (0.09, 72)):
        n = int(0.06 * SR)
        place(y, band_noise(n, 1500, 10000, seed) * env(n, 0.0005, 0.012), at)
    return y


def paper():            # paper cutout / page flip rustle
    n = int(0.5 * SR)
    rng = np.random.default_rng(81)
    am = np.repeat(rng.uniform(0.2, 1, n // 480 + 1), 480)[:n]
    return band_noise(n, 1500, 9000, 82) * am * np.sin(np.pi * np.linspace(0, 1, n))


def shimmer():          # liquid glass / sparkle highlight
    n = int(0.9 * SR)
    rng = np.random.default_rng(91)
    y = sum(tone(f, n / SR) * rng.uniform(.3, 1) for f in (2637, 3136, 3520, 4186, 4699))
    return y * env(n, 0.05, 0.25) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t(n / SR)))


# ---------------------------------------------------------------- music beds (stereo, seamless loop)
def _pad(chords, bar_sec, bars, detune, brightness, pulse_bpm=None, seed=0):
    total = bar_sec * bars
    n = int(total * SR)
    L = np.zeros(n); R = np.zeros(n)
    x = t(total)
    rng = np.random.default_rng(seed)
    for b in range(bars):
        notes = chords[b % len(chords)]
        s, e = int(b * bar_sec * SR), int((b + 1) * bar_sec * SR)
        seg = x[:e - s]
        fade = np.minimum(1, np.minimum(seg / 0.6, (bar_sec - seg) / 0.6)) ** 1.5
        for f in notes:
            for m in range(1, 7):
                amp = (brightness ** (m - 1)) / m
                ph = rng.uniform(0, 2 * np.pi)
                L[s:e] += amp * np.sin(2 * np.pi * f * m * (1 - detune) * seg + ph) * fade
                R[s:e] += amp * np.sin(2 * np.pi * f * m * (1 + detune) * seg + ph) * fade
    if pulse_bpm:   # soft plucked arpeggio on top
        step = 60 / pulse_bpm / 2
        k = 0
        while k * step < total - 1e-6:
            b = int(k * step // bar_sec)
            notes = chords[b % len(chords)]
            f = notes[k % len(notes)] * 2
            m = int(0.5 * SR)
            p = tone(f, m / SR, ((1, 1), (2, .3), (3, .1))) * env(m, 0.003, 0.12) * 0.35
            pan = 0.5 + 0.3 * np.sin(k)
            idx = (int(k * step * SR) + np.arange(m)) % n     # wrap tail -> seamless loop
            np.add.at(L, idx, p * (1 - pan)); np.add.at(R, idx, p * pan)
            k += 1
    return np.stack([L, R], 1)


def bed_calm():         # Am - F - C - G, 72 BPM feel, 8 bars x 4 s = 32 s loop
    Am, F, C, G = (220, 261.63, 329.63), (174.61, 220, 261.63), (130.81, 196, 261.63), (196, 246.94, 293.66)
    return _pad([Am, F, C, G], 4.0, 8, 0.0025, 0.45, seed=101)


def bed_tech():         # Dm - Bb - F - C with a 96 BPM pluck, 8 bars x 2.5 s = 20 s loop
    Dm, Bb, F, C = (146.83, 174.61, 220), (116.54, 146.83, 174.61), (174.61, 220, 261.63), (130.81, 164.81, 196)
    return _pad([Dm, Bb, F, C], 2.5, 8, 0.003, 0.35, pulse_bpm=96, seed=202)


# id: (function, purpose, recommended gain dB relative to file level when speech plays, kind)
SOUNDS = {
    'click':         (click,         'Mouse click: simulated cursor press, button, option select', -10, 'ui'),
    'click-soft':    (click_soft,    'Light UI tap: small toggles, hover, secondary press', -12, 'ui'),
    'double-click':  (double_click,  'Double click: opening a file or app in a simulated desktop', -10, 'ui'),
    'key':           (key,           'Single keystroke: one character, Enter on a prompt', -14, 'ui'),
    'typing':        (typing,        '2.4 s typing bed: prompt or code being typed on screen', -16, 'ui'),
    'pop':           (pop,           'Checklist row, badge, bubble or token pop-in', -12, 'ui'),
    'tick':          (tick,          'Think-pause countdown, one per second', -16, 'ui'),
    'whoosh':        (whoosh,        'Snap zoom, zoom portal, zoom-through cut, scene transition', -16, 'transition'),
    'whoosh-short':  (whoosh_short,  'Quick card fly-in, orbit start, small transition', -16, 'transition'),
    'swipe':         (swipe,         'Panel slide, b-roll overlay, frame escape', -16, 'transition'),
    'riser':         (riser,         '1.6 s build that ENDS on a title hit or big reveal', -18, 'cinematic'),
    'impact':        (impact,        'Soft hit on title, magazine cover, key number reveal', -14, 'cinematic'),
    'ding':          (ding,          'Correct answer, success, completed step', -12, 'feedback'),
    'chime-reveal':  (chime_reveal,  'Answer reveal, recap, final checklist complete', -13, 'feedback'),
    'error-soft':    (error_soft,    'Wrong quiz option, common mistake shown', -14, 'feedback'),
    'notification':  (notification,  'Phone mockup message, chat takeover bubble', -12, 'feedback'),
    'shutter':       (shutter,       'Screenshot or real photo appears', -14, 'ui'),
    'paper':         (paper,         'Paper cutout, page flip, document stack', -14, 'transition'),
    'shimmer':       (shimmer,       'Liquid glass, sparkle highlight on a key term', -18, 'cinematic'),
    'bed-calm':      (bed_calm,      'Music bed, calm lesson pad (32 s seamless loop). MusicBed plays it at -18 dB in holds, -26 dB under speech', -26, 'music'),
    'bed-tech':      (bed_tech,      'Music bed, light tech pulse for product / AI tools (20 s loop). Use MusicBed baseDb -19, duckDb -27', -27, 'music'),
}


def write(path, y):
    y = np.asarray(y, dtype=np.float64)
    if y.ndim == 1:                                   # 4 ms in/out ramps: no clicks at file edges
        r = int(0.004 * SR); ramp = np.linspace(0, 1, r)
        y[:r] *= ramp; y[-r:] *= ramp[::-1]
    peak = np.max(np.abs(y)) + 1e-12
    target = 10 ** (-3 / 20) if y.ndim == 1 else 10 ** (-6 / 20)   # one-shots -3 dBFS, beds -6 dBFS peak
    y = np.clip(np.round(y / peak * target * 32767), -32768, 32767).astype(np.int16)
    ch = 1 if y.ndim == 1 else y.shape[1]
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
    return len(y) / SR, ch


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    cat = {'generator': 'scripts/video-method/make-sfx.py', 'licence': 'Procedurally synthesized in this project; no third-party audio. Free to use in any video.',
           'sampleRate': SR, 'gainNote': 'gainDb is the recommended Remotion volume (dB) when the sound plays under -20 dBFS RMS narration. volume = 10 ** (gainDb / 20).',
           'sounds': {}}
    for sid, (fn, purpose, gain, kind) in SOUNDS.items():
        p = OUT / f'{sid}.wav'
        dur, ch = write(p, fn())
        cat['sounds'][sid] = dict(file=f'audio/sfx/{sid}.wav', kind=kind, purpose=purpose, gainDb=gain,
                                  seconds=round(dur, 3), channels=ch, sha256=hashlib.sha256(p.read_bytes()).hexdigest())
        print(f'{sid:13s} {dur:6.2f}s  {gain:>4} dB  {purpose}')
    (OUT / 'catalog.json').write_text(json.dumps(cat, indent=1), encoding='utf-8')
    print('wrote', OUT / 'catalog.json')


if __name__ == '__main__':
    main()
