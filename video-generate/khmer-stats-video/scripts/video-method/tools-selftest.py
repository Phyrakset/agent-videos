"""Prove every recipe in references/tool-playbook.md works on THIS machine.

    python scripts/video-method/tools-selftest.py            # all
    python scripts/video-method/tools-selftest.py ffmpeg     # one family: ffmpeg | playwright | node

Outputs go to build/tools-selftest/ (safe to delete). Each recipe prints PASS/FAIL.
Finally it writes build/tools-selftest/_sheet.png, a contact sheet of the visual
results. LOOK at it (Khmer shaping, layout) before trusting a recipe in a video.
An agent that invents a new recipe should add it here, run it, and then document it.
"""
import json, subprocess, sys, time, traceback, wave
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _tools import ffmpeg, ffprobe, is_full, PROJECT  # noqa: E402

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding='utf-8')
    except Exception:
        pass

OUT = PROJECT / 'build' / 'tools-selftest'
OUT.mkdir(parents=True, exist_ok=True)
FF, FP = ffmpeg(), ffprobe()
KH_FONT = 'C:/Windows/Fonts/KhmerUI.ttf'
KH_TEXT = 'ម៉ូដែលភាសាធំ Large Language Model'
LATIN_FONT = 'C:/Windows/Fonts/arial.ttf'   # drawtext ALWAYS needs fontfile= on Windows (no fontconfig -> crash)


def _audible(p):                             # draft timelines contain SILENT narration.wav: skip those
    try:
        with wave.open(str(p)) as w:
            w.setpos(min(w.getnframes() // 4, w.getframerate() * 5))
            a = np.frombuffer(w.readframes(w.getframerate() * 10), np.int16).astype(float)
        return a.size and 20 * np.log10(np.sqrt((a ** 2).mean()) / 32768 + 1e-12) > -45
    except Exception:
        return False


_SRC = next((p for root in ('out', 'public/audio') for p in sorted((PROJECT / root).rglob('narration.wav')) if _audible(p)), None)
VOICE = OUT / 'voice.wav'                    # 12 s of the user's authorized narration, test input only
BED = PROJECT / 'public' / 'audio' / 'sfx' / 'bed-calm.wav'
results, sheet = [], []
if _SRC:
    subprocess.run([FF, '-v', 'error', '-y', '-ss', '2', '-t', '12', '-i', str(_SRC), '-ac', '1', '-ar', '48000', str(VOICE)], check=True)
    print('voice test input:', _SRC)
else:
    sys.exit('no AUDIBLE narration.wav under out/ or public/audio: audio recipes need one')


def ff(*args):
    subprocess.run([FF, '-hide_banner', '-v', 'error', '-y', *map(str, args)], check=True, cwd=OUT)


def ff_stderr(*args):
    return subprocess.run([FF, '-hide_banner', '-nostats', *map(str, args)], capture_output=True, text=True, errors='replace', cwd=OUT).stderr


def probe(f):
    j = subprocess.run([FP, '-v', 'error', '-show_entries', 'stream=codec_type,width,height,nb_frames,duration', '-of', 'json', str(OUT / f)],
                       capture_output=True, text=True).stdout
    return json.loads(j)['streams']


def recipe(family, name, visual=None):
    def deco(fn):
        fn._meta = (family, name, visual)
        return fn
    return deco


def esc(p):  # path inside an ffmpeg filter argument
    return str(p).replace('\\', '/').replace(':', '\\:')


# ------------------------------------------------------------------ FFmpeg (full build)
@recipe('ffmpeg', 'Ken Burns push on a still (zoompan)', 'kenburns.png')
def f_kenburns():
    ff('-f', 'lavfi', '-i', 'testsrc2=size=1920x1080:rate=1', '-frames:v', '1', 'still.png')
    ff('-loop', '1', '-i', 'still.png', '-vf', "scale=3840:-2,zoompan=z='1+0.06*on/89':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=90:s=1080x608:fps=30",
       '-frames:v', '90', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', 'kenburns.mp4')
    ff('-sseof', '-0.1', '-i', 'kenburns.mp4', '-frames:v', '1', 'kenburns.png')
    return f"{probe('kenburns.mp4')[0]['nb_frames']} frames"


@recipe('ffmpeg', 'Landscape clip -> 1080x1920 with blurred fill', 'vertical.png')
def f_vertical():
    ff('-f', 'lavfi', '-i', 'testsrc2=size=1920x1080:rate=30:duration=2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', 'land.mp4')
    ff('-i', 'land.mp4', '-filter_complex',
       '[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.15[bg];'
       '[b]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p', '-c:v', 'libx264', 'vertical.mp4')
    ff('-i', 'vertical.mp4', '-frames:v', '1', 'vertical.png')
    s = probe('vertical.mp4')[0]
    assert (s['width'], s['height']) == (1080, 1920)
    return '1080x1920'


@recipe('ffmpeg', 'Cross-fade transition between clips (xfade)', 'xfade.png')
def f_xfade():
    ff('-f', 'lavfi', '-i', 'color=c=#1d4ed8:s=540x960:d=2:r=30', '-f', 'lavfi', '-i', 'color=c=#f59e0b:s=540x960:d=2:r=30',
       '-filter_complex', '[0][1]xfade=transition=slideleft:duration=0.6:offset=1.4,format=yuv420p', '-c:v', 'libx264', 'xfade.mp4')
    ff('-ss', '1.7', '-i', 'xfade.mp4', '-frames:v', '1', 'xfade.png')
    return f"{float(probe('xfade.mp4')[0]['duration']):.2f}s"


@recipe('ffmpeg', 'Picture-in-picture overlay with rounded corner mask', 'pip.png')
def f_pip():
    ff('-f', 'lavfi', '-i', 'color=c=#0f172a:s=1080x1920:d=1:r=30', '-f', 'lavfi', '-i', 'testsrc2=s=640x360:d=1:r=30',
       '-filter_complex', "[1]format=yuva420p,geq=lum='lum(X,Y)':cb='cb(X,Y)':cr='cr(X,Y)':a='if(gt(abs(X-W/2),W/2-24)*gt(abs(Y-H/2),H/2-24)*gt(hypot(abs(X-W/2)-(W/2-24),abs(Y-H/2)-(H/2-24)),24),0,255)'[r];"
       '[0][r]overlay=220:520', '-frames:v', '1', 'pip.png')
    return 'ok'


@recipe('ffmpeg', 'Khmer drawtext with HarfBuzz shaping', 'drawtext-khmer.png')
def f_drawtext():
    ff('-f', 'lavfi', '-i', 'color=c=#111827:s=1080x300', '-vf',
       f"drawtext=fontfile='{esc(KH_FONT)}':text='{KH_TEXT}':text_shaping=1:fontsize=64:fontcolor=white:x=(w-tw)/2:y=(h-th)/2",
       '-frames:v', '1', 'drawtext-khmer.png')
    return 'check shaping on the sheet'


@recipe('ffmpeg', 'Burn Khmer SRT subtitles (libass)', 'subtitles-khmer.png')
def f_subtitles():
    (OUT / 'kh.srt').write_text(f'1\n00:00:00,000 --> 00:00:02,000\n{KH_TEXT}\n', encoding='utf-8')
    ff('-f', 'lavfi', '-i', 'color=c=#1f2937:s=1080x400:d=2', '-vf',
       "subtitles=kh.srt:fontsdir='C\\:/Windows/Fonts':force_style='FontName=Khmer UI,FontSize=22,Outline=1,MarginV=40'",
       '-ss', '1', '-frames:v', '1', 'subtitles-khmer.png')
    return 'check shaping on the sheet'


@recipe('ffmpeg', 'Music ducked under voice (sidechaincompress)')
def f_duck():
    assert BED.exists(), 'run make-sfx.py first'
    ff('-i', VOICE, '-stream_loop', '-1', '-i', BED, '-filter_complex',
       '[1:a]volume=-12dB,aformat=channel_layouts=mono[m];[0:a]asplit[v][sc];'
       '[m][sc]sidechaincompress=threshold=0.02:ratio=10:attack=20:release=400[d];[v][d]amix=inputs=2:duration=first:normalize=0',
       '-ar', '48000', '-ac', '1', 'ducked.wav')
    return f"{float(probe('ducked.wav')[0]['duration']):.2f}s mix"


@recipe('ffmpeg', 'Loudness: ebur128 report + two-pass linear loudnorm')
def f_loud():
    src = OUT / 'ducked.wav'
    m = ff_stderr('-i', src, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-')
    j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
    ff('-i', src, '-af', f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
       f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", '-ar', '48000', 'loud.wav')
    r = ff_stderr('-i', 'loud.wav', '-af', 'ebur128', '-f', 'null', '-')
    i = r[r.rindex('I:'):].split('\n')[0].strip()
    return f"in {j['input_i']} LUFS -> out {i}"


@recipe('ffmpeg', 'Waveform image for audio QA (showwavespic)', 'wave.png')
def f_wave():
    ff('-i', 'loud.wav', '-filter_complex', 'showwavespic=s=1080x240:colors=#22d3ee', '-frames:v', '1', 'wave.png')
    return 'ok'


@recipe('ffmpeg', 'Silence map of narration (silencedetect)')
def f_silence():
    r = ff_stderr('-i', VOICE, '-af', 'silencedetect=n=-40dB:d=0.15', '-f', 'null', '-')
    return f"{r.count('silence_start')} pauses found"


@recipe('ffmpeg', 'Contact sheet of a clip (select + tile)', 'tile.png')
def f_tile():
    ff('-i', 'vertical.mp4', '-vf', "select='not(mod(n,15))',scale=180:-2,tile=4x1", '-frames:v', '1', 'tile.png')
    return 'ok'


@recipe('ffmpeg', 'Lossless concat of same-format clips (concat demuxer)')
def f_concat():
    (OUT / 'list.txt').write_text("file 'land.mp4'\nfile 'land.mp4'\n")
    ff('-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'concat.mp4')
    return f"{float(probe('concat.mp4')[0]['duration']):.1f}s"


@recipe('ffmpeg', 'Preview GIF with palette (palettegen/paletteuse)')
def f_gif():
    ff('-i', 'xfade.mp4', '-filter_complex', 'fps=12,scale=270:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse', 'preview.gif')
    return f"{(OUT / 'preview.gif').stat().st_size // 1024} KB"


# ------------------------------------------------------------------ Playwright (Python)
HTML = """<!doctype html><html><head><meta charset=utf-8><style>
@font-face{font-family:K;src:url('%s') format('woff2')}
body{margin:0;background:#0b1020;color:#fff;font:600 40px K,Inter,sans-serif;display:grid;place-items:center;height:100vh}
#bar{width:600px;height:24px;background:#1e293b;border-radius:12px;overflow:hidden}
#fill{height:100%%;width:100%%;background:#22d3ee;transform-origin:left;animation:grow 2s linear forwards}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
button{font:inherit;padding:16px 36px;border-radius:14px;border:0;background:#f59e0b}
</style></head><body><div style="text-align:center">
<p id="kh">%s</p><div id="bar"><div id="fill"></div></div><p><input id="q" placeholder="Prompt"> <button id="go" onclick="document.getElementById('kh').textContent='Sent: '+document.getElementById('q').value">Send</button></p>
</div></body></html>"""


def page_html():
    font = (PROJECT / 'public' / 'fonts' / 'noto-sans-khmer-khmer-700-normal.woff2').resolve().as_uri()
    p = OUT / 'demo.html'
    p.write_text(HTML % (font, KH_TEXT), encoding='utf-8')
    return p.resolve().as_uri()


@recipe('playwright', 'Phone emulation screenshot + Khmer web font', 'pw-phone.png')
def p_phone():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(**p.devices['iPhone 13'])
        pg = ctx.new_page(); pg.goto(page_html()); pg.wait_for_timeout(2200)
        pg.screenshot(path=str(OUT / 'pw-phone.png')); b.close()
    return 'iPhone 13 viewport'


@recipe('playwright', 'Real element coordinates for a simulated cursor')
def p_bbox():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920}); pg.goto(page_html())
        box = pg.locator('#go').bounding_box(); b.close()
    (OUT / 'button-box.json').write_text(json.dumps(box))
    return f"Send button centre at ({box['x'] + box['width'] / 2:.0f}, {box['y'] + box['height'] / 2:.0f})"


@recipe('playwright', 'Type + click interaction, before/after captures', 'pw-after.png')
def p_interact():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 900}); pg.goto(page_html())
        pg.screenshot(path=str(OUT / 'pw-before.png'))
        pg.fill('#q', 'Explain tokens'); pg.click('#go'); pg.wait_for_timeout(100)
        pg.screenshot(path=str(OUT / 'pw-after.png'))
        txt = pg.inner_text('#kh'); b.close()
    assert txt == 'Sent: Explain tokens', txt
    return txt


@recipe('playwright', 'Deterministic HTML/CSS animation -> frames -> MP4', 'pw-anim.png')
def p_anim():
    from playwright.sync_api import sync_playwright
    fr = OUT / 'anim'; fr.mkdir(exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 600}); pg.goto(page_html())
        for i in range(60):   # 2 s at 30 fps: pause all CSS animations and seek them per frame
            pg.evaluate(f'document.getAnimations().forEach(a=>{{a.pause();a.currentTime={i * 1000 / 30}}})')
            pg.screenshot(path=str(fr / f'{i:04d}.png'))
        b.close()
    ff('-framerate', '30', '-i', 'anim/%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', 'pw-anim.mp4')
    ff('-ss', '1', '-i', 'pw-anim.mp4', '-frames:v', '1', 'pw-anim.png')
    return f"{probe('pw-anim.mp4')[0]['nb_frames']} frames (bar half-filled at 1 s)"


@recipe('playwright', 'Read page text for fact-checking')
def p_text():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); pg.goto(page_html())
        t = pg.inner_text('body'); b.close()
    assert 'Large Language Model' in t
    return f'{len(t)} chars extracted'


# ------------------------------------------------------------------ Node / Remotion
NODE_TEST = r"""
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, renderMedia} from '@remotion/renderer';
import {getVideoMetadata} from '@remotion/renderer';
import fs from 'node:fs';
const dir = process.argv[2];
const serveUrl = await bundle({entryPoint: dir + '/entry.tsx', publicDir: dir + '/public'});
const composition = await selectComposition({serveUrl, id: 'SelfTest'});
await renderStill({serveUrl, composition, frame: 20, output: dir + '/node-still.png'});
await renderMedia({serveUrl, composition, codec: 'h264', outputLocation: dir + '/node-render.mp4', crf: 23});
const meta = await getVideoMetadata(dir + '/node-render.mp4');
const r = await fetch('https://commons.wikimedia.org/w/api.php?action=query&meta=siteinfo&format=json', {headers: {'User-Agent': 'khmer-presenter-video-pipeline/1.0'}}).then(r => r.ok).catch(() => false);
console.log(JSON.stringify({fps: meta.fps, duration: meta.durationInSeconds, w: meta.width, h: meta.height, fetchOk: r}));
"""
ENTRY = r"""
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
const Bars: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const data = useAudioData(staticFile('voice.wav'));
  const s = spring({frame: f, fps, config: {damping: 14}});
  if (!data) return null;
  const v = visualizeAudio({fps, frame: f, audioData: data, numberOfSamples: 32}).map((x) => (Number.isFinite(x) ? x : 0));
  return <AbsoluteFill style={{background: '#0b1020', alignItems: 'center', justifyContent: 'center', gap: 30}}>
    <div style={{color: '#fff', fontSize: 56, fontFamily: 'sans-serif', transform: `scale(${s})`}}>Voice-reactive bars</div>
    <div style={{display: 'flex', gap: 8, alignItems: 'flex-end', height: 300}}>
      {v.map((x, i) => <div key={i} style={{width: 18, height: 10 + Math.min(290, x * 1500), background: '#22d3ee', borderRadius: 9}} />)}
    </div>
    <Audio src={staticFile('voice.wav')} />
  </AbsoluteFill>;
};
registerRoot(() => <Composition id="SelfTest" component={Bars} durationInFrames={45} fps={30} width={720} height={720} />);
"""


@recipe('node', 'Remotion: bundle, renderStill, renderMedia, getVideoMetadata, voice-reactive visuals, fetch', 'node-still.png')
def n_remotion():
    import shutil
    d = OUT / 'node'; (d / 'public').mkdir(parents=True, exist_ok=True)
    shutil.copy(VOICE, d / 'public' / 'voice.wav')
    (d / 'entry.tsx').write_text(ENTRY, encoding='utf-8')
    (d / 'test.mjs').write_text(NODE_TEST, encoding='utf-8')
    r = subprocess.run(['node', str(d / 'test.mjs'), str(d).replace('\\', '/')], cwd=PROJECT, capture_output=True, text=True, errors='replace')
    if r.returncode:
        raise RuntimeError(r.stderr[-800:])
    shutil.copy(d / 'node-still.png', OUT / 'node-still.png')
    return r.stdout.strip().splitlines()[-1]


# ------------------------------------------------------------------ runner
def main():
    fam = sys.argv[1] if len(sys.argv) > 1 else None
    print(f'ffmpeg: {FF} ({"full" if is_full(FF) else "MINIMAL: many recipes will fail"})\n')
    for fn in [v for v in globals().values() if callable(v) and hasattr(v, '_meta')]:
        family, name, visual = fn._meta
        if fam and fam != family:
            continue
        t0 = time.time()
        try:
            msg = fn(); ok = True
        except Exception as e:
            msg = (str(e) or traceback.format_exc()).strip().splitlines()[-1][:300]; ok = False
        results.append(dict(family=family, recipe=name, ok=ok, detail=msg, seconds=round(time.time() - t0, 1)))
        print(f"{'PASS' if ok else 'FAIL'}  {family:10s} {name}  -- {msg}")
        if ok and visual:
            sheet.append(visual)
    (OUT / '_results.json').write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding='utf-8')
    if sheet:
        ins = sum([['-i', v] for v in sheet], [])
        n = len(sheet)
        fc = ''.join(f'[{i}:v]scale=540:540:force_original_aspect_ratio=decrease,pad=540:540:(ow-iw)/2:(oh-ih)/2:color=#333333,'
                     f"drawtext=fontfile='{esc(LATIN_FONT)}':text='{i + 1}':x=10:y=10:fontsize=36:fontcolor=yellow[v{i}];" for i in range(n))
        cols = 4
        rows = -(-n // cols)
        pads = [f'[v{i}]' for i in range(n)]
        for k in range(n, rows * cols):
            fc += f'color=c=#333333:s=540x540:d=1[e{k}];'; pads.append(f'[e{k}]')
        fc += ''.join(pads) + f"xstack=inputs={rows * cols}:layout=" + '|'.join(f'{(i % cols) * 540}_{(i // cols) * 540}' for i in range(rows * cols))
        ff(*ins, '-filter_complex', fc, '-frames:v', '1', '_sheet.png')
        print('\nsheet:', OUT / '_sheet.png', '\n  ' + '\n  '.join(f'{i + 1}. {v}' for i, v in enumerate(sheet)))
    bad = [r for r in results if not r['ok']]
    print(f"\n{len(results) - len(bad)}/{len(results)} recipes passed")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
