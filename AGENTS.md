# D:/My Agent: workspace map (read first, every agent)

This root holds four related projects that work together. Claude, Codex/GPT, Gemini/Antigravity and Cursor all follow this map. Each project keeps its own detailed rules; this file says **what each one is for and how they connect**, so nothing is duplicated or contradicted.

| Folder | Role | Its own rules |
|---|---|---|
| `video-generate/` | **Video production.** Knowledge from books / PDFs / videos / web research → Khmer narrated presenter videos (Remotion, FFmpeg, Playwright). | `video-generate/AGENTS.md`, `VIDEO-METHOD.md`, skill `khmer-stats-video/.agents/skills/khmer-presenter-video/` |
| `multi-ai-harness/` | **Coordination + voice worker.** MCP mailbox between agents (task_request / task_claim / task_report), the auto-approved **narration worker** (VoxCPM2), memory proposals, Gradio control panel. | `multi-ai-harness/README.md` |
| `AI-Shared-Brain/` | **Shared memory (Obsidian vault).** Approved, durable notes per project (`Projects/video-generate/`). Agents read it; they change it only through harness `memory_propose` → human approval. | vault notes; `multi-ai-harness/README.md` § Session memory |
| `VoxCPM/` | **Upstream VoxCPM2 source** (model code, LoRA fine-tune, web UI). Reference and future voice training only. Production narration does **not** run from here. | `VoxCPM/README.md` |

## Short prompts (any agent)

The skill **`video-series`** turns short prompts into the whole pipeline: `video-series: new book <Title> | <pdf>`, `new topic …`, `new problem …`, `next video <Title>`, `status <Title>`, `hand off <Title> to codex`. Card: `video-generate/knowledge/SHORT-PROMPTS.md`. Skills live once in `video-generate/khmer-stats-video/.agents/skills/` and are linked into `.claude/skills` and `.agents/skills` (root, video-generate, khmer-stats-video) and `~/.codex/skills`; Antigravity loads them through `~/.gemini/config/skills.json` (it ignores folder links).

## How they connect (single source of truth for each thing)

| Thing | Lives in | Used by |
|---|---|---|
| Source files (book PDFs, videos) | `video-generate/knowledge/book/` (library) | `vp.py extract` |
| Knowledge per source (chapters, concepts, lesson order) | `video-generate/knowledge/<Source>/` | scripts, fact checks, prompts |
| Video code, assets, renders | `video-generate/khmer-stats-video/` | Remotion |
| Narration script per video | `khmer-stats-video/src/videos/<slug>/narration-script.json` | harness worker reads it |
| Voice synthesis | harness worker (`Start-Narration-Worker.cmd`) → local VoxCPM2 runtime in `khmer-stats-video/private/voice/` (approved profile only) | delivers WAVs to `public/audio/<slug>-voiced/chunks/` |
| Private voice reference + profile | `khmer-stats-video/private/voice/` and `video-generate/my-voice/` | never copy into the vault, prompts or other projects |
| Approved long-term memory | `AI-Shared-Brain/Projects/<project>/` | read at session start; change via `memory_propose` |
| Source knowledge in Obsidian (books, research, web URLs, image credits, per-video notes) | `video-generate/knowledge/` (authoritative) → mirrored to `AI-Shared-Brain/Projects/video-generate/Project Library/` by `vp.py knowledge` | every agent: `memory_search` / `memory_read`; start at `knowledge/SOURCES-REGISTRY.md` and `knowledge/MEDIA-LIBRARY.md` |
| Session handoff (fast, local) | `video-generate/SESSION-MEMORY.md` | read before video work; update after |
| Tasks between agents | harness mailbox (`task_*` tools) | Claude coordinates video-generate |

## Asking Codex or Antigravity to do work on this laptop

A cloud session (e.g. Claude Desktop without a laptop shell) cannot run commands here. It can still get work done:

| Need | How |
|---|---|
| Voice (narration) | `narration_submit` through the harness mailbox. Processed while `multi-ai-harness/Start-Narration-Worker.cmd` is open. Jobs after the first wait (`waiting_for_previous_video`) until the previous lesson's export passes; this keeps book order. |
| Any laptop work (render, export, QA, fixes) | `task_request` with `recipient: "claude-code"`, `"codex"` or `"antigravity"` through the mailbox. Processed while `video-generate/khmer-stats-video/Start-Agent-Runner.cmd` is open: it claims the task, runs that agent unattended (`claude -p` from the VS Code extension / `codex exec` / `agy -p`), and posts the agent's final message back with `task_report`. One task at a time. `claude-code` (added 2026-11-23) is Claude Code on the laptop: Claude Desktop uses it for every step it cannot do itself. A run that hits a usage limit or ends without a report is posted as `blocked`, not `completed`. After the mailbox agent list changes, restart Claude Desktop so it sees the new recipient. |
| From a laptop shell (Claude Code, a terminal) | `python scripts/video-method/vp.py agent codex --task chapter7-next --detach` (or `--task next-lesson --source "<Title>"`, or any prompt). `vp.py agents` lists background runs; logs in `khmer-stats-video/build/agent-runs/`. |

Tasks claimed by a desktop session that went idle stay `running` forever; restart them with `Start-Agent-Runner.cmd --adopt <request_id> ...`. Codex runs in its workspace-write sandbox; Antigravity needs `--full-antigravity` to run terminal commands unattended (its auto mode is not available on this account).

## Rules that hold across all projects

1. **One pipeline for videos:** `python scripts/video-method/vp.py` in `video-generate/khmer-stats-video` (see `video-generate/knowledge/NEW-BOOK-VIDEO-PIPELINE.md`). Video slugs are `lesson-<n>-<n>-<topic>` because the narration worker only accepts that form.
2. **Voice:** only the user's authorized VoxCPM2 profile, only through the harness worker or the project's own scripts. Never a generic TTS voice. Never move or copy the private reference.
3. **Never delete knowledge or finished work.** Clean-ups move files to a dated `_archive/` folder with a manifest; the user deletes archives.
4. **Memory:** read `AI-Shared-Brain/Projects/<project>/` and `SESSION-MEMORY.md` at the start; propose durable procedure changes through the harness, do not edit vault notes directly. **Exception (user decision 2026-11-22):** `vp.py knowledge` (auto after `new-source`, `extract` and a passing `qa`) refreshes ONLY the vault's read-only "Project Library" mirror and its index from the project, so all source knowledge stays searchable in Obsidian and by every agent. It never deletes; notes edited in Obsidian are backed up to `khmer-stats-video/_archive/<date>-vault-library-backup/` first. The live project files win when they differ.
5. **Paths:** refer to other projects by these root-relative paths (`D:/My Agent/<folder>/…`). If a project moves, update this map and `multi-ai-harness/projects.json` together.
6. An instructions-only request never triggers a render or a narration job.
7. **No duplicated work between agents:** before working on a lesson, read `video-generate/WORK-BOARD.md` (`vp.py claims`), claim the lesson (`vp.py claim <slug> --agent <you> --stage prep|production|full`), and release it with a status when you stop (`prep-done`, `done`, `abandoned`). Never work on a lesson another agent holds; do not redo the prep of a `prep-done` lesson. Set `VP_AGENT=<you>`; the pipeline refuses lesson commands on someone else's claim. Heavy steps (voice, render, export) run one at a time on this laptop.
8. **Check consistency after changing any instruction, skill or path:** `python scripts/video-method/workspace_check.py` in `video-generate/khmer-stats-video` (also part of `vp.py doctor`). It verifies every file reference in AGENTS/CLAUDE/GEMINI/skill/README/vault notes, the skill links (`.agents/skills` and `.claude/skills` at root, video-generate and khmer-stats-video all point to the one real skill), the harness project config and narration worker paths, and every `vp.py` / `npm run` command named in docs.
