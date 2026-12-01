# Lesson 7.6 source checks

Primary source: [Raschka, ch07.ipynb §7.6](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.6, pp. 229–232 (PDF 251–254). Print PDF re-read by Claude on 2026-11-22/23 (PDF 251–255): see sources.md "Book re-read" — l06/l07/l10 corrected and user-approved before voicing.

- Reuses `calc_loss_loader` and `train_model_simple` from previous chapters.
- Initial loss (5 batches, seed 123): training 3.8259, validation 3.7619 → spoken "about 3.83" and "about 3.76".
- Runtime table for 2 epochs, gpt2-medium (355M): CPU (M3 MacBook Air) 15.78 min; GPU (M3 MacBook Air) 10.77 min; GPU (L4) 1.83 min; GPU (A100) 0.86 min.
- `AdamW(lr=0.00005, weight_decay=0.1)`, `num_epochs=2`, `eval_freq=5`, `eval_iter=5`, `start_context=format_input(val_data[0])`.
- Epoch-1 log (notebook output): step 0 train 2.637 / val 2.626 … step 115 train 0.519 / val 0.665. Spoken as "about 2.60", "about 0.52", "about 0.67". The chart uses every logged point from steps 0–115 exactly as printed (epoch 2 lines are not in the saved output, so the chart stops at step 115).
- Response after the epoch: "The meal is cooked every day by the chef." (notebook markdown).
- Notebook: "the loss decreases sharply at the beginning of the first epoch … slight overfitting sets in at around 1 training epoch."
- Narration's explanation of overfitting (validation loss stops keeping pace with training loss) is the standard definition, used as a teaching gloss.
- Khmer decimals are read as whole two-digit groups (e.g. 0.52 = "សូន្យចុចហាសិបពីរ") because digit-by-digit reading is ambiguous (ប្រាំពីរ = 7 vs ប្រាំ + ពីរ).

## Book re-read by Claude (2026-11-22, PDF 251–255 = book pp. 229–233)

- Confirmed: reuse of `calc_loss_loader` / `train_model_simple` (p. 230); initial loss 3.825908660888672 / 3.7619335651397705 (p. 230); `AdamW(lr=0.00005, weight_decay=0.1)`, `num_epochs=2`, `eval_freq=5`, `eval_iter=5` (Listing 7.8, p. 231); runtime table CPU M3 MacBook Air 15.78 min, L4 1.83 min, A100 0.86 min (p. 231; the book has no "GPU M3 MacBook Air 10.77" row: that row is from the notebook only).
- Book log: step 0 train 2.637 / val 2.626; step 115 train **0.520** / val 0.665 (notebook 0.519); epoch 2: step 120 0.438 / 0.670 … step 230 **0.300 / 0.657**; training completed in 0.87 min (pp. 231–232).
- **Responses (p. 232):** after epoch 1 the model writes "The meal is **prepared** every day by the chef."; after epoch 2 "The meal is **cooked** every day by the chef." The current l07 narration says "cooked" after epoch 1: wrong per the book (see PREP-HANDOFF.md for the proposed fix).
- Figure 7.16 (p. 229): three-stage process, step 5 highlighted. Figure 7.17 (p. 233): two-epoch loss curves; the text says losses drop fast, then decrease more slowly in epoch 2. The overfitting wording comes from the notebook ("slight overfitting sets in at around 1 training epoch"); the book's epoch-2 log (validation flat at ~0.66–0.69 while training falls to 0.30) supports it.


## Production status, 2026-11-23
The above preparation notes are retained as history. User-approved l06/l07/l10 fixes are now applied: approximately2.64 at step0, cooked response after two epochs, and training loss approximately0.30 after epoch2. Claude’s PDF reread and image prep are reused without duplicate preparation. The original opening claim that the PDF was not reread is superseded by the documented Claude reread above. The current saved notebook also includes epoch2 logs; this video deliberately labels its drawn numerical curve epoch1 and uses the book Figure7.17 for the two-epoch overview.
