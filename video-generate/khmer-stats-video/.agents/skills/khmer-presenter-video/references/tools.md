# Production tools: Node, FFmpeg, Playwright

Added 2026-11-22 at the user's request. Every video uses all three tools together with Remotion and the VoxCPM2 voice. This file applies to any agent (Claude, Codex/GPT, Antigravity/Gemini, Cursor). Run all commands from `D:/My Agent/video-generate/khmer-stats-video`.

> For **what the tools can do** (capability map, proven recipes, your judgment and its limits, pitfalls), read `tool-playbook.md`. This file is setup and paths.

> **Inside the Codex sandbox** (`codex exec -s workspace-write`, also used by `vp.py agent codex`): the full FFmpeg in `%LOCALAPPDATA%/Microsoft/WinGet/Packages` is not readable by `CodexSandboxUsers`, and Playwright cannot launch Chromium, so scripts fall back to Remotion's minimal FFmpeg. Exports, mux, loudness and sync QA still work (that is how 7.1 and 7.2 were finished). For drawtext/xfade/tile recipes or Playwright captures, run those steps from Claude Code or a normal terminal, use `vp.py agent codex --full`, or the owner may grant read access once: `icacls "%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe" /grant "CodexSandboxUsers:(OI)(CI)(RX)" /T`.

## 0. Preflight (always first)

```
npm run tools:check        # = node scripts/video-method/tools-check.mjs
```

It checks Node, Remotion, FFmpeg (full or minimal build), Playwright and Chromium, numpy, the SFX library, the voice profile, the presenter and internet access. Fix every FAIL before planning. If Internet shows WARN, use local assets and SVG/React visuals only, and say so in the delivery report.

## 1. Node.js (v22, required)

Node runs Remotion (bundle, stills, render) and the `.mjs` pipeline scripts. Use the existing scripts in `scripts/video-method/` (`stills.mjs`, `render.mjs`, `render-lesson-segments.mjs`, `lesson-bundle.mjs`).

- Bundle with a **lesson-only public folder** under `build/` (see SESSION-MEMORY). The full `public/` tree is large, and copying it to system temp has filled the system drive before.
- The project `remotion.config.ts` sets CRF, so the CLI rejects `--codec=wav`. For audio-only or custom renders, use the Node API (`@remotion/renderer` `renderMedia`).
- Keep motion deterministic: `useCurrentFrame`, `interpolate` and `spring`. Do not use timers or unseeded randomness.

## 2. FFmpeg (two builds; know which one you are using)

| Build | Where | Has |
|---|---|---|
| **Full 9.1** (Gyan, installed 2026-11-22 by `winget install Gyan.FFmpeg --scope user`) | `ffmpeg` on PATH in new shells; the scripts also find it in `%LOCALAPPDATA%/Microsoft/WinGet/Packages/Gyan.FFmpeg*/…/bin` | every filter: `overlay`, `xfade`, `drawtext`, `tile`, `select`, `afade`, `sidechaincompress`, `ebur128`, `subtitles`, `loudnorm` |
| Remotion minimal | `node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe` | libx264, aac, scale, format, loudnorm, volume, amix, adelay **only**. It has no overlay, xfade, drawtext, tile, select, fps or afade, and no raw `s16le` muxer |

Python scripts call `scripts/video-method/_tools.py` (`ffmpeg()`, `ffprobe()`, `is_full()`), which prefers the full build. In shell commands, use `ffmpeg` if a new terminal finds it. Otherwise run `python scripts/video-method/_tools.py` to print the path.

What FFmpeg does in this pipeline:

1. **Final mux, once.** Use the VIDEO-METHOD §8 command: limited-range BT.709, CRF 17, a single AAC encode at 192k. To fix low loudness, add the static gain that `audio_qa.py` prints (`suggestedMuxGainDb`) as `-af volume=XdB`. It is linear, so sync is unaffected. Do not use dynamic `loudnorm` on the final mix (it pumps).
2. **Preview:** 540×960, CRF 24, audio copied.
3. **Prepare B-roll:** trim and scale real clips (`-ss`, `-t`, `scale=1080:-2`, `fps=30`, `-an`), and convert Playwright scroll captures.
4. **QA sheets:** `select='not(mod(n,30))',scale=270:-2,tile=4x3` makes a contact sheet (full build), `ebur128` reports loudness, and `ffprobe -count_frames` gives frame counts.
5. **Audio utilities:** `afade` for trimmed music and `adelay` to place a sound. Prefer placing SFX in Remotion (`SfxTrack`) so stills, renders and timeline stay one source of truth.

Do not time-stretch speech (`atempo`) and do not re-encode AAC twice.

## 3. Playwright (real web visuals)

Use the system Python Playwright with its Chromium (`python -m playwright install chromium` if missing). `scripts/video-method/capture-web.py`:

```
# Real website / docs / GitHub / product UI screenshot (2x, cookie banners hidden)
python scripts/video-method/capture-web.py shot https://example.com --slug <slug> --name home [--selector "main"] [--dark] [--full-page] [--hide ".promo,#user"]

# Smooth eased scroll B-roll, rendered frame by frame (deterministic, crisp), 1080x1920 H.264
python scripts/video-method/capture-web.py scroll https://example.com --slug <slug> --name docs-scroll --seconds 6 --distance 2400

# Your own HTML chart / diagram / code card -> crisp PNG
python scripts/video-method/capture-web.py shot build/<slug>/chart.html --slug <slug> --name chart --selector "#chart"
```

Outputs go to `public/images/<slug>/` or `public/video/<slug>/`. Each capture appends URL, title, viewport and time to `provenance.json`. In Remotion, show the capture inside a browser or phone frame (catalog: `phone-mockup`, `b-roll-overlay`, `frame-escape`), with only a short source line visible (e.g. `github.com/rasbt/LLMs-from-scratch · ch07.ipynb`). Never put "screenshot", a capture date or other production notes on screen: the date and URL live in `provenance.json` and `DELIVERY.md` (user request 2026-11-22). Add the `shutter` or `swipe` SFX when it appears.

Rules:
- Capture only public pages. Never capture logged-in, private or personal-data pages; hide anything personal with `--hide`.
- Do not present a capture as an endorsement.
- If the page changes, recapture under a new `--name`. Never overwrite an asset a finished video used.

Playwright can also check a local HTML page or artifact before capture. It is not used to render the Remotion video; Remotion has its own Chromium.

## 4. Command summary

| Need | Command |
|---|---|
| Whole pipeline, any source | `python scripts/video-method/vp.py --help` (script map: `scripts/video-method/README.md`) |
| Preflight | `npm run tools:check` |
| Prove all 19 playbook recipes + contact sheet | `npm run tools:selftest` (look at `build/tools-selftest/_sheet.png`) |
| (Re)build SFX library | `npm run sfx:build` |
| Draft SFX cues from timeline | `npm run sfx:cues -- src/videos/<slug>/timeline.json` |
| Find real image (licence-checked) | `npm run image:find -- search "query" --sheet` then `npm run image:find -- get "File:…" --slug <slug> --part part-N --purpose "…" --name <name>` |
| Per-part image plan check + review sheet | `npm run image:review -- <slug>` |
| Web screenshot / scroll | `npm run web:capture -- shot|scroll <url> --slug <slug> --name <name>` |
| Audio QA on final | `npm run audio:qa -- out/<slug>/<slug>-final.mp4 public/audio/<slug>/narration.wav src/videos/<slug>/timeline.json --cues src/videos/<slug>/sfx-cues.json --json out/<slug>/<slug>-audio-qa.json` |
| Locate FFmpeg | `python scripts/video-method/_tools.py` |
