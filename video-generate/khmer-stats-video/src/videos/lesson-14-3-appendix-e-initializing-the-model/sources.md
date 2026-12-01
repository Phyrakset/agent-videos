# Lesson E.3 source checks

Primary source: [appendix-E.ipynb §E.3](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-E/01_main-chapter-code/appendix-E.ipynb); book pp. 326–327 (PDF 348–349). Print PDF not reread.

- `CHOOSE_MODEL = "gpt2-small (124M)"`, BASE_CONFIG context 1024, drop 0.0, qkv_bias True; weights via `download_and_load_gpt2` + `load_weights_into_gpt`.
- Check: `generate_text_simple("Every effort moves you", max_new_tokens=15)` → "Every effort moves you forward.

The first step is to understand the importance of your work" (output).
- `model.out_head = torch.nn.Linear(in_features=768, out_features=2)` (seed 123).
- Accuracy before fine-tuning (10 batches): train 46.25 %, val 45.00 %, test 48.75 % (outputs; spoken ≈ 46, 45, 49); expected ≈ 50 % (notebook).
- The original GPT-2 output head maps 768 → 50,257 (vocabulary size), shown for contrast.
