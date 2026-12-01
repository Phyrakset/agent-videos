# Fact-check and coverage: Lesson 4.3 (Implementing a Feed Forward Network with GELU Activations)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §4.3 Implementing a feed forward network with GELU activations (print pp. 105–108, PDF pp. 127–130). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-4-3-feed-forward-gelu/calc-l43.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Activations give networks non-linearity; ReLU is simple and widely used | l02 | §4.3 text | Standard / recollection | Supported |
| LLMs such as GPT-2 use GELU (Gaussian error linear unit) | l03 | ch04.ipynb §4.3 | Author's notebook | Supported |
| Exact GELU = x·Φ(x); GPT-2 trained with the cheaper tanh approximation | l04 | §4.3 text + notebook formula | Notebook formula + recollection | re-check wording |
| ReLU is 0 for x < 0 with a sharp corner at 0; GELU is smooth with small negative outputs | l05 | Figure 4.8 (ReLU vs GELU plot) | Recomputed curves | Supported |
| Neurons with negative input can still contribute to learning | l06 | §4.3 text | Recollection | re-check |
| GELU minimum ≈ −0.17 at x ≈ −0.75 | h01 | — | Own computation (calc-l43.py) | Supported (own arithmetic) |
| GELU(−1) ≈ −0.159 (tanh −0.1588; exact −0.1587) | l07–l08 | — | Recomputed | Supported |
| FeedForward = Linear(emb_dim, 4·emb_dim) → GELU → Linear(4·emb_dim, emb_dim) | l09–l10 | ch04.ipynb FeedForward class | Author's notebook | Supported |
| 768 → 3,072 → 768 | l10 | Figure 4.10 | Recomputed shapes | Supported |
| Input (2, 3, 768) gives output (2, 3, 768) | l11 | ch04.ipynb output torch.Size([2, 3, 768]) | Recomputed | Supported |
| Expansion allows a richer representation space; uniform size eases stacking | l12–l13 | §4.3 text | Recollection | re-check |
| One FeedForward has 4,722,432 parameters | l14, h04 | — | Own computation (calc-l43.py) | Supported (own arithmetic) |

## Recomputed output

```
x    [-3.0, -2.0, -1.0, -0.5, 0.0, 0.5, 1.0, 2.0, 3.0]
GELU [-0.0036, -0.0454, -0.1588, -0.1543, 0.0, 0.3457, 0.8412, 1.9546, 2.9964]
ReLU [0.0, 0.0, 0.0, 0.0, 0.0, 0.5, 1.0, 2.0, 3.0]
exact GELU(-1) -0.1587 tanh approx -0.1588
GELU min -0.17 at x -0.752
in (2, 3, 768) hidden (2, 3, 3072) out (2, 3, 768)
params 4722432 = 2362368 + 2360064
```
