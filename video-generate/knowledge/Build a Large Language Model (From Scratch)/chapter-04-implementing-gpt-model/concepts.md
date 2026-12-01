# Chapter 4 — Implementing a GPT model from scratch to generate text: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 92–127 (PDF p. 114–149). PDF page = book page + 22.

---

### 1. GPT-2 configuration (GPT_CONFIG_124M)
- **Page:** book p. 93–94 (PDF p. 115–116)
- **What it is:** A settings dictionary: 50,257-token vocabulary, 1,024 context length, 768 embedding size, 12 heads, 12 layers, 0.1 dropout.
- **Why it matters:** It defines the model size; GPT-2 small (124M parameters) is small enough to run on a laptop.

### 2. GPT-2 model sizes
- **Page:** book p. 94 (PDF p. 116)
- **What it is:** GPT-2 comes in small (124M), medium (355M), large (774M) and XL (1.5B) sizes, built from the same blocks.
- **Why it matters:** You can scale the same code up just by changing the config.

### 3. Placeholder ("dummy") architecture (DummyGPTModel)
- **Page:** book p. 95–98 (PDF p. 117–120)
- **What it is:** A skeleton GPT with empty parts, built first to show how the pieces connect.
- **Why it matters:** Seeing the big picture first makes each part easier to understand as it is filled in.

### 4. Logits
- **Page:** book p. 97–98 (PDF p. 119–120)
- **What it is:** The model's raw output scores — one score per vocabulary word for each position.
- **Why it matters:** They are turned into probabilities to pick the next word.

### 5. Layer normalization
- **Page:** book p. 99–104 (PDF p. 121–126)
- **What it is:** Rescaling each token's vector so its values have mean 0 and variance 1.
- **Why it matters:** It keeps values in a stable range, preventing exploding or vanishing values and speeding up training.

### 6. Scale and shift parameters; epsilon
- **Page:** book p. 103 (PDF p. 125)
- **What it is:** Two trainable parameters let the model adjust the normalized values; a tiny epsilon avoids dividing by zero.
- **Why it matters:** The model keeps flexibility after normalizing, and the math stays safe.

### 7. Biased variance
- **Page:** book p. 103–104 (PDF p. 125–126)
- **What it is:** Variance is computed by dividing by n instead of n−1 (`unbiased=False`).
- **Why it matters:** It matches the original GPT-2 code so OpenAI's weights load correctly; the difference is tiny for large vectors.

### 8. Layer norm vs. batch normalization
- **Page:** book p. 104 (PDF p. 126)
- **What it is:** Layer norm normalizes within each sample; batch norm normalizes across a batch.
- **Why it matters:** Layer norm doesn't depend on batch size, which suits LLMs and multi-GPU training better.

### 9. GELU activation
- **Page:** book p. 105–106 (PDF p. 127–128)
- **What it is:** A smooth activation function, similar to ReLU but with a soft curve near zero.
- **Why it matters:** Unlike ReLU it lets small negative values through, giving smoother training and better results in LLMs.

### 10. ReLU vs. GELU vs. SwiGLU
- **Page:** book p. 104–105 (PDF p. 126–127)
- **What it is:** ReLU is the classic activation; GELU is used in GPT-2; SwiGLU is used in newer models.
- **Why it matters:** Shows how activation choice evolved to improve model quality.

### 11. Feed-forward network (expand and contract)
- **Page:** book p. 107–108 (PDF p. 129–130)
- **What it is:** Two linear layers with GELU in between; the first expands the size 4× (768 → 3,072), the second shrinks it back.
- **Why it matters:** The wider middle space lets the model learn richer patterns for each token.

### 12. Shortcut (residual / skip) connections
- **Page:** book p. 109–113 (PDF p. 131–135)
- **What it is:** Adding a layer's input to its output, so information can skip around the layer.
- **Why it matters:** It solves the vanishing gradient problem, letting very deep networks train well.

### 13. Vanishing gradient problem
- **Page:** book p. 109, 112 (PDF p. 131, 134)
- **What it is:** In deep networks, the training signal gets smaller and smaller as it moves back through layers.
- **Why it matters:** Early layers stop learning; the book shows it with a small experiment, then fixes it with shortcuts.

### 14. Transformer block
- **Page:** book p. 113–116 (PDF p. 135–138)
- **What it is:** One repeated unit: layer norm → multi-head attention → dropout → shortcut, then layer norm → feed-forward → dropout → shortcut.
- **Why it matters:** It is the building block of GPT; the full model is just this block stacked many times.

### 15. Pre-LayerNorm
- **Page:** book p. 115 (PDF p. 137)
- **What it is:** Applying layer norm before attention and feed-forward (not after, as in the original transformer).
- **Why it matters:** It makes training more stable; modern GPT models use it.

### 16. Shape preservation
- **Page:** book p. 116 (PDF p. 138)
- **What it is:** A transformer block's output has the same shape as its input.
- **Why it matters:** Blocks can be stacked any number of times without changing the code.

### 17. Full GPT model
- **Page:** book p. 117–120 (PDF p. 139–142)
- **What it is:** Token + position embeddings → dropout → 12 transformer blocks → final layer norm → output layer.
- **Why it matters:** This is the complete working architecture the rest of the book trains and fine-tunes.

### 18. Parameter count
- **Page:** book p. 120–121 (PDF p. 142–143)
- **What it is:** Counting all trainable numbers: about 163M in the book's model (124M with weight tying).
- **Why it matters:** Model size determines memory, speed and cost.

### 19. Weight tying
- **Page:** book p. 121 (PDF p. 143)
- **What it is:** Reusing the token embedding matrix as the output layer's weights.
- **Why it matters:** It saves memory and parameters; original GPT-2 used it, explaining the "124M" name.

### 20. Memory footprint
- **Page:** book p. 121–122 (PDF p. 143–144)
- **What it is:** Estimating model size in memory: parameters × 4 bytes (float32) ≈ 621 MB for this model.
- **Why it matters:** It helps you know whether a model fits on your hardware.

### 21. Greedy text generation (generate_text_simple)
- **Page:** book p. 122–125 (PDF p. 144–147)
- **What it is:** A loop that takes the logits for the last position, picks the most likely token (`argmax`), adds it to the input and repeats.
- **Why it matters:** It is the simplest way to make the model produce text, one token at a time.

### 22. Softmax then argmax
- **Page:** book p. 124–125 (PDF p. 146–147)
- **What it is:** Convert logits to probabilities with softmax, then pick the highest.
- **Why it matters:** Softmax isn't strictly needed for argmax, but it shows the idea of probabilities used later for sampling.

### 23. eval() mode
- **Page:** book p. 126 (PDF p. 148)
- **What it is:** Switching the model to evaluation mode turns off dropout.
- **Why it matters:** Generation should be deterministic and use the full model, not randomly dropped parts.

### 24. Untrained model output
- **Page:** book p. 126 (PDF p. 148)
- **What it is:** The new model produces random gibberish because its weights are not trained yet.
- **Why it matters:** It motivates Chapter 5: the architecture is ready, now it needs training.
