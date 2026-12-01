# Fact-check and coverage: Lesson 4.6 (Coding the GPT Model)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §4.6 Coding the GPT model (print pp. 117–121, PDF pp. 139–143). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-4-6-coding-gpt-model/calc-l46.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| GPTModel: tok_emb + pos_emb, drop_emb, 12 TransformerBlocks, final_norm, out_head | l02–l04 | ch04.ipynb GPTModel | Author's notebook | Supported |
| out_head maps 768 → 50,257 logits | l04 | ch04.ipynb | Recomputed | Supported |
| Batch "Every effort moves you" / "Every day holds a" → IDs 6109 3626 6100 345 / 6109 1110 6622 257 | l05, h01 | ch04.ipynb output | Recomputed (repository BPE files) | Supported |
| Input (2, 4) → logits (2, 4, 50257) | l06 | ch04.ipynb output | Recomputed | Supported |
| Total parameters 163,009,536 | l08 | ch04.ipynb output | Recomputed | Supported |
| Weight tying in original GPT-2; both shapes (50257, 768) | l09–l10 | §4.6 text + notebook output | Author's notebook | Supported |
| 163,009,536 − 38,597,376 = 124,412,160 | l10 | ch04.ipynb output | Recomputed | Supported |
| Book keeps separate layers for better training and performance | l11 | §4.6 text | Recollection | re-check |
| Memory 621.83 MB at 4 bytes per float32 parameter | l12, h04 | ch04.ipynb output | Recomputed | Supported |

## Recomputed output

```
batch [[6109, 3626, 6100, 345], [6109, 1110, 6622, 257]]
in (2, 4) logits (2, 4, 50257)
total 163009536
tok_emb (50257, 768) out_head (50257, 768)
weight tying 124412160
memory MB 621.83
```
