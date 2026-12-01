# Tool playbook: what Node, FFmpeg and Playwright can do, and how to decide yourself

The user wants every agent to use these three tools **with its own judgment**: not only the fixed scripts, but whatever combination makes this particular video clearer and more professional. This playbook gives you the capability map, recipes proven on this laptop, and the few rules you must not break. `tools.md` covers setup and paths. This file covers ability and judgment.

**Proof:** `npm run tools:selftest` runs all 19 recipes below into `build/tools-selftest/` and writes `_sheet.png`. Last run 2026-11-22: **19/19 PASS**, checked by eye (Khmer shaping correct, bars react to the voice, ducking measured at 15.5 dB). Run it once per session before relying on a recipe, and **look at the sheet**: a PASS only means the command ran.

## 1. Choose the tool by the job

| You want to… | Best tool | Why |
|---|---|---|
| Animate slides, presenter, captions, effects, charts in sync with narration | **Node + Remotion** (React) | frame-exact, deterministic, reads `timeline.json`; one source for stills and render |
| Visuals that react to the voice (bars, pulsing ring, glow on stress) | **Node + Remotion** `useAudioData` + `visualizeAudio` | uses the real narration samples |
| Real website, docs page, GitHub repo, tool UI, live product | **Playwright** screenshot / scroll capture | real, crisp (2×), reproducible, provenance logged |
| Precise cursor animation onto a real button | **Playwright** `bounding_box()` → coordinates into Remotion `TapCursor` | the click lands on the real element |
| A real typed-and-clicked demo (prompt typed, result appears) | **Playwright** `fill` / `click` + before/after or frame captures | a true UI state, not a mock-up |
| An HTML/CSS/D3/canvas animation you already have | **Playwright** deterministic frame capture → **FFmpeg** MP4 | seek CSS animations per frame (no screen recording jitter) |
| Pick a real photo that fits ONE lesson part | `find-image.py search … --sheet` → `get … --part` → `image_review.py` | candidates compared by eye; review sheet shows each part's title + narration beside its image (`real-images.md` §1a) |
| Read a source page's text for fact checking | **Playwright** `inner_text` (after opening the real page) | handles JS-rendered docs |
| Turn a landscape clip or photo into vertical 1080×1920 | **FFmpeg** blurred-fill | keeps the whole picture, no black bars |
| Ken Burns on a real photo outside Remotion | **FFmpeg** `zoompan` (or Remotion `scale` interpolate) | slow push adds life to stills |
| Join, trim, scale, speed silent B-roll, transitions between clips | **FFmpeg** `concat`, `-ss/-t`, `scale`, `setpts`, `xfade` | fast, lossless where possible |
| Ducking, fades, loudness, silence map, waveform | **FFmpeg** `sidechaincompress`, `afade`, `loudnorm`, `silencedetect`, `showwavespic` | audio engineering + QA evidence |
| Final mux, preview, GIF, contact sheets, frame grabs | **FFmpeg** | the single AAC encode lives here |

Combine them freely. Example chains that work:
- Playwright captures a docs page → FFmpeg blurred-fill → Remotion `b-roll-overlay` with a `swipe` SFX.
- Playwright gets the button's coordinates → Remotion `TapCursor` presses it → `click` SFX on that frame.
- Remotion renders → FFmpeg contact sheet → you look → fix → render.

## 2. Verified recipes (copy and adapt)

Use `ffmpeg` from a new terminal, or the path printed by `python scripts/video-method/_tools.py`. In Python scripts, use `from _tools import ffmpeg`.

### FFmpeg (full build)
```bash
# Ken Burns: 3 s, 6 % push, centred (scale up first to avoid zoompan jitter)
ffmpeg -loop 1 -i photo.jpg -vf "scale=3840:-2,zoompan=z='1+0.06*on/89':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=90:s=1080x608:fps=30" -frames:v 90 -c:v libx264 -pix_fmt yuv420p kb.mp4

# Landscape -> vertical 1080x1920 with blurred, darkened fill
ffmpeg -i land.mp4 -filter_complex "[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.15[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p" -c:v libx264 vertical.mp4

# Transition between two clips (fade, slideleft, wipeup, circleopen, smoothleft, ...)
ffmpeg -i a.mp4 -i b.mp4 -filter_complex "[0][1]xfade=transition=slideleft:duration=0.6:offset=<len(a)-0.6>,format=yuv420p" out.mp4

# Khmer text burned in (ALWAYS give fontfile; text_shaping=1 uses HarfBuzz)
ffmpeg -i in.mp4 -vf "drawtext=fontfile='C\:/Windows/Fonts/KhmerUI.ttf':text='ម៉ូដែលភាសាធំ':text_shaping=1:fontsize=64:fontcolor=white:x=(w-tw)/2:y=h-200" out.mp4

# Khmer SRT burned in (libass)
ffmpeg -i in.mp4 -vf "subtitles=kh.srt:fontsdir='C\:/Windows/Fonts':force_style='FontName=Khmer UI,FontSize=22,Outline=1,MarginV=40'" out.mp4

# Duck music under the voice (outside Remotion), mix without normalizing the voice down
ffmpeg -i voice.wav -stream_loop -1 -i bed.wav -filter_complex "[1:a]volume=-12dB,aformat=channel_layouts=mono[m];[0:a]asplit[v][sc];[m][sc]sidechaincompress=threshold=0.02:ratio=10:attack=20:release=400[d];[v][d]amix=inputs=2:duration=first:normalize=0" -ar 48000 mix.wav

# Two-pass LINEAR loudnorm to -16 LUFS (pass 1 prints JSON; feed measured_* to pass 2)
ffmpeg -i mix.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null -
ffmpeg -i mix.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=..:measured_TP=..:measured_LRA=..:measured_thresh=..:offset=..:linear=true" -ar 48000 out.wav

# Evidence images: waveform, contact sheet; silence map; preview GIF; lossless join
ffmpeg -i mix.wav -filter_complex "showwavespic=s=1080x240:colors=#22d3ee" -frames:v 1 wave.png
ffmpeg -i video.mp4 -vf "select='not(mod(n,30))',scale=270:-2,tile=4x3" -frames:v 1 sheet.png
ffmpeg -i narration.wav -af silencedetect=n=-40dB:d=0.15 -f null -
ffmpeg -i clip.mp4 -filter_complex "fps=12,scale=270:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" preview.gif
ffmpeg -f concat -safe 0 -i list.txt -c copy joined.mp4      # list.txt: file 'a.mp4' lines, same codec/size
```

### Playwright (Python)
```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(**p.devices['iPhone 13'])            # phone emulation (or viewport=..., device_scale_factor=2)
    pg = ctx.new_page(); pg.goto(url, wait_until='networkidle')
    pg.locator('#go').bounding_box()                         # {'x','y','width','height'} -> TapCursor target
    pg.fill('#q', 'Explain tokens'); pg.click('#go')          # real interaction, then screenshot the new state
    pg.inner_text('main')                                     # text for FACT-CHECK (still cite the URL)
    for i in range(60):                                       # deterministic CSS animation capture at 30 fps
        pg.evaluate(f'document.getAnimations().forEach(a=>{{a.pause();a.currentTime={i*1000/30}}})')
        pg.screenshot(path=f'frames/{i:04d}.png')
    b.close()
# then: ffmpeg -framerate 30 -i frames/%04d.png -c:v libx264 -pix_fmt yuv420p anim.mp4
```
For ready-made screenshot and scroll commands, use `capture-web.py` (`tools.md` §3). Load Khmer in HTML with `@font-face` pointing at `public/fonts/noto-sans-khmer-*.woff2` (verified).

### Node + Remotion
```tsx
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
const data = useAudioData(staticFile('audio/<slug>/narration.wav'));
if (!data) return null;
const v = visualizeAudio({fps, frame, audioData: data, numberOfSamples: 32})
  .map((x) => (Number.isFinite(x) ? x : 0));              // silent frames can yield NaN
// Speech energy sits in the first bins: use v.slice(0, 12) and scale with Math.sqrt(x) for lively bars.
```
```js
// Node API (needed for audio-only renders: the CLI rejects --codec=wav because remotion.config sets CRF)
import {bundle} from '@remotion/bundler';
import {renderStill, renderMedia, selectComposition, getVideoMetadata} from '@remotion/renderer';
const serveUrl = await bundle({entryPoint, publicDir: 'build/<slug>-public'});   // lesson-only public dir
```
Node 22 also has built-in `fetch` (APIs, Commons) and `child_process` (call ffmpeg/ffprobe from `.mjs` scripts).

## 3. Your judgment: allowed vs. not allowed

**You may** invent new combinations, write new helper scripts in `scripts/video-method/` or `src/components/`, pick different transitions, beds or capture styles, and skip a tool that adds nothing to this video. You may also add a recipe to `tools-selftest.py`, run it, and document it here. Ask yourself whether it makes the teaching clearer or more credible. If yes, use it. If it is only decoration, leave it out.

**You must not:**
1. Replace the authorized voice, time-stretch speech (`atempo`), or encode AAC more than once (final mux only).
2. Put a card, shadow or box behind the presenter, or cover captions and essential content.
3. Use non-deterministic motion in Remotion (timers, `Math.random` without a seed, screen recordings with jitter used as timing truth).
4. Use media without a reusable licence or provenance entry, capture private or logged-in pages, or present a mock-up as a real product state.
5. Overwrite a finished video, its assets or a library file. Create new names instead.
6. Claim a recipe or effect works without having run it and looked at the output.

## 4. Pitfalls already hit on this laptop (avoid them)

| Pitfall | Fix |
|---|---|
| Remotion's bundled FFmpeg lacks overlay, xfade, drawtext, tile, select, fps and afade | use the full build (`_tools.ffmpeg()` prefers it) |
| `drawtext` without `fontfile=` **crashes** FFmpeg on Windows (no fontconfig) | always pass `fontfile='C\:/Windows/Fonts/<font>.ttf'` |
| Windows paths inside filters break on `:` | escape as `C\:/path` and use forward slashes |
| Old terminals don't see the new `ffmpeg` on PATH | open a new terminal or use `_tools.py` |
| Draft `narration.wav` files are **silent** placeholders | check RMS before using audio as input. Tests on silence "pass" while proving nothing |
| `visualizeAudio` returns NaN on silent frames | map non-finite values to 0 |
| `remotion render --codec=wav` fails (CRF set in config) | use the Node API `renderMedia({codec:'wav'})` |
| Bundling copies the whole `public/` (GBs) to system temp | pass a lesson-only `publicDir` under `build/` |
| Playwright screen recording (`record_video`) is soft and low-bitrate | seek animations or scroll per frame and screenshot each frame |
| Cookie banners and popups spoil captures | `capture-web.py` hides common banners. Add `--hide` selectors |
