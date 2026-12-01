# Chapter 6 — Fine-tuning for classification: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 169–203 (PDF p. 191–225). PDF page = book page + 22.

---

### 1. Instruction vs. classification fine-tuning
- **Page:** book p. 170–171 (PDF p. 192–193)
- **What it is:** Instruction fine-tuning teaches a model to follow many kinds of requests; classification fine-tuning teaches it to choose from a fixed set of labels.
- **Why it matters:** Classification is simpler, cheaper and very reliable for one narrow task like spam filtering.

### 2. Text classification
- **Page:** book p. 170–171 (PDF p. 192–193)
- **What it is:** Assigning a label to a text, e.g. "spam" or "not spam."
- **Why it matters:** It is one of the most common business uses of language models (spam, sentiment, topic, intent).

### 3. SMS spam dataset
- **Page:** book p. 172–173 (PDF p. 194–195)
- **What it is:** A public dataset of text messages labeled spam or "ham" (not spam).
- **Why it matters:** It is a small, real dataset that makes the method easy to demonstrate.

### 4. Balancing the dataset (undersampling)
- **Page:** book p. 174–175 (PDF p. 196–197)
- **What it is:** Keeping only as many "ham" messages as there are spam messages (747 each).
- **Why it matters:** An unbalanced dataset lets a model look accurate by always guessing the majority class.

### 5. Train / validation / test split
- **Page:** book p. 175 (PDF p. 197)
- **What it is:** Splitting data 70% training, 10% validation, 20% testing.
- **Why it matters:** Separate sets let you tune on one and fairly report results on unseen data.

### 6. Padding to equal length
- **Page:** book p. 176–177 (PDF p. 198–199)
- **What it is:** Short messages are filled with the `<|endoftext|>` token (ID 50256) up to the longest message length.
- **Why it matters:** All samples in a batch must be the same length to form a tensor.

### 7. SpamDataset and data loaders
- **Page:** book p. 176–180 (PDF p. 198–202)
- **What it is:** A Dataset class that tokenizes and pads messages, plus loaders for each split.
- **Why it matters:** It feeds the labeled data to the model in batches during fine-tuning.

### 8. Starting from pretrained weights
- **Page:** book p. 181–183 (PDF p. 203–205)
- **What it is:** Loading the GPT-2 small weights from Chapter 5 before fine-tuning.
- **Why it matters:** The model already understands language, so it needs much less data to learn the new task.

### 9. Classification head
- **Page:** book p. 183–186 (PDF p. 205–208)
- **What it is:** Replacing the 50,257-word output layer with a small layer that outputs 2 classes.
- **Why it matters:** The model now outputs "spam / not spam" scores instead of next-word scores.

### 10. Freezing layers (partial fine-tuning)
- **Page:** book p. 185–186 (PDF p. 207–208)
- **What it is:** Setting `requires_grad=False` for most layers and training only the last transformer block, final layer norm and the new head.
- **Why it matters:** It is faster and cheaper, and lower layers already hold general language skills worth keeping.

### 11. Using the last token's output
- **Page:** book p. 188–190 (PDF p. 210–212)
- **What it is:** The prediction is taken from the output of the last token only.
- **Why it matters:** Because of causal attention, only the last token has "seen" the whole message.

### 12. Classification accuracy (calc_accuracy_loader)
- **Page:** book p. 190–193 (PDF p. 212–215)
- **What it is:** The percentage of messages labeled correctly.
- **Why it matters:** It is the easy-to-understand metric for reporting results.

### 13. Cross-entropy loss for classification
- **Page:** book p. 193–194 (PDF p. 215–216)
- **What it is:** The same loss as pretraining, but applied to the 2 class scores of the last token.
- **Why it matters:** Accuracy can't be optimized directly (it isn't smooth), so loss is used for training.

### 14. Fine-tuning loop (train_classifier_simple)
- **Page:** book p. 195–197 (PDF p. 217–219)
- **What it is:** A training loop like Chapter 5's, but tracking examples seen and accuracy each epoch.
- **Why it matters:** It shows the same training recipe adapts easily to a new task.

### 15. Monitoring for overfitting
- **Page:** book p. 198–200 (PDF p. 220–222)
- **What it is:** Plotting training vs. validation loss and accuracy across epochs.
- **Why it matters:** It shows whether the model generalizes or just memorizes; the book's model reached about 97% training and 95.7% test accuracy.

### 16. Using the model as a spam classifier (classify_review)
- **Page:** book p. 200–202 (PDF p. 222–224)
- **What it is:** A function that takes new text, tokenizes, pads, runs the model and returns "spam" or "not spam."
- **Why it matters:** It turns the trained model into a usable tool on real, new messages.

### 17. Saving the fine-tuned classifier
- **Page:** book p. 202 (PDF p. 224)
- **What it is:** Saving the trained model's weights to reuse later.
- **Why it matters:** You train once and use many times.
