# Fact-check and coverage: Lesson 3.1 (The Problem with Modeling Long Sequences)

Source: Raschka, *Build a Large Language Model (From Scratch)*, §3.1 The problem with modeling long sequences (print pp. 52–53, PDF pp. 74–75). Basis: the author's official repository `rasbt/LLMs-from-scratch` (ch02.ipynb, fetched 2026-11-08); numbers recomputed with PyTorch and the repository's GPT-2 BPE files (`no numbers in this section (the notebook says “No code in this section”)`). Points from recollection of the book are marked **re-check**.

| Point | Where | Source cue | Basis | Status |
|---|---|---|---|---|
| Word-by-word translation fails because grammatical structures differ | l03–l06 | ch03.ipynb §3.1 (Fig 3.3) | Author's notebook | Supported |
| German example sentence and its word-by-word / correct English lines | l04–l06 | Figure 3.3 | Recollection of the figure | re-check (exact wording) |
| Encoder reads the whole text; decoder produces the translation | l07–l08 | §3.1 text | Recollection | re-check |
| Encoder-decoder RNNs were common for translation before transformers | l09 | ch03.ipynb §3.1 | Author's notebook | Supported |
| RNN: previous step's output is fed as the current input | l10 | §3.1 text | Recollection | re-check |
| Encoder updates its hidden state per token; hidden state = intermediate layer, condensed representation | l11–l12 | ch03.ipynb §3.1 | Author's notebook | Supported |
| Decoder takes the final hidden state and generates one word at a time | l13 | §3.1 text (Fig 3.4) | Recollection | re-check |
| No need to know RNN internals for this book | h03 | §3.1 text | Recollection | re-check |
| Decoder can't access earlier encoder hidden states; relies on the current one; context loss for long dependencies | l14–l16 | §3.1 text | Recollection | re-check |
| Context-loss curve | l16, h04 | not from the book | Illustration (labelled) | Illustration |
| This limitation motivated attention mechanisms | l17 | §3.1–3.2 text | Recollection | re-check |

## Recomputed output

```
No numerical results. The 'context kept' curve is an illustrative shape, labelled on screen.
```
