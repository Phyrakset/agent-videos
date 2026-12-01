# Why AI Can't Peek at the Future: Causal Attention

**Video 08 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 3, book p. 74–77 (PDF p. 96–99)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
It connects to something every student understands — no cheating on a test. A triangle mask covering future words is a strong, simple visual.

**Hook:** If AI could see the answer, would it learn anything?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 87 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | Imagine studying for a test with the answers already in front of you. You would not really learn. | Curious pose; exam paper (illustrative) |
| 8–22 s | The problem | AI learns by predicting the next word. If it could see the words that come later, it would just copy them. | Arrow from a word to a future word, crossed out |
| 22–40 s | The mask | So GPT uses causal attention. Each word can only look at itself and the words before it. Future words are masked out. | Attention grid; upper triangle covered |
| 40–52 s | The trick | The hidden spots are set to minus infinity before softmax, which turns them into exactly zero. | −∞ → 0 animation |
| 52–60 s | Closing | No peeking means the model must really learn to predict. | Closing pose |

## Key facts to show on screen (all from the book)
- Causal attention restricts the model to previous and current inputs — **book p. 74** (PDF p. 96)
- Future tokens are masked out (above the diagonal) — **book p. 74** (PDF p. 96)
- Example: for 'journey', only 'Your' and 'journey' are kept — **book p. 74** (PDF p. 96)
- Masked values set to −∞; softmax treats them as zero probability — **book p. 77** (PDF p. 99)


## Not from the book — label as illustration
- The 'exam with answers' comparison is our analogy, not from the book; keep it as an analogy.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: Why AI Can't Peek at the Future: Causal Attention
Topic: If AI could see the answer, would it learn anything? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-08-no-peeking-causal-attention/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
