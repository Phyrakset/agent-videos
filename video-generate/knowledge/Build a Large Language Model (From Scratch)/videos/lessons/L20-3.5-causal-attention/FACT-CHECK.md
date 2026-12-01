# Fact-check and coverage: Lesson 3.5 (Hiding Future Words with Causal Attention)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §3.5 (3.5.1 Applying a causal attention mask; 3.5.2 Masking additional attention weights with dropout; 3.5.3 Implementing a compact causal attention class) (print pp. 74–81, PDF pp. 96–103). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-3-5-causal-attention/calc-l35.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Causal attention masks weights above the diagonal so future tokens aren't used | l02–l05 | ch03.ipynb §3.5, §3.5.1 | Author's notebook | Supported |
| Prediction at a position depends only on previous positions | l03 | ch03.ipynb | Author's notebook | Supported |
| SelfAttention_v2 weights (seed 789) and tril mask | l04–l05 | ch03.ipynb output | Recomputed | Supported |
| Row “starts” keeps Your, journey, starts | l06–l07 | derived from the mask | Recomputed | Supported |
| Mask after softmax breaks row sums; renormalize; journey row 0.5517 / 0.4483 | l08–l09 | ch03.ipynb output | Recomputed | Supported |
| No information leakage after renormalization | h03 | §3.5.1 sidebar | Recollection | re-check |
| −∞ masked_fill before softmax gives identical rows summing to 1 | l10–l11 | ch03.ipynb output | Recomputed | Supported |
| Dropout reduces overfitting; applied after the attention weights (more common); training only | l12–l13 | ch03.ipynb | Author's notebook | Supported |
| Rate 0.5 scales kept values by 1/(1−0.5) = 2; seed-123 patterns | l14 | ch03.ipynb output | Recomputed (matches this platform) | Supported |
| GPT training later uses 0.1 or 0.2; patterns may differ by OS | h04 | ch03.ipynb | Author's notebook | Supported |
| CausalAttention class; batch (2, 6, 3) → (2, 6, 2) | l15–l16 | ch03.ipynb output | Recomputed | Supported |
| register_buffer moves the mask with the model to CPU/GPU | l17 | §3.5.3 text | Recollection | re-check |

## Recomputed output

```
W [[0.1921, 0.1646, 0.1652, 0.155, 0.1721, 0.151], [0.2041, 0.1659, 0.1662, 0.1496, 0.1665, 0.1477], [0.2036, 0.1659, 0.1662, 0.1498, 0.1664, 0.148], [0.1869, 0.1667, 0.1668, 0.1571, 0.1661, 0.1564], [0.183, 0.1669, 0.167, 0.1588, 0.1658, 0.1585], [0.1935, 0.1663, 0.1666, 0.1542, 0.1666, 0.1529]]
masked_simple [[0.1921, 0.0, 0.0, 0.0, 0.0, 0.0], [0.2041, 0.1659, 0.0, 0.0, 0.0, 0.0], [0.2036, 0.1659, 0.1662, 0.0, 0.0, 0.0], [0.1869, 0.1667, 0.1668, 0.1571, 0.0, 0.0], [0.183, 0.1669, 0.167, 0.1588, 0.1658, 0.0], [0.1935, 0.1663, 0.1666, 0.1542, 0.1666, 0.1529]]
renorm [[1.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.5517, 0.4483, 0.0, 0.0, 0.0, 0.0], [0.38, 0.3097, 0.3103, 0.0, 0.0, 0.0], [0.2758, 0.246, 0.2462, 0.2319, 0.0, 0.0], [0.2175, 0.1983, 0.1984, 0.1888, 0.1971, 0.0], [0.1935, 0.1663, 0.1666, 0.1542, 0.1666, 0.1529]]
masked scores [[0.2899, -inf, -inf, -inf, -inf, -inf], [0.4656, 0.1723, -inf, -inf, -inf, -inf], [0.4594, 0.1703, 0.1731, -inf, -inf, -inf], [0.2642, 0.1024, 0.1036, 0.0186, -inf, -inf], [0.2183, 0.0874, 0.0882, 0.0177, 0.0786, -inf], [0.3408, 0.127, 0.129, 0.0198, 0.129, 0.0078]]
causal W [[1.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.5517, 0.4483, 0.0, 0.0, 0.0, 0.0], [0.38, 0.3097, 0.3103, 0.0, 0.0, 0.0], [0.2758, 0.246, 0.2462, 0.2319, 0.0, 0.0], [0.2175, 0.1983, 0.1984, 0.1888, 0.1971, 0.0], [0.1935, 0.1663, 0.1666, 0.1542, 0.1666, 0.1529]]
rowsums [1.0, 1.0, 1.0, 1.0, 1.0, 1.0]
dropout ones [[2.0, 2.0, 0.0, 2.0, 2.0, 0.0], [0.0, 0.0, 0.0, 2.0, 0.0, 2.0], [2.0, 2.0, 2.0, 2.0, 0.0, 2.0], [0.0, 2.0, 2.0, 0.0, 0.0, 2.0], [0.0, 2.0, 0.0, 2.0, 0.0, 2.0], [0.0, 2.0, 2.0, 2.0, 2.0, 0.0]]
dropout W [[2.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.7599, 0.6194, 0.6206, 0.0, 0.0, 0.0], [0.0, 0.4921, 0.4925, 0.0, 0.0, 0.0], [0.0, 0.3966, 0.0, 0.3775, 0.0, 0.0], [0.0, 0.3327, 0.3331, 0.3084, 0.3331, 0.0]]
scale 1/(1-0.5)= 2.0
batch (2, 6, 3)
ca [[-0.4519, 0.2216], [-0.5874, 0.0058], [-0.63, -0.0632], [-0.5675, -0.0843], [-0.5526, -0.0981], [-0.5299, -0.1081]] (2, 6, 2)
```
