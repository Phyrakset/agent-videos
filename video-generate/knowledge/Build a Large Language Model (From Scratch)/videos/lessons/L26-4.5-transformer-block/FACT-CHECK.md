# Fact-check and coverage: Lesson 4.5 (Connecting Attention and Linear Layers in a Transformer Block)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §4.5 Connecting attention and linear layers in a transformer block (print pp. 113–116, PDF pp. 135–138). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-4-5-transformer-block/calc-l45.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| The transformer block is the core building block, repeated 12× in GPT-2 124M | l02 | §4.5 text; GPT_CONFIG_124M n_layers 12 | Author's notebook | Supported |
| Components: MHA, LayerNorm, dropout, feed forward with GELU, shortcuts | l03 | ch04.ipynb TransformerBlock | Author's notebook | Supported |
| Order: LN1 → att → drop_shortcut → + shortcut; LN2 → ff → drop_shortcut → + shortcut | l04–l05 | ch04.ipynb forward | Author's notebook | Supported |
| Pre-LayerNorm; the original transformer used Post-LayerNorm, often with worse training dynamics | l06 | §4.5 text | Recollection | re-check |
| Attention relates tokens; feed forward modifies each position individually | l07 | §4.5 text | Recollection | re-check |
| Input (2, 4, 768) gives output (2, 4, 768) | l08–l09 | ch04.ipynb output | Recomputed | Supported |
| Each output vector is a context vector with information from the whole input sequence | l10 | §4.5 text | Recollection | re-check |
| One block has 7,085,568 parameters; FF 4,722,432 (66.6%); attention 2,360,064; norms 3,072 | l11, h04 | — | Own computation (calc-l45.py) | Supported (own arithmetic) |
| 12 blocks = 85,026,816 parameters | h04 | — | Own arithmetic | Supported (own arithmetic) |

## Recomputed output

```
in (2, 4, 768) out (2, 4, 768)
att 2360064 ff 4722432 norms 3072 block 7085568 x12 85026816
ff share 0.666
```
