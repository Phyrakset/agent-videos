# Fact-check: When AI Memorizes Instead of Learning: Overfitting

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Training text 'The Verdict' has 20,479 characters and 5,145 tokens | 141 (163) | ✅ Supported | “…ens) The output is Characters: 20479 Tokens: 5145 With just 5,145 tokens, the text might seem too small to train an LLM, but as men-…” |
| 2 | Training loss improves while validation loss stagnates → overfitting | 150 (172) | ✅ Supported | “…ch larger than the training loss indicate that the model is overfit- ting to the training data. We can confirm that the model m…” |
| 3 | Model memorizes training data verbatim | 150 (172) | ✅ Supported | “…t- ting to the training data. We can confirm that the model memorizes the training data verbatim by searching for the generated text snippets, such as quite…” |
| 4 | Validation loss stagnates past epoch 2 while training loss keeps decreasing | 150 (172) | ✅ Supported | “…s continues to decrease past the second epoch, whereas the  validation loss stagnates. This is a sign that the model is still learning, but it’s…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| ❌ Draft called it 'a small model'. | ✅ It is the book's 124M-parameter GPT model, not described as small. Changed to 'a GPT model'. |
| ❌ Draft said validation loss 'stops improving' with no timing. | ✅ The book says validation loss stagnates past epoch 2 (p. 150). Added the timing and the book's word. |

## Marked as illustration (not from the book, allowed only with a label)
- 'Memorizing for an exam' is our analogy, not from the book.

**Result:** 4/4 claims supported · 2 fix(es) applied · numbers in narration all found on cited pages.
