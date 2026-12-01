# Lesson 7.5 source checks

Primary source: [Raschka, ch07.ipynb §7.5](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.5, pp. 226–228 (PDF 248–250). Independently reread supplied PDF pages 248–251 (printed 226–229), including the result before §7.6, on 2026-11-22.

- Loading uses the same code as section 5.5 (chapter 5) and 6.4 (chapter 6): `download_and_load_gpt2`, `GPTModel(BASE_CONFIG)`, `load_weights_into_gpt`, `model.eval()`.
- The medium model (355M) is loaded instead of the smallest (124M) "since the 124 million model is too small for achieving qualitatively reasonable results via instruction finetuning".
- BASE_CONFIG: vocab_size 50,257; context_length 1,024; drop_rate 0.0; qkv_bias True. gpt2-small: emb_dim 768, n_layers 12, n_heads 12. gpt2-medium: emb_dim 1,024, n_layers 24, n_heads 16.
- Test input: `format_input(val_data[0])` ("Convert the active sentence to passive: 'The chef cooks the meal every day.'"), `generate(..., max_new_tokens=35, context_size=1024, eos_id=50256)` with `torch.manual_seed(123)`.
- `generate` returns input + output; the response is isolated with `generated_text[len(input_text):].replace("### Response:", "").strip()`.
- Notebook output: "The chef cooks the meal every day. ### Instruction: Convert the active sentence to passive: 'The chef cooks the" — the model repeats the input sentence and the instruction.
- Quiz distractor ("124M cannot load OpenAI weights") is invented and false: chapters 5 and 6 load the 124M weights.


## Complete section coverage and edition distinction
- l01/l02: pretrained foundation and reuse of Chapters 5/6 loading code (pp.226–227).
- l03/l04: author chooses 355M for this experiment; this is not a universal claim that smaller models cannot follow instructions.
- h03: approximately 1.42 GB checkpoint, about three times small-model storage (p.227); distinguish disk storage from training memory. drop_rate=0.0 and qkv_bias=True shown.
- l05: all five small/medium dimensions checked against Listing7.7 and notebook. The listing also offers large/XL alternatives; this lesson follows CHOOSE_MODEL=medium.
- l06: first validation prompt, seed123, maximum35 new tokens, context1024 and EOS50256 (p.228); seed123 shown in scene note.
- l07: concatenated prompt+completion; slicing by input character count and strip. The current notebook additionally removes ### Response:, unlike the printed listing. On-screen label explicitly distinguishes the notebook cleanup.
- l08: actual failed passive-voice response (p.229) motivates instruction fine-tuning; no claim of model-wide measured accuracy.
- l09: recap and transition to7.6.

Primary online notebook opened 2026-11-22. Three actual notebook code/output captures independently inspected. Book PDF extraction retained in build/source-checks/lesson75-book.txt and lesson75-end.txt.
