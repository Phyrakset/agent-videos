# agent-videos (Claude Onboarding & Workspace Entry)

> **Start here on any desktop.** This repository is a multi-agent Khmer educational presenter video studio.

## 1. First-time setup check on a new desktop

Docs in this repository were originally authored when the workspace lived at `D:/My Agent`. **Treat any `D:/My Agent/...` path in documentation as this repository's root directory.**

Before doing video work on a freshly cloned desktop:
1. Run `python setup-machine.py --check` from the repo root.
2. If skill links or `multi-ai-harness/projects.json` are not configured for this machine's path, run `python setup-machine.py` (recreates the `.claude/skills` and `.agents/skills` links pointing to the canonical `video-generate/khmer-stats-video/.agents/skills/` folder and updates `multi-ai-harness/projects.json`).
3. Ensure dependencies are installed:
   - Node 18+ and `npm install` inside `video-generate/khmer-stats-video`
   - Full FFmpeg build on `PATH` and Python 3.12+ (with Playwright for web captures)
   - Run `python scripts/video-method/vp.py doctor` inside `video-generate/khmer-stats-video`

## 2. Mandatory reading order (every session)

Read these files before planning, scripting, editing, or rendering any video:
1. `AGENTS.md` — workspace map of all projects, shared rules, and multi-agent coordination.
2. `video-generate/VIDEO-METHOD.md` — approved production standard, layout zones, live captions, audio mastering, and 12-point quality gate.
3. `video-generate/WORK-BOARD.md` — active lesson claims (`vp.py claims`). Never duplicate or overwrite a lesson held by another agent.
4. `video-generate/SESSION-MEMORY.md` — latest completed lessons, standing user preferences, and handoff context.
5. Canonical agent skills (single source of truth):
   - `video-generate/khmer-stats-video/.agents/skills/video-series/SKILL.md` — what to do for short prompts (`new book`, `new topic`, `next video`, `status`, `hand off`).
   - `video-generate/khmer-stats-video/.agents/skills/khmer-presenter-video/SKILL.md` — how every video must look, sound, and pass QA.

## 3. What is intentionally excluded from Git (Public Repo Safety)

Because this repository is **public**, sensitive, copyrighted, and multi-gigabyte local assets are gitignored and **must never be committed**:

```text
video-generate/my-voice/                              # Private original voice recordings
video-generate/khmer-stats-video/private/             # Private VoxCPM2 voice profile, reference WAV, GGUF models
video-generate/khmer-stats-video/public/audio/lesson-* # Generated cloned voice WAVs (per-lesson audio)
video-generate/khmer-stats-video/public/audio/sfx/    # Regenerated in seconds via `npm run sfx:build`
video-generate/khmer-stats-video/public/images/lesson-*/*.png|jpg # Per-lesson downloaded images (provenance.json is tracked)
video-generate/khmer-stats-video/public/presenter/lesson-* # Per-lesson copies (auto-copied from presenter-poses-v2.png)
video-generate/khmer-stats-video/out/                 # Final rendered MP4s & delivery artifacts
video-generate/khmer-stats-video/build/               # Temporary render caches
video-generate/knowledge/book/*.pdf                   # Copyrighted source book PDFs
AI-Shared-Brain/Projects/video-generate/Project Library/ # Regenerated via `vp.py knowledge`
multi-ai-harness/narration-jobs/ & *.sqlite3          # Local runtime queue & mailbox DB
VoxCPM/                                               # Separate repo: https://github.com/Phyrakset/VoxCPM.git
```

**Khmer Voice (VoxCPM2) & Companion `VoxCPM` Repo — How Agents Bootstrap on Any Desktop:**
- **One-command voice bootstrap on a new Windows desktop:**
  If the user has placed their reference audio (for example a local reference WAV) inside `video-generate/khmer-stats-video/private/voice/reference/`, run:
  ```bash
  python setup-machine.py --bootstrap-voice
  ```
  This single command automatically:
  1. Installs the open-source MIT `llama-tts-server.exe` binary from `video-generate/khmer-stats-video/runtime/win64/` into `private/voice/bin/` (and verifies its SHA-256).
  2. Downloads the two public **VoxCPM2 GGUF models (~3.4 GB)** from `https://huggingface.co/DennisHuang648/VoxCPM2-GGUF` into `private/voice/models/` (and verifies publisher SHA-256 checksums).
  3. Normalizes a 16 kHz mono PCM16 copy of the user's reference WAV (keeping the original untouched), generates `private/voice/profile.json`, and writes a gitignored local approval digest file alongside it so `multi-ai-harness/Start-Narration-Worker.cmd` and `vp.py voice` work immediately!
  - Alternatively, if the user copied `private/voice/` directly from the original PC, `profile.json` is preserved untouched and matches `APPROVED_PROFILE` (`669f4d94...`). **Never manually edit `profile.json`** — `multi-ai-harness/harness/narration.py` verifies its SHA-256 hash.
- **Companion repo (`VoxCPM/`):** Hosted separately at `https://github.com/Phyrakset/VoxCPM.git` (reference & future LoRA training; production narration does NOT run from `VoxCPM/`). Pull it with `python setup-machine.py --with-voxcpm`.
- **Working before any voice reference exists:** You CAN still do full **lesson preparation** (`vp.py claim <slug> --agent claude-code --stage prep`) and release as `prep-done`. **NEVER** substitute a generic TTS voice or call a silent/draft render a finished video.

## 4. Day-to-day workflow rules

- Run pipeline commands from `video-generate/khmer-stats-video` using `python scripts/video-method/vp.py <command>` with `VP_AGENT=claude-code` (or your agent name) set in the environment.
- Claim before working (`vp.py claim <slug> --agent claude-code --stage prep|production|full`) and release when done (`vp.py release <slug> --agent claude-code --status prep-done|done|abandoned`).
- Never delete knowledge or finished videos; archive to a dated folder under `_archive/` with a manifest instead.
- After editing any instruction, skill, or path reference, run `python scripts/video-method/workspace_check.py` inside `video-generate/khmer-stats-video`.
