# Appendix A — Introduction to PyTorch: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 251–288 (PDF p. 273–310). PDF page = book page + 22.

---

### 1. PyTorch
- **Page:** book p. 251 (PDF p. 273)
- **What it is:** An open-source Python library for building and training deep learning models.
- **Why it matters:** It is the most popular research framework and the tool the whole book is written in.

### 2. Three core components of PyTorch
- **Page:** book p. 252 (PDF p. 274)
- **What it is:** A tensor library (like NumPy with GPU support), an automatic differentiation engine (autograd), and a deep learning library (layers, losses, optimizers).
- **Why it matters:** Knowing these three parts explains everything PyTorch code does.

### 3. Deep learning
- **Page:** book p. 252–254 (PDF p. 274–276)
- **What it is:** Machine learning with neural networks of many layers that learn features from data automatically.
- **Why it matters:** It removes the need for hand-designed features and powers LLMs.

### 4. Installing PyTorch and checking for a GPU
- **Page:** book p. 254–257 (PDF p. 276–279)
- **What it is:** Installing the right version and checking `torch.cuda.is_available()` (NVIDIA) or MPS (Apple Silicon).
- **Why it matters:** GPUs can make training many times faster.

### 5. Tensors
- **Page:** book p. 258–259 (PDF p. 280–281)
- **What it is:** Multi-dimensional arrays: scalar (0D), vector (1D), matrix (2D) and higher.
- **Why it matters:** All data, weights and outputs in a neural network are tensors.

### 6. Tensor data types
- **Page:** book p. 259 (PDF p. 281)
- **What it is:** Integers default to int64, decimals to float32; you can convert with `.to()`.
- **Why it matters:** float32 balances precision and speed; GPUs are optimized for it.

### 7. Common tensor operations
- **Page:** book p. 260–261 (PDF p. 282–283)
- **What it is:** Checking `.shape`, reshaping with `.reshape`/`.view`, transposing with `.T`, and matrix multiply with `@` or `matmul`.
- **Why it matters:** These few operations make up most of the code in the book.

### 8. Computation graph
- **Page:** book p. 261–262 (PDF p. 283–284)
- **What it is:** PyTorch records each operation as a node in a graph as it runs the forward pass.
- **Why it matters:** The graph is what lets PyTorch work out gradients automatically.

### 9. Automatic differentiation (autograd) and the chain rule
- **Page:** book p. 263–264 (PDF p. 285–286)
- **What it is:** PyTorch computes gradients (how much each weight affects the loss) using the chain rule, via `.backward()` or `grad()`.
- **Why it matters:** You never have to derive gradients by hand — this makes training any model easy.

### 10. requires_grad
- **Page:** book p. 263–264 (PDF p. 285–286)
- **What it is:** A flag telling PyTorch to track a tensor's gradient.
- **Why it matters:** It marks which values should learn; turning it off freezes layers (as in Chapter 6).

### 11. Multilayer neural networks with nn.Module
- **Page:** book p. 265–267 (PDF p. 287–289)
- **What it is:** Defining a model as a class with layers in `__init__` and the computation in `forward`, often using `nn.Sequential`.
- **Why it matters:** It is the standard pattern used for every model in the book, including GPT.

### 12. Trainable parameters
- **Page:** book p. 266–267 (PDF p. 288–289)
- **What it is:** The weights and biases inside layers, which can be counted with `numel()`.
- **Why it matters:** The parameter count describes model size and memory needs.

### 13. Random seeds (manual_seed)
- **Page:** book p. 268 (PDF p. 290)
- **What it is:** Fixing the random number generator so results are the same each run.
- **Why it matters:** It makes experiments reproducible and easier to debug.

### 14. torch.no_grad for inference
- **Page:** book p. 269 (PDF p. 291)
- **What it is:** A context that turns off gradient tracking when you are only making predictions.
- **Why it matters:** It saves memory and speeds up inference.

### 15. Logits and softmax
- **Page:** book p. 269 (PDF p. 291)
- **What it is:** A model's raw outputs are logits; softmax turns them into class probabilities.
- **Why it matters:** Loss functions work on logits directly for numerical stability.

### 16. Dataset and DataLoader
- **Page:** book p. 270–273 (PDF p. 292–295)
- **What it is:** A custom Dataset returns one example at a time; a DataLoader groups them into batches.
- **Why it matters:** It is the standard, efficient way to feed data to a model.

### 17. Shuffle, drop_last and num_workers
- **Page:** book p. 272–273 (PDF p. 294–295)
- **What it is:** Shuffling mixes training order; `drop_last` skips an uneven final batch; `num_workers` loads data in parallel.
- **Why it matters:** These settings improve training quality and keep the GPU busy.

### 18. A typical training loop
- **Page:** book p. 274–276 (PDF p. 296–298)
- **What it is:** For each batch: forward pass → loss → `zero_grad` → `backward` → `optimizer.step`.
- **Why it matters:** It is the universal recipe reused in every chapter.

### 19. train() and eval() modes
- **Page:** book p. 274–276 (PDF p. 296–298)
- **What it is:** Switching the model between training and evaluation behavior (e.g. dropout on or off).
- **Why it matters:** Forgetting to switch gives wrong or random-looking results.

### 20. Optimizer (SGD) and learning rate
- **Page:** book p. 274–275 (PDF p. 296–297)
- **What it is:** The optimizer updates weights using gradients; the learning rate sets the step size.
- **Why it matters:** A good learning rate is key to training fast and stably.

### 21. Saving and loading models
- **Page:** book p. 278–279 (PDF p. 300–301)
- **What it is:** `torch.save(model.state_dict())` and `load_state_dict`.
- **Why it matters:** Keeps trained models so you don't retrain.

### 22. Running on GPU devices (.to(device))
- **Page:** book p. 279–281 (PDF p. 301–303)
- **What it is:** Moving the model and data to the same device ("cuda" or "cpu").
- **Why it matters:** Computation must happen on one device; GPUs give big speed-ups.

### 23. Multi-GPU training with DistributedDataParallel (DDP)
- **Page:** book p. 282–287 (PDF p. 304–309)
- **What it is:** Each GPU gets a copy of the model and a different slice of the data (`DistributedSampler`); gradients are averaged across GPUs.
- **Why it matters:** It is how large models are trained faster on many GPUs.
