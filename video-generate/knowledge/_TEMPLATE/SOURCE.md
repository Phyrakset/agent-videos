# __TITLE__

<!-- Filled by `vp.py new-source`. Machine-readable copy: source.json. Do not delete knowledge files; add new ones. -->

| Field | Value |
|---|---|
| Type | __TYPE__ (book · pdf · video · web · topic) |
| Author / creator | __AUTHOR__ |
| Original file(s) | __FILES__ |
| URL(s) | __URLS__ |
| SHA-256 of original | __SHA__ |
| Page rule (PDF sources) | __PAGERULE__ |
| Audience | __AUDIENCE__ |
| Added | __DATE__ |

## Folder layout (standard for every source)

```
knowledge/__TITLE__/
  SOURCE.md                 this card (+ source.json)
  sources/                  links/notes for extra sources (originals of books live in knowledge/book/)
  extracted/                machine text: pages/pNNNN.txt, toc.json, page-offset.json, transcript.srt, web/*.txt
  chapters-and-lessons.md   every chapter / lesson / sub-lesson with pages (or timestamps / URLs)
  chapter-NN-short-name/concepts.md   every concept: name, simple explanation, why it matters, page
  research.md               extra primary sources found online (URL, date, what it supports)
  videos/
    LESSON-ORDER.md         master queue, one row per video, status
    NEXT-LESSON-VIDEO-PROMPT.md   paste-once prompt for the next video
    lessons/LNN-<n.n>-<topic>/    DELIVERY.md, SCENE-PLAN.md, FACT-CHECK.md per video
```

## Status

- [ ] extracted (`vp.py extract "__TITLE__"`)
- [ ] chapters-and-lessons.md complete and checked against the source
- [ ] concepts.md per chapter
- [ ] LESSON-ORDER.md filled
- [ ] first video made
