# Prompt Template — Chapter Video Prompts

Use this to make 60-second video prompts for one chapter of *Build a Large Language Model (From Scratch)*.
Replace the parts in [brackets], then copy the whole block into your agent.

Already done: the 14 whole-book video prompts in `videos/` (fact-checked). Use this template for deeper, chapter-by-chapter videos.

```
Work in D:/My Agent/video-generate.
Source book: "Build a Large Language Model (From Scratch)" by Sebastian Raschka (2024).
- PDF: [path to the PDF]
- Already-checked concept list: knowledge/Build a Large Language Model (From Scratch)/chapter-[NN]-*/concepts.md
- Page rule: PDF page = printed book page + 22. Always give both.

TASK: Chapter [number]. Do NOT render any video in this task. Only write prompts.

Step 1 — Pick topics
List every concept, method or strategy in this chapter. Rank them for a 60-second video:
one clear idea, a strong visual, a link to students' daily life, and real examples or numbers in the book.
Write prompts for the best [5] only. Then list the others in a table with a one-line reason they were skipped.

Step 2 — For each chosen topic, write one COPY-PASTE PROMPT. Put each in its own code block, with a title above it.
Each prompt must be self-contained, because the new chat will NOT have the book. Include:
1. Topic name and a clear video title
2. Key knowledge from the book in simple words (3–5 sentences), each with book page + PDF page
3. 2–4 short exact quotes from the book that support it, with pages
4. Why this concept or method matters (only reasons stated in the book)
5. One everyday example from Cambodia, labelled "ILLUSTRATION – not from the book".
   No invented facts, prices or statistics about Cambodia.
6. Audience: [high school students, ages 15–18], no coding background
7. Language: simple Khmer. Technical terms in English in brackets the first time. Keep every number exactly as in the book.
8. Format: vertical 1080x1920, about 60 seconds, narration max ~110 English words (or the Khmer equivalent).
   Strong hook in the first 5 seconds → 3 simple steps → one closing question.
9. Output wanted from the new chat:
   a) scene table: time | Khmer narration | short on-screen text | visual (chart/diagram/animation) |
      presenter pose (curious question / open-hand explanation / pointing left / pointing right / thoughtful / friendly closing)
   b) fact-check table: each claim → book page → supported / illustration
   c) then build the video with $khmer-presenter-video in khmer-stats-video: read AGENTS.md and the skill first,
      reuse my presenter poses and cloned Khmer voice, no shaded box around me, clear animated slides,
      Khmer captions timed to the measured narration, a new composition, and keep earlier videos.

Rules
- Do not add anything that is not in the book, except the labelled Cambodia illustration.
- If the book is unclear or doesn't cover something, write "NOT IN BOOK" instead of guessing.
- After writing all the prompts, re-check every claim and number against the PDF. Fix or remove anything unsupported, and list the fixes at the end.
- Save the prompts to knowledge/Build a Large Language Model (From Scratch)/videos/chapter-[NN]/ as one VIDEO-PROMPT.md per topic.
```

## Chapter folder names
| Chapter | Folder |
|---|---|
| 1 | chapter-01-understanding-llms |
| 2 | chapter-02-working-with-text-data |
| 3 | chapter-03-coding-attention-mechanisms |
| 4 | chapter-04-implementing-gpt-model |
| 5 | chapter-05-pretraining-on-unlabeled-data |
| 6 | chapter-06-fine-tuning-for-classification |
| 7 | chapter-07-fine-tuning-to-follow-instructions |
| App. A | appendix-a-introduction-to-pytorch |
| App. D | appendix-d-training-loop-improvements |
| App. E | appendix-e-lora-fine-tuning |
