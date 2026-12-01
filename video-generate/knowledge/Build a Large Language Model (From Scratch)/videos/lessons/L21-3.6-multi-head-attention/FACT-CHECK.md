# Fact-check and coverage: Lesson 3.6 (Extending Single-Head Attention to Multi-Head Attention)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §3.6 (3.6.1 Stacking multiple single-head attention layers; 3.6.2 Implementing multi-head attention with weight splits) (print pp. 82–91, PDF pp. 104–113). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-3-6-multi-head-attention/calc-l36.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Single-head = one set of attention weights; stack heads with their own weights | l02–l04 | ch03.ipynb §3.6.1 | Author's notebook | Supported |
| Main idea: run attention multiple times in parallel with different learned projections | l05 | ch03.ipynb | Author's notebook | Supported |
| Wrapper output (2, 6, 4) via concat; values | l06–l08 | ch03.ipynb output | Recomputed | Supported |
| Wrapper processes heads sequentially | h03 | §3.6.1 text / code | Code inspection | Supported |
| Single W_q/W_k/W_v split into heads; head_dim = d_out // num_heads; view; transpose | l09–l11 | ch03.ipynb §3.6.2 | Author's notebook | Supported |
| Batched matmul over heads equals per-head matmul (example a) | l12 | ch03.ipynb output | Recomputed | Supported |
| out_proj Linear doesn't change dims; conventional but not strictly necessary | l13, h04 | ch03.ipynb | Author's notebook | Supported |
| MultiHeadAttention d_out = 2 → (2, 6, 2) output values | l14 | ch03.ipynb output | Recomputed | Supported |
| GPT-2 smallest: 12 heads, embedding 768; largest: 25 heads, 1600 | l15 | §3.6 text; GPT-2 configs | Recollection + GPT-2 config | Supported (config); wording re-check |
| 768/12-head MHA parameter count 2,360,064 | l16 | computed | Recomputed in PyTorch | Supported (own calculation, not from the book) |

## Recomputed output

```
wrapper [[-0.4519, 0.2216, 0.4772, 0.1063], [-0.5874, 0.0058, 0.5891, 0.3257], [-0.63, -0.0632, 0.6202, 0.386], [-0.5675, -0.0843, 0.5478, 0.3589], [-0.5526, -0.0981, 0.5321, 0.3428], [-0.5299, -0.1081, 0.5077, 0.3493]] (2, 6, 4)
mha [[0.319, 0.4858], [0.2943, 0.3897], [0.2856, 0.3593], [0.2693, 0.3873], [0.2639, 0.3928], [0.2575, 0.4028]] (2, 6, 2)
gpt2 small head_dim 64 params 2360064
a@aT [[[1.3208, 1.1631, 1.2879], [1.1631, 2.215, 1.8424], [1.2879, 1.8424, 2.0402]], [[0.4391, 0.7003, 0.5903], [0.7003, 1.3737, 1.062], [0.5903, 1.062, 0.9912]]]
1600/25 64.0
```
