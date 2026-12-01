# Fact-check: Lesson 1.1 comparison edition

Source: Sebastian Raschka, *Build a Large Language Model (From Scratch)* (Manning, 2024), §1.1 "What is an LLM?". The tracker gives print pp. 2–3, which are PDF pp. 24–25.

**How this was checked.** The book PDF is not in the workspace, and Manning's free liveBook page shows only the section heading. At your direction ("Use earlier fact-check"), this edition relies on two sources:

- the earlier Lesson 1.1 fact-check (`../full-section-v2/FACT-CHECK.md`), which was made from a web transcription and cross-checked against Manning's learning guide;
- my own knowledge of the section's content.

Rows marked **Knowledge** were not re-read against the PDF in this session. Confirm them against PDF pp. 24–26 before treating them as book-verified.

| # | Teaching point (where it appears) | Short source cue | Print / PDF | Basis | Status |
|---|---|---|---|---|---|
| 1 | An LLM is a deep neural network trained on a lot of text. It can process, generate and respond to text. (p03–p04) | "generate, and respond to human-like text" | 2 / 24 | Earlier fact-check | Supported |
| 2 | The training text is massive, sometimes large portions of publicly available internet text. (h01 reading card) | "publicly available text" | 2 / 24 | Knowledge | Supported (re-check) |
| 3 | "Large" refers to both the model's size in Parameters and the size of its training dataset. (p05) | "size in terms of parameters" | 2 / 24 | Earlier fact-check | Supported |
| 4 | Parameters are adjustable weights that training optimizes, which makes them learned values. (p06–p07, comparison card) | "adjustable weights in the network" | 2 / 24 | Earlier fact-check | Supported |
| 5 | Such models often have tens or even hundreds of billions of Parameters. (h02 counter, recap) | "tens or even hundreds of billions" | 2 / 24 | Knowledge | Supported (re-check) |
| 6 | The training dataset supplies example text. It is separate from the Parameters. (p08–p09, comparison card) | "immense dataset" | 2 / 24 | Earlier fact-check + Knowledge | Supported |
| 7 | Next-word prediction uses the sequential nature of language to learn context, structure and relationships. (p13–p14) | "context, structure, and relationships" | 2 / 24 | Earlier fact-check | Supported |
| 8 | Next-word prediction is a simple task, and many researchers are surprised that it produces such capable models. (h06 reading card) | "a very simple task" | 2 / 24 | Knowledge | Supported (re-check) |
| 9 | The transformer lets the model pay selective attention to relevant parts of the input. (p15–p17) | "pay selective attention" | 2 / 24 | Earlier fact-check | Supported |
| 10 | Because LLMs generate text, they are a form of generative AI (GenAI). (p23) | "generative artificial intelligence" | 2–3 / 24–25 | Earlier fact-check | Supported |
| 11 | AI is the broader field of machines doing tasks that need human-like intelligence: understanding language, recognizing patterns and making decisions. (h07) | "human-like intelligence" | 2–3 / 24–25 | Knowledge | Supported (re-check) |
| 12 | Machine learning algorithms learn from data rather than being explicitly programmed. (p19, h08) | "without being explicitly programmed" | 3 / 25 | Knowledge | Supported (re-check) |
| 13 | A spam filter learns from labelled spam and legitimate emails. It reduces prediction error on a training dataset, then classifies new emails. (p20, h08) | Paraphrase of the spam example | 3 / 25 | Earlier fact-check + Knowledge | Supported |
| 14 | Deep learning is the part of machine learning that uses neural networks with three or more layers. LLMs are an application of deep learning. (p21–p22) | "three or more layers" | 3 / 25 | Earlier fact-check + Knowledge | Supported |
| 15 | Traditional machine learning needs manual feature extraction, for example trigger words such as "prize", "win" and "free", exclamation marks, all-caps words or suspicious links. Deep learning does not. (h09) | "manual feature extraction" | 3–4 / 25–26 | Knowledge | Supported (re-check page) |
| 16 | AI also includes non-ML approaches: rule-based systems, genetic algorithms, expert systems, fuzzy logic and symbolic reasoning. (p24, h10) | "rule-based systems" | 3 / 25 | Knowledge | Supported (re-check) |
| 17 | The "សិស្សខ្ចីសៀវភៅពី…" sentence, its four choices, the probability bars, and the Attention highlights | — | — | Teaching example | **Illustration** (labelled on screen; the bars carry no numbers) |
| 18 | The student analogy: books read are not the same as what the student remembers | — | — | Teaching analogy | **Illustration** (labelled "not from the book") |

## Numbers

- "Tens to hundreds of billions" is the book's general range. The counter animates from 10 to 100+ as an illustrative sweep, not as the size of a specific model.
- The section number and page numbers are metadata.
- The probability bars are deliberately unnumbered. Their lengths (0.78, 0.52, 0.14, 0.05 of full width) are layout values, not model outputs.

## Coverage notes

Item 15 continues the spam example. I believe it runs onto book p. 4 (PDF p. 26), which would be past the tracker's pp. 2–3 range. It is included because it is still part of §1.1.

This edition has no new voice synthesis (see `DELIVERY.md`). Items 2, 5, 8, 11, 12, 15 and 16 are therefore taught by on-screen Khmer reading cards during timed silent holds, not by narration.
