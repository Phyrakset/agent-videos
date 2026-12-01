# Lesson 7.4 source checks

Primary source: [Raschka, ch07.ipynb §7.4](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.4, pp. 223–226 (PDF 245–248). Print PDF independently reread on 2026-11-22.

- `custom_collate_fn` moves the batch to the device before the loop receives it. Correction to the broad efficiency claim in the book/notebook: this example sets `num_workers=0`, so collation runs synchronously in the main process. No automatic background loading or throughput benefit is promised. PyTorch primary documentation: https://docs.pytorch.org/docs/main/data.html and https://github.com/pytorch/pytorch/blob/main/torch/utils/data/dataloader.py (checked 2026-11-22).
- `customized_collate_fn = partial(custom_collate_fn, device=device, allowed_max_length=1024)` (functools.partial pre-fills arguments).
- `num_workers = 0`, `batch_size = 8`, `torch.manual_seed(123)`. Train: `shuffle=True, drop_last=True`. Val/test: `shuffle=False, drop_last=False`.
- Train-loader shapes printed (first eight): 8×61, 8×76, 8×73, 8×68, 8×65, 8×72, 8×80, 8×67 — all batches have 8 rows but different lengths.
- `inputs[0]` ends `… 4936, 13, 50256 ×9`; `targets[0]` ends `… 13, 50256, −100 ×9` (notebook outputs).
- Calculated in this session (not printed in the notebook): 935 // 8 = 116 full training batches per epoch; 8 × 116 = 928; 935 − 928 = 7 examples dropped by `drop_last=True`. Validation 55 → 7 batches (last has 7); test 110 → 14 batches (last has 6). The notebook's epoch-1 log runs to step 115 (steps 0–115 = 116 steps), consistent with this.
- Which examples are dropped can change per epoch because of shuffling — follows from shuffle=True with drop_last (PyTorch DataLoader semantics).

- Device choice: CUDA when available, otherwise CPU; MPS is an optional Apple Silicon path with potentially different numerical results. No claim about current experimental status is repeated.
- New narration replaces the unreleased original job; original8276e398 is superseded.

## Section coverage
- l01: InstructionDataset and custom_collate_fn connect to the three data loaders; Figure7.14, printed223.
- l02/l10: device transfer, CUDA/CPU selection and optional MPS; printed224. The num_workers=0 correction is supported by official PyTorch semantics.
- l03/h03: functools.partial binds device and allowed_max_length=1024; printed224 and author code capture.
- l04: all three DataLoader configurations, batch_size8, num_workers0, seed123, training shuffle/drop_last and validation/test preservation; Listing7.6, printed225. Actual source settings shown in final4seconds.
- l05/h01/h02/l06: derived quiz935=116×8+7; arithmetic independently computed, explicitly labeled calculated. Shuffle can change which examples are omitted.
- l07: paired input/target shapes and variable batch lengths; printed225–226, real notebook output shown in final4seconds.
- l08: input/target tail inspection, retaining first end-of-text and masking extra padding; author notebook demonstration continuing the previous lesson.
- l09: recap and transition to loading the pretrained LLM.

Three actual author-notebook captures are used: shared loader settings, paired batch-shape output, and functools.partial. Each has source-only attribution on screen; capture metadata is in public/images/lesson-7-4-creating-instruction-data-loaders/provenance.json.
