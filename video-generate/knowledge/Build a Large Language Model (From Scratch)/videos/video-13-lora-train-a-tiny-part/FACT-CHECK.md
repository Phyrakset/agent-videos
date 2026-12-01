# Fact-check: LoRA: Teaching AI by Training Only a Tiny Part

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | LoRA = low-rank adaptation, a parameter-efficient fine-tuning method | 322 (344) | ✅ Supported | “…n. 322 appendix E Parameter-efficient fine-tuning with LoRA Low-rank adaptation (LoRA) is one of the most widely used techniques for parame…” |
| 2 | LoRA uses two smaller matrices A and B to approximate the weight update ΔW | 323 (345) | ✅ Supported | “…etrained weight matrix W directly with ΔW (left). LoRA uses two smaller matrices, A and  B, to approximate ΔW, where the product AB is added…” |
| 3 | Original model parameters are frozen before adding LoRA layers | 331 (353) | ✅ Supported | “…Before we apply the LinearWithLoRA layer upgrades, we first freeze the original model parameters: total_params = sum(p.numel() for p in model.parameters() i…” |
| 4 | Trainable parameters before: 124,441,346 | 332 (354) | ✅ Supported | “…arameters are trainable: Total trainable parameters before: 124,441,346 Total trainable parameters after: 0 Next, we use the replac…” |
| 5 | Trainable LoRA parameters: 2,666,528; almost 50× fewer | 332 (354) | ✅ Supported | “…e can see, we reduced the number of trainable parameters by almost 50× when using LoRA. A rank and alpha of 16 are good default c…” |
| 6 | Test accuracy with LoRA: 98.00% (book's run) | 336 (358) | ✅ Supported | “…are  Training accuracy: 100.00% Validation accuracy: 96.64% Test accuracy: 98.00% These results show that the model performs well across trai…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 6/6 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
