# Fact-check: How Much Text Does AI Read? GPT-3 in Numbers

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | GPT-3 data: CommonCrawl, WebText2, Books1, Books2, Wikipedia | 11 (33) | ✅ Supported | “…t description Number of tokens Proportion  in training data CommonCrawl (filtered) Web crawl data 410 billion 60% WebText2 Web craw…” |
| 2 | CommonCrawl (filtered) 410 billion tokens | 11 (33) | ✅ Supported | “…ion  in training data CommonCrawl (filtered) Web crawl data 410 billion 60% WebText2 Web crawl data 19 billion 22% Books1 Internet-…” |
| 3 | Subsets total 499 billion tokens; trained on only 300 billion | 11 (33) | ✅ Supported | “…ens column total 499 billion, the model was trained on only 300 billion tokens. The authors of the GPT-3 paper did not specify why…” |
| 4 | GPT-3 has 96 transformer layers and 175 billion parameters | 13 (35) | ✅ Supported | “…epeated the encoder and decoder blocks six times. GPT-3 has 96 transformer layers and 175 billion parameters in total. GPT-3 was introduced in 2020, which, b…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- None. Every teaching claim comes from the book.

**Result:** 4/4 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
