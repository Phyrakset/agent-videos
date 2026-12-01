# Chapter 3 — Coding attention mechanisms: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 50–91 (PDF p. 72–113). PDF page = book page + 22.

---

### 1. Four types of attention (roadmap)
- **Page:** book p. 51 (PDF p. 73)
- **What it is:** The chapter builds four versions step by step: simple self-attention → self-attention with weights → causal attention → multi-head attention.
- **Why it matters:** Building in small steps makes the hardest part of the transformer easy to follow.

### 2. The long-sequence problem with RNNs
- **Page:** book p. 52–54 (PDF p. 74–76)
- **What it is:** Recurrent neural networks squeeze a whole sentence into one hidden state before translating or generating.
- **Why it matters:** Earlier words get lost in long texts — this weakness is why attention was invented.

### 3. Encoder–decoder RNN
- **Page:** book p. 53 (PDF p. 75)
- **What it is:** An older translation design where an encoder RNN reads the input and a decoder RNN writes the output.
- **Why it matters:** It is the "before" picture that attention improved on.

### 4. Bahdanau attention
- **Page:** book p. 54–55 (PDF p. 76–77)
- **What it is:** A 2014 method that lets the decoder look back at every input word and weigh how relevant each one is.
- **Why it matters:** It was the first step toward the transformer and showed attention could fix the RNN memory problem.

### 5. Self-attention
- **Page:** book p. 55–56 (PDF p. 77–78)
- **What it is:** Each token in a sequence looks at all tokens in the same sequence and builds a new representation from the most relevant ones.
- **Why it matters:** It is the core of the transformer and of every modern LLM.

### 6. Context vector
- **Page:** book p. 56–57 (PDF p. 78–79)
- **What it is:** A token's new, enriched vector made by combining information from all the other tokens.
- **Why it matters:** It lets each word "know" its context — e.g. "bank" near "river" vs. near "money."

### 7. Attention scores (dot product)
- **Page:** book p. 57–59 (PDF p. 79–81)
- **What it is:** A similarity score between two token vectors, computed with a dot product.
- **Why it matters:** It is a fast, simple way to measure how related two tokens are.

### 8. Attention weights (softmax normalization)
- **Page:** book p. 59–60 (PDF p. 81–82)
- **What it is:** Scores are passed through softmax so they are positive and add up to 1.
- **Why it matters:** The weights become easy-to-read percentages and keep training stable.

### 9. Computing attention for all tokens with matrix multiplication
- **Page:** book p. 61–63 (PDF p. 83–85)
- **What it is:** Instead of loops, one matrix multiply computes scores for every token pair at once.
- **Why it matters:** Matrix math runs very fast on GPUs, which makes training large models practical.

### 10. Query, key and value (Q, K, V)
- **Page:** book p. 64–67 (PDF p. 86–89)
- **What it is:** Three learned weight matrices project each token into a query (what I'm looking for), a key (what I contain) and a value (what I pass on).
- **Why it matters:** Trainable weights let the model learn what to pay attention to, instead of using raw similarity.

### 11. Trainable weight matrices (nn.Parameter)
- **Page:** book p. 66 (PDF p. 88)
- **What it is:** W_q, W_k and W_v are parameters updated during training.
- **Why it matters:** This is what makes attention "learn" from data.

### 12. Scaled dot-product attention
- **Page:** book p. 67–69 (PDF p. 89–91)
- **What it is:** Attention scores are divided by the square root of the key dimension before softmax.
- **Why it matters:** Without scaling, big scores make softmax too "peaky," causing tiny gradients and slow learning.

### 13. Compact SelfAttention class (nn.Linear)
- **Page:** book p. 70–73 (PDF p. 92–95)
- **What it is:** Packaging self-attention into a reusable PyTorch class; `nn.Linear` replaces manual weight matrices.
- **Why it matters:** `nn.Linear` has better weight initialization, so training is more stable; it is the standard way to code it.

### 14. Causal (masked) attention
- **Page:** book p. 74–75 (PDF p. 96–97)
- **What it is:** Each token may only attend to itself and earlier tokens, never future ones.
- **Why it matters:** When predicting the next word, the model must not "cheat" by seeing the answer.

### 15. Causal mask with −infinity
- **Page:** book p. 75–77 (PDF p. 97–99)
- **What it is:** Values above the diagonal are set to −∞ (using `torch.triu`) before softmax, so they become exactly 0.
- **Why it matters:** It hides future tokens in one efficient step and keeps the remaining weights adding up to 1.

### 16. Dropout in attention
- **Page:** book p. 78–80 (PDF p. 100–102)
- **What it is:** Randomly zeroing some attention weights during training (and scaling the rest up).
- **Why it matters:** It reduces overfitting so the model doesn't rely too much on specific connections.

### 17. Batched CausalAttention class and register_buffer
- **Page:** book p. 80–81 (PDF p. 102–103)
- **What it is:** A class that handles batches, the causal mask and dropout; the mask is stored with `register_buffer`.
- **Why it matters:** Buffers move to the GPU with the model automatically, avoiding device errors.

### 18. Multi-head attention
- **Page:** book p. 82–83 (PDF p. 104–105)
- **What it is:** Running several attention mechanisms ("heads") in parallel, each with its own weights.
- **Why it matters:** Each head can focus on a different kind of relationship (grammar, meaning, position), making the model more powerful.

### 19. Stacking single-head layers (MultiHeadAttentionWrapper)
- **Page:** book p. 83–85 (PDF p. 105–107)
- **What it is:** The simple way: run several CausalAttention modules and concatenate their outputs.
- **Why it matters:** Easy to understand, but slow because the heads run one after another.

### 20. Multi-head attention with weight splits
- **Page:** book p. 86–90 (PDF p. 108–112)
- **What it is:** One big Q/K/V projection is split into heads by reshaping (`view`, `transpose`), and outputs are combined with an output projection.
- **Why it matters:** All heads are computed in one batched matrix multiply — this is how real GPT models do it efficiently.

### 21. Head dimension and output projection
- **Page:** book p. 86–89 (PDF p. 108–111)
- **What it is:** `head_dim = d_out / num_heads`; after combining heads, a final linear layer (`out_proj`) mixes them.
- **Why it matters:** It keeps the output size fixed no matter how many heads you use.

### 22. GPT-2 scale attention
- **Page:** book p. 90–91 (PDF p. 112–113)
- **What it is:** GPT-2 small uses 12 heads with a 768-dimension embedding; GPT-3 uses 96 heads and 12,288 dimensions.
- **Why it matters:** It connects the toy example to real-world model sizes.
