# Temperature: The AI Creativity Knob

**Video 02 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 5, book p. 151–155 (PDF p. 173–177)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Fun and surprising: turn the knob up and the AI says 'pizza'. The book gives real numbers to show, and students who use chatbots learn why answers change each time.

**Hook:** Why does a chatbot give a different answer each time you ask?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 90 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | Why can AI give a different answer every time? Meet temperature. | Question pose; knob graphic |
| 8–22 s | Probabilities | AI gives a probability to every possible next word. For 'Every effort moves you', the most likely next word is 'forward'. | Bar chart of next-word probabilities |
| 22–36 s | Low temperature | With a low temperature, like 0.1, the choice becomes very sharp. The model almost always picks 'forward'. | Knob turned down; one tall bar |
| 36–50 s | High temperature | With a high temperature, like 5, the choices become more equal. In the book's example, the model writes 'every effort moves you pizza' about 4% of the time. | Knob up; flatter bars; 'pizza' pops |
| 50–60 s | Closing | Low temperature means safe and focused. High temperature means creative, but sometimes nonsense. | Closing pose |

## Key facts to show on screen (all from the book)
- Start context 'Every effort moves you' — **book p. 152** (PDF p. 174)
- Most likely next token in the example is 'forward' — **book p. 154** (PDF p. 176)
- Temperatures smaller than 1 give sharper/more confident distributions; greater than 1 more uniform — **book p. 154** (PDF p. 176)
- Temperature 0.1 → sharper, picks most likely token — **book p. 155** (PDF p. 177)
- Temperature 5 → 'every effort moves you pizza' about 4% of the time — **book p. 155** (PDF p. 177)


## Not from the book — label as illustration
- None. Every teaching claim comes from the book.

## Production note
- The probability bars come from the book's toy example with a 9-word vocabulary (p. 151–154). Label the chart 'book's toy example'.

## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: Temperature: The AI Creativity Knob
Topic: Why does a chatbot give a different answer each time you ask? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-02-temperature-ai-creativity-knob/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
