# Fact-check: How AI Turns Words into Numbers: Embeddings

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | LLMs cannot process raw text directly; text is converted into vectors (embeddings) | 18 (40) | ✅ Supported | “…word embeddings Deep neural network models, including LLMs, cannot process raw text directly. Since text is categorical, it isn’t compatible with the ma…” |
| 2 | Word2Vec: words in similar contexts have similar meanings; e.g. types of birds appear close together | 20 (42) | ✅ Supported | “…r in the embedding space. For instance, different types  of birds appear closer to each other in the embedding space than in countries and…” |
| 3 | LLMs embed token IDs (embedding layer maps each token ID to a vector) | 46 (68) | ✅ Supported | “…abulary size of 50,257: vocab_size = 50257 output_dim = 256 token_embedding_layer = torch.nn.Embedding(vocab_size, output_dim) Using the prev…” |
| 4 | Smallest GPT-2 models use embedding size 768 | 20 (42) | ✅ Supported | “…models (117M and 125M parameters) use an embedding size of 768 dimensions to provide con- crete examples. The largest GPT-…” |
| 5 | Largest GPT-3 (175B) uses embedding size 12,288 | 20 (42) | ✅ Supported | “…est GPT-3 model (175B parameters) uses an embedding size of 12,288 dimensions.   Next, we will walk through the required steps…” |
| 6 | Positional (position-aware) embeddings add information about token position | 45 (67) | ✅ Supported | “…e LLM.  To achieve this, we can use two broad categories of position-aware embeddings: rela- tive positional embeddings and absolute positional e…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| ❌ Draft said 'words with similar meaning get similar numbers' as a general rule for all AI. | ✅ The book shows this with Word2Vec: words in similar contexts appear close together, e.g. types of birds (p. 19–20). Changed the line and named Word2Vec. |
| ❌ Draft closing said 'every word becomes a point in a space of meaning'. | ✅ LLMs embed tokens, not whole words (p. 42–46). Changed to 'every token becomes a vector of numbers'. |

## Marked as illustration (not from the book, allowed only with a label)
- The specific words placed on the 2-D map are an illustration; the book shows a 2-D Word2Vec-style plot as a concept, not exact coordinates.

**Result:** 6/6 claims supported · 2 fix(es) applied · numbers in narration all found on cited pages.
