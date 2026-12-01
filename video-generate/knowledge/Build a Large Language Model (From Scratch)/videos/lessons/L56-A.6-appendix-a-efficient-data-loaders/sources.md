# Lesson A.6 source checks

Primary source: [appendix-A code-part1.ipynb §A.6](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb); book pp. 270–273 (PDF 292–295). Print PDF not reread.

- X_train = [[−1.2, 3.1], [−0.9, 2.9], [−0.5, 2.6], [2.3, −1.1], [2.7, −1.5]], y_train = [0, 0, 0, 1, 1]; X_test = [[−0.8, 2.8], [2.6, −1.6]], y_test = [0, 1].
- ToyDataset implements `__getitem__` (one example + label) and `__len__` (number of labels); `len(train_ds)` → 5.
- DataLoader(batch_size=2, shuffle=True, num_workers=0), seed 123: Batch 1 [[2.3, −1.1], [−0.9, 2.9]] / [1, 0]; Batch 2 [[−1.2, 3.1], [−0.5, 2.6]] / [0, 0]; Batch 3 [[2.7, −1.5]] / [1]. With `drop_last=True` only two batches remain (notebook outputs).
- Small last batches can disturb convergence; num_workers > 0 loads data in parallel background processes, helpful for larger datasets; for small datasets / Jupyter, 0 is simpler (book discussion, recollection — re-check wording). Worker-lane picture is illustrative.

## Local PDF check - 2026-11-22

Book Appendix A.6: substantially smaller final batches can disturb convergence; drop_last=True removes them. Positive num_workers uses parallel processes, while tiny datasets and Jupyter can suffer overhead or process-sharing issues. Independently checked against the user-provided PDF at knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf. This resolves the corresponding recollection flags above; narration/render/delivery status is unchanged.

## Book re-read by Claude (2026-11-23, PDF 292–296 = book pp. 270–274)

- Confirmed against the print: Dataset and DataLoader classes, Figure A.10 (p. 270); toy dataset of five training examples with two features, test set of two (Listing A.5, p. 270); ToyDataset with `__init__`, `__getitem__`, `__len__` (Listing A.6, p. 271); DataLoader batch_size=2, shuffle=True for training, num_workers=0 (Listing A.7, p. 272); a substantially smaller last batch can disturb convergence → drop_last=True (Listing A.8, p. 273); num_workers=0 loads in the main process and can bottleneck; workers prepare batches in the background; num_workers=4 often good in the author's experience, Figure A.11 (pp. 273–274). No narration change.
- Real images (3): Figure A.10 and Figure A.11 excerpts (≤ 8 s each, citations as captions), docs.pytorch.org torch.utils.data "map-style dataset implements __getitem__() and __len__()" (l03).
