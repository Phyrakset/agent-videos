# Attention: How AI Decides Which Words Matter

**Video 05 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 3, book p. 54–63 (PDF p. 76–85)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Attention is the core idea behind modern AI, and it can be shown as glowing lines between words. The book's sentence 'Your journey starts with one step' gives exact weights to animate.

**Hook:** When you read, you focus on the important words. AI does that too.

## Script and scenes (English master — translate to Khmer for the voiceover)
About 100 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | When you read a sentence, some words matter more than others. AI has a way to do the same thing. It is called attention. | Thoughtful pose |
| 8–24 s | Self-attention | In self-attention, every word looks at all the other words in the sentence and gives each one a score: how related are we? | Sentence 'Your journey starts with one step' with lines from 'journey' to each word |
| 24–38 s | Weights | The scores are turned into weights using softmax. The weights are all positive and add up to 1, like percentages. | Bars for each word, total = 1.0 |
| 38–50 s | Context | Then the word's new meaning is a mix of all the words, weighted by attention. This is called a context vector. | Weighted blend animation |
| 50–60 s | Closing | Attention is the key idea inside the transformer, the design behind GPT. | Closing pose |

## Key facts to show on screen (all from the book)
- Example sentence 'Your journey starts with one step.' — **book p. 57** (PDF p. 79)
- Self-attention lets each position consider the relevance of all other positions in the same sequence — **book p. 55** (PDF p. 77)
- Attention scores via dot product measure similarity — **book p. 58** (PDF p. 80)
- Softmax normalization: weights are always positive and sum to 1 — **book p. 60** (PDF p. 82)
- Context vector = weighted combination of all input vectors — **book p. 61** (PDF p. 83)
- Self-attention is a key component of transformer-based LLMs like GPT — **book p. 55** (PDF p. 77)


## Not from the book — label as illustration
- None. Every teaching claim comes from the book.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: Attention: How AI Decides Which Words Matter
Topic: When you read, you focus on the important words. AI does that too. Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-05-attention-which-words-matter/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
