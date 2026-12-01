# Chapter 1 — Understanding large language models: Concepts, Methods and Strategies

Book: *Build a Large Language Model (From Scratch)*, Sebastian Raschka (2024)
Pages: book p. 1–16 (PDF p. 23–38). PDF page = book page + 22.

---

### 1. Large language model (LLM)
- **Page:** book p. 2 (PDF p. 24)
- **What it is:** A deep neural network trained on huge amounts of text so it can understand and generate human-like language.
- **Why it matters:** Older NLP tools needed hand-written rules or a separate model per task; one LLM can handle many language tasks at once.

### 2. AI → machine learning → deep learning → LLMs
- **Page:** book p. 3 (PDF p. 25)
- **What it is:** LLMs are a type of deep learning, which is a type of machine learning, which is a part of artificial intelligence.
- **Why it matters:** It places LLMs on the map: they learn patterns from data instead of following rules a person wrote.

### 3. Next-word prediction
- **Page:** book p. 2, 12 (PDF p. 24, 34)
- **What it is:** The model is trained on one simple job: guess the next word in a sentence.
- **Why it matters:** This one simple task, at large scale, teaches the model grammar, facts and context without anyone labeling data.

### 4. Pretraining
- **Page:** book p. 5–6 (PDF p. 27–28)
- **What it is:** The first training stage, where the model reads a large amount of raw, unlabeled text to learn general language.
- **Why it matters:** It produces a general-purpose model that can be reused for many tasks instead of training from zero each time.

### 5. Foundation (base) model
- **Page:** book p. 6–7 (PDF p. 28–29)
- **What it is:** The pretrained model that comes out of stage one; it can complete text but is not yet specialized.
- **Why it matters:** It is the reusable starting point that companies and researchers fine-tune for their own needs.

### 6. Self-supervised learning
- **Page:** book p. 6, 12 (PDF p. 28, 34)
- **What it is:** The training labels come from the data itself; the "label" is simply the next word in the text.
- **Why it matters:** No human labeling is needed, so models can learn from billions of words cheaply.

### 7. Fine-tuning
- **Page:** book p. 5–7 (PDF p. 27–29)
- **What it is:** The second stage, where the pretrained model is trained further on a smaller, labeled dataset for a specific task.
- **Why it matters:** It adapts a general model to a real job (e.g. answering questions or sorting emails) with much less data and compute.

### 8. Instruction fine-tuning vs. classification fine-tuning
- **Page:** book p. 7 (PDF p. 29)
- **What it is:** Instruction fine-tuning trains on instruction–answer pairs; classification fine-tuning trains on texts with class labels (e.g. spam / not spam).
- **Why it matters:** These are the two main ways to turn a base model into a useful product; the book builds both (Chapters 6 and 7).

### 9. Custom-built (domain-specific) LLMs
- **Page:** book p. 5 (PDF p. 27)
- **What it is:** Smaller LLMs trained or fine-tuned for one domain, such as finance or medicine.
- **Why it matters:** They can beat general models in their field, keep data private, run locally and cost less.

### 10. Transformer architecture
- **Page:** book p. 7–9 (PDF p. 29–31)
- **What it is:** The neural network design behind modern LLMs, introduced in the 2017 paper "Attention Is All You Need."
- **Why it matters:** It replaced older recurrent networks and made it possible to train much larger, better language models in parallel.

### 11. Encoder and decoder
- **Page:** book p. 7–8 (PDF p. 29–30)
- **What it is:** The original transformer has an encoder that reads and understands the input and a decoder that generates the output.
- **Why it matters:** Different models keep different halves: BERT keeps the encoder, GPT keeps the decoder.

### 12. Self-attention (first look)
- **Page:** book p. 7 (PDF p. 29)
- **What it is:** A mechanism that lets each word look at all other words in the sequence and decide which are most relevant.
- **Why it matters:** It is the key idea that lets transformers understand long-range context; Chapter 3 builds it in code.

### 13. BERT vs. GPT
- **Page:** book p. 8–9 (PDF p. 30–31)
- **What it is:** BERT is trained to fill in masked (hidden) words and is good at classification; GPT is trained to predict the next word and is good at generation.
- **Why it matters:** It explains why GPT-style models became the choice for chatbots and text generation.

### 14. Zero-shot and few-shot learning
- **Page:** book p. 9–10 (PDF p. 31–32)
- **What it is:** Zero-shot means doing a new task with no examples; few-shot means doing it from a few examples given in the prompt.
- **Why it matters:** It shows that large GPT models can do tasks they were never directly trained for, without retraining.

### 15. Large training datasets
- **Page:** book p. 10–11 (PDF p. 32–33)
- **What it is:** LLMs like GPT-3 are pretrained on hundreds of billions of tokens from web pages, books and Wikipedia.
- **Why it matters:** Scale of data is a main reason LLMs know so much; it also explains why pretraining is so expensive.

### 16. Tokens (first look)
- **Page:** book p. 11 (PDF p. 33)
- **What it is:** The units of text a model reads, roughly words or pieces of words.
- **Why it matters:** Dataset size and model input are measured in tokens; Chapter 2 builds a tokenizer.

### 17. Decoder-only GPT architecture
- **Page:** book p. 12–13 (PDF p. 34–35)
- **What it is:** GPT uses only the decoder part of the transformer, stacked many times (e.g. 96 layers in GPT-3).
- **Why it matters:** This simpler design is enough for strong text generation and is what the book builds.

### 18. Autoregressive generation
- **Page:** book p. 12–13 (PDF p. 34–35)
- **What it is:** The model generates text one word at a time, and each new word is added to the input to predict the next one.
- **Why it matters:** It is how every GPT-style chatbot produces its answers.

### 19. Emergent behavior
- **Page:** book p. 14 (PDF p. 36)
- **What it is:** Abilities the model was never directly trained for, such as translation, that appear as models get larger.
- **Why it matters:** It explains why scaling up next-word prediction produced surprisingly capable general models.

### 20. The three-stage build plan
- **Page:** book p. 14–15 (PDF p. 36–37)
- **What it is:** Stage 1: build the architecture and data pipeline. Stage 2: pretrain a foundation model. Stage 3: fine-tune it for classification or instructions.
- **Why it matters:** It is the roadmap for the whole book and mirrors how real LLMs are made.
