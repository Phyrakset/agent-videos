# How AI Turns Words into Numbers: Embeddings

**Video 09 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 2, book p. 18–20, 42–47 (PDF p. 40–42, 64–69)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Answers a question students often ask — 'how can math understand words?' A simple 2-D map where words used in similar contexts sit close together (the book's bird example) makes the idea clear in one picture.

**Hook:** How can a computer that only knows numbers understand words?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 94 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | A computer only understands numbers. So how can it understand words? | Question pose |
| 8–24 s | Embeddings | AI turns each token into a list of numbers called a vector, or embedding. In methods like Word2Vec, words used in similar contexts end up close together — for example, different kinds of birds. | 2-D map: similar words cluster together (labeled illustrative) |
| 24–38 s | How big? | Real models use long lists. The smallest GPT-2 uses 768 numbers per token. The largest GPT-3 uses 12,288. | Two bars: 768 vs 12,288 |
| 38–50 s | Word order | AI also adds position information, so it knows which word comes first, second or third. | Numbers 1, 2, 3 slide under words |
| 50–60 s | Closing | So, in AI, every token becomes a vector of numbers that the model can work with. | Closing pose |

## Key facts to show on screen (all from the book)
- LLMs cannot process raw text directly; text is converted into vectors (embeddings) — **book p. 18** (PDF p. 40)
- Word2Vec: words in similar contexts have similar meanings; e.g. types of birds appear close together — **book p. 20** (PDF p. 42)
- LLMs embed token IDs (embedding layer maps each token ID to a vector) — **book p. 46** (PDF p. 68)
- Smallest GPT-2 models use embedding size 768 — **book p. 20** (PDF p. 42)
- Largest GPT-3 (175B) uses embedding size 12,288 — **book p. 20** (PDF p. 42)
- Positional (position-aware) embeddings add information about token position — **book p. 45** (PDF p. 67)


## Not from the book — label as illustration
- The specific words placed on the 2-D map are an illustration; the book shows a 2-D Word2Vec-style plot as a concept, not exact coordinates.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: How AI Turns Words into Numbers: Embeddings
Topic: How can a computer that only knows numbers understand words? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-09-words-become-numbers-embeddings/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
