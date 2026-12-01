# Can AI Grade Another AI? LLM-as-a-Judge

**Video 14 of 14 (ranked)** · 60-second science explainer · Students in Cambodia
**Source:** Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024), Chapter 7, book p. 236–238, 244–247 (PDF p. 258–260, 266–269)
**Fact-check:** ✅ all claims supported by the PDF — see `FACT-CHECK.md` in this folder.

## Why this topic works as a 60-second video
Students know grading. Showing one AI scoring another out of 100 is surprising and explains how chatbots are tested.

**Hook:** Who checks if an AI's answer is good? Sometimes, another AI.

## Script and scenes (English master — translate to Khmer for the voiceover)
About 99 English words. Khmer narration usually runs longer, so keep this length or shorter to stay near 60 seconds.

| Time | Scene | Narration | On-screen visual / presenter pose |
|---|---|---|---|
| 0–8 s | Hook | How do you grade an AI's answers when there is no single correct wording? | Thoughtful pose |
| 8–22 s | Options | You could use multiple-choice tests, ask humans to compare answers, or use a stronger AI as a judge. | Three icons |
| 22–38 s | The judge | The book runs Llama 3 locally with an open-source tool called Ollama and asks it to score each answer from 0 to 100. | Judge AI with score card |
| 38–52 s | Scores | The book's small fine-tuned model scored about 50 on average. A Llama 3 8B model tuned for instructions scored 82.6. | Two bars: 50.32 vs 82.6 |
| 52–60 s | Closing | Grading by humans is slow, so an AI judge helps. For more reliable results, the book suggests repeating the evaluation and averaging the scores. | Closing pose |

## Key facts to show on screen (all from the book)
- Evaluation approaches: short-answer/multiple-choice benchmarks (MMLU), human preference comparison, automated LLM judging — **book p. 236** (PDF p. 258)
- Uses Llama 3 via the open source Ollama application, run locally — **book p. 238** (PDF p. 260)
- Human evaluation is laborious and time-consuming — **book p. 237** (PDF p. 259)
- Repeat the evaluation multiple times and average for more robust results — **book p. 247** (PDF p. 269)
- Scores on 0–100 scale — **book p. 246** (PDF p. 268)
- Fine-tuned model average score 50.32 — **book p. 246** (PDF p. 268)
- Llama 3 8B instruct average score 82.6 — **book p. 247** (PDF p. 269)


## Not from the book — label as illustration
- None. Every teaching claim comes from the book.


## Ready-to-paste prompt
```
Use $khmer-presenter-video to create my next video.

Video type: educational explainer (vertical 1080x1920 short, about 60 seconds)
Title: Can AI Grade Another AI? LLM-as-a-Judge
Topic: Who checks if an AI's answer is good? Sometimes, another AI. Audience: students in Cambodia (high school / first-year university), no coding background.
Narration script: Translate the English script in
  D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-14-ai-grading-ai/VIDEO-PROMPT.md
  into natural, simple Khmer. Keep technical terms in English in brackets the first time (e.g. token, attention).
  Keep every number exactly as written. Follow the scene table for slides and presenter poses.

Source and fact-check: every teaching claim is checked against the book; see FACT-CHECK.md in the same folder.
Do not add claims that are not in the fact list. Label any analogy or local example as illustrative.

Work in D:/My Agent/video-generate/khmer-stats-video.
Read AGENTS.md and .agents/skills/khmer-presenter-video/SKILL.md first.
Reuse my approved presenter poses and local cloned Khmer voice, with no shaded box around the person. Make clear animated teaching slides, aligned with measured narration and Khmer captions. Save a separate new composition and local outputs; preserve earlier videos.
```
