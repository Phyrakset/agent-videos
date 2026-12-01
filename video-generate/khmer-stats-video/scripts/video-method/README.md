# Script map: what to use for new videos

**Start here:** `python scripts/video-method/vp.py --help`. It runs the whole pipeline and calls the scripts below in the right order. Workspace map: `D:/My Agent/AGENTS.md`; method: `video-generate/VIDEO-METHOD.md`.

## Current pipeline (use these)

| Step | Script | Called by vp.py |
|---|---|---|
| One command | `vp.py` | — |
| Preflight | `tools-check.mjs`, `tools-selftest.py` (19 recipes), `workspace_check.py` (cross-project references, skill links, harness wiring) | `doctor` |
| Templates | `templates/new-video/*`, `../../../knowledge/_TEMPLATE/` | `new-video`, `new-source` |
| Review stills | `vp-stills.mjs` (uses `lesson-bundle.mjs`) | `stills` |
| Voice | harness worker `D:/My Agent/multi-ai-harness` (`harness.narration.submit/status`) | `voice` |
| Measured timeline | built into `vp.py assemble` (same schema as `comparison-editions/assemble_generic.py`) | `assemble` |
| Render + mux + QA | `export-lesson.ps1` → `render-lesson-segments.mjs`, `join-segment-pcm.py`, `../comparison-editions/sync_generic.py`, `effects_generic.py` | `export` |
| Sound | `make-sfx.py` (library), `sfx_cues.py` (draft extra cues), `../../src/components/SoundDesign.tsx` | `sfx` |
| Images | `find-image.py` (Commons + Openverse), `book-figure.py` (book figures), `capture-web.py`, `image_review.py` (≥ 3 real images, per-part fit) | `images` |
| Visual kit gallery | `visual-kit-gallery.mjs` (stills of every kit visual) | `npm run visual:gallery` |
| Audio gate | `audio_qa.py` | `qa` |
| Local agents | `vp.py agent` (Codex `codex exec`, Antigravity `agy -p`), `agent_runner.py` + `../../Start-Agent-Runner.cmd` (mailbox tasks → agents) | `agent`, `agents` |
| FFmpeg locator | `_tools.py` | everything |

## Reference / older (keep; do not copy for new videos)

| Script | Why it stays |
|---|---|
| `stills.mjs`, `render.mjs`, `effects_review.py`, `sync.py`, `sheet.py` | Lesson 1.1 comparison-edition reference implementation named in VIDEO-METHOD; hard-wired to that lesson |
| `render-lesson-audio.mjs`, `prepare-lesson-stills.py` | earlier generic steps (vp.py `draft` / `export` cover them); used by the Chapter 7 queue |
| `master-lesson71-audio.py`, `prepare-lesson71-delivery.py`, `split-lesson71.py` | Lesson 7.1 one-offs, in use by the current Chapter 7 run |
| `../comparison-editions/*` | cloud-session tools for the comparison editions; `assemble_generic.py`, `assemble_draft.py`, `sync_generic.py`, `effects_generic.py`, `deliver*.py`, `presenter_check.py`, `gpt2tok.py` are still useful |
| `../*.mjs`, `../*.py` (short02/03, statistics series, presenter, website promo, hypothesis, simple-pvalues) | build scripts of finished Statistics-series videos; several are wired into `package.json` |

## Archived 2026-11-22

68 unused files (superseded appendix copies, Lesson 1.1–2.7 one-off scripts, cloud staging tools) moved to `khmer-stats-video/_archive/2026-11-22-cleanup/` with `MANIFEST.md` (original path, hash, reason). Nothing was deleted.


## Optional local graphics acceleration (verified 2026-11-24)

`render-lesson-segments.mjs` accepts `LESSON_RENDER_GL=angle` to use local Chrome graphics acceleration. Default remains `swangle` (software). The modes have separate render-cache keys. On this laptop, the same30-frame D.2 sample took15.087s software and4.678s with ANGLE; RGB mean differences were0.403/255 overall and0.288/255 in the caption crop, and the comparison was inspected. Local Intel Iris Xe Direct3D11 was detected; no remote GPU or encoder change is involved. Full D.2 rendering and encoded scene/caption checks passed.

PowerShell: `$env:LESSON_RENDER_GL="angle"; $env:LESSON_RENDER_CONCURRENCY="1"; python scripts/video-method/vp.py export <slug>`. Keep full image/audio/sync/effects QA; use the software default if local acceleration is unavailable. Implementation: `scripts/video-method/render-lesson-segments.mjs`. The original D.2 render-settings receipt is no longer present locally.
