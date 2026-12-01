# How AI Goes to School: Pretraining and Fine-Tuning

**Video 10 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 1, book p. 5–7, 14–15 (PDF p. 27–29, 36–37)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
A school analogy (general school first, then a specialty) fits students' lives and makes the two-stage idea memorable.

**Hook:** AI learns in two stages, a bit like going to school.

## Script and scenes (English master — translate to Khmer for the voiceover)
About 82 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | How does an AI model learn? In two big stages. | Open-hand pose |
| 8–24 s | Pretraining | Stage one is pretraining. The model reads a huge amount of raw text with no labels and learns to predict the next word. The result is a foundation model. | Books stream into a model; 'foundation model' label |
| 24–42 s | Fine-tuning | Stage two is fine-tuning. The model is trained further on a smaller, labeled dataset for a specific job, like sorting spam messages or following instructions. | Two branches: classification and instructions |
| 42–52 s | Analogy | It is like general school first, then training for a specific job. | School → job icons (analogy) |
| 52–60 s | Closing | Pretrain once, fine-tune for many tasks. | Closing pose |

## Key facts to show on screen (all from the book)
- Pretraining on large, raw, unlabeled text — **book p. 6** (PDF p. 28)
- Pretrained model is called a base or foundation model — **book p. 7** (PDF p. 29)
- Pretrained LLM can be further trained on a labeled dataset (fine-tuning) — **book p. 6** (PDF p. 28)
- Two popular fine-tuning categories: instruction and classification — **book p. 7** (PDF p. 29)


## Not from the book — label as illustration
- 'School then a job' is our analogy, not from the book.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: How AI Goes to School: Pretraining and Fine-Tuning
Topic: AI learns in two stages, a bit like going to school. Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-10-two-stages-pretraining-fine-tuning/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
