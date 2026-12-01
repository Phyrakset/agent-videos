# How Much Text Does AI Read? GPT-3 in Numbers

**Video 12 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 1, book p. 10–13 (PDF p. 32–35)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Big, real numbers make great short-video moments. Students can compare them to a library, and every number is printed in the book.

**Hook:** How much did GPT-3 read before it could write?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 75 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | How much text did GPT-3 read while it was learning? | Curious pose |
| 8–24 s | Sources | Its dataset came from web pages, books and Wikipedia. Filtered web crawl data alone had 410 billion tokens. | Pie/bar of data sources |
| 24–38 s | Training | The listed data totals 499 billion tokens, but the model was trained on 300 billion of them. | Counter rising to 300 billion |
| 38–52 s | Model size | GPT-3 has 96 transformer layers and 175 billion parameters. | Stack of 96 layers; 175B |
| 52–60 s | Closing | Huge data plus a huge model: that is why LLMs know so much, and why they cost so much to build. | Closing pose |

## Key facts to show on screen (all from the book)
- GPT-3 data: CommonCrawl, WebText2, Books1, Books2, Wikipedia — **book p. 11** (PDF p. 33)
- CommonCrawl (filtered) 410 billion tokens — **book p. 11** (PDF p. 33)
- Subsets total 499 billion tokens; trained on only 300 billion — **book p. 11** (PDF p. 33)
- GPT-3 has 96 transformer layers and 175 billion parameters — **book p. 13** (PDF p. 35)


## Not from the book — label as illustration
- None. Every teaching claim comes from the book.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: How Much Text Does AI Read? GPT-3 in Numbers
Topic: How much did GPT-3 read before it could write? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-12-how-much-text-does-ai-read/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
