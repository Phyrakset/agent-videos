Lesson E.4 closes the series in a midnight-and-gold "finale" look (rings motif).
1. Title. 2. Layer: LoRALayer code; A (random), B (zeros) highlighted; scaled output alpha/rank.
3. Hyper: rank and alpha as two labelled dials. 4. Wrap: x → Linear(W) and x → A → B paths merging with "+"; replace_linear_with_lora tag.
5. Freeze: 124,441,346 → 0 counter with locks. 6. Quiz: trainable params with LoRA (≈ 2.7 M vs ≈ 60 M). 7. Answer: bars 124,441,346 vs 2,666,528 (≈ 47× fewer).
8. Train: loss bars 3.820 → 0.346 → 0.063 → … (notebook log, epoch 1–3). 9. Result: accuracy bars 99.81 / 97.99 / 96.67 %.
10. Recap with confetti: end of the book.
