# LoRA: Teaching AI by Training Only a Tiny Part

**Video 13 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Appendix E, book p. 322–323, 331–336 (PDF p. 344–345, 353–358)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
A strong 'wow' number: 124 million vs 2.7 million trainable parameters, almost 50× fewer. It shows students that a smart method can save a lot of memory and training time.

**Hook:** Can you upgrade an AI without retraining all of it?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 72 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | Fine-tuning a whole AI model is expensive. Is there a shortcut? | Question pose |
| 8–24 s | The idea | LoRA, short for low-rank adaptation, freezes the original weights and adds two small matrices that learn the change. | Big frozen matrix + two thin matrices A and B |
| 24–40 s | The numbers | In the book's spam example, trainable parameters drop from 124,441,346 to 2,666,528 — almost 50 times fewer. | Big bar shrinks to small bar |
| 40–52 s | Results | And the model still works well: in the book's run, test accuracy was 98%. | 98% badge |
| 52–60 s | Closing | Train a tiny part, keep the big model, save time and memory. | Closing pose |

## Key facts to show on screen (all from the book)
- LoRA = low-rank adaptation, a parameter-efficient fine-tuning method — **book p. 322** (PDF p. 344)
- LoRA uses two smaller matrices A and B to approximate the weight update ΔW — **book p. 323** (PDF p. 345)
- Original model parameters are frozen before adding LoRA layers — **book p. 331** (PDF p. 353)
- Trainable parameters before: 124,441,346 — **book p. 332** (PDF p. 354)
- Trainable LoRA parameters: 2,666,528; almost 50× fewer — **book p. 332** (PDF p. 354)
- Test accuracy with LoRA: 98.00% (book's run) — **book p. 336** (PDF p. 358)


## Not from the book — label as illustration
- None. Every teaching claim comes from the book.

## Production note
- Do not say LoRA is 'better' than full fine-tuning: 98.00% (App. E) vs 95.67% (Ch. 6) come from different runs/setups. Say 'still works well'.

## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: LoRA: Teaching AI by Training Only a Tiny Part
Topic: Can you upgrade an AI without retraining all of it? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-13-lora-train-a-tiny-part/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
