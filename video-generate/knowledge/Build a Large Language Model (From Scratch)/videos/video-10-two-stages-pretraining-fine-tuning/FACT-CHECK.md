# Fact-check: How AI Goes to School: Pretraining and Fine-Tuning

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Pretraining on large, raw, unlabeled text | 6 (28) | ✅ Supported | “…mmarization • Translation • Personal assistant •… An LLM is pretrained on unlabeled text data. The LLM has a few basic capabilities after pretrainin…” |
| 2 | Pretrained model is called a base or foundation model | 7 (29) | ✅ Supported | “…Books • Wikipedia • Research articles Train Pretrained LLM (foundation model)Raw, unlabeled text (trillions of words) Train Labeled data…” |
| 3 | Pretrained LLM can be further trained on a labeled dataset (fine-tuning) | 6 (28) | ✅ Supported | “…sic capabilities after pretraining. A pretrained LLM can be further trained on a labeled dataset to obtain a ﬁne-tuned LLM for speciﬁc tasks. Figure 1.3 Pre…” |
| 4 | Two popular fine-tuning categories: instruction and classification | 7 (29) | ✅ Supported | “…g.  The two most popular categories of fine-tuning LLMs are instruction fine-tuning and classification fine-tuning. In instruction fine-tuning,…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- 'School then a job' is our analogy, not from the book.

**Result:** 4/4 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
