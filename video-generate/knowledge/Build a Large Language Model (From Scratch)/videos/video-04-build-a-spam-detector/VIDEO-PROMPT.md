# Teaching AI to Catch Spam Messages

**Video 04 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 6, book p. 170–175, 183–186, 200–202 (PDF p. 192–197, 205–208, 222–224)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Every student with a phone gets spam. A real before/after result (about 49% → about 96%) makes the power of fine-tuning easy to see.

**Hook:** Can we teach AI to spot scam messages?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 101 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | 'You are a winner! Claim $1000 cash!' Spam or not spam? Let's teach AI to decide. | Phone with message |
| 8–22 s | The data | The book uses a dataset of text messages labeled 'spam' or 'ham', which means not spam. It has 747 spam messages, so it keeps 747 ham messages to make it balanced. | Two piles, 747 each |
| 22–36 s | New head | The pretrained GPT model gets a new output layer with just two answers: spam or not spam. Most of the model is frozen; only the last parts are trained. | Big output replaced by 2-button output |
| 36–50 s | Results | Before fine-tuning, test accuracy was 48.75% — like guessing. After fine-tuning, it reached 95.67%. | Bar: 48.75% → 95.67% |
| 50–60 s | Closing | One pretrained model, a small change, and a useful spam detector. | Closing pose |

## Key facts to show on screen (all from the book)
- Example spam: 'You are a winner you have been specially selected to receive $1000 cash or a $2000 award.' — **book p. 171** (PDF p. 193)
- Labels are 'ham' (not spam) and 'spam'; 747 spam messages — **book p. 174** (PDF p. 196)
- Balanced dataset: ham 747, spam 747 — **book p. 174** (PDF p. 196)
- Output layer replaced with 2 classes; model frozen except last parts — **book p. 186** (PDF p. 208)
- Before fine-tuning test accuracy 48.75% (near random 50%) — **book p. 193** (PDF p. 215)
- After fine-tuning test accuracy 95.67% — **book p. 200** (PDF p. 222)


## Not from the book — label as illustration
- Book's spam example is in English with US dollars; if you localize to a Khmer/riel example, label it as illustrative.

## Production note
- Show the book's real English example. A Khmer/riel version may be added only if it is labeled as an illustration.

## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: Teaching AI to Catch Spam Messages
Topic: Can we teach AI to spot scam messages? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-04-build-a-spam-detector/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
