# Lesson E.4 source checks

Primary source: [appendix-E.ipynb §E.4](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-E/01_main-chapter-code/appendix-E.ipynb); book pp. 328–336 (PDF 350–358). Print PDF not reread.

- `LoRALayer(in_dim, out_dim, rank, alpha)`: A = Parameter(in_dim × rank) with kaiming_uniform init; B = zeros(rank × out_dim); forward `(alpha / rank) * (x @ A @ B)` (repo version; the original chapter omitted the /rank scaling — noted in the code comment).
- rank controls the inner dimension (number of added parameters); alpha scales the LoRA output's influence.
- `LinearWithLoRA.forward = linear(x) + lora(x)`; B = 0 ⇒ initially unchanged outputs; `replace_linear_with_lora` recursively replaces nn.Linear layers.
- Trainable parameters: 124,441,346 before; 0 after freezing; 2,666,528 after `replace_linear_with_lora(model, rank=16, alpha=16)` (outputs). Recomputed: per block 4·16·(768+768) + 16·(768+3072) + 16·(3072+768) = 221,184; ×12 = 2,654,208; + out_head 16·(768+2) = 12,320 → 2,666,528. Ratio 46.7 ("almost 50×").
- Accuracy before training unchanged: 46.25 / 45.00 / 48.75 %.
- Training: `AdamW(lr=8e-4, weight_decay=0.1)` (lr shown on screen, not spoken), 5 epochs, `train_classifier_simple`; log Ep1 step 0 train 3.820, step 50 0.346, step 100 0.063 …
- Full-dataset accuracy: train 99.81 %, val 97.99 %, test 96.67 % (outputs).
