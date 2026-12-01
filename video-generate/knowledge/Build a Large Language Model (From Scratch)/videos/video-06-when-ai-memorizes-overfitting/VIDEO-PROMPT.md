# When AI Memorizes Instead of Learning: Overfitting

**Video 06 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 5, book p. 140–141, 150–151 (PDF p. 162–163, 172–173)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Overfitting is the same as memorizing for an exam without understanding — a lesson students can apply to their own study habits. Two lines on a chart tell the story.

**Hook:** Can an AI memorize instead of understand? Yes — and so can students.

## Script and scenes (English master — translate to Khmer for the voiceover)
About 82 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | Have you ever memorized answers without understanding them? AI can do that too. | Thoughtful pose |
| 8–22 s | Small data | In the book, a GPT model is trained on just one short story, 'The Verdict' — only 5,145 tokens. | Story page; 5,145 tokens |
| 22–38 s | Two losses | After the second epoch, the training loss keeps going down, but the validation loss — on text it has not seen — stagnates. | Two-line chart diverging |
| 38–50 s | Memorizing | The model starts copying sentences from the story word for word. This is called overfitting. | Copied sentence highlighted |
| 50–60 s | Closing | Real learning means doing well on new data, not just old data. | Closing pose |

## Key facts to show on screen (all from the book)
- Training text 'The Verdict' has 20,479 characters and 5,145 tokens — **book p. 141** (PDF p. 163)
- Training loss improves while validation loss stagnates → overfitting — **book p. 150** (PDF p. 172)
- Model memorizes training data verbatim — **book p. 150** (PDF p. 172)
- Validation loss stagnates past epoch 2 while training loss keeps decreasing — **book p. 150** (PDF p. 172)


## Not from the book — label as illustration
- 'Memorizing for an exam' is our analogy, not from the book.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: When AI Memorizes Instead of Learning: Overfitting
Topic: Can an AI memorize instead of understand? Yes — and so can students. Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-06-when-ai-memorizes-overfitting/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
