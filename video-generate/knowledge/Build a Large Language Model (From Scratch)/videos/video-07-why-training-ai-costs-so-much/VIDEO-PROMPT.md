# Why Training AI Costs So Much

**Video 07 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 5, book p. 141 (PDF p. 163)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
One clear calculation students can follow: hours ÷ 8 × $30. It teaches estimation skills and explains why most people reuse pretrained models.

**Hook:** How much money does it take to train one AI model?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 84 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | How much does it cost to train an AI model from scratch? | Question pose |
| 8–24 s | The example | Take Llama 2 with 7 billion parameters. It needed 184,320 GPU hours on powerful A100 GPUs and processed 2 trillion tokens. | GPU icons; numbers appear |
| 24–42 s | The math | When the book was written, a cloud server with 8 A100 GPUs cost about $30 per hour. So 184,320 divided by 8, times $30, is about $690,000. | Equation builds step by step: 184,320 ÷ 8 = 23,040; × 30 = 691,200 |
| 42–52 s | The lesson | That is why the book loads ready-made pretrained weights instead of training a big model from zero. | Download arrow into model |
| 52–60 s | Closing | Pretraining is expensive. Reusing it is smart. | Closing pose |

## Key facts to show on screen (all from the book)
- Llama 2 7B required 184,320 GPU hours on A100 GPUs — **book p. 141** (PDF p. 163)
- Processed 2 trillion tokens — **book p. 141** (PDF p. 163)
- 8 × A100 server on AWS about $30 per hour, at the time of writing — **book p. 141** (PDF p. 163)
- Rough total ≈ $690,000 — **book p. 141** (PDF p. 163)
- Book uses a small dataset for education and later loads pretrained weights from OpenAI — **book p. 141** (PDF p. 163)
- Calculation: 184,320 ÷ 8 = 23,040 server-hours; 23,040 × $30 = $691,200 ≈ $690,000 (book's rounding).

## Not from the book — label as illustration
- None. Every teaching claim comes from the book.

## Production note
- Calculation: 184,320 ÷ 8 = 23,040 server-hours; 23,040 × $30 = $691,200 ≈ $690,000 (the book rounds).

## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: Why Training AI Costs So Much
Topic: How much money does it take to train one AI model? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-07-why-training-ai-costs-so-much/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
