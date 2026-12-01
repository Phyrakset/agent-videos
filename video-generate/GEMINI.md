# Gemini / Antigravity instructions for this workspace

Workspace map for all related projects: `D:/My Agent/AGENTS.md`. New source or video: `knowledge/NEW-BOOK-VIDEO-PIPELINE.md` and `vp.py`.

This workspace's rules live in shared files that every agent (Claude, Codex/GPT, Gemini/Antigravity, Cursor) follows. Before any video planning, scripting or rendering, read in this order:

1. `D:/My Agent/video-generate/VIDEO-METHOD.md`: the approved method, including the §10 quality gate.
2. `D:/My Agent/video-generate/AGENTS.md`, then `D:/My Agent/video-generate/khmer-stats-video/AGENTS.md`.
3. `D:/My Agent/video-generate/khmer-stats-video/.agents/skills/khmer-presenter-video/SKILL.md` and its `references/`: `tool-playbook.md` (what Node, FFmpeg and Playwright can do; proven recipes; use your own judgment within its rules), `tools.md` (setup and paths), `sound-design.md` (voiceover, SFX, music bed), `real-images.md` (per-part image plan, so each image fits its part and the video title; licensed real images, screenshots, research), `effects.md`, `accuracy.md`, `workflow.md`.
4. `D:/My Agent/video-generate/SESSION-MEMORY.md`.

Then run `npm run tools:check` inside `khmer-stats-video/`. Use the user's authorized VoxCPM2 Khmer voice only, never a generic TTS voice. Keep English technical terms in English. Never overwrite finished videos. A request that only asks for instructions must not trigger a render.
