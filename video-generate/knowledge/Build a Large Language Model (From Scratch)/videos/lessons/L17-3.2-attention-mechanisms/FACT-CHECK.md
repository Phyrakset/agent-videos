# Fact-check and coverage: Lesson 3.2 (Capturing Data Dependencies with Attention Mechanisms)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §3.2 Capturing data dependencies with attention mechanisms (print p. 54, PDF p. 76). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`no numbers in this section (the notebook says “No code in this section”)`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| RNNs work for short sentences, not long texts (no direct access to previous words) | l02 | §3.2 text | Recollection | re-check |
| Bahdanau attention for RNNs, 2014 | l03 | §3.2 text; Bahdanau, Cho & Bengio, arXiv:1409.0473 (2014) | Recollection + paper date | Supported (year); wording re-check |
| Decoder can selectively access all input tokens; some tokens matter more | l04–l06 | ch03.ipynb §3.2 (Fig 3.5) | Author's notebook | Supported |
| Importance is determined by attention weights (computed later) | l09 | §3.2 text | Recollection | re-check |
| helfen → help focus example and bar heights | l07–l08, l09 | not from the book | Illustration (labelled) | Illustration |
| 2017: RNNs not required; original Transformer with self-attention inspired by Bahdanau | l10–l11 | §3.2 text; Vaswani et al. 2017 | Recollection + paper date | Supported (year); wording re-check |
| Self-attention: each position attends to (weighs the relevance of) every other position in the same sequence | l12–l13 | ch03.ipynb §3.2 (Fig 3.6) | Author's notebook | Supported |
| Self-attention is a key component of transformer LLMs such as GPT | l14 | §3.2 text | Recollection | re-check |
| Chapter focuses on coding self-attention used in GPT-like models | l15 | §3.2 text / Fig 3.6 | Recollection | re-check |
| Example sentence “Your journey starts with one step” | l12 | ch03.ipynb §3.3 | Author's notebook | Supported |

## Recomputed output

```
No numerical results. Beam widths and bars are illustrative and labelled on screen; real attention weights start in §3.3.
```
