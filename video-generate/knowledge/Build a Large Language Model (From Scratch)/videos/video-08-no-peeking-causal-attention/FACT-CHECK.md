# Fact-check: Why AI Can't Peek at the Future: Causal Attention

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Causal attention restricts the model to previous and current inputs | 74 (96) | ✅ Supported | “…ked attention, is a specialized form of self- attention. It restricts a model to only consider previous and current inputs in a sequence when processing any given token when c…” |
| 2 | Future tokens are masked out (above the diagonal) | 74 (96) | ✅ Supported | “…achieve this in GPT-like LLMs, for each token processed, we mask out the future tokens, which come after the current token in the input text, as i…” |
| 3 | Example: for 'journey', only 'Your' and 'journey' are kept | 74 (96) | ✅ Supported | “…context vectors using the  attention weights. For example, for the word “journey” in the second row, we only keep the attention  weights for…” |
| 4 | Masked values set to −∞; softmax treats them as zero probability | 77 (99) | ✅ Supported | “…) are present in a row, the softmax function treats them as zero probability. (Mathematically, this is because e –∞ approaches 0.)  We c…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- The 'exam with answers' comparison is our analogy, not from the book; keep it as an analogy.

**Result:** 4/4 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
