# Knowledge library

Everything the videos teach comes from here. **Never delete knowledge.** Add new files; fix mistakes with a dated note.

Short prompts for new books, topics and problems: [SHORT-PROMPTS.md](SHORT-PROMPTS.md).

## Sources

| Source | Type | Card | Lesson queue |
|---|---|---|---|
| Build a Large Language Model (From Scratch), Sebastian Raschka (2024) | book (PDF) | [SOURCE.md](Build%20a%20Large%20Language%20Model%20(From%20Scratch)/SOURCE.md) | [LESSON-ORDER.md](Build%20a%20Large%20Language%20Model%20(From%20Scratch)/videos/LESSON-ORDER.md) |
| AI Voice and Smart Slides (research note: speech-to-speech, LFM2-Audio, LibreOffice rendering, SSRF) | topic (research note .txt) | [SOURCE.md](AI%20Voice%20and%20Smart%20Slides/SOURCE.md) | [LESSON-ORDER.md](AI%20Voice%20and%20Smart%20Slides/videos/LESSON-ORDER.md) |

Add a row when you run `vp.py new-source`.

## Layout

```
knowledge/
  README.md                       this index
  NEW-BOOK-VIDEO-PIPELINE.md      how any source becomes a video series (vp.py)
  _TEMPLATE/                      copied by vp.py new-source; do not edit for one source
  book/                           LIBRARY of original files (PDFs, videos). Cited by path in sources.md files: do not rename.
  <Source Title>/
    SOURCE.md + source.json       type, author, original file, SHA-256, page rule, audience
    extracted/                    machine text (pages, TOC, page offset, transcripts, web text)
    sources/  research.md         extra sources and the online research log
    chapters-and-lessons.md       every heading with pages
    chapter-NN-*/concepts.md      every concept with explanation, why, page
    videos/LESSON-ORDER.md        master video queue
    videos/NEXT-LESSON-VIDEO-PROMPT.md
    videos/lessons/LNN-*/         DELIVERY, SCENE-PLAN, FACT-CHECK per video
```
