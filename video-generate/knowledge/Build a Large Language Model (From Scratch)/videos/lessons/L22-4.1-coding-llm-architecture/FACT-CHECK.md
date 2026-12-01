# Fact-check and coverage: Lesson 4.1 (Coding an LLM Architecture)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §4.1 Coding an LLM architecture (print pp. 93–98, PDF pp. 115–120). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-4-1-coding-llm-architecture/calc-l41.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| GPT and Llama generate sequentially; decoder-based → decoder-like LLMs | l02–l03 | ch04.ipynb §4.1 | Author's notebook | Supported |
| LLMs larger due to parameters, not code; repeated elements | l03 | ch04.ipynb | Author's notebook | Supported |
| GPT-2 small 124M; initially reported 117M | l04 | ch04.ipynb | Author's notebook | Supported |
| Config values and meanings (incl. drop 10% of hidden units, no qkv bias) | l05–l07 | ch04.ipynb | Author's notebook | Supported |
| Later loading of 345M, 762M, 1542M weights | h01 | ch04.ipynb (says chapter 6) | Author's notebook | Supported (chapter number per notebook) |
| DummyGPTModel structure and flow | l08–l09 | ch04.ipynb code | Author's notebook | Supported |
| Batch token IDs | l10–l11 | ch04.ipynb output | Recomputed (GPT-2 BPE) | Supported |
| Logits (2, 4, 50257), random values, OS-dependent | l12–l14, h04 | ch04.ipynb output and note | Author's notebook | Supported |
| Roadmap: LayerNorm, FFN + GELU, shortcuts, block, GPT model | l15 | ch04.ipynb section order | Author's notebook | Supported |

## Recomputed output

```
Every effort moves you [6109, 3626, 6100, 345] ['Every', ' effort', ' moves', ' you']
Every day holds a [6109, 1110, 6622, 257] ['Every', ' day', ' holds', ' a']
batch shape (2, 4) logits shape (2, 4, 50257)
emb params tok 38597376 pos 786432 out_head 38597376
dropout 0.1 = 10% hidden units
```
