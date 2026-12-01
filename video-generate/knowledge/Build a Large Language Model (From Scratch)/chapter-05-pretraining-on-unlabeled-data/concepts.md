# Chapter 5 — Pretraining on unlabeled data: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 128–168 (PDF p. 150–190). PDF page = book page + 22.

---

### 1. Evaluating generative models
- **Page:** book p. 129 (PDF p. 151)
- **What it is:** Measuring how good the generated text is with a number (the loss) instead of just reading it.
- **Why it matters:** You can't improve what you can't measure; a number lets you track training progress.

### 2. Shorter context for training (256 tokens)
- **Page:** book p. 130 (PDF p. 152)
- **What it is:** The book reduces context length from 1,024 to 256 tokens for its own training run.
- **Why it matters:** It makes training run on a normal laptop.

### 3. Text ↔ token ID helper functions
- **Page:** book p. 131 (PDF p. 153)
- **What it is:** `text_to_token_ids` and `token_ids_to_text` convert between words and model input.
- **Why it matters:** They make it easy to check what the model writes during training.

### 4. Target probabilities
- **Page:** book p. 133–136 (PDF p. 155–158)
- **What it is:** For each position, the probability the model gives to the correct next token.
- **Why it matters:** Training aims to push these probabilities as close to 1 as possible.

### 5. Log probabilities
- **Page:** book p. 137 (PDF p. 159)
- **What it is:** Taking the logarithm of the target probabilities.
- **Why it matters:** Logs turn tiny numbers into manageable ones and make the math easier to optimize.

### 6. Cross-entropy loss
- **Page:** book p. 138–139 (PDF p. 160–161)
- **What it is:** The average negative log probability of the correct tokens; PyTorch computes it with `cross_entropy`.
- **Why it matters:** It is the standard loss for next-token prediction — lower means better predictions.

### 7. Perplexity
- **Page:** book p. 139–140 (PDF p. 161–162)
- **What it is:** exp(loss) — roughly how many words the model is "unsure" between at each step.
- **Why it matters:** It is easier to understand than raw loss; a perplexity of 10 is like choosing among 10 words.

### 8. Training and validation split
- **Page:** book p. 140–143 (PDF p. 162–165)
- **What it is:** The short story "The Verdict" is split 90% for training and 10% for validation.
- **Why it matters:** Validation loss shows if the model works on text it didn't train on.

### 9. Training cost of real LLMs
- **Page:** book p. 141 (PDF p. 163)
- **What it is:** Pretraining a model like Llama 2 7B took 184,320 A100 GPU hours, roughly $690,000.
- **Why it matters:** It explains why the book uses a tiny dataset and later loads ready-made weights.

### 10. Batch and loader loss (calc_loss_batch, calc_loss_loader)
- **Page:** book p. 144–145 (PDF p. 166–167)
- **What it is:** Functions that compute the loss for one batch and the average over a whole data loader.
- **Why it matters:** They are the measurement tools used inside the training loop.

### 11. The pretraining loop (train_model_simple)
- **Page:** book p. 146–148 (PDF p. 168–170)
- **What it is:** For each epoch and batch: reset gradients, compute loss, backpropagate, update weights; regularly print losses and sample text.
- **Why it matters:** It is the core recipe used to train every neural network, including LLMs.

### 12. Epochs and tokens seen
- **Page:** book p. 146–147 (PDF p. 168–169)
- **What it is:** An epoch is one pass through the data; the book also tracks how many tokens the model has seen.
- **Why it matters:** They are the main ways to measure how much training has happened.

### 13. AdamW optimizer and weight decay
- **Page:** book p. 148 (PDF p. 170)
- **What it is:** An optimizer that adapts the learning rate per weight and adds weight decay to keep weights small.
- **Why it matters:** It is the standard optimizer for LLMs and helps reduce overfitting.

### 14. Overfitting / memorization
- **Page:** book p. 150–151 (PDF p. 172–173)
- **What it is:** Training loss keeps falling while validation loss stops improving; the model starts copying the training text.
- **Why it matters:** It shows the danger of training too long on a tiny dataset.

### 15. Decoding strategies
- **Page:** book p. 151 (PDF p. 173)
- **What it is:** Rules for choosing the next token from the model's probabilities.
- **Why it matters:** Greedy choice gives repetitive text; better strategies give more varied, natural output.

### 16. Probabilistic sampling (torch.multinomial)
- **Page:** book p. 153–154 (PDF p. 175–176)
- **What it is:** Picking the next token at random according to its probability, instead of always the top one.
- **Why it matters:** It adds variety, so the model doesn't repeat the same phrase every time.

### 17. Temperature scaling
- **Page:** book p. 152–155 (PDF p. 174–177)
- **What it is:** Dividing logits by a number before softmax: below 1 makes output more focused, above 1 makes it more random.
- **Why it matters:** It is the "creativity knob" used in every chatbot today.

### 18. Top-k sampling
- **Page:** book p. 155–157 (PDF p. 177–179)
- **What it is:** Only the k most likely tokens are kept; all others are masked to −∞ before sampling.
- **Why it matters:** It removes very unlikely, nonsense words while still allowing variety.

### 19. Improved generate function
- **Page:** book p. 157–158 (PDF p. 179–180)
- **What it is:** A `generate` function that combines temperature, top-k and an optional end-of-sequence stop.
- **Why it matters:** It gives full control over the balance between accuracy and creativity.

### 20. Saving and loading weights (state_dict)
- **Page:** book p. 159–160 (PDF p. 181–182)
- **What it is:** Saving model and optimizer states with `torch.save` and restoring them with `load_state_dict`.
- **Why it matters:** You don't lose expensive training, and you can pause and resume it later.

### 21. Loading OpenAI's pretrained GPT-2 weights
- **Page:** book p. 160–166 (PDF p. 182–188)
- **What it is:** Downloading the public GPT-2 weights and copying them into the book's model (`load_weights_into_gpt`).
- **Why it matters:** It skips the costly pretraining and gives a model that writes coherent text — the base for Chapters 6 and 7.

### 22. Weight mapping and shape checks (assign)
- **Page:** book p. 165–166 (PDF p. 187–188)
- **What it is:** An `assign` helper copies each OpenAI weight into the matching layer and checks the shapes match.
- **Why it matters:** It catches mistakes when moving weights between two different code bases.
