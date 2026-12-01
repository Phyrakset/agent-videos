# Lesson A.3 source checks

Primary source: [appendix-A code-part1.ipynb §A.3](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb); book pp. 261–262 (PDF 283–284). Print PDF not reread.

- Code: y = 1.0, x1 = 1.1, w1 = 2.2, b = 0.0; z = x1·w1 + b; a = sigmoid(z); loss = binary_cross_entropy(a, y) → tensor(0.0852) (notebook output).
- Recomputed in this session: z = 2.42; a = 0.91835 (spoken ≈ 0.92); loss = −ln(0.91835) = 0.08520.
- A computation graph is a directed graph of the operations from inputs to output; PyTorch builds it to compute gradients for backpropagation (book text, recollection — re-check wording).

## Local PDF check - 2026-11-22

Book Appendix A.3: a directed graph represents mathematical operations; PyTorch autograd computes gradients through the dynamic graph. Independently checked against the user-provided PDF at knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf. This resolves the corresponding recollection flags above; narration/render/delivery status is unchanged.

## Book re-read by Claude (2026-11-23, PDF 283–284 = book pp. 261–262)

- Confirmed against the print: autograd computes gradients in dynamic computational graphs; a computational graph is a directed graph that expresses a sequence of calculations, needed for gradients in backpropagation (p. 261–262); Listing A.2 logistic regression forward pass with y = 1.0, x1 = 1.1, w1 = 2.2, b = 0.0 (p. 262); Figure A.7 graph (p. 262). z = 2.42, a = 0.91834, loss = −ln(a) = 0.08519 recomputed. No narration change.
- Real images (3): PyTorch docs "Autograd mechanics" paragraph (directed acyclic graph, chain rule) in l02; Wikimedia Commons sigmoid curve (Qef, public domain) next to the σ node in l04; Figure A.7 excerpt (l07, ≤ 8 s, citation as caption). The BCE docs capture was not used (no space without covering the graph).
