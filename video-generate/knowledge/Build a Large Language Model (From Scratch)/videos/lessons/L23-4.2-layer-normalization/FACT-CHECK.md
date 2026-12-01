# Fact-check and coverage: Lesson 4.2 (Normalizing Activations with Layer Normalization)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §4.2 Normalizing activations with layer normalization (print pp. 99–104, PDF pp. 121–126). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-4-2-layer-normalization/calc-l42.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Vanishing/exploding gradients make deep-net training unstable | l02 | §4.2 text | Recollection | re-check |
| LayerNorm: mean 0, variance 1; stabilizes and speeds convergence | l03 | ch04.ipynb §4.2 | Author's notebook | Supported |
| Applied before and after MHA and before the final output layer | l04 | ch04.ipynb | Author's notebook | Supported |
| Linear(5, 6) + ReLU outputs, means, variances | l05–l07 | ch04.ipynb output | Recomputed | Supported |
| ReLU sets negatives to 0 | l06 | §4.2 text | Standard definition | Supported |
| Normalized values; mean 0, var 1 | l08–l09 | ch04.ipynb output | Recomputed | Supported |
| eps 1e-5; scale/shift trainable, initially 1/0 | l10–l12 | ch04.ipynb | Author's notebook | Supported |
| unbiased=False for GPT-2 (TensorFlow) compatibility; negligible for n = 768 | l13 | §4.2 text | Recollection + own arithmetic (768/767) | re-check (reason) |
| Variance 0.9995 / 0.9997 due to eps | h04 | ch04.ipynb output | Recomputed | Supported |
| LayerNorm vs BatchNorm: per-input features, independent of batch size | l14, h05 | §4.2 text | Recollection | re-check |

## Recomputed output

```
out [[0.226, 0.347, 0.0, 0.2216, 0.0, 0.0], [0.2133, 0.2394, 0.0, 0.5198, 0.3297, 0.0]]
mean [[0.1324], [0.217]] var [[0.0231], [0.0398]]
norm [[0.6159, 1.4126, -0.8719, 0.5872, -0.8719, -0.8719], [-0.0189, 0.1121, -1.0876, 1.5173, 0.5647, -1.0876]]
mean [[0.0], [0.0]] var [[1.0], [1.0]]
LayerNorm var (biased) [[0.9995], [0.9997]]
row1 relu zeros 3
768/767 1.001303780964798
```
