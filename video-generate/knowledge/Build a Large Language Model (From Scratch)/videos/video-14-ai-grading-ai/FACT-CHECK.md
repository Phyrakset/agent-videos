# Fact-check: Can AI Grade Another AI? LLM-as-a-Judge

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Evaluation approaches: short-answer/multiple-choice benchmarks (MMLU), human preference comparison, automated LLM judging | 236 (258) | ✅ Supported | “…ch as Measuring Massive Mul- titask Language Understanding (MMLU; https:/ /arxiv.org/abs/2009.03300), which test the general…” |
| 2 | Uses Llama 3 via the open source Ollama application, run locally | 238 (260) | ✅ Supported | “…veloped by Meta AI. This model can be run locally using the open source Ollama application ( https:/ /ollama .com). NOTE Ollama is an efficient applic…” |
| 3 | Human evaluation is laborious and time-consuming | 237 (259) | ✅ Supported | “…ation, while providing valuable insights, can be relatively laborious and time-consuming, especially when dealing with a large number of responses.…” |
| 4 | Repeat the evaluation multiple times and average for more robust results | 247 (269) | ✅ Supported | “…the previous scores. To obtain more robust results, you can repeat the evaluation multiple times and average the resulting scores.  To further improve our m…” |
| 5 | Scores on 0–100 scale | 246 (268) | ✅ Supported | “…ify the prompt to just generate integer scores ranging from 0 to 100, where 100 represents the best possible score. This modific…” |
| 6 | Fine-tuned model average score 50.32 | 246 (268) | ✅ Supported | “…/110  [01:10<00:00,  1.56it/s] Number of scores: 110 of 110 Average score: 50.32 The evaluation output shows that our fine-tuned model achie…” |
| 7 | Llama 3 8B instruct average score 82.6 | 247 (269) | ✅ Supported | “…ruction-following dataset, achieves an impressive aver- age score of 82.6. 7.9 Conclusions This chapter marks the conclusion of our j…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| ❌ Draft called Ollama 'a free tool'. | ✅ The book calls it 'the open source Ollama application' (p. 238). Changed to 'open-source tool'. |
| ❌ Draft closing claimed AI judges are 'fast and cheap'. | ✅ Not stated. The book says human evaluation is 'laborious and time-consuming' (p. 237) and suggests repeating the evaluation and averaging (p. 247). Rewrote the closing to match. |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 7/7 claims supported · 2 fix(es) applied · numbers in narration all found on cited pages.
