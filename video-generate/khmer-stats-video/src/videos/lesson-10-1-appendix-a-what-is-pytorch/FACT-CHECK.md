# Lesson A.1 source checks

Primary source: book Appendix A §A.1 (A.1.1–A.1.3), pp. 251–257 (PDF 273–279); [appendix-A code-part1.ipynb](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb) (prints `torch.__version__` and `torch.cuda.is_available()`). Print PDF not reread in this session.

- A.1.1: PyTorch is an open-source, Python-based deep learning library and a widely used framework for research; its three core components are a tensor library (NumPy-like with GPU acceleration), an automatic differentiation engine (autograd), and a deep learning library (modules, loss functions, optimizers). — book recollection, standard description; **re-check wording against print**.
- A.1.2: AI ⊃ machine learning ⊃ deep learning; deep learning uses neural networks with many layers; LLMs are deep neural networks. — book figure (recollection).
- A.1.3: install with `pip install torch`; check `torch.__version__`, `torch.cuda.is_available()`; Apple Silicon via `torch.backends.mps.is_available()`. Notebook shows the first two calls (output 2.9.1 / False on the author's machine; not narrated).
- The specific research-popularity statistic in the book is not narrated.

## Local PDF check - 2026-11-22

Book Appendix A.1: the three components are tensor computing, automatic differentiation, and deep-learning utilities. The AI / machine-learning / deep-learning hierarchy agrees with the text. Independently checked against the user-provided PDF at knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf. This resolves the corresponding recollection flags above; narration/render/delivery status is unchanged.

## Book re-read by Claude (2026-11-23, PDF 273–279 = book pp. 251–257)

- Confirmed against the print: PyTorch is the most widely used deep learning library for research (Papers With Code) and popular overall (Kaggle 2022 survey); user-friendly yet flexible (p. 251); three core components, Figure A.1: tensor library extending NumPy with GPU acceleration, automatic differentiation engine (autograd), deep learning library with modules, loss functions, optimizers (p. 252); AI ⊃ machine learning ⊃ deep learning, deep learning = neural networks with many layers, Figure A.2 (p. 253); `pip install torch` (book recommends 2.4.0), `torch.__version__`, `torch.cuda.is_available()`, MPS on Apple Silicon (pp. 255–257). No narration change needed.
- Real images (4): Figure A.1 and Figure A.2 excerpts (≤ 8 s each), the PyTorch GitHub repository (l02), and the live pytorch.org install selector (l08; labelled "today's selector · the book used PyTorch 2.4.0"). Credits: sources only.
