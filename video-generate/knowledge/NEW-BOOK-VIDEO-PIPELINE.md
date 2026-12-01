# Any source → video series (book, PDF, video, web research, topic)

**Shortest way:** use the skill `video-series` with a one-line prompt (card: `SHORT-PROMPTS.md`). This file is the detailed reference behind it.

One pipeline for every new book or topic. Workspace map: `D:/My Agent/AGENTS.md`. Method and quality rules: `D:/My Agent/video-generate/VIDEO-METHOD.md`.
All commands run in `D:/My Agent/video-generate/khmer-stats-video`:

```
python scripts/video-method/vp.py --help
```

## The flow

| Step | Command | Result |
|---|---|---|
| 0. Check tools | `vp.py doctor` | Node, FFmpeg, Playwright, SFX library, voice profile, harness, vault |
| 1. Add the source | `vp.py new-source "<Title>" --type book --file "<path.pdf>" --author "<A>"` | `knowledge/<Title>/` from `_TEMPLATE` (the original is copied into `knowledge/book/`, never moved) |
|   | video: `--type video --file lecture.mp4` or `--url https://youtube.com/…` · web: `--type web --url … --url …` · topic only: `--type topic` | |
| 2. Extract | `vp.py extract "<Title>"` | PDF → `extracted/pages/pNNNN.txt`, `toc.json`, auto page offset (verify on 3 pages) · YouTube → captions · local video → transcript (faster-whisper) · web → text + screenshot |
| 3. Map the knowledge | agent, using the prompt below | `chapters-and-lessons.md`, `chapter-NN-*/concepts.md`, `research.md`, `videos/LESSON-ORDER.md` |
| 4. Scaffold a video | `vp.py new-video --source "<Title>" --number 1.1 --topic short-topic --title "Clear Topic Title"` | `src/videos/lesson-1-1-short-topic/` (plan, Khmer script, Video.tsx with SFX + music, image plan, scene plan, sources), entry + Root, LESSON-ORDER row, draft timeline |
| 5. Write + check | edit the files, then `vp.py draft <slug>` → `vp.py stills <slug>` → look | |
| 6. Images | `find-image.py search … --sheet` → `get … --part` → `vp.py images <slug>` | each image fits its own part and the title |
| 7. Voice | `vp.py voice <slug>` (worker: `D:/My Agent/multi-ai-harness/Start-Narration-Worker.cmd`) → `vp.py voice <slug> --status` | authorized Khmer voice WAVs |
| 8. Build | `vp.py assemble <slug>` → `vp.py stills <slug>` → `vp.py export <slug>` | measured timeline, final + preview MP4, sync + effects QA |
| 9. QA + deliver | `vp.py qa <slug>`; DELIVERY.md; LESSON-ORDER → DONE; SESSION-MEMORY line | VIDEO-METHOD §10 gate |
| 10. Knowledge to Obsidian | `vp.py knowledge` (also automatic after `new-source`, `extract` and a passing `qa`; run it again after writing DELIVERY.md) | `knowledge/SOURCES-REGISTRY.md`, `knowledge/MEDIA-LIBRARY.md` and the vault Project Library updated; agents find it with `memory_search` |
| Progress | `vp.py status "<Title>"` | per-video checklist |
| Hand it to an agent | `vp.py agent codex --task next-lesson --source "<Title>" --detach` · from a cloud session: `task_request` to `codex`/`antigravity` while `Start-Agent-Runner.cmd` is open | one lesson finished unattended |

## Prompt A: map a new source (run once per source; writes files only)

```
Work in D:/My Agent/video-generate. Read D:/My Agent/AGENTS.md, VIDEO-METHOD.md and knowledge/NEW-BOOK-VIDEO-PIPELINE.md.
New source: [TITLE] ([book / PDF / video / web / topic]), file or URL: [PATH or URL], audience: [students in Cambodia, ages 15–18].
Do NOT render any video and do NOT queue narration.
1. Run vp.py new-source and vp.py extract for it. Verify the page offset on 3 pages (or check the transcript / web text).
2. Fill knowledge/[TITLE]/chapters-and-lessons.md: every chapter, lesson and sub-lesson with book + PDF page (or timestamp / URL). Skip nothing.
3. For each chapter write chapter-NN-short-name/concepts.md from the extracted pages: name, simple explanation, why it matters, page + quote.
4. For a topic or web source, research primary sources online, open them, and log each in research.md (URL, date, what it supports).
5. Fill videos/LESSON-ORDER.md in teaching order (one row per lesson video; thin lessons may be joined).
6. Report counts (chapters, lessons, concepts) and anything unclear.
```

## Prompt B: make videos (paste every time; one video per run)

```
Make the next lesson video.
Read and follow: D:/My Agent/video-generate/knowledge/[TITLE]/videos/NEXT-LESSON-VIDEO-PROMPT.md
```

That file comes from `_TEMPLATE` and lists the full per-video steps (scaffold, write, images, draft stills, script approval, voice, assemble, export, QA, delivery).

## Keep sources apart (several books and docs share the library)

- Every knowledge file names its source in its title: `# <Source Title> · …` (concepts, chapters-and-lessons, research, LESSON-ORDER, lesson plans `## [<Source Title>] Lnn · …`). The `_TEMPLATE` does this for new sources.
- `vp.py knowledge` labels every vault mirror note with `knowledge_source: "<Source Title>"`, a `source/<slug>` tag and a banner line. Video notes get the source of their series (from `narration-script.json` "source", or the one source whose notes cite the slug); others are labelled workspace or standalone.
- Lesson numbers repeat between sources. Search with the source title and use only notes whose `knowledge_source` matches the series.

## Standard folder layout

See `knowledge/README.md`. Existing sources (e.g. *Build a Large Language Model (From Scratch)*) keep their folders; they were arranged into this pattern by adding `SOURCE.md` / `source.json`, without moving or deleting knowledge.

## Older manual flow (still valid)

The original 4-step flow (book map → best topics → cover every lesson → one video at a time) is what produced the LLM-book series. Its prompts remain in `knowledge/Build a Large Language Model (From Scratch)/videos/` (`COVER-EVERY-LESSON-PROMPT.md`, `MAKE-ONE-VIDEO-PROMPT.md`). For new sources use the flow above; it does the same work with fewer manual steps.
