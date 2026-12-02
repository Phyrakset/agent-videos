# agent-videos

A multi-agent workspace for turning books, technical research, and structured knowledge into **Khmer educational presenter videos** (1080 × 1920 vertical Remotion videos with Khmer narration, English technical terminology, live active-word captions, sound design, and licensed visuals).

Designed to be operated collaboratively by **Claude Code / Claude Desktop**, **Codex**, **Antigravity**, and **Cursor** — locally or across desktops.

---

## Repository Structure

| Folder | Role | Key Entry Docs |
|---|---|---|
| `video-generate/` | **Video production studio.** Knowledge bases per source (`knowledge/`), lesson order, work board (`WORK-BOARD.md`), session memory (`SESSION-MEMORY.md`), and the Remotion project (`khmer-stats-video/`). | `video-generate/AGENTS.md`, `video-generate/VIDEO-METHOD.md` |
| `video-generate/khmer-stats-video/` | **Remotion video engine & CLI pipeline (`vp.py`).** Reusable visual kit, live captions, presenter poses, sound design (`SfxTrack` / `MusicBed`), Playwright web captures, Wikimedia/Openverse image finder, and QA gates. | `video-generate/khmer-stats-video/scripts/video-method/README.md` |
| `video-generate/khmer-stats-video/.agents/skills/` | **Canonical agent skills** (`video-series` and `khmer-presenter-video`). Single source of truth linked into `.claude/skills` and `.agents/skills` by `setup-machine.py`. | `SKILL.md` in each skill folder |
| `multi-ai-harness/` | **Multi-agent coordination MCP server, Gradio control panel, and narration worker.** Provides mailbox handoffs (`task_*`), shared Obsidian memory proposals (`memory_*`), and ordered VoxCPM2 narration jobs (`narration_*`). | `multi-ai-harness/README.md` |
| `AI-Shared-Brain/` | **Obsidian shared memory vault.** Approved project notes plus the read-only `Project Library/` mirror synced by `vp.py knowledge`. | `AI-Shared-Brain/Projects/video-generate/Overview.md` |
| `setup-machine.py` | **Cross-machine bootstrap script.** Recreates skill links, configures `multi-ai-harness/projects.json` for your cloned path, and audits prerequisites. | Run `python setup-machine.py --check` |

> **Upstream voice repository (separate repo):** `VoxCPM/` is maintained separately at [Phyrakset/VoxCPM](https://github.com/Phyrakset/VoxCPM) and is intentionally excluded from this repository.

---

## Quick Setup on a New Desktop

### 1. Clone and bootstrap links & paths

```bash
git clone https://github.com/Phyrakset/agent-videos.git
cd agent-videos
python setup-machine.py
```

What `setup-machine.py` does:
- Creates directory links (NTFS junctions on Windows, symlinks on macOS/Linux) in `.claude/skills`, `.agents/skills`, `video-generate/.claude/skills`, `video-generate/.agents/skills`, and `video-generate/khmer-stats-video/.claude/skills` pointing to the single canonical `video-generate/khmer-stats-video/.agents/skills/` folder.
- Updates `multi-ai-harness/projects.json` so `workspace`, `memory`, and `vault` point to your actual cloned directory.
- Optional: pass `--global` to also register `~/.codex/skills` and `~/.gemini/config/skills.json` (for Codex and Antigravity).

### 2. Install runtime dependencies

1. **Node.js 18+** and Remotion packages:
   ```bash
   cd video-generate/khmer-stats-video
   npm install
   ```
2. **Full FFmpeg build** on `PATH` (Remotion's bundled FFmpeg is minimal and lacks filters needed for QA/overlays):
   - Windows: `winget install Gyan.FFmpeg`
   - macOS: `brew install ffmpeg`
   - Linux: `sudo apt install ffmpeg`
3. **Python 3.12+** (plus Playwright for real web screenshots):
   ```bash
   pip install playwright pillow numpy scipy
   playwright install chromium
   ```
4. **Multi-AI Harness (optional — for MCP mailbox, Gradio UI, and narration worker):**
   ```bash
   cd multi-ai-harness
   python -m venv .venv
   # Windows:
   .venv\Scripts\pip install -r requirements-ui.txt
   # macOS / Linux:
   .venv/bin/pip install -r requirements-ui.txt
   ```

### 3. Build local SFX, sync Obsidian mirror, and verify

```bash
cd video-generate/khmer-stats-video
npm run sfx:build
python scripts/video-method/vp.py knowledge
npm run tools:check
python scripts/video-method/vp.py doctor
```

---

## What Is Intentionally Excluded from Git (and How to Add Locally)

Because this repository is **public**, private, copyrighted, and very large files are excluded via `.gitignore`:

| Excluded Path | Why Excluded | Needed For |
|---|---|---|
| `video-generate/my-voice/` | Private original voice recordings | Rebuilding the voice reference |
| `video-generate/khmer-stats-video/private/` | Private VoxCPM2 voice profile (`profile.json`) + 3.4 GB GGUF weights | Local Khmer voice synthesis (`vp.py voice` / `Start-Narration-Worker.cmd`) |
| `video-generate/khmer-stats-video/public/audio/lesson-*/` | ~1.3 GB of generated cloned voice WAVs | Re-exporting already-voiced lessons |
| `video-generate/khmer-stats-video/public/audio/sfx/` | ~11 MB of procedurally generated WAVs | Regenerated locally via `npm run sfx:build` |
| `video-generate/khmer-stats-video/public/images/lesson-*/*.png\|jpg` | ~66 MB of per-lesson cached screenshots/photos | Metadata (`provenance.json`, `MEDIA-CREDITS.md`) is kept; new lessons fetch their own images |
| `video-generate/khmer-stats-video/public/presenter/lesson-*/` | ~230 MB of per-lesson duplicates | Auto-copied at runtime from the tracked `public/presenter/presenter-poses-v2.png` |
| `AI-Shared-Brain/.../Project Library/` | Auto-generated mirror of `video-generate/` | Regenerated locally via `vp.py knowledge` |
| `video-generate/knowledge/book/*.pdf` | Copyrighted source books | Re-extracting book text or cropping book figures |
| `video-generate/khmer-stats-video/out/` & `build/` | Rendered MP4s & temporary render caches | Regenerated on export |
| `multi-ai-harness/narration-jobs/` & `*.sqlite3` | Local runtime mailbox & narration queue state | Auto-created at runtime |

**Working on a second desktop without the private voice files:**
You can still prepare lessons end-to-end (`vp.py claim <slug> --agent claude-code --stage prep`): fact-checking, Khmer scripts, real licensed images, Remotion scenes, visual-kit diagrams, and silent draft stills. Release the lesson as `prep-done` so the machine holding the authorized voice profile can run synthesis, final export, and QA.

---

## Setting Up Khmer Voice (VoxCPM2) & Pulling `VoxCPM`

Khmer voice cloning uses two separate pieces — neither is committed inside this public repo (the model weights are 3.4 GB, exceeding GitHub's 100 MB limit, and the user's voice sample is private):

1. **Pull the companion `VoxCPM` repo** (reference code & future LoRA training; hosted separately at [Phyrakset/VoxCPM](https://github.com/Phyrakset/VoxCPM)):
   ```bash
   python setup-machine.py --with-voxcpm
   # equivalent to: git clone https://github.com/Phyrakset/VoxCPM.git VoxCPM
   ```
   *(Note: production narration does **not** run from `VoxCPM/`; it runs from the local native VoxCPM2 GGUF runtime in `video-generate/khmer-stats-video/private/voice/`.)*

2. **Enable production Khmer voice synthesis (`private/voice/`):**
   - **Option A — One-command self-bootstrap (recommended for a new Windows desktop):**
     Place your authorized reference voice WAV (e.g. `reference-voice.wav`) inside `video-generate/khmer-stats-video/private/voice/reference/`, then run:
     ```bash
     python setup-machine.py --bootstrap-voice
     ```
     This automatically installs the bundled open-source MIT `llama-tts-server.exe` runtime (from `video-generate/khmer-stats-video/runtime/win64/`), downloads both public VoxCPM2 GGUF weights (~3.4 GB from HuggingFace `DennisHuang648/VoxCPM2-GGUF`, SHA-256 verified), normalizes a 16 kHz mono copy of your reference WAV, and writes `private/voice/profile.json` + the gitignored `local-approved-profile.sha256` so the narration worker accepts it immediately.
   - **Option B — Copy original `private/voice/`:**
     Privately copy the entire `video-generate/khmer-stats-video/private/voice/` folder (USB / LAN / private drive) to the new desktop. Because `profile.json` uses relative paths, it works immediately on any drive. Do **not** edit `profile.json`.

3. **Run the local narration worker:**
   Keep `multi-ai-harness/Start-Narration-Worker.cmd` open (uses local port `8766`), then run `python scripts/video-method/vp.py voice <slug>` inside `video-generate/khmer-stats-video/`.

---

## Using Claude (or Codex / Antigravity) on Another Desktop

When you open this repository in **Claude Code** on another machine:
1. Claude automatically reads `CLAUDE.md` at the repo root, which directs it to run `python setup-machine.py --check`, read `AGENTS.md`, `video-generate/VIDEO-METHOD.md`, `video-generate/WORK-BOARD.md`, and `video-generate/SESSION-MEMORY.md`, and follow the two canonical skills.
2. You can give short prompts such as:
   - `status Build a Large Language Model (From Scratch)`
   - `next video Build a Large Language Model (From Scratch)`
   - `new topic <Title> | <questions>`
   - `new book <Title> | <local pdf path>`
3. Always set `VP_AGENT=<your-agent>` (e.g., `claude-code`, `codex`, `antigravity`) before running `vp.py` lesson commands so work claims in `WORK-BOARD.md` prevent duplicate effort.

---

## Running Tests & Consistency Checks

```bash
# Workspace & documentation consistency check
cd video-generate/khmer-stats-video
python scripts/video-method/workspace_check.py

# Multi-AI Harness unit tests
cd ../../multi-ai-harness
python -m unittest discover -s tests -v
```
