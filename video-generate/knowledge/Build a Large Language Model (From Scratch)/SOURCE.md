# Build a Large Language Model (From Scratch)

<!-- Source card added 2026-11-22 to match the standard layout (knowledge/README.md). Nothing in this folder was moved or deleted. Machine-readable copy: source.json. -->

| Field | Value |
|---|---|
| Type | book (PDF) |
| Author | Sebastian Raschka (Manning, 2024) |
| Original file | `knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf` (do not rename: lesson sources.md files cite this path) |
| SHA-256 | `d7865cabfb42af2e51adc5d4895d656623fa42edf3e1c7c9c6761a88f176b930` |
| Companion code | https://github.com/rasbt/LLMs-from-scratch (chapter notebooks used for fact checks) |
| Page rule | PDF page = book page + 22 (verified by hand; `vp.py extract` auto-detection agrees on 178 pages) |
| Audience | Cambodian learners; Khmer narration, English technical terms |

## Where things are

| What | File |
|---|---|
| Every chapter / lesson with pages | `chapters-and-lessons.md` |
| Concepts per chapter | `chapter-NN-*/concepts.md`, `appendix-*/concepts.md` |
| Master video queue (book order) | `videos/LESSON-ORDER.md` |
| Paste-once next-video prompt | `videos/NEXT-LESSON-VIDEO-PROMPT.md` |
| Chapter 7 + appendix render queue (in progress) | `videos/CHAPTER-7-RENDER-QUEUE.md` |
| Per-lesson deliveries | `videos/lessons/LNN-*/`, earlier short videos in `videos/video-NN-*/` |
| Chapter prompt template (older manual flow) | `PROMPT-TEMPLATE.md` |

## New videos for this book

Use `vp.py new-video --source "Build a Large Language Model (From Scratch)" --number <n.n> --topic <topic> --title "<title>"` (appendix A = 10, D = 13, E = 14 in slugs, as already used). The page text can be extracted locally with `vp.py extract` if needed (writes `extracted/`, read-only use).
