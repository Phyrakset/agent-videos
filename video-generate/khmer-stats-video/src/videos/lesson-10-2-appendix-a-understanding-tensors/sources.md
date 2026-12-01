# Lesson A.2 source checks

Primary source: [appendix-A code-part1.ipynb §A.2.1–A.2.3](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb); book pp. 258–260 (PDF 280–282). Print PDF not reread in this session.

- 0D `torch.tensor(1)`, 1D `[1, 2, 3]`, 2D `[[1, 2], [3, 4]]`, 3D `[[[1, 2], [3, 4]], [[5, 6], [7, 8]]]` (notebook code).
- `torch.tensor(ary3d)` copies; `torch.from_numpy(ary3d)` shares memory. After `ary3d[0, 0, 0] = 999`, the from_numpy tensor shows 999 and the copy keeps 1 (notebook outputs).
- dtypes: `torch.tensor([1, 2, 3]).dtype` → torch.int64; `[1.0, 2.0, 3.0]` → torch.float32; `.to(torch.float32)` converts (outputs). Reason for float32 (enough precision for most deep learning, less memory and compute) is the book's explanation (recollection — re-check wording).
- `tensor2d = [[1,2,3],[4,5,6]]`: `.shape` (2, 3); `.reshape(3, 2)` and `.view(3, 2)` → [[1,2],[3,4],[5,6]]; `.T` → [[1,4],[2,5],[3,6]]; `matmul` / `@` with `.T` → [[14, 32], [32, 77]] (outputs; re-derived by hand: 1+4+9=14, 4+10+18=32, 16+25+36=77).

## Local PDF check - 2026-11-22

Book Appendix A.2: float32 balances sufficient precision for most deep-learning tasks with lower memory and compute cost than float64. Independently checked against the user-provided PDF at knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf. This resolves the corresponding recollection flags above; narration/render/delivery status is unchanged.

## Book re-read by Claude (2026-11-23, PDF 280–283 = book pp. 258–261)

- Confirmed against the print: tensors generalize vectors and matrices; scalar rank 0, vector rank 1, matrix rank 2, Figure A.6 (p. 258); Listing A.1 creates 0D–3D tensors with `torch.tensor` (p. 259); Python ints → `torch.int64`, floats → `torch.float32`, chosen for sufficient precision with less memory and compute, GPUs optimized for 32-bit; `.to(torch.float32)` (pp. 259–260); `.shape`, `.reshape(3, 2)`, `.view(3, 2)` (pp. 260–261). `from_numpy` memory sharing and the 999 example come from the official notebook code-part1.ipynb (not the print); verified against the official PyTorch docs (torch.from_numpy: "share the same memory"; torch.Tensor: "torch.tensor() always copies data"). 14/32/32/77 recomputed by hand. No narration change.
- Real images (3): Figure A.6 excerpt (l02, ≤ 8 s, citation as caption), docs.pytorch.org torch.from_numpy and torch.Tensor statements (l05; cookie banners cropped out). Credits: sources only.
