# Lesson 7.8 source checks

Primary source: [Raschka, ch07.ipynb §7.8](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.8, pp. 238–246 (PDF 260–268). Print PDF not independently reread in this session.

- Evaluation is automated with a larger LLM: the instruction-fine-tuned 8-billion-parameter Llama 3 model by Meta AI, run locally via Ollama.
- Ollama: application to run LLMs efficiently; a wrapper around llama.cpp; for inference, not training or fine-tuning.
- `ollama run llama3` (8B instruct; 4.7 GB download — not narrated); needs 16 GB RAM; smaller phi-3 (3.8B) needs 8 GB; `llama3:70b` is an option for larger machines.
- `query_model` posts to `http://localhost:11434/api/chat` with options seed 123, temperature 0, num_ctx 2048 ("required for deterministic responses").
- Scoring prompt: "Given the input `…` and correct output `…`, score the model response `…` on a scale from 0 to 100, where 100 is the best score." Integer-only version adds "Respond with the integer number only."
- Notebook outputs: simile answer → 85/100; cumulus answer → 40/100 (partial credit). Scores: 110 of 110; average 49.45 (the notebook text says "above 50", from the book's run; the video shows the current output 49.45 and says "about 50").
- Reference scores: Llama 3 8B base 58.51; Llama 3 8B instruct 82.65 (spoken as about 59 and about 83).
- Ollama is not fully deterministic across operating systems, so numbers may differ slightly.
- The quiz's 85 distractor is the simile answer's real score, reused as the alternative.

## Book re-read by Claude (2026-11-23, PDF 260–269 = book pp. 238–247)

- Confirmed against the print: Figure 7.19 (step 9 scoring highlighted, p. 239); Llama 3 8B instruct by Meta AI via Ollama (p. 238); Ollama wraps llama.cpp (C/C++), only for generating text, not training or fine-tuning (pp. 238–239); `ollama run llama3`, 4.7 GB (p. 240); llama3 ≈ 16 GB RAM, phi3 (3.8B) ≈ 8 GB, llama3:70b for larger machines (p. 240); `query_model` to `http://localhost:11434/api/chat` with seed 123, temperature 0, num_ctx 2048 for deterministic responses (Listing 7.10, p. 242); 0–100 scoring prompt (p. 244); simile answer 85/100, cumulus answer 40/100 with partial credit (pp. 244–245); integer-only prompt (Listing 7.11, p. 246); 110 of 110 scored, **book average 50.32** (p. 246; the notebook output used in the narration is 49.45, so the on-screen note shows both); reference scores Llama 3 8B base 58.51, instruct 82.6 (p. 247); Ollama not fully deterministic across operating systems (p. 247).
- No narration change needed (l08 attributes 49.45 to the notebook run).
- Real images: Figure 7.19 excerpt (l01, ≤ 8 s); Ollama llama3 library page (l02); Ollama site and llama.cpp repository at phone width so the names are readable (l03; the latest-commit row with a contributor name was hidden). Credits: source URLs only.
