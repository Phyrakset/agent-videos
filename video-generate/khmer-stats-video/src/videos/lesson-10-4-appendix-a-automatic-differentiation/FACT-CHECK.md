# Lesson A.4 source checks

Primary source: [appendix-A code-part1.ipynb §A.4](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb); book pp. 263–264 (PDF 285–286). Print PDF not reread.

- `w1 = torch.tensor([2.2], requires_grad=True)`, `b = torch.tensor([0.0], requires_grad=True)`; `grad(loss, w1, retain_graph=True)` → −0.0898; `grad(loss, b, ...)` → −0.0817; `loss.backward()` then `w1.grad`, `b.grad` give the same values (notebook outputs).
- Derivation (standard sigmoid + BCE result, recomputed in this session): ∂L/∂z = a − y = 0.91835 − 1 = −0.08165; ∂L/∂b = −0.08165 (→ −0.0817); ∂L/∂w1 = x1·(a − y) = 1.1 × −0.08165 = −0.08982 (→ −0.0898). Spoken as about −0.090 and −0.082.
- Negative gradient ⇒ increasing w1 slightly lowers the loss (gradient-descent reading).
- The loss-curve sketch in scene 2 is illustrative.

## Book re-read by Claude (2026-11-23, PDF 285–287 = book pp. 263–265)

- Confirmed against the print: PyTorch builds the computational graph when a terminal node has requires_grad=True; gradients via the chain rule from right to left (backpropagation), Figure A.8 (p. 263); partial derivatives and gradients defined (p. 263); Listing A.3 uses `torch.autograd.grad` with retain_graph, then `loss.backward()` fills `.grad` (pp. 264–265). Gradients recomputed: ∂L/∂b = a − y = −0.08166, ∂L/∂w1 = −0.08983 (narrated −0.082 and −0.090). No narration change.
- Real images (4): PyTorch docs for torch.autograd.grad, Tensor.backward and Tensor.grad (l04, crops without cookie banners), Figure A.8 excerpt (l07, ≤ 8 s, citation as caption).
