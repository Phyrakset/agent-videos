# Fact-check and coverage: Lesson 2.8 (Encoding Word Positions)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §2.8 Encoding word positions (print pp. 43–49, PDF pp. 65–71). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-2-8-encoding-word-positions/calc-l28.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Embedding layer gives identical vectors regardless of position | l03, l06–l07 | ch02.ipynb §2.8 (Fig 2.17) | Author's notebook | Supported |
| Self-attention itself has no notion of token order | l04 | §2.8 text | Recollection | re-check |
| dog bites man / man bites dog example | l05 | not from the book | Illustration (labelled) | Illustration |
| Two categories: absolute and relative positional embeddings | l08–l12 | §2.8 text | Recollection | re-check |
| Relative helps with varying and unseen sequence lengths | l12 | §2.8 text | Recollection | re-check |
| Both aim to convey order; choice depends on application and data | l13 | §2.8 text | Recollection | re-check |
| OpenAI GPT uses absolute positional embeddings optimized in training | l14 | ch02.ipynb (“GPT-2 uses absolute position embeddings”); §2.8 text | Notebook + recollection | Supported (optimized wording: re-check) |
| Original Transformer used fixed, predefined (sin/cos) encodings | l15 | §2.8 text; Vaswani et al. 2017 | Recollection | re-check |
| 3-D vectors for man, pos 0 and pos 2, and their sums | l16–l17 | not from the book | Illustration; sums computed in code | Illustration |
| vocab 50,257; output_dim 256 | l18 | ch02.ipynb | Notebook; recomputed with the repo's BPE files | Supported |
| batch 8 × max_length 4, stride 4; first batch IDs | l19, h04 | ch02.ipynb cell output | Recomputed (matches the notebook) | Supported |
| token_embeddings (8, 4, 256) | l20 | ch02.ipynb | Recomputed | Supported |
| pos layer: context_length = max_length = 4; arange(4) → (4, 256) | l21–l22, h05 | ch02.ipynb | Recomputed | Supported |
| context_length = maximum supported input size | h05 | §2.8 text | Recollection | re-check |
| token + pos → (8, 4, 256) via broadcasting | l23–l24 | ch02.ipynb | Recomputed | Supported |
| Pipeline: text → tokens → IDs → token emb + pos emb → input embeddings | l25–l26 | ch02.ipynb (Fig 2.19) | Author's notebook | Supported |

## Recomputed output

```
vocab 50257
[[40, 367, 2885, 1464], [1807, 3619, 402, 271], [10899, 2138, 257, 7026], [15632, 438, 2016, 257], [922, 5891, 1576, 438], [568, 340, 373, 645], [1049, 5975, 284, 502], [284, 3285, 326, 11]] (8, 4)
(8, 4, 256) (4, 256) (8, 4, 256)
params tok 12865792 pos 1024
[1.3, -0.1, 0.1] [0.9, -0.3, 0.8]
row0 ['I', ' H', 'AD', ' always']
[0, 1, 2, 3]
```
