# Lesson A.7 source checks

Primary source: [appendix-A code-part1.ipynb §A.7](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb); book pp. 274–277 (PDF 296–299). Print PDF not reread.

- `NeuralNetwork(num_inputs=2, num_outputs=2)`, `torch.optim.SGD(model.parameters(), lr=0.5)`, `num_epochs = 3`, seed 123; loop: logits → `F.cross_entropy` → `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`; `model.train()` / `model.eval()`.
- Logged losses (2 batches × 3 epochs): 0.75, 0.65, 0.44, 0.13, 0.03, 0.00 (output; spoken "about 0.75 to near zero").
- Train-set outputs → softmax → argmax predictions [0, 0, 0, 1, 1]; all equal y_train; `compute_accuracy` → 1.0 on train and test (outputs).
- zero_grad reason: PyTorch accumulates gradients by default (standard PyTorch behaviour, explained in the book).
- train/eval: no dropout/batchnorm in this model, but calling them is good practice (book note, recollection).
- Accumulation bars in the answer scene are illustrative.

## Local PDF check - 2026-11-22

Book Appendix A.7, pp. 275-276: train/eval is redundant for the illustrated model without dropout or other mode-dependent layers, but included as good practice for future architecture changes. Independently checked against the user-provided PDF at knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf. This resolves the corresponding recollection flags above; narration/render/delivery status is unchanged.

## Book re-read by Claude (2026-11-23, PDF 296–301 = book pp. 274–279)

- Confirmed against the print: Listing A.9 NeuralNetwork(num_inputs=2, num_outputs=2), SGD lr=0.5, num_epochs=3, model.train(), cross_entropy on logits, optimizer.zero_grad() to prevent gradient accumulation, loss.backward(), optimizer.step(), model.eval() (pp. 274–275); printed losses 0.75, 0.65, 0.44, 0.13, 0.03, 0.00 (p. 275); train()/eval() redundant here but good practice for dropout/batch norm (p. 276); argmax predictions [0, 0, 0, 1, 1] all correct, 5/5 = 100% (pp. 277–278); compute_accuracy (Listing A.10) gives 1.0 on train and test (p. 279). No narration change.
- Real images (4): PyTorch docs for torch.optim.SGD (l02), Optimizer.zero_grad (l03), Tensor.grad "accumulate (add)" (l05, copied from the A.4 capture with provenance), Module.training (l06). No figure in this section.


## Production checks — Codex, 2026-11-23
Reused Claude print re-read pp. 274–279 and four prepared source images. Opened official PyTorch SGD, Optimizer.zero_grad, Tensor.grad and Module documentation on 2026-11-23:
- https://docs.pytorch.org/docs/2.15/generated/torch.optim.SGD.html
- https://docs.pytorch.org/docs/2.15/generated/torch.optim.Optimizer.zero_grad.html
- https://docs.pytorch.org/docs/2.15/generated/torch.Tensor.grad.html
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.Module.html
Coverage: 2-input/2-output model, SGD lr=0.5 and 3 epochs (l02); five-step batch loop (l03); gradient accumulation/reset (l04–l05); train/eval and mode-dependent layers (l06); six logged losses and five predictions (l07); train/test accuracy on tiny data (l08); recap (l09). Computed 5/5=100%, 2/2=100%, 3 epochs * 2 batches=6 updates. Losses are book/notebook outputs, not a newly run training experiment; 0.00 is rounded, not proof of exact zero loss. Accumulation bars are illustrative.
Fixed prepared visual: the third bar now shrinks to zero during reset, rather than incorrectly growing to one. Replaced overbroad eval label with dropout off (if any). No narration change.
