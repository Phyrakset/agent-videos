# Appendix D — Adding bells and whistles to the training loop: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 313–321 (PDF p. 335–343). PDF page = book page + 22.

---

### 1. Learning rate warmup
- **Page:** book p. 314–315 (PDF p. 336–337)
- **What it is:** Starting with a very small learning rate and raising it step by step up to the peak value.
- **Why it matters:** Large updates at the start, when weights are random, can make training unstable; warmup avoids that.

### 2. Peak and minimum learning rate
- **Page:** book p. 314–316 (PDF p. 336–338)
- **What it is:** The highest learning rate (reached after warmup) and the lowest one (at the end of training).
- **Why it matters:** They set the range the schedule moves through.

### 3. Learning rate schedule tracking (global_step)
- **Page:** book p. 315–316 (PDF p. 337–338)
- **What it is:** Counting training steps to decide the learning rate at each moment.
- **Why it matters:** The schedule depends on how far training has progressed.

### 4. Cosine decay
- **Page:** book p. 316–317 (PDF p. 338–339)
- **What it is:** After warmup, the learning rate decreases smoothly following a half cosine curve.
- **Why it matters:** Smaller steps near the end help the model settle into a good solution instead of bouncing around.

### 5. Gradient clipping
- **Page:** book p. 317–319 (PDF p. 339–341)
- **What it is:** If the overall size (L2 norm) of the gradients is too large, scale them down to a maximum (e.g. 1.0) with `clip_grad_norm_`.
- **Why it matters:** It prevents "exploding gradients" that can suddenly ruin training.

### 6. The modified training function (train_model)
- **Page:** book p. 319–321 (PDF p. 341–343)
- **What it is:** The Chapter 5 training loop upgraded with warmup, cosine decay and gradient clipping.
- **Why it matters:** These are the same techniques used to train real LLMs; they make training more stable and reliable.
