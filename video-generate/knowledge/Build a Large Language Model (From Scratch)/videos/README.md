# 60-Second Science Videos — Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)

Short explainer videos for students in Cambodia, picked from the book's concepts (see `../chapter-*/concepts.md`).
Each folder has:
- `VIDEO-PROMPT.md` — why it works, a 60-second scene-by-scene script, on-screen facts with page numbers, and a ready-to-paste prompt for the Khmer presenter video workflow.
- `FACT-CHECK.md` — every claim compared with the PDF, plus what was fixed.

## How the topics were picked
A topic made the list only if it (1) has **one clear idea** that fits in 60 seconds, (2) has a **strong visual** (a chart, a split word, a knob, a mask), (3) connects to **students' everyday life** (phones, spam, chatbots, exams), and (4) has **exact examples or numbers printed in the book**, so nothing has to be invented.
Topics that need code or heavy math (layer normalization, GELU, shortcut connections, data loaders, PyTorch basics) were left out of the short-video list; they are better for longer lessons.

## Ranked list (best first)
| Rank | Video | Book part | Why it works as a short video |
|---|---|---|---|
| 1 | [How Does AI Write? It Guesses the Next Word](video-01-ai-guesses-the-next-word/VIDEO-PROMPT.md) | Chapter 1 | One simple idea explains every chatbot. Students already know autocomplete, so the hook is instant, and the 'guess the next word' game is easy to act out on screen in 60 seconds. |
| 2 | [Temperature: The AI Creativity Knob](video-02-temperature-ai-creativity-knob/VIDEO-PROMPT.md) | Chapter 5 | Fun and surprising: turn the knob up and the AI says 'pizza'. The book gives real numbers to show, and students who use chatbots learn why answers change each time. |
| 3 | [How AI Reads Text: Tokens](video-03-how-ai-reads-text-tokens/VIDEO-PROMPT.md) | Chapter 2 | Very visual: a sentence is chopped into colored pieces and turned into numbers. The 'Akwirw ier' made-up word example is fun and shows a real, surprising fact: AI can read words it has never seen. |
| 4 | [Teaching AI to Catch Spam Messages](video-04-build-a-spam-detector/VIDEO-PROMPT.md) | Chapter 6 | Every student with a phone gets spam. A real before/after result (about 49% → about 96%) makes the power of fine-tuning easy to see. |
| 5 | [Attention: How AI Decides Which Words Matter](video-05-attention-which-words-matter/VIDEO-PROMPT.md) | Chapter 3 | Attention is the core idea behind modern AI, and it can be shown as glowing lines between words. The book's sentence 'Your journey starts with one step' gives exact weights to animate. |
| 6 | [When AI Memorizes Instead of Learning: Overfitting](video-06-when-ai-memorizes-overfitting/VIDEO-PROMPT.md) | Chapter 5 | Overfitting is the same as memorizing for an exam without understanding — a lesson students can apply to their own study habits. Two lines on a chart tell the story. |
| 7 | [Why Training AI Costs So Much](video-07-why-training-ai-costs-so-much/VIDEO-PROMPT.md) | Chapter 5 | One clear calculation students can follow: hours ÷ 8 × $30. It teaches estimation skills and explains why most people reuse pretrained models. |
| 8 | [Why AI Can't Peek at the Future: Causal Attention](video-08-no-peeking-causal-attention/VIDEO-PROMPT.md) | Chapter 3 | It connects to something every student understands — no cheating on a test. A triangle mask covering future words is a strong, simple visual. |
| 9 | [How AI Turns Words into Numbers: Embeddings](video-09-words-become-numbers-embeddings/VIDEO-PROMPT.md) | Chapter 2 | Answers a question students often ask — 'how can math understand words?' A simple 2-D map where words used in similar contexts sit close together (the book's bird example) makes the idea clear in one picture. |
| 10 | [How AI Goes to School: Pretraining and Fine-Tuning](video-10-two-stages-pretraining-fine-tuning/VIDEO-PROMPT.md) | Chapter 1 | A school analogy (general school first, then a specialty) fits students' lives and makes the two-stage idea memorable. |
| 11 | [From Autocomplete to Assistant: Instruction Fine-Tuning](video-11-from-autocomplete-to-assistant/VIDEO-PROMPT.md) | Chapter 7 | Shows the 'before and after' of a model that fails an instruction and then learns to follow it — a clear, surprising contrast that explains how chatbots are made. |
| 12 | [How Much Text Does AI Read? GPT-3 in Numbers](video-12-how-much-text-does-ai-read/VIDEO-PROMPT.md) | Chapter 1 | Big, real numbers make great short-video moments. Students can compare them to a library, and every number is printed in the book. |
| 13 | [LoRA: Teaching AI by Training Only a Tiny Part](video-13-lora-train-a-tiny-part/VIDEO-PROMPT.md) | Appendix E | A strong 'wow' number: 124 million vs 2.7 million trainable parameters, almost 50× fewer. It shows students that a smart method can save a lot of memory and training time. |
| 14 | [Can AI Grade Another AI? LLM-as-a-Judge](video-14-ai-grading-ai/VIDEO-PROMPT.md) | Chapter 7 | Students know grading. Showing one AI scoring another out of 100 is surprising and explains how chatbots are tested. |

**Suggested series order for teaching** (simple → advanced): 01 → 10 → 03 → 09 → 05 → 08 → 02 → 06 → 12 → 04 → 07 → 11 → 13 → 14 (video numbers).

## Fact-check summary
| Rank | Video | Claims supported | Fixes applied | Labeled illustrations |
|---|---|---|---|---|
| 1 | How Does AI Write? It Guesses the Next Word | 6/6 | 1 | 1 |
| 2 | Temperature: The AI Creativity Knob | 5/5 | 0 | 0 |
| 3 | How AI Reads Text: Tokens | 6/6 | 1 | 0 |
| 4 | Teaching AI to Catch Spam Messages | 6/6 | 0 | 1 |
| 5 | Attention: How AI Decides Which Words Matter | 6/6 | 0 | 0 |
| 6 | When AI Memorizes Instead of Learning: Overfitting | 4/4 | 2 | 1 |
| 7 | Why Training AI Costs So Much | 5/5 | 1 | 0 |
| 8 | Why AI Can't Peek at the Future: Causal Attention | 4/4 | 0 | 1 |
| 9 | How AI Turns Words into Numbers: Embeddings | 6/6 | 2 | 1 |
| 10 | How AI Goes to School: Pretraining and Fine-Tuning | 4/4 | 0 | 1 |
| 11 | From Autocomplete to Assistant: Instruction Fine-Tuning | 5/5 | 0 | 0 |
| 12 | How Much Text Does AI Read? GPT-3 in Numbers | 4/4 | 0 | 0 |
| 13 | LoRA: Teaching AI by Training Only a Tiny Part | 6/6 | 0 | 0 |
| 14 | Can AI Grade Another AI? LLM-as-a-Judge | 7/7 | 2 | 0 |

## How to make a video later
1. Open the video's folder and read `VIDEO-PROMPT.md`.
2. Copy the **Ready-to-paste prompt** block into a new Claude task.
3. Claude translates the script to Khmer and builds the video with your presenter and voice.
4. Don't add new facts while making the video unless you check them against the book first.
