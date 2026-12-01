# Fact-check and coverage: Lesson 3.4 (Implementing Self-Attention with Trainable Weights)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §3.4 (3.4.1 Computing the attention weights step by step; 3.4.2 Implementing a compact SelfAttention class) (print pp. 64–73, PDF pp. 86–95). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-3-4-trainable-self-attention/calc-l34.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Scaled dot-product attention as used in original Transformer, GPT and most LLMs | l02 | ch03.ipynb §3.4.1 | Author's notebook | Supported |
| Trainable W_q, W_k, W_v updated in training; q = xW_q etc. | l03–l05 | ch03.ipynb | Author's notebook | Supported |
| d_in = 3, d_out = 2; GPT usually equal | l06 | ch03.ipynb | Author's notebook | Supported |
| seed 123 weights; q2 = [0.4306, 1.4551]; keys/values (6, 2) | l07 | ch03.ipynb output | Recomputed | Supported |
| requires_grad=False for display only | h01 | ch03.ipynb | Author's notebook | Supported |
| Query/Key/Value names from information retrieval and databases | l08–l09 | §3.4.1 sidebar | Recollection | re-check |
| ω22 = 1.8524; scores for q2 | l10–l11 | ch03.ipynb output | Recomputed | Supported |
| Scale by √d_k (d_k = 2) | l12 | ch03.ipynb | Recomputed | Supported |
| Unscaled top 0.2507 → scaled 0.2264 | l14 | computed (scaled value in notebook) | Recomputed | Supported |
| Reason for scaling: large dot products → step-like softmax → small gradients | l15 | §3.4.1 text | Recollection | re-check |
| z2 = [0.3061, 0.8210] | l16 | ch03.ipynb output | Recomputed | Supported |
| Weight parameters vs attention weights distinction | h04 | §3.4.1 sidebar | Recollection | re-check |
| SelfAttention_v1 output (6, 2), row 2 = z2 | l17–l18 | ch03.ipynb output | Recomputed | Supported |
| v2 nn.Linear(bias=False) = matmul with better init → more stable training | l19 | ch03.ipynb | Author's notebook | Supported |
| v1 and v2 differ due to different initial weights | l20 | ch03.ipynb | Recomputed (seeds 123 / 789) | Supported |

## Recomputed output

```
Wq [0.2961, 0.5166, 0.2517, 0.6886, 0.074, 0.8665] Wk [0.1366, 0.1025, 0.1841, 0.7264, 0.3153, 0.6871] Wv [0.0756, 0.1966, 0.3164, 0.4017, 0.1186, 0.8274]
q2 [0.4306, 1.4551] k2 [0.4433, 1.1419] v2 [0.3951, 1.0037] keys (6, 2)
w22 1.8524
scores [1.2705, 1.8524, 1.8111, 1.0795, 0.5577, 1.544]
sqrt dk 1.4142 weights [0.15, 0.2264, 0.2199, 0.1311, 0.0906, 0.182] sum 1.0
unscaled softmax [0.1401, 0.2507, 0.2406, 0.1157, 0.0687, 0.1842]
z2 [0.3061, 0.821]
v1 [0.2996, 0.8053, 0.3061, 0.821, 0.3058, 0.8203, 0.2948, 0.7939, 0.2927, 0.7891, 0.299, 0.804]
v2 [-0.0739, 0.0713, -0.0748, 0.0703, -0.0749, 0.0702, -0.076, 0.0685, -0.0763, 0.0679, -0.0754, 0.0693]
```
