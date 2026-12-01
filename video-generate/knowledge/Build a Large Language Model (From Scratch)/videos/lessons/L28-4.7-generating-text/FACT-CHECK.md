# Fact-check and coverage: Lesson 4.7 (Generating Text)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §4.7 Generating text (print pp. 122–127, PDF pp. 144–149). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`khmer-stats-video/src/videos/lesson-4-7-generating-text/calc-l47.py`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Text is generated one token at a time, appended to the input | l02 | §4.7 text + figure | Author's notebook | Supported |
| Take logits of the last position; softmax → argmax (greedy) | l03–l04 | ch04.ipynb generate_text_simple | Author's notebook | Supported |
| Softmax is monotonic, so argmax on logits gives the same result | l05 | §4.7 text | Recollection + standard math | re-check wording |
| Context cropped to context_size | l06 | ch04.ipynb idx[:, -context_size:] | Author's notebook | Supported |
| "Hello, I am" → [15496, 11, 314, 716] | l07 | ch04.ipynb output | Recomputed (repository BPE files) | Supported |
| model.eval() disables dropout; 6 new tokens → 10 IDs | l08, h01 | ch04.ipynb output | Recomputed | Supported |
| Decoded "Hello, I am Featureiman Byeswickattribute argue" | l10 | ch04.ipynb output | Recomputed | Supported |
| Max probability per step ≈ 0.0002, close to 1/50,257 ≈ 0.00002 | l11 | — | Own computation (calc-l47.py) | Supported (own arithmetic) |
| Training follows in chapter 5 | l12 | Book structure | LESSON-ORDER.md | Supported |
| Logit/probability bars in the step scene | l03–l05 | — | Illustrative values, labelled on screen | Illustrative |

## Recomputed output

```
batch [[6109, 3626, 6100, 345], [6109, 1110, 6622, 257]]
in (2, 4) logits (2, 4, 50257)
total 163009536
tok_emb (50257, 768) out_head (50257, 768)
weight tying 124412160
memory MB 621.83
encoded [15496, 11, 314, 716]
shape (1, 4)
output [[15496, 11, 314, 716, 27018, 24086, 47843, 30961, 42348, 7267]] len 10
decoded 'Hello, I am Featureiman Byeswickattribute argue'
step (id, max prob) [(27018, 0.000205), (24086, 0.000249), (47843, 0.000211), (30961, 0.00028), (42348, 0.000139), (7267, 0.000253)]
uniform prob 1/50257 1.9897725689953638e-05
```
