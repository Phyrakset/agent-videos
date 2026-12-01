# Fact-check and coverage: Lesson 3.3 (Attending to Different Parts of the Input with Self-Attention)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §3.3 (3.3.1 A simple self-attention mechanism without trainable weights; 3.3.2 Computing attention weights for all input tokens) (print pp. 55–63, PDF pp. 77–85). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-3-3-simple-self-attention/calc-l33.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| “Self” = relating positions within one sequence; traditional attention relates two sequences | l02–l03 | §3.3 text | Recollection | re-check |
| Simplified self-attention without trainable weights; for illustration, not used in transformers | l04 | ch03.ipynb §3.3.1 | Author's notebook | Supported |
| Inputs “Your journey starts with one step” as 3-D embeddings (values) | l05 | ch03.ipynb | Author's notebook | Supported |
| Context vector = weighted sum over inputs | l06–l07 | ch03.ipynb | Author's notebook | Supported |
| Scores for query x2 via dot products; ω21 = 0.9544 | l08–l10, h01 | ch03.ipynb output | Recomputed | Supported |
| Dot product as a measure of similarity | l10 | §3.3.1 text | Recollection | re-check |
| Simple normalization [0.1455 …]; softmax preferred (extreme values, gradients); torch.softmax avoids overflow/underflow | l11–l13 | ch03.ipynb | Author's notebook + recomputed | Supported |
| Softmax weights for x2 [0.1385, 0.2379, 0.2333, 0.1240, 0.1082, 0.1581], sum 1 | l15 | ch03.ipynb output | Recomputed | Supported |
| z2 = [0.4419, 0.6515, 0.5683] | l16–l17 | ch03.ipynb output | Recomputed | Supported |
| inputs @ inputs.T (6 × 6), softmax dim=-1, attn_weights @ inputs; row 2 = z2 | l18–l21 | ch03.ipynb | Recomputed | Supported |
| Matrix multiplication is faster than for-loops | h04 | ch03.ipynb (“more efficiently”) | Author's notebook | Supported |

## Recomputed output

```
scores2 [0.9544, 1.495, 1.4754, 0.8434, 0.707, 1.0865]
dot x1.q 0.4300000071525574*0.550000011920929 + 0.15000000596046448*0.8700000047683716 + 0.8899999856948853*0.6600000262260437 = 0.9544
simple norm [0.1455, 0.2278, 0.2249, 0.1285, 0.1077, 0.1656]
softmax [0.1385, 0.2379, 0.2333, 0.124, 0.1082, 0.1581] sum 1.0
z2 [0.4419, 0.6515, 0.5683]
S [[0.9995, 0.9544, 0.9422, 0.4753, 0.4576, 0.631], [0.9544, 1.495, 1.4754, 0.8434, 0.707, 1.0865], [0.9422, 1.4754, 1.457, 0.8296, 0.7154, 1.0605], [0.4753, 0.8434, 0.8296, 0.4937, 0.3474, 0.6565], [0.4576, 0.707, 0.7154, 0.3474, 0.6654, 0.2935], [0.631, 1.0865, 1.0605, 0.6565, 0.2935, 0.945]]
W [[0.2098, 0.2006, 0.1981, 0.1242, 0.122, 0.1452], [0.1385, 0.2379, 0.2333, 0.124, 0.1082, 0.1581], [0.139, 0.2369, 0.2326, 0.1242, 0.1108, 0.1565], [0.1435, 0.2074, 0.2046, 0.1462, 0.1263, 0.172], [0.1526, 0.1958, 0.1975, 0.1367, 0.1879, 0.1295], [0.1385, 0.2184, 0.2128, 0.142, 0.0988, 0.1896]]
Z [[0.4421, 0.5931, 0.579], [0.4419, 0.6515, 0.5683], [0.4431, 0.6496, 0.5671], [0.4304, 0.6298, 0.551], [0.4671, 0.591, 0.5266], [0.4177, 0.6503, 0.5645]]
rowsums [1.0, 1.0, 1.0, 1.0, 1.0, 1.0]
```
