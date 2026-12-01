# Fact-check: How AI Reads Text: Tokens

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | LLMs cannot process raw text directly | 18 (40) | ✅ Supported | “…word embeddings Deep neural network models, including LLMs, cannot process raw text directly. Since text is categorical, it isn’t compatible with the ma…” |
| 2 | Tokenizing = splitting text into individual tokens (words/special characters) | 22 (44) | ✅ Supported | “…goal is to tokenize this 20,479-character short story into individual words and spe- cial characters that we can then turn into embeddings for…” |
| 3 | Each token is mapped to a token ID | 24 (46) | ✅ Supported | “…'to', 'hear', 'that', ',', 'in'] 2.3 Converting tokens into token IDs Next, let’s convert these tokens from a Python string to a…” |
| 4 | BPE breaks unknown words into subword units/characters | 34 (56) | ✅ Supported | “…st token ID.  Second, the BPE tokenizer encodes and decodes unknown words, such as someunknownPlace , correctly. The BPE tokenizer ca…” |
| 5 | 'Akwirw ier' splits into Ak / w / ir / w / ' ' / ier | 34 (56) | ✅ Supported | “…reconstruct the original input, “Akwirw ier.” "Akwirw ier" "Ak" "w" "ir" "w" " " "ier" 33901 86 343 86 220 959 Text sample with unknown words Unkn…” |
| 6 | GPT-2 BPE vocabulary size is 50,257 | 34 (56) | ✅ Supported | “…ginal model used in ChatGPT, has a total vocabulary size of 50,257, with </endoftext/> being assigned the largest token ID.  S…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| ❌ Draft said 'Computers cannot read words like we do'. | ✅ Made precise with the book's wording: 'models cannot process raw text directly' (p. 18). |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 6/6 claims supported · 1 fix(es) applied · numbers in narration all found on cited pages.
