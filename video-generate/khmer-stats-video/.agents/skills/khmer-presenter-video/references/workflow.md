# Local implementation and future-video workflow

## Files already available

Everything specific to the video workflow is stored under `D:/My Agent/video-generate/khmer-stats-video`:

- `public/presenter/presenter-poses-v2.png`: approved transparent six-pose sheet. `presenter-poses-studio.png` is the first generated sheet.
- `public/images/my-profile.jpg`: original identity photo. Never overwrite it. The second named photo WIN_20250510_15_22_47_Pro.jpg was not available at setup; do not assume it exists.
- `src/presenter/`: reusable `AnimatedPresenter`, `PresenterPose`, timeline controllers, layouts, question/lightbulb graphics, chart/comparison components. `PRESENTER.md` describes their use.
- `src/short03presenter/config.ts`, `Slides.tsx`, `Video.tsx`: completed 25-slide example. Its diagrams are React/SVG source, not missing raster-image files. Reuse the teaching mechanics and adapt content to the new script.
- `public/audio/music-bed.mp3` (restored 2026-11-22 from a hash-verified copy; legacy bed used by the kit Shell), `public/audio/sfx/` (current SFX + beds), `tap.wav` (missing since before 2026-11-22; only older Statistics compositions use it), `public/fonts/`, `src/fonts.ts`, `src/theme.ts`: local audio, Khmer/Latin fonts and styling.
- `private/voice/`: project-local model weights, native CPU binaries, authorized voice references, original and local profiles, approved sample, runtime patch and checksums. Keep private voice/model files out of `public/` and version control.
- `private/voice/profile.json`: local relative paths and approved voice settings. Prior per-video profiles remain intact for provenance; new work should use this local profile.
- Short 03 narration/outputs (`short03voiced`, `short03presenter` under public/audio and out) were removed from the workspace before 2026-11-22; their source code remains in `src/`. Preserve every other completed video under `out/`.

Node dependencies (`node_modules`) and `.voice-venv` are local. Node, Python, Windows and installed Chrome are host prerequisites, not embedded portable tools. Remotion renders with its bundled minimal FFmpeg/FFprobe under `node_modules/@remotion/compositor-win32-x64-msvc/`. For filters (overlay, xfade, drawtext, tile, select, afade, sidechaincompress, ebur128), use the full FFmpeg 9.1 build installed 2026-11-22 (`winget install Gyan.FFmpeg --scope user`, located by `scripts/video-method/_tools.py`). See `tools.md`. SFX library: `public/audio/sfx/` (see `sound-design.md`). Chrome default is `C:/Program Files/Google/Chrome/Application/chrome.exe`; renderer scripts accept REMOTION_BROWSER_EXECUTABLE.

## Start from script and video type

Choose a new lowercase slug/edition ID. Inspect existing source first. Verify topic facts/calculations, then lock the narration text. Preserve exact supplied wording if requested; otherwise make an appropriate spoken script without inventing claims. Plan meaningful semantic segments and one teaching focus per slide.

Create a new narration project using the reusable helper (example ID and paths must be replaced):

```powershell
.voice-venv/Scripts/python.exe -X utf8 scripts/video-narration.py init --id short04-topic --script D:/path/to/script.txt --kind "educational explainer"
.voice-venv/Scripts/python.exe -X utf8 scripts/video-narration.py plan --id short04-topic
```

This writes `src/videos/<id>/script.txt` and `narration.json`, `public/audio/<id>/`, and `out/<id>/`. An existing ID is rejected rather than overwritten. Review segment boundaries before synthesis; all segment text must still match the locked script. This helper generates audio/timing, not finished teaching slides.

## Project-local voice generation

In a terminal, start the existing CPU engine:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/start-project-voice.ps1
```

It uses only the project-local binary/models and listens on 127.0.0.1:8766. No cloud provider, new reference recording, GPU, retraining or repeated model download is required. On the MX330 laptop, CPU synthesis is slow; generate semantic phrases once and reuse matching cache files. Do not start a duplicate server if the desired endpoint is already available; verify the service before using it.

In another terminal:

```powershell
.voice-venv/Scripts/python.exe -X utf8 scripts/video-narration.py generate --id short04-topic
```

Approved settings: seed 42, CFG 2, timesteps 10, max_steps 160, temperature 1.0. Reference: project-local normalized 16-kHz mono PCM derivative of the authorized 10.39-second OGG. VoxCPM2 Khmer support and model provenance are recorded in the preserved profiles and VOICEOVER-03.md. Do not substitute an older VoxCPM model assuming equivalent Khmer support.

The helper uses the existing semantic-phrase method, reference-hash checks, 48-kHz mono PCM16 WAVs, reusable input-signature caches, duration/clipping/quiet checks and actual sample counts. Assembly uses short 0.16-second pauses and frame-grid padding. One common linear gain targets approximately −20 dBFS RMS while keeping peaks at or below −1.5 dBFS. This is RMS/peak normalization, not a measured LUFS mastering claim. Do not silently add aggressive denoising, EQ, pitch changes or speed-up to the approved voice.

For a pronunciation correction, replace only the corresponding `public/audio/<id>/chunks/<phrase>.wav` with corrected 48-kHz mono PCM16 speech matching its exact text. Run `rebuild --id <id>`; it remeasures the phrases, reapplies gain and retimes later content. Reinspect affected captions/scenes. Earlier sample approval is not approval of every new word.

After generation, stop the local server with Ctrl+C when memory is needed for rendering. Keep the cached runtime/models. `private/voice/integrity.json` records local copies; `private/voice/profile.json` points to them. The original sibling voice reference and cache were not deleted.

## Build the visuals from measured speech

Create a new composition, source folder and output folder. Reuse presenter/slide components, not the old video's narration or hardcoded topic. Import or derive segment start frames and duration from the new narration manifest; overall length includes the tail. Register the new composition in Root.tsx without changing prior composition behavior.

Use a state for each meaningful narration phrase: question → curious; explanation → open hands; compare → side-by-side graphics; point → correct screen direction; analysis → thoughtful; close → welcoming. Reveal the relevant diagram while the phrase is spoken. PresenterPose cell viewports preserve square aspect ratio; never stretch the person. Keep the presenter cutout free of a background box and shadow.

Default 1080 × 1920, 30 FPS; meaningful text inside approximately x=76..960, y=170..1550. Captions around y=1390, 34px Noto Khmer, line height 1.65; these are starting values, not proof every caption fits. Use local Khmer/Latin fonts and inspect the longest cues. Provide enough breathing room and one idea per slide. Avoid walls of text and monotonous static slides. Simulated interactions in an MP4 are animations, not clickable controls.

Music bed starts around volume 0.07 under narration, with short fade-in/out; adjust only after listening for intelligibility and headroom. Keep speech natural and clear. Match number/diagram highlights to meaningful words, not arbitrary repeated pose cycling.

Long explanations default to a numbered series of roughly 60–90-second clips, allowing more time for a complete idea. Use as many meaningful parts as necessary. Each part should explain a worked example and its interpretation, with its own specific opening title, enough context and a natural ending. Measure narration before choosing boundaries. The master should include each part's opening so split exports remain self-contained. Export the master plus frame-accurate clips, retime each clip's SRT to zero, record source frame ranges and an ordered viewing list, and check audio alignment after splitting. Never accelerate speech or cut a sentence or unexplained calculation step to meet the duration target. A longer example may use paired clips when the continuation recaps the inputs and previous result.

## Export and validate

Use `scripts/short03presenter.mjs` as the proven rendering/check pattern, adapted to the NEW composition, manifest and output paths. Do not run its hardcoded final command for a different video. Still rendering with a shared Remotion browser efficiently samples every slide and its longest caption, plus alternate chart states.

1. Typecheck. Verify protected originals and factual/calculation evidence.
2. Render/inspect previews: expressions, hands, proper left/right targeting, no background card, Khmer shaping, longest captions, diagrams/units and safe areas.
3. Render the final H.264 / yuv420p MP4 with a separate PCM audio mix using `--audio-codec=pcm-16 --separate-audio-to=...wav`.
4. Mux video plus that PCM mix in FFmpeg, encoding AAC once. The prior direct Remotion AAC path caused ~43 ms delay; do not reintroduce it. Preserve limited-range color and `+faststart` compatibility as in the example script.
5. Adapt `scripts/short03presenter-sync.py` to the NEW master, anchor segments and receipt directory. Cross-correlate decoded final audio at beginning/middle/end; target within one frame, with no accumulating drift. This does not validate lip sync, which is not requested.
6. Adapt delivery probing to the new outputs: H.264, 1080 × 1920, 30 FPS, yuv420p, AAC, expected duration. Inspect final encoded frames. Recheck after any relevant correction.
7. Save a smaller 540 × 960 preview. If the complete script is long, create additional posting copies at semantic boundaries with corresponding shifted SRTs. Preserve the full natural-speed master and do not promise a fixed platform duration limit without verifying current requirements.

Save MP4s, voice-only WAV, script, SRT, timeline, source notes, calculations and truthful QA receipts in `out/<id>/` or its clearly linked source folder. Keep old versions unchanged. Report final files, measured duration, meaningful checks, and any actual limitations. No publishing/uploading unless requested.

For an intentional quiz-thinking pause or clean chapter ending, the narration manifest may set `pauseAfterPhraseSeconds` to a map of phrase IDs to seconds (0–10). Default remains 0.16 seconds. After synthesis, run rebuild so WAV padding, captions and scene boundaries all reflect the hold; never add an untracked pause directly to an exported MP4. `scripts/statistics-series-pauses.py` is the local example.

For a detailed, paired-clip teaching structure, see `src/videos/statistics-complete-series/` and `scripts/statistics-complete-series.mjs`: six topic groups, twelve measured posting clips, semantic A/B continuation labels, independent numerical checks, a quiz-thinking hold, per-clip voice-only WAVs and zero-based SRTs. Adapt the number of topics/clips to the new script; do not copy these statistics-specific titles or narration into another video.

Frame-accurate posting cuts: naive fractional input `-ss` can round past the requested first frame and silently lose one frame. The statistics-series encoder uses a 1 ms video preroll (less than one 30-fps frame), an exact output frame cap, and a separate exact audio seek from PCM. Reuse that encoder and verify both frame counts and the decoded first-frame match to the requested source frame; see `statistics-series-first-frame.py`. The project-bundled FFmpeg has a reduced filter set, so do not assume generic `setpts`/`xstack` examples are available. Keep the single-AAC-encode rule.

For an existing composition whose poses/teaching states already follow an explicit phrase list, set the narration manifest `phrasePlan` to the source-local JSON filename (for example `phrases.json`). The generator validates phrase IDs/order and concatenated text against the locked script. Do not let automatic phrase splitting silently change the number of visual states; the hypothesis lesson uses this option for its 49 authored phrases. Omit it for the usual automatic segmentation.
