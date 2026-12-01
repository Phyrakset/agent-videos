# How Does AI Write? It Guesses the Next Word

**Video 01 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 1, book p. 2, 12–15 (PDF p. 24, 34–37)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
One simple idea explains every chatbot. Students already know autocomplete, so the hook is instant, and the 'guess the next word' game is easy to act out on screen in 60 seconds.

**Hook:** Every chatbot answer is built one word at a time. How?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 106 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | How does an AI like ChatGPT write a whole answer? The secret is surprisingly simple. | Question pose; title card |
| 8–22 s | The game | A large language model is trained to do one job: predict the next word. Give it 'Every effort moves you' and it guesses the next word. | Sentence on screen, blank word box appears |
| 22–36 s | One word at a time | It adds that word to the sentence, then predicts the next one again, and again. That is how a full answer is built. | Words appear one by one in a loop arrow |
| 36–50 s | Why it works | Doing this on huge amounts of text teaches the model context, structure and relationships in language. It can even do tasks it was never trained for, like translation. This is called emergent behavior. | Pointing to a stack of books/web pages; 'emergent behavior' label |
| 50–60 s | Closing | So, AI writing is next-word prediction, repeated many times. | Friendly closing pose; summary card |

## Key facts to show on screen (all from the book)
- LLMs are trained to predict the next word in a sequence — **book p. 2** (PDF p. 24)
- Prompt example 'Every effort moves you' is used in the book — **book p. 132** (PDF p. 154)
- Previous outputs are used as inputs for the next prediction — **book p. 12** (PDF p. 34)
- Next-word prediction teaches context, structure and relationships within text — **book p. 2** (PDF p. 24)
- GPT generates text one word at a time (autoregressive) — **book p. 12** (PDF p. 34)
- Models can translate without being trained specifically for it = emergent behavior — **book p. 14** (PDF p. 36)


## Not from the book — label as illustration
- Mentioning ChatGPT as a familiar example (the book discusses ChatGPT/GPT models; the generation loop shown is the book's GPT model).


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: How Does AI Write? It Guesses the Next Word
Topic: Every chatbot answer is built one word at a time. How? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-01-ai-guesses-the-next-word/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
