# Chapter 2 — Working with text data: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 17–49 (PDF p. 39–71). PDF page = book page + 22.

---

### 1. Embeddings
- **Page:** book p. 18–19 (PDF p. 40–41)
- **What it is:** Turning words (or other data) into lists of numbers (vectors) that a neural network can work with.
- **Why it matters:** Neural networks only understand numbers; embeddings are how text gets in.

### 2. Word2Vec
- **Page:** book p. 19–20 (PDF p. 41–42)
- **What it is:** An earlier method that learns word vectors by predicting a word from its neighbors, so similar words get similar vectors.
- **Why it matters:** It shows the idea that meaning can be captured as position in a vector space; LLMs learn their own embeddings instead.

### 3. Embedding dimension
- **Page:** book p. 20 (PDF p. 42)
- **What it is:** The length of each word's vector (e.g. 768 numbers in GPT-2 small, 12,288 in GPT-3).
- **Why it matters:** Bigger vectors can hold more detail but cost more memory and compute — a key design trade-off.

### 4. Tokenization
- **Page:** book p. 21–24 (PDF p. 43–46)
- **What it is:** Splitting raw text into smaller units called tokens (words, punctuation or sub-words).
- **Why it matters:** It is the first step in every LLM pipeline; the model can only read tokens.

### 5. Simple regex tokenizer
- **Page:** book p. 22–23 (PDF p. 44–45)
- **What it is:** Using Python's `re.split` to split text on spaces and punctuation.
- **Why it matters:** It shows how tokenization works before moving to the more powerful method LLMs use.

### 6. Vocabulary
- **Page:** book p. 24–25 (PDF p. 46–47)
- **What it is:** A dictionary that maps each unique token to a unique integer ID.
- **Why it matters:** The model works with IDs, not strings; the vocabulary is the bridge between them.

### 7. Token IDs, encode and decode
- **Page:** book p. 26–28 (PDF p. 48–50)
- **What it is:** `encode` turns text into IDs; `decode` turns IDs back into text (the `SimpleTokenizerV1` class).
- **Why it matters:** You need both directions: text in for training, text out when the model generates.

### 8. Unknown token `<|unk|>`
- **Page:** book p. 29–31 (PDF p. 51–53)
- **What it is:** A special token used for any word not in the vocabulary.
- **Why it matters:** Without it the simple tokenizer crashes on new words (fixed in `SimpleTokenizerV2`).

### 9. End-of-text token `<|endoftext|>`
- **Page:** book p. 29–31 (PDF p. 51–53)
- **What it is:** A special token placed between separate documents.
- **Why it matters:** It tells the model where one text ends and an unrelated one begins; GPT also reuses it for padding.

### 10. Other special tokens ([BOS], [EOS], [PAD])
- **Page:** book p. 32 (PDF p. 54)
- **What it is:** Markers some models use for the start of text, end of text and padding.
- **Why it matters:** It explains common tokenizer conventions and why GPT keeps things simpler with just `<|endoftext|>`.

### 11. Byte pair encoding (BPE)
- **Page:** book p. 33–35 (PDF p. 55–57)
- **What it is:** A tokenizer that builds a vocabulary of common sub-word pieces by repeatedly merging frequent character pairs; GPT-2 uses one with 50,257 tokens.
- **Why it matters:** It can encode any word (even made-up ones) by breaking it into known pieces, so no `<|unk|>` token is needed.

### 12. tiktoken library
- **Page:** book p. 33–34 (PDF p. 55–56)
- **What it is:** OpenAI's fast, open-source BPE tokenizer used to get the exact GPT-2 tokenizer.
- **Why it matters:** It lets the book use the real GPT-2 tokenization so OpenAI's pretrained weights can be loaded later.

### 13. Input–target pairs
- **Page:** book p. 35–37 (PDF p. 57–59)
- **What it is:** For next-word prediction, the target is the input shifted one token to the right.
- **Why it matters:** This is how training examples are made from plain text with no human labeling.

### 14. Sliding window sampling
- **Page:** book p. 35–39 (PDF p. 57–61)
- **What it is:** Moving a fixed-size window over the token sequence to cut it into many training chunks.
- **Why it matters:** It turns one long text into many fixed-length training examples the model can learn from.

### 15. Context length (max_length)
- **Page:** book p. 36–38 (PDF p. 58–60)
- **What it is:** The number of tokens the model sees at once (1,024 for GPT-2).
- **Why it matters:** It limits how much text the model can "remember" in one go.

### 16. Stride
- **Page:** book p. 38–40 (PDF p. 60–62)
- **What it is:** How many tokens the window moves forward each step.
- **Why it matters:** A stride equal to the window size avoids overlap, which reduces overfitting; smaller strides give more (overlapping) samples.

### 17. PyTorch Dataset and DataLoader (GPTDatasetV1)
- **Page:** book p. 37–40 (PDF p. 59–62)
- **What it is:** A Dataset class that holds input–target chunks and a DataLoader that serves them in shuffled batches.
- **Why it matters:** Efficient batching is how real models are trained; this pipeline is reused through the rest of the book.

### 18. Batch size
- **Page:** book p. 39–41 (PDF p. 61–63)
- **What it is:** The number of training samples processed together in one step.
- **Why it matters:** Larger batches use hardware better but need more memory; it is a key training setting.

### 19. Token embedding layer
- **Page:** book p. 42–44 (PDF p. 64–66)
- **What it is:** `torch.nn.Embedding` — a trainable table with one vector per token ID.
- **Why it matters:** It converts token IDs into vectors, and the values are learned during training.

### 20. Embedding layer as a lookup table
- **Page:** book p. 43–44 (PDF p. 65–66)
- **What it is:** Getting an embedding is just picking a row from a matrix; it equals a one-hot vector times a weight matrix, but faster.
- **Why it matters:** It demystifies embeddings: nothing magic, just efficient row lookup.

### 21. Positional embeddings
- **Page:** book p. 45–47 (PDF p. 67–69)
- **What it is:** Extra vectors that encode each token's position in the sequence.
- **Why it matters:** Self-attention has no sense of order by itself; without positions, "dog bites man" = "man bites dog."

### 22. Absolute vs. relative positional embeddings
- **Page:** book p. 45 (PDF p. 67)
- **What it is:** Absolute gives each position its own vector; relative encodes distance between tokens. GPT uses learned absolute positions.
- **Why it matters:** Different models choose differently; relative methods can generalize better to unseen lengths.

### 23. Input embeddings = token + positional
- **Page:** book p. 47–48 (PDF p. 69–70)
- **What it is:** Adding the token embedding and positional embedding gives the final input to the model.
- **Why it matters:** This is the complete data pipeline that feeds the LLM built in Chapters 3–4.
