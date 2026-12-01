# Appendix E — Parameter-efficient fine-tuning with LoRA: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 322–336 (PDF p. 344–358). PDF page = book page + 22.

---

### 1. Parameter-efficient fine-tuning (PEFT)
- **Page:** book p. 322 (PDF p. 344)
- **What it is:** Fine-tuning only a small number of new or selected parameters instead of the whole model.
- **Why it matters:** Full fine-tuning of big models needs a lot of memory and storage; PEFT makes it affordable.

### 2. LoRA (low-rank adaptation)
- **Page:** book p. 322–323 (PDF p. 344–345)
- **What it is:** Instead of changing a big weight matrix W, LoRA learns a small update ΔW written as two thin matrices, A × B.
- **Why it matters:** It trains far fewer parameters with nearly the same results, so it's faster and cheaper.

### 3. Weight update ΔW
- **Page:** book p. 322–323 (PDF p. 344–345)
- **What it is:** The change applied to a weight during training: new W = W + ΔW.
- **Why it matters:** LoRA's key idea is that this update can be approximated with a low-rank matrix.

### 4. Low rank (r)
- **Page:** book p. 328, 332 (PDF p. 350, 354)
- **What it is:** The inner size of matrices A and B (e.g. 16); smaller rank means fewer trainable parameters.
- **Why it matters:** It controls the trade-off between efficiency and how much the model can adapt.

### 5. Keeping LoRA weights separate
- **Page:** book p. 323 (PDF p. 345)
- **What it is:** The original weights stay unchanged; the small LoRA matrices are stored on the side.
- **Why it matters:** One base model can serve many tasks by swapping small LoRA files.

### 6. Reusing the spam dataset and model setup
- **Page:** book p. 324–327 (PDF p. 346–349)
- **What it is:** The appendix reuses the Chapter 6 spam data, loaders and GPT-2 classifier.
- **Why it matters:** It allows a fair comparison between LoRA and regular fine-tuning.

### 7. LoRALayer
- **Page:** book p. 328–329 (PDF p. 350–351)
- **What it is:** A layer with matrices A (randomly initialized) and B (initialized to zeros), scaled by alpha / rank.
- **Why it matters:** B starting at zero means the model starts exactly like the pretrained one and changes gradually.

### 8. Alpha scaling factor
- **Page:** book p. 328–329 (PDF p. 350–351)
- **What it is:** A setting that controls how strongly the LoRA update affects the output.
- **Why it matters:** It tunes how much the fine-tuning changes the original model's behavior.

### 9. LinearWithLoRA
- **Page:** book p. 330 (PDF p. 352)
- **What it is:** A wrapper that adds the LoRA output to an existing linear layer's output.
- **Why it matters:** LoRA can be added to a model without rewriting its layers.

### 10. Replacing linear layers (replace_linear_with_lora)
- **Page:** book p. 330–331 (PDF p. 352–353)
- **What it is:** A function that walks through the model and swaps every `nn.Linear` for a `LinearWithLoRA`.
- **Why it matters:** One call adds LoRA to the whole GPT model.

### 11. Freezing the original weights
- **Page:** book p. 331 (PDF p. 353)
- **What it is:** All original parameters are set to non-trainable; only LoRA parameters train.
- **Why it matters:** This is where the big saving comes from.

### 12. Trainable parameter reduction
- **Page:** book p. 331–332 (PDF p. 353–354)
- **What it is:** Trainable parameters drop from about 124 million (all frozen) to about 2.7 million LoRA parameters (rank 16, alpha 16).
- **Why it matters:** Roughly 50× fewer parameters to train, with similar spam-classification accuracy.

### 13. Training and evaluating with LoRA
- **Page:** book p. 334–336 (PDF p. 356–358)
- **What it is:** Fine-tuning the LoRA model with the same training loop and comparing accuracy.
- **Why it matters:** Test accuracy goes from about 49% before fine-tuning to about 98% after, showing LoRA matches regular fine-tuning at a much lower cost.
