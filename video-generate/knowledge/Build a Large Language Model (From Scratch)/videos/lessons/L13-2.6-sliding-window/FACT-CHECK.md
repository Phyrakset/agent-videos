# Lesson 2.6 — source and calculation check

The local PDF path is a placeholder. Consulted [Manning’s Chapter 2 guide](https://livebook.manning.com/learn/build-a-large-language-model-from-scratch/chapter-2), [the book transcription](https://studylib.net/doc/28208866/sebastian-raschka-build-a-large-language-model-from-scrat...), and [the author’s implementation](https://github.com/rasbt/LLMs-from-scratch/tree/main/ch02/01_main-chapter-code).

- §2.6 converts Token IDs into Input and Target windows, with Target starting one position later. The Dataset stores pairs and the Data Loader batches them. Context Length is the width and Stride is the step. Shuffle reorders examples; Drop Last can omit an incomplete batch.
- The toy sequence is 11 through 19. Programmatically sliced length-four pairs at offsets 0, 2 and 4: `[[[11,12,13,14],[12,13,14,15]],[[13,14,15,16],[14,15,16,17]],[[15,16,17,18],[16,17,18,19]]]`. Stride 2 leaves two shared Input IDs, 13 and 14. Stride 4 leaves none. Two pairs of length four give each Tensor shape (2, 4). Last Target at offset zero is 15.
- Batch size affects memory and the variability of updates; no performance guarantees. The ID sequence and railway are illustrative.
