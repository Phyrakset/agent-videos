# Fact-check: Why Training AI Costs So Much

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Llama 2 7B required 184,320 GPU hours on A100 GPUs | 141 (163) | ✅ Supported | “…elatively popular openly available LLM. This model required 184,320 GPU hours on expensive A100 GPUs, processing 2 trillion tokens. At th…” |
| 2 | Processed 2 trillion tokens | 141 (163) | ✅ Supported | “…quired 184,320 GPU hours on expensive A100 GPUs, processing 2 trillion tokens. At the time of writing, running an 8 × A100 cloud server o…” |
| 3 | 8 × A100 server on AWS about $30 per hour, at the time of writing | 141 (163) | ✅ Supported | “…hours on expensive A100 GPUs, processing 2 trillion tokens. At the time of writing, running an 8 × A100 cloud server on AWS costs around $30 per hour. A rou…” |
| 4 | Rough total ≈ $690,000 | 141 (163) | ✅ Supported | “…imate puts the total training cost of such an LLM at around $690,000 (calculated as 184,320 hours divided by 8, then multiplied…” |
| 5 | Book uses a small dataset for education and later loads pretrained weights from OpenAI | 141 (163) | ✅ Supported | “…the LLM weights to use or continue training the LLM later. Load pretrained weights from OpenAI into our LLM model. Figure 5.8 Having completed steps 1 and…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| ❌ Draft stated '$30 per hour' as a current price. | ✅ The book says 'at the time of writing' (p. 141). Added 'When the book was written'. |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 5/5 claims supported · 1 fix(es) applied · numbers in narration all found on cited pages.
