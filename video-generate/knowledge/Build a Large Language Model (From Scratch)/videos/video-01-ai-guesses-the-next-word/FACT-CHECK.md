# Fact-check: How Does AI Write? It Guesses the Next Word

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | LLMs are trained to predict the next word in a sequence | 2 (24) | ✅ Supported | “…eights in the network that are optimized during training to predict the next word in a sequence. Next-word prediction is sensible because it…” |
| 2 | Prompt example 'Every effort moves you' is used in the book | 132 (154) | ✅ Supported | “…Utility functions for text to token ID conversion GPTModel Every effort moves you tensor([[ 6109, 3626, 6100, 345 ]]) Tokenizer tensor([[[-0.…” |
| 3 | Previous outputs are used as inputs for the next prediction | 12 (34) | ✅ Supported | “…dered a type of autoregressive model. Autoregressive models incorporate their previous outputs as inputs for future The model is simply trained to predict the next…” |
| 4 | Next-word prediction teaches context, structure and relationships within text | 2 (24) | ✅ Supported | “…uential nature of language to train models on understanding context, structure, and relationships within text. Yet, it is a very simple task, and so it is su…” |
| 5 | GPT generates text one word at a time (autoregressive) | 12 (34) | ✅ Supported | “…oder-style models like GPT generate text by predicting text one word at a time, they are considered a type of autoregressive model. Autore…” |
| 6 | Models can translate without being trained specifically for it = emergent behavior | 14 (36) | ✅ Supported | “…the model wasn’t explicitly trained to perform is called an emergent behavior . This capability isn’t explicitly taught during training b…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| ❌ Draft said next-word training teaches 'grammar, facts and context'. | ✅ 'Facts' is not stated on p. 2. Changed to the book's words: 'context, structure and relationships' (p. 2). |

## Marked as illustration (not from the book, allowed only with a label)
- Mentioning ChatGPT as a familiar example (the book discusses ChatGPT/GPT models; the generation loop shown is the book's GPT model).

**Result:** 6/6 claims supported · 1 fix(es) applied · numbers in narration all found on cited pages.
