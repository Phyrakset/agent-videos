# Fact-check: Temperature: The AI Creativity Knob

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Start context 'Every effort moves you' | 152 (174) | ✅ Supported | “…te_text_simple(     model=model,     idx=text_to_token_ids("Every effort moves you", tokenizer),     max_new_tokens=25,     context_size=GPT_C…” |
| 2 | Most likely next token in the example is 'forward' | 154 (176) | ✅ Supported | “…ion 3 since Python uses 0 indexing), the generated word is "forward".   To implement a probabilistic sampling process, we can n…” |
| 3 | Temperatures smaller than 1 give sharper/more confident distributions; greater than 1 more uniform | 154 (176) | ✅ Supported | “…scaled_logits, dim=0) Temperatures greater than 1 result in more uniformly distributed token probabilities, and temperatures smaller than 1 will r…” |
| 4 | Temperature 0.1 → sharper, picks most likely token | 155 (177) | ✅ Supported | “…caled with different temperature values: temperatures = [1, 0.1, 5]                                     scaled_probas = [so…” |
| 5 | Temperature 5 → 'every effort moves you pizza' about 4% of the time | 155 (177) | ✅ Supported | “…rature of 5 results in texts such as every effort moves you pizza about 4% of the time. 5.3.2 Top-k sampling We’ve now implemented a p…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 5/5 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
