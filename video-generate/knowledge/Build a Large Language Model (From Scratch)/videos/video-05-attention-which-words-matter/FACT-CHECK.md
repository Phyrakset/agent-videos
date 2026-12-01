# Fact-check: Attention: How AI Decides Which Words Matter

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Example sentence 'Your journey starts with one step.' | 57 (79) | ✅ Supported | “…oken embeddings.  For example, consider an input text like “Your journey starts with one step.” In this case, each element of the sequence, such as x(1),…” |
| 2 | Self-attention lets each position consider the relevance of all other positions in the same sequence | 55 (77) | ✅ Supported | “…echanism that allows each position in the input sequence to consider the relevancy of, or “attend to,” all other positions in the same sequence w…” |
| 3 | Attention scores via dot product measure similarity | 58 (80) | ✅ Supported | “…ach input token. We determine these scores by computing the dot product of the query, x(2), with every other input token: query = i…” |
| 4 | Softmax normalization: weights are always positive and sum to 1 | 60 (82) | ✅ Supported | “…the softmax function ensures that the attention weights are always posi- tive. This makes the output interpretable as probabilities…” |
| 5 | Context vector = weighted combination of all input vectors | 61 (83) | ✅ Supported | “…or the final step, as shown in figure 3.10: calculating the context vector z(2) by multiplying the embedded input tokens, x(i), with t…” |
| 6 | Self-attention is a key component of transformer-based LLMs like GPT | 55 (77) | ✅ Supported | “…e sequence when computing the representation of a sequence. Self-attention is a key component of contemporary LLMs based on the transformer architecture,…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 6/6 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
