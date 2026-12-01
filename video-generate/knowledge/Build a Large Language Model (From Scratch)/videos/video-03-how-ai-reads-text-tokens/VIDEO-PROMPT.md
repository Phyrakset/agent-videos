# How AI Reads Text: Tokens

**Video 03 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 2, book p. 21–35 (PDF p. 43–57)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Very visual: a sentence is chopped into colored pieces and turned into numbers. The 'Akwirw ier' made-up word example is fun and shows a real, surprising fact: AI can read words it has never seen.

**Hook:** AI cannot read letters. So what does it actually see?

## Script and scenes (English master — translate to Khmer for the voiceover)
About 92 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | AI models cannot process raw text directly. So how does AI read a sentence? | Curious pose; sentence on screen |
| 8–22 s | Tokens | First, the text is cut into small pieces called tokens. Each token gets a number, called a token ID. | Sentence splits into colored blocks; numbers appear under each |
| 22–38 s | Unknown words | What about a word it has never seen, like 'Akwirw ier'? GPT uses byte pair encoding. It breaks the word into smaller known pieces: 'Ak', 'w', 'ir', 'w', space, 'ier'. | Made-up word breaks into 6 pieces |
| 38–50 s | Vocabulary | GPT-2's tokenizer knows 50,257 tokens, so it can turn any text into numbers. | Big number 50,257 appears |
| 50–60 s | Closing | So, before AI can think about text, it turns words into tokens, and tokens into numbers. | Closing pose; text → tokens → IDs diagram |

## Key facts to show on screen (all from the book)
- LLMs cannot process raw text directly — **book p. 18** (PDF p. 40)
- Tokenizing = splitting text into individual tokens (words/special characters) — **book p. 22** (PDF p. 44)
- Each token is mapped to a token ID — **book p. 24** (PDF p. 46)
- BPE breaks unknown words into subword units/characters — **book p. 34** (PDF p. 56)
- 'Akwirw ier' splits into Ak / w / ir / w / ' ' / ier — **book p. 34** (PDF p. 56)
- GPT-2 BPE vocabulary size is 50,257 — **book p. 34** (PDF p. 56)


## Not from the book — label as illustration
- None. Every teaching claim comes from the book.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: How AI Reads Text: Tokens
Topic: AI cannot read letters. So what does it actually see? Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-03-how-ai-reads-text-tokens/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
