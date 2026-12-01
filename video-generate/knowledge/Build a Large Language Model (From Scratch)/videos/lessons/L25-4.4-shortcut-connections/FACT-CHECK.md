# Fact-check and coverage: Lesson 4.4 (Adding Shortcut Connections)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §4.4 Adding shortcut connections (print pp. 109–112, PDF pp. 131–134). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-4-4-shortcut-connections/calc-l44.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Vanishing gradients: gradients shrink as they flow back through deep layers | l02 | §4.4 text | Recollection + recomputed values | Supported |
| Shortcut/skip/residual connection adds a layer's input to its output | l03 | ch04.ipynb forward (x = x + layer_output) | Author's notebook | Supported |
| Alternative gradient path; originally from residual networks in computer vision | l04 | §4.4 text | Recollection | re-check |
| Five layers, sizes [3, 3, 3, 3, 3, 1], each Linear + GELU | l05 | ch04.ipynb | Author's notebook | Supported |
| Input [1, 0, −1], target 0, MSELoss, backward() | l06, h01 | ch04.ipynb print_gradients | Author's notebook | Supported |
| Metric = mean of absolute weight gradients per layer | l07 | ch04.ipynb print_gradients | Author's notebook | Supported |
| Without shortcuts: 0.0002 (layer 1) … 0.0050 (layer 5) | l08 | ch04.ipynb output | Recomputed | Supported |
| With shortcuts: layer 1 0.2217, layer 5 1.3259 | l10 | ch04.ipynb output | Recomputed | Supported |
| ≈ 1,100× larger at layer 1 | h04 | — | Own arithmetic 0.221698/0.000202 ≈ 1,097 | Supported (own arithmetic) |
| Shortcut only when shapes match; 3→1 layer gets none | l11 | ch04.ipynb condition x.shape == layer_output.shape | Author's notebook | Supported |
| Shortcuts are used in the GPT transformer block | l12 | §4.5 preview | Author's notebook (TransformerBlock) | Supported |

## Recomputed output

```
no shortcut [('layers.0.0.weight', 0.000202), ('layers.1.0.weight', 0.00012), ('layers.2.0.weight', 0.000715), ('layers.3.0.weight', 0.001399), ('layers.4.0.weight', 0.00505)]
shortcut    [('layers.0.0.weight', 0.221698), ('layers.1.0.weight', 0.206941), ('layers.2.0.weight', 0.32897), ('layers.3.0.weight', 0.266573), ('layers.4.0.weight', 1.325854)]
```
