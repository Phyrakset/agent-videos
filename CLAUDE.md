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

**Khmer Voice (VoxCPM2) & Companion `VoxCPM` Repo — How Agents Work With Them:**
- **Companion repo (`VoxCPM/`):** Hosted separately at `https://github.com/Phyrakset/VoxCPM.git` (for model reference and future LoRA training; production narration does NOT run from `VoxCPM/`). Pull it alongside this workspace with `python setup-machine.py --with-voxcpm` (or `git clone https://github.com/Phyrakset/VoxCPM.git VoxCPM`).
- **Production Khmer voice runtime (`video-generate/khmer-stats-video/private/voice/`):** Uses relative paths inside `profile.json`, so it works on any drive/folder once present:
  - The two public **VoxCPM2 GGUF models (~3.4 GB)** exceed GitHub's 100 MB file limit; download them on any desktop with `python setup-machine.py --download-models` (pulls from `https://huggingface.co/DennisHuang648/VoxCPM2-GGUF`).
  - The user's **private voice reference, `profile.json`, and `bin/llama-tts-server.exe`** (~19 MB) are kept out of public Git for voice privacy and must be transferred privately into `video-generate/khmer-stats-video/private/voice/`. **Never modify `profile.json`** — `multi-ai-harness/harness/narration.py` checks its SHA-256 hash before auto-approving synthesis.
  - Once `private/voice/` is in place, start `multi-ai-harness/Start-Narration-Worker.cmd` and submit lessons through `vp.py voice <slug>`.
- **Working on a desktop before `private/voice/` is copied:**
  - You CAN do full **lesson preparation** (`vp.py claim <slug> --agent claude-code --stage prep`): source research, fact-checking, Khmer `narration-script.json`, `plan.py`, `SCENE-PLAN.md`, `image-plan.json` (≥ 3 real licensed images), `Video.tsx` (with `<K.Shell live captionBudget={46} />`), silent draft stills (`vp.py draft` + `vp.py stills`), and release the lesson as `prep-done` for a machine that has the private VoxCPM2 voice profile.
  - **NEVER** substitute a generic TTS voice or call a silent/draft render a finished video.

## 4. Day-to-day workflow rules

- Run pipeline commands from `video-generate/khmer-stats-video` using `python scripts/video-method/vp.py <command>` with `VP_AGENT=claude-code` (or your agent name) set in the environment.
- Claim before working (`vp.py claim <slug> --agent claude-code --stage prep|production|full`) and release when done (`vp.py release <slug> --agent claude-code --status prep-done|done|abandoned`).
- Never delete knowledge or finished videos; archive to a dated folder under `_archive/` with a manifest instead.
- After editing any instruction, skill, or path reference, run `python scripts/video-method/workspace_check.py` inside `video-generate/khmer-stats-video`.
