# From Autocomplete to Assistant: Instruction Fine-Tuning

**Video 11 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 7, book p. 205–208, 228–229 (PDF p. 227–230, 250–251)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Shows the 'before and after' of a model that fails an instruction and then learns to follow it — a clear, surprising contrast that explains how chatbots are made.

**Hook:** Why doesn't a raw AI model answer your questions?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 86 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | A freshly pretrained model is good at continuing text, but bad at following instructions. Why? | Curious pose |
| 8–22 s | The failure | Ask it: 'Convert the active sentence to passive: The chef cooks the meal every day.' It just repeats the sentence instead. | Prompt and wrong response |
| 22–38 s | The fix | Instruction fine-tuning trains the model on examples of instructions paired with correct answers. The book uses 1,100 of these pairs. | Instruction → response cards |
| 38–50 s | Template | Each example uses a clear template: Instruction, Input, Response. The model learns where the question ends and its answer begins. | Template blocks |
| 50–60 s | Closing | That is how a text predictor becomes a helpful assistant. | Closing pose |

## Key facts to show on screen (all from the book)
- Pretrained LLMs are capable of text completion but struggle with specific instructions — **book p. 205** (PDF p. 227)
- Example: 'Convert the active sentence to passive: The chef cooks the meal every day.' — **book p. 228** (PDF p. 250)
- Pretrained model repeats the input sentence instead of following the instruction — **book p. 229** (PDF p. 251)
- Dataset of 1,100 instruction–response pairs — **book p. 207** (PDF p. 229)
- Alpaca-style template with Instruction / Input / Response — **book p. 209** (PDF p. 231)


## Not from the book — label as illustration
- None. Every teaching claim comes from the book.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: From Autocomplete to Assistant: Instruction Fine-Tuning
Topic: Why doesn't a raw AI model answer your questions? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-11-from-autocomplete-to-assistant/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
