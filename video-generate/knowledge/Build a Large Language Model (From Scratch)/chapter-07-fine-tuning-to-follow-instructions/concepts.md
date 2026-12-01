# Chapter 7 — Fine-tuning to follow instructions: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 204–250 (PDF p. 226–272). PDF page = book page + 22.

---

### 1. Instruction fine-tuning
- **Page:** book p. 205–206 (PDF p. 227–228)
- **What it is:** Training a pretrained model on examples of instructions paired with good answers.
- **Why it matters:** A base model only continues text; instruction fine-tuning turns it into an assistant that follows requests, like ChatGPT.

### 2. Supervised fine-tuning (SFT) dataset
- **Page:** book p. 207–208 (PDF p. 229–230)
- **What it is:** A JSON file of 1,100 entries, each with an instruction, an optional input and the correct output.
- **Why it matters:** The quality and format of these examples decide how well the model learns to respond.

### 3. Alpaca prompt style
- **Page:** book p. 208–210 (PDF p. 230–232)
- **What it is:** A template with "### Instruction:", "### Input:" and "### Response:" sections (`format_input`).
- **Why it matters:** A consistent template teaches the model where the request ends and where its answer should begin.

### 4. Phi-3 prompt style
- **Page:** book p. 208–209 (PDF p. 230–231)
- **What it is:** A shorter template using `<|user|>` and `<|assistant|>` tags.
- **Why it matters:** Shows there is more than one prompt format; the choice affects training and results.

### 5. Train / validation / test split for instructions
- **Page:** book p. 210–211 (PDF p. 232–233)
- **What it is:** Splitting the 1,100 examples 85% / 5% / 10%.
- **Why it matters:** A held-out test set is needed to judge the model's answers fairly.

### 6. InstructionDataset (pre-tokenizing)
- **Page:** book p. 212–213 (PDF p. 234–235)
- **What it is:** A Dataset that formats and tokenizes each instruction–response pair in advance.
- **Why it matters:** Pre-tokenizing once makes training faster.

### 7. Custom collate function (dynamic padding)
- **Page:** book p. 214–216 (PDF p. 236–238)
- **What it is:** Pads each batch only to the length of its longest example, not the whole dataset's.
- **Why it matters:** It wastes less compute on padding, so training is faster.

### 8. Creating target token IDs
- **Page:** book p. 216–218 (PDF p. 238–240)
- **What it is:** Targets are the inputs shifted one position to the right, as in pretraining.
- **Why it matters:** Instruction fine-tuning is still next-token prediction — just on better-formatted data.

### 9. Ignore index −100 for padding
- **Page:** book p. 218–222 (PDF p. 240–244)
- **What it is:** All but the first padding token in the targets are replaced with −100, which PyTorch's cross-entropy skips.
- **Why it matters:** The model isn't trained to predict meaningless padding, so the loss reflects real text only.

### 10. Keeping one end-of-text token
- **Page:** book p. 218–219 (PDF p. 240–241)
- **What it is:** The first `<|endoftext|>` in the target is kept, not masked.
- **Why it matters:** The model learns when to stop writing its answer.

### 11. Masking the instruction tokens (optional)
- **Page:** book p. 222–223 (PDF p. 244–245)
- **What it is:** Also setting the instruction part of the targets to −100, so loss is only on the response.
- **Why it matters:** A common practice to focus learning on answers; the book discusses it as an option (Exercise 7.2).

### 12. Device-aware collate and allowed_max_length
- **Page:** book p. 224–225 (PDF p. 246–247)
- **What it is:** The collate function moves batches to the GPU and cuts examples longer than 1,024 tokens.
- **Why it matters:** It avoids slowdowns and errors from data on the wrong device or too-long inputs.

### 13. Instruction data loaders (functools.partial)
- **Page:** book p. 224–225 (PDF p. 246–247)
- **What it is:** Using `partial` to pre-fill the collate function's settings and build train/val/test loaders.
- **Why it matters:** A clean way to plug a custom collate function into PyTorch's DataLoader.

### 14. Choosing a larger base model (GPT-2 medium, 355M)
- **Page:** book p. 226–227 (PDF p. 248–249)
- **What it is:** The chapter loads GPT-2 medium instead of small.
- **Why it matters:** The 124M model is too small to learn instruction-following well; more capacity gives usable answers.

### 15. Fine-tuning on instruction data
- **Page:** book p. 229–232 (PDF p. 251–254)
- **What it is:** Reusing the Chapter 5 training loop on the instruction data for 2 epochs.
- **Why it matters:** The same simple loop turns a text-completion model into one that answers questions.

### 16. Extracting responses
- **Page:** book p. 233–235 (PDF p. 255–257)
- **What it is:** Generating an answer for each test prompt and cutting off the prompt text so only the response remains.
- **Why it matters:** Clean answers are needed for fair evaluation.

### 17. Saving responses to JSON
- **Page:** book p. 235–236 (PDF p. 257–258)
- **What it is:** Storing each test item with the model's answer in a file, along with the saved model.
- **Why it matters:** The answers can be scored later without running the model again.

### 18. Ways to evaluate chat models
- **Page:** book p. 236–237 (PDF p. 258–259)
- **What it is:** Three approaches: benchmarks like MMLU (multiple-choice knowledge), human preference comparison, and automated scoring with another LLM (like AlpacaEval).
- **Why it matters:** Free-form answers have no single right answer, so evaluation needs special methods.

### 19. LLM-as-a-judge
- **Page:** book p. 238, 244–246 (PDF p. 260, 266–268)
- **What it is:** Asking a stronger model to score each answer from 0 to 100 against the correct answer.
- **Why it matters:** It is a fast, cheap, scalable alternative to human graders.

### 20. Running Llama 3 locally with Ollama
- **Page:** book p. 238–243 (PDF p. 260–265)
- **What it is:** Ollama is a free tool that runs open models (Llama 3 8B) on your own computer, called through a local REST API.
- **Why it matters:** You can evaluate without paying for an API or sending data to the cloud.

### 21. Average score as the final metric
- **Page:** book p. 246–247 (PDF p. 268–269)
- **What it is:** Averaging all judge scores into one number (around 50 out of 100 for the fine-tuned model).
- **Why it matters:** One number makes it easy to compare models or training changes.

### 22. Next steps: preference tuning (RLHF / DPO) and LoRA
- **Page:** book p. 247 (PDF p. 269)
- **What it is:** After instruction tuning, models are often further aligned with human preferences; LoRA makes fine-tuning cheaper.
- **Why it matters:** These are the methods used to make modern chatbots more helpful and safer.

### 23. Staying up to date
- **Page:** book p. 248 (PDF p. 270)
- **What it is:** Following research papers (e.g. arXiv) and community resources.
- **Why it matters:** The LLM field changes very fast; continuous learning is part of the job.
