# Fact-check: From Autocomplete to Assistant: Instruction Fine-Tuning

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Pretrained LLMs are capable of text completion but struggle with specific instructions | 205 (227) | ✅ Supported | “…s given a fragment as input. However, pretrained LLMs often struggle with specific instructions, such as “Fix the grammar in this text” or “Convert this te…” |
| 2 | Example: 'Convert the active sentence to passive: The chef cooks the meal every day.' | 228 (250) | ✅ Supported | “…that  appropriately completes the request. ### Instruction: Convert the active sentence to passive: 'The chef cooks the meal every day.' Next we generate the…” |
| 3 | Pretrained model repeats the input sentence instead of following the instruction | 229 (251) | ✅ Supported | “…ef cooks the This output shows that the pretrained model is not yet capable of correctly following the given instruction. While it does create a Response sect…” |
| 4 | Dataset of 1,100 instruction–response pairs | 207 (229) | ✅ Supported | “…ion fine-tuning a pre- trained LLM. The dataset consists of 1,100 instruction–response pairs similar to those in figure 7.2. This dataset…” |
| 5 | Alpaca-style template with Instruction / Input / Response | 209 (231) | ✅ Supported | “…n of prompt styles for instruction fine-tuning in LLMs. The Alpaca style (left) uses a  structured format with defined section…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 5/5 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
