# Build a Large Language Model (From Scratch) — Chapters and Lessons

**Author:** Sebastian Raschka · **Publisher:** Manning, 2024
**Purpose:** Content map for video planning. Each entry has the printed book page and the PDF page (PDF page = book page + 22).

---

## Front matter

| Section | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| Preface | xi | 13 | Explains why the author wrote the book: the best way to understand LLMs is to build one yourself. |
| About this book | xv | 17 | Describes who the book is for (Python coders with some ML basics), how the chapters build on each other, and where to get the code. |

---

## Chapter 1 — Understanding large language models (book p. 1 · PDF p. 23)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| 1.1 What is an LLM? | 2 | 24 | Defines an LLM as a deep neural network trained on huge text data to understand and generate human-like text. |
| 1.2 Applications of LLMs | 4 | 26 | Shows what LLMs are used for: translation, summarization, writing, chatbots, code and question answering. |
| 1.3 Stages of building and using LLMs | 5 | 27 | Explains the two main stages: pretraining on raw text to get a foundation model, then fine-tuning on labeled data for a task. |
| 1.4 Introducing the transformer architecture | 7 | 29 | Introduces the transformer's encoder and decoder and the self-attention idea, and contrasts BERT-style and GPT-style models. |
| 1.5 Utilizing large datasets | 10 | 32 | Shows the scale and sources of training data (web crawl, books, Wikipedia) used to pretrain models like GPT-3. |
| 1.6 A closer look at the GPT architecture | 12 | 34 | Explains that GPT is a decoder-only model trained to predict the next word, which gives rise to emergent abilities. |
| 1.7 Building a large language model | 14 | 36 | Lays out the book's three-stage roadmap: build the architecture, pretrain it, then fine-tune it. |

---

## Chapter 2 — Working with text data (book p. 17 · PDF p. 39)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| 2.1 Understanding word embeddings | 18 | 40 | Explains why text must become vectors of numbers (embeddings) before a neural network can use it. |
| 2.2 Tokenizing text | 21 | 43 | Shows how to split raw text into word and punctuation tokens with simple regular expressions. |
| 2.3 Converting tokens into token IDs | 24 | 46 | Builds a vocabulary that maps each unique token to an integer ID, plus encode/decode functions. |
| 2.4 Adding special context tokens | 29 | 51 | Adds special tokens such as `<|unk|>` for unknown words and `<|endoftext|>` to separate documents. |
| 2.5 Byte pair encoding | 33 | 55 | Uses the BPE tokenizer (tiktoken, as in GPT-2) that breaks unknown words into subword pieces so any text can be encoded. |
| 2.6 Data sampling with a sliding window | 35 | 57 | Creates input–target pairs for next-word prediction with a sliding window and a PyTorch DataLoader. |
| 2.7 Creating token embeddings | 41 | 63 | Turns token IDs into trainable vectors with an embedding layer, which works as a lookup table. |
| 2.8 Encoding word positions | 43 | 65 | Adds positional embeddings so the model knows the order of tokens, producing the final input embeddings. |

---

## Chapter 3 — Coding attention mechanisms (book p. 50 · PDF p. 72)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| 3.1 The problem with modeling long sequences | 52 | 74 | Shows why older RNN encoder–decoders struggle to remember earlier words in long texts. |
| 3.2 Capturing data dependencies with attention mechanisms | 54 | 76 | Introduces attention as a way for the model to look back at every input word when producing each output. |
| 3.3 Attending to different parts of the input with self-attention | 55 | 77 | Explains self-attention, where each token in a sequence weighs how relevant every other token is. |
| 3.3.1 A simple self-attention mechanism without trainable weights | 56 | 78 | Computes attention scores with dot products, normalizes them with softmax, and builds a context vector. |
| 3.3.2 Computing attention weights for all input tokens | 61 | 83 | Uses matrix multiplication to compute context vectors for all tokens at once. |
| 3.4 Implementing self-attention with trainable weights | 64 | 86 | Adds trainable query, key and value weight matrices to get scaled dot-product attention. |
| 3.4.1 Computing the attention weights step by step | 65 | 87 | Walks through queries, keys, values, scaling by √d and softmax for one token step by step. |
| 3.4.2 Implementing a compact self-attention Python class | 70 | 92 | Packages self-attention into a reusable PyTorch `nn.Module` class using `nn.Linear` layers. |
| 3.5 Hiding future words with causal attention | 74 | 96 | Explains why a GPT model must not see future words when predicting the next one. |
| 3.5.1 Applying a causal attention mask | 75 | 97 | Masks out future positions (with −∞ before softmax) so each token only attends to earlier tokens. |
| 3.5.2 Masking additional attention weights with dropout | 78 | 100 | Applies dropout to attention weights to reduce overfitting during training. |
| 3.5.3 Implementing a compact causal attention class | 80 | 102 | Builds a `CausalAttention` class that handles batches, the causal mask and dropout. |
| 3.6 Extending single-head attention to multi-head attention | 82 | 104 | Introduces multi-head attention, which runs several attention "heads" in parallel to capture different relationships. |
| 3.6.1 Stacking multiple single-head attention layers | 82 | 104 | Builds multi-head attention the simple way by stacking several causal attention modules. |
| 3.6.2 Implementing multi-head attention with weight splits | 86 | 108 | Writes an efficient `MultiHeadAttention` class that splits one large projection into heads with reshapes. |

---

## Chapter 4 — Implementing a GPT model from scratch to generate text (book p. 92 · PDF p. 114)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| 4.1 Coding an LLM architecture | 93 | 115 | Sets the GPT-2 small (124M) configuration and builds a placeholder model to show the overall structure. |
| 4.2 Normalizing activations with layer normalization | 99 | 121 | Implements layer normalization to keep activations at mean 0 and variance 1 for stable training. |
| 4.3 Implementing a feed forward network with GELU activations | 105 | 127 | Builds the feed-forward block with the smooth GELU activation used in GPT. |
| 4.4 Adding shortcut connections | 109 | 131 | Shows how shortcut (residual) connections keep gradients from vanishing in deep networks. |
| 4.5 Connecting attention and linear layers in a transformer block | 113 | 135 | Combines multi-head attention, layer norm, feed-forward and shortcuts into one transformer block. |
| 4.6 Coding the GPT model | 117 | 139 | Stacks 12 transformer blocks with embeddings and an output head into a full GPT model and counts its parameters. |
| 4.7 Generating text | 122 | 144 | Writes a loop that turns the model's output logits into new tokens one at a time (greedy decoding). |

---

## Chapter 5 — Pretraining on unlabeled data (book p. 128 · PDF p. 150)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| 5.1 Evaluating generative text models | 129 | 151 | Introduces ways to measure how good a text-generating model is before and during training. |
| 5.1.1 Using GPT to generate text | 130 | 152 | Sets up helper functions to convert between text and token IDs and generate text from the untrained model. |
| 5.1.2 Calculating the text generation loss | 132 | 154 | Explains cross-entropy loss and perplexity as measures of how well the model predicts the next token. |
| 5.1.3 Calculating the training and validation set losses | 140 | 162 | Splits a short story into training and validation sets and computes the loss on each. |
| 5.2 Training an LLM | 146 | 168 | Writes a training loop with the AdamW optimizer and watches the loss drop and the generated text improve. |
| 5.3 Decoding strategies to control randomness | 151 | 173 | Explains why greedy decoding repeats itself and introduces ways to make output more varied. |
| 5.3.1 Temperature scaling | 152 | 174 | Uses temperature to make sampling more random (high) or more confident (low). |
| 5.3.2 Top-k sampling | 155 | 177 | Limits sampling to the k most likely tokens to avoid nonsense words. |
| 5.3.3 Modifying the text generation function | 157 | 179 | Combines temperature and top-k into an improved `generate` function. |
| 5.4 Loading and saving model weights in PyTorch | 159 | 181 | Saves and reloads model and optimizer state with `torch.save` and `load_state_dict`. |
| 5.5 Loading pretrained weights from OpenAI | 160 | 182 | Loads OpenAI's public GPT-2 weights into the book's model so it can generate coherent text without expensive training. |

---

## Chapter 6 — Fine-tuning for classification (book p. 169 · PDF p. 191)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| 6.1 Different categories of fine-tuning | 170 | 192 | Compares classification fine-tuning with instruction fine-tuning and when to use each. |
| 6.2 Preparing the dataset | 172 | 194 | Downloads the SMS spam dataset, balances it, and splits it into train, validation and test sets. |
| 6.3 Creating data loaders | 175 | 197 | Pads text messages to the same length and builds PyTorch data loaders. |
| 6.4 Initializing a model with pretrained weights | 181 | 203 | Loads the pretrained GPT-2 model as the starting point for fine-tuning. |
| 6.5 Adding a classification head | 183 | 205 | Replaces the output layer with a 2-class head and freezes most layers, training only the last ones. |
| 6.6 Calculating the classification loss and accuracy | 190 | 212 | Uses the last token's output to compute classification loss and accuracy. |
| 6.7 Fine-tuning the model on supervised data | 195 | 217 | Trains the model on labeled spam data and tracks loss and accuracy over epochs. |
| 6.8 Using the LLM as a spam classifier | 200 | 222 | Uses the fine-tuned model to label new messages as spam or not spam. |

---

## Chapter 7 — Fine-tuning to follow instructions (book p. 204 · PDF p. 226)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| 7.1 Introduction to instruction fine-tuning | 205 | 227 | Explains how instruction fine-tuning turns a text-completion model into an assistant that follows requests. |
| 7.2 Preparing a dataset for supervised instruction fine-tuning | 207 | 229 | Loads an instruction–response dataset and formats it with the Alpaca prompt style. |
| 7.3 Organizing data into training batches | 211 | 233 | Writes a custom collate function that pads batches, creates targets and masks padding with −100. |
| 7.4 Creating data loaders for an instruction dataset | 223 | 245 | Builds train, validation and test data loaders using the custom collate function. |
| 7.5 Loading a pretrained LLM | 226 | 248 | Loads the larger GPT-2 medium (355M) model because small models follow instructions poorly. |
| 7.6 Fine-tuning the LLM on instruction data | 229 | 251 | Trains the model on instruction data and checks that its answers improve. |
| 7.7 Extracting and saving responses | 233 | 255 | Generates answers for the test set and saves them with the model for evaluation. |
| 7.8 Evaluating the fine-tuned LLM | 238 | 260 | Uses a larger LLM (Llama 3 via Ollama) as a judge to score the model's answers automatically. |
| 7.9 Conclusions | 247 | 269 | Wraps up the book's full journey from raw text to an instruction-following model. |
| 7.9.1 What's next? | 247 | 269 | Points to next steps such as preference tuning (DPO/RLHF) and other model architectures. |
| 7.9.2 Staying up to date in a fast-moving field | 248 | 270 | Suggests ways to keep learning, such as research papers and community resources. |
| 7.9.3 Final words | 248 | 270 | Encourages readers to keep building and experimenting with LLMs. |

---

## Appendix A — Introduction to PyTorch (book p. 251 · PDF p. 273)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| A.1 What is PyTorch? | 251 | 273 | Introduces PyTorch as a popular deep learning library. |
| A.1.1 The three core components of PyTorch | 252 | 274 | Explains PyTorch's tensor library, automatic differentiation engine and deep learning tools. |
| A.1.2 Defining deep learning | 252 | 274 | Places deep learning within AI and machine learning and explains learning from data. |
| A.1.3 Installing PyTorch | 254 | 276 | Shows how to install PyTorch and check for GPU support. |
| A.2 Understanding tensors | 258 | 280 | Introduces tensors as the core data structure in PyTorch. |
| A.2.1 Scalars, vectors, matrices, and tensors | 258 | 280 | Explains tensors as arrays with 0, 1, 2 or more dimensions. |
| A.2.2 Tensor data types | 259 | 281 | Covers integer and float data types and how to convert between them. |
| A.2.3 Common PyTorch tensor operations | 260 | 282 | Shows reshaping, transposing and matrix multiplication of tensors. |
| A.3 Seeing models as computation graphs | 261 | 283 | Explains how PyTorch records operations as a graph for computing gradients. |
| A.4 Automatic differentiation made easy | 263 | 285 | Uses autograd to compute gradients automatically for backpropagation. |
| A.5 Implementing multilayer neural networks | 265 | 287 | Builds a multilayer neural network by subclassing `nn.Module`. |
| A.6 Setting up efficient data loaders | 270 | 292 | Creates custom `Dataset` and `DataLoader` objects for batching and shuffling. |
| A.7 A typical training loop | 274 | 296 | Writes a standard loop: forward pass, loss, backward pass and optimizer step. |
| A.8 Saving and loading models | 278 | 300 | Saves and reloads a model's learned weights. |
| A.9 Optimizing training performance with GPUs | 279 | 301 | Explains how to speed up training with GPUs. |
| A.9.1 PyTorch computations on GPU devices | 279 | 301 | Moves tensors and models to a GPU with `.to(device)`. |
| A.9.2 Single-GPU training | 280 | 302 | Adapts the training loop to run on one GPU. |
| A.9.3 Training with multiple GPUs | 282 | 304 | Uses DistributedDataParallel (DDP) to train across several GPUs. |

---

## Appendix B — References and further reading (book p. 289 · PDF p. 311)

| Section | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| References for Chapters 1–7 and Appendix A | 289–299 | 311–321 | Lists the research papers and resources behind each chapter for deeper reading. |

---

## Appendix C — Exercise solutions (book p. 300 · PDF p. 322)

| Section | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| Chapter 2 exercises (2.1–2.2) | 300 | 322 | Solutions for BPE tokenization of unknown words and data loaders with different strides and lengths. |
| Chapter 3 exercises (3.1–3.3) | 301 | 323 | Solutions comparing self-attention classes and setting up GPT-2-size multi-head attention. |
| Chapter 4 exercises (4.1–4.3) | 302 | 324 | Solutions counting parameters, scaling to larger GPT-2 sizes and using separate dropout rates. |
| Chapter 5 exercises (5.1–5.6) | 304 | 326 | Solutions on temperature, top-k, deterministic generation, continued training and larger pretrained models. |
| Chapter 6 exercises (6.1–6.3) | 306 | 328 | Solutions on padding length, fine-tuning the whole model and using the first vs. last token. |
| Chapter 7 exercises (7.1–7.4) | 307 | 329 | Solutions on other prompt styles, masking instructions, the larger Alpaca dataset and LoRA fine-tuning. |
| Appendix A exercises (A.1–A.4) | 310 | 332 | Solutions on PyTorch install checks, parameter counts and timing GPU vs. CPU operations. |

---

## Appendix D — Adding bells and whistles to the training loop (book p. 313 · PDF p. 335)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| D.1 Learning rate warmup | 314 | 336 | Raises the learning rate gradually at the start of training to keep early steps stable. |
| D.2 Cosine decay | 316 | 338 | Lowers the learning rate along a cosine curve after warmup to help the model converge. |
| D.3 Gradient clipping | 317 | 339 | Caps the size of gradients to prevent unstable, exploding updates. |
| D.4 The modified training function | 319 | 341 | Combines warmup, cosine decay and gradient clipping into an improved training loop. |

---

## Appendix E — Parameter-efficient fine-tuning with LoRA (book p. 322 · PDF p. 344)

| Lesson | Book p. | PDF p. | What it teaches |
|---|---|---|---|
| E.1 Introduction to LoRA | 322 | 344 | Explains LoRA: training two small low-rank matrices instead of updating all of a model's weights. |
| E.2 Preparing the dataset | 324 | 346 | Reuses the spam dataset and data loaders from Chapter 6. |
| E.3 Initializing the model | 326 | 348 | Loads the pretrained GPT-2 model with a classification head as in Chapter 6. |
| E.4 Parameter-efficient fine-tuning with LoRA | 328 | 350 | Adds LoRA layers, freezes the original weights and fine-tunes with far fewer trainable parameters. |

---

## Video planning notes

- **Natural series:** 7 core chapters + 3 bonus topics (PyTorch basics, training tricks, LoRA) ≈ 10 episodes, or ~60 short videos at the lesson level.
- **Best visual lessons:** 2.2–2.8 (text → tokens → embeddings), 3.3–3.6 (attention), 4.7 and 5.3 (text generation, temperature, top-k), E.1 (LoRA).
- **Running examples in the book:** the sentence "Your journey starts with one step" (attention), the short story *The Verdict* (pretraining), SMS spam (classification), Alpaca-style instructions (chat).
