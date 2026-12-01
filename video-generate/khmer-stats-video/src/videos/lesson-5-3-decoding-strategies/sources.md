# Lesson 5.3 source and calculation checks

Source: [Sebastian Raschka’s Chapter 5 notebook](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch05/01_main-chapter-code/ch05.ipynb), §§5.3.1–5.3.3. The print PDF was not independently reread.

- l01–l06: Greedy Decoding, weighted sampling via multinomial, repeated draws illustrate empirical frequencies, and positive Temperature changes the Softmax distribution after dividing logits.
- l07–l09: keep the top k scores, mask other logits with negative infinity, and recompute Softmax. Higher Temperature and Top-k can be combined. For exact ties the notebook's cutoff can retain more than k tokens. The illustrative example has distinct logits.
- l10–l12: crop context, use last-position logits, filter first, sample when Temperature is positive or take argmax otherwise, append and repeat until the token budget or configured EOS. The book runs its small inference example on CPU. Include these two context details in a reading card.
- Illustrative logits for tea, coffee, shoes are ln(4), ln(2), 0. At T=1, unnormalized weights are 4, 2, 1. At T=0.5 they are 16, 4, 1. At T=2 they are 2, √2, 1. At T=1 with Top-k=2 they are 4, 2, 0, normalized to 2/3, 1/3, 0. Use the same candidate labels and ordering across the chart and quiz.
