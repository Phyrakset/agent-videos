# Prompt — Cover Every Lesson in the Book (no skips)

Use this after the first 14 videos are planned. It makes sure every lesson in the book has a video.
Run it once. Then make the new videos one at a time with `MAKE-ONE-VIDEO-PROMPT.md`.

```
Work in D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/.
PDF: [path to the PDF]. Page rule: PDF page = printed book page + 22.
Do NOT render any video in this task. Only plan and write prompts.

Goal: every lesson in the book is covered by at least one video. Nothing is skipped.

Step 1 — Coverage map
- Use chapters-and-lessons.md as the master list. Every numbered lesson and sub-lesson
  (e.g. 3.5.1), in Chapters 1–7 and Appendices A, D and E, is one row.
- For each row, check the existing videos in videos/video-*/VIDEO-PROMPT.md.
- Write videos/COVERAGE.md as a table:
  lesson | title | book page | PDF page | covered by (video number or "NONE") | status
- Status options: COVERED / PARTLY COVERED / NOT COVERED.

Step 2 — Plan videos for every gap
- Every NOT COVERED or PARTLY COVERED lesson must get a video.
- You may group 2–3 closely related lessons into one video, but list every lesson it covers.
- Format by difficulty:
  - Simple idea → 60-second short (vertical 1080x1920)
  - Code or math heavy (e.g. layer norm, data loaders, PyTorch training loop) → split it into
    a "Part 1 / Part 2" set of 60-second shorts, or a 2–3 minute lesson. Explain the idea in plain words, with no code on screen.
- Continue the numbering from the last video (video-15, video-16, …). Folder name: video-NN-short-topic-name.

Step 3 — For each new video, create two files (same style as the existing ones)
- VIDEO-PROMPT.md: title, lessons covered, book and PDF pages, why it works as a video,
  hook, scene table (time | narration | on-screen visual | presenter pose),
  key facts with pages, labelled illustrations, ready-to-paste prompt.
  Audience: students in Cambodia aged 15–18, Khmer voiceover, English master script ≤ 110 words per 60 seconds.
- FACT-CHECK.md: every claim and number → exact quote from the PDF → page → Supported / Illustration.
  If a claim is not in the book, fix it or remove it, and list the fix.

Step 4 — Final check (must pass before you finish)
- Re-open COVERAGE.md. Every row must now be COVERED. If any row is still NONE, go back to Step 2.
- Update videos/README.md: add the new videos to the list and the teaching order (simple → advanced, following the chapter order).
- Report: the number of lessons, how many were already covered, how many new videos you created, and any lesson the book explains too little to make a video from (say "NOT ENOUGH IN BOOK" — don't invent).
```

After this, make each new video with `MAKE-ONE-VIDEO-PROMPT.md` (change the number: 15, 16, …).
