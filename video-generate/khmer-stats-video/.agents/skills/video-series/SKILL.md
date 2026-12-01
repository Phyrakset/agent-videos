---
name: video-series
description: Turn any new source (a book or PDF, a research topic, a problem to explain, a YouTube or local video, web articles) into a series of Khmer narrated presenter videos, from short prompts such as "new book", "new topic", "new problem", "next video", "status" or "hand off to codex". Use whenever the user wants videos made from a new book, subject, problem or source, or wants the next video of an existing series. Works for Claude, Codex, Antigravity and other agents on this laptop.
---

# Video series from any source

You turn a source into a full lesson-by-lesson video series, using the pipeline in `D:/My Agent/video-generate`. This skill decides **what to do** for each short prompt. The companion skill `khmer-presenter-video` (same folder) holds **how each video must look and sound**, and you follow it when making a video.

Read once per session, in this order: `D:/My Agent/AGENTS.md` (workspace map), `D:/My Agent/video-generate/VIDEO-METHOD.md`, `D:/My Agent/video-generate/knowledge/NEW-BOOK-VIDEO-PIPELINE.md`, `D:/My Agent/video-generate/SESSION-MEMORY.md`.
All commands run in `D:/My Agent/video-generate/khmer-stats-video` as `python scripts/video-method/vp.py <command>`. Run `vp.py doctor` first. Fix every FAIL before you continue.

## Short prompts and what to do

The user may write them loosely. Match the intent and fill in sensible defaults: audience "Cambodian students, ages 15–18", Khmer narration with English technical terms. Ask only for what you truly cannot infer, such as which file or which topic.

### `new book <Title> | <pdf path>` (also: new PDF, new textbook)
Setup only: no render, no narration.
1. `vp.py new-source "<Title>" --type book --file "<pdf>" --author "<Author>"` (the PDF is copied into `knowledge/book/`).
2. `vp.py extract "<Title>"`. Verify the detected page offset on 3 pages by reading `extracted/pages/`.
3. Write `chapters-and-lessons.md` (every heading, book page + PDF page), one `chapter-NN-*/concepts.md` per chapter (name, simple explanation, why it matters, page + short quote), and fill `videos/LESSON-ORDER.md` in teaching order. Read the real pages and never write from memory.
4. Add the source to `knowledge/README.md`. Report counts (chapters, lessons, concepts), the page rule and anything unclear.

### `new topic <Title> | <questions to answer>` (also: research, explain a subject)
### `new problem <Title> | <the problem>` (also: how to solve, why does X happen)
Setup only.
1. `vp.py new-source "<Title>" --type topic`.
2. Research online from primary sources only: official docs, papers, standards, government data, the user's own files. Open each source and log it in `research.md` with URL, date and what it supports. Never cite a search snippet or memory.
3. For a problem, structure the lessons as: what the problem is, why it happens (causes with evidence), how to diagnose it, how to fix or prevent it, and a worked example. For a topic, go from basics to applications.
4. Write `chapters-and-lessons.md` (with URL or section references instead of pages), `concepts.md` per part, and `videos/LESSON-ORDER.md`. Report the plan and open questions.

### `new video-source <url or file>` or `new web <url> <url> ...`
Same as a topic, with `--type video --url/--file` or `--type web --url ...`. `vp.py extract` saves captions or transcript (`faster-whisper` for local files) or the page text. Treat machine transcripts as drafts and check names and numbers.

### `next video <Title>` (also: make the next lesson, continue <Title>)
One lesson per run, completely. Follow `knowledge/<Title>/videos/NEXT-LESSON-VIDEO-PROMPT.md` exactly. In short:
check `video-generate/WORK-BOARD.md` (`vp.py claims`) → first row of LESSON-ORDER that is not DONE **and not claimed by another agent** → `vp.py claim <slug> --agent <you> --stage full` (or only `production` if the board lists it as prep-done: then skip straight to voice) → `vp.py new-video --source "<Title>" --number <n.n> --topic <topic> --title "<clear title>"` → write `narration-script.json`, `plan.py`, `SCENE-PLAN.md`, `sources.md`, `Video.tsx` (replace every TODO; give the video its own look) → visual plan per part: **at least 3 real images** (`find-image.py … --sheet` searches Commons + Openverse, `--part`; book figures `book-figure.py`; official pages `capture-web.py`) and a kit visual for every other part (`references/visual-kit.md`), then `vp.py images` → `vp.py draft` + `vp.py stills` and **look** → **show the user the Khmer script and wait for approval** (unless they gave standing approval) → `vp.py voice` (narration worker must be running) → `vp.py assemble` → `vp.py stills` → `vp.py export` → `vp.py qa` + effects sheet → DELIVERY.md, LESSON-ORDER DONE, SESSION-MEMORY line → `vp.py release <slug> --agent <you> --status done` → `vp.py knowledge` (sources, research URLs and image credits into Obsidian for every agent). Before researching, search what is already known: `memory_search` or `knowledge/SOURCES-REGISTRY.md` and `knowledge/MEDIA-LIBRARY.md`.
Slugs are `lesson-<n>-<n>-<topic>` (narration worker rule). For a topic or problem series, number the parts 1.1, 1.2, …

### `status <Title>`
`vp.py status "<Title>"` and a summary of LESSON-ORDER: done, in progress, next.

### `hand off <Title> to codex|antigravity` (or: let Codex do the next video)
From a laptop shell: `vp.py agent codex --task next-lesson --source "<Title>" --detach` (`vp.py agents` shows progress). From a cloud session without a shell: send mailbox `task_request` to `codex` or `antigravity`, with context "Use the video-series skill: next video <Title>". It runs while `khmer-stats-video/Start-Agent-Runner.cmd` is open.

## Rules (all agents)
- Authorized VoxCPM2 Khmer voice only (via `vp.py voice` / the harness worker). Never a generic TTS voice. Never call a silent or captions-only video finished.
- Facts from the opened source, quoted with page, timestamp or URL. Recompute every number. Label illustrations as "not from the source".
- **Keep sources apart.** Every knowledge file starts its title with the source title (e.g. `# <Source Title> · Chapter 2 · …`, lesson-plan headings `## [<Source Title>] L03 · …`). Lesson numbers repeat between sources ("Lesson 1.1" exists in several), so always name the source when you search (`memory_search "<Source Title> 1.1"`) and use a note only if its `knowledge_source` (vault mirror property / banner) matches the series you are making.
- Never delete knowledge or finished videos. Archive with a manifest instead. Setup prompts never render or queue narration.
- Every video: topic-specific title, voiceover + SFX + ducked music, real licensed images only where they teach, VIDEO-METHOD §10 quality gate.
- End every run with a short report: what was done, files and links, checks passed, what is still pending (for example human pronunciation review).
