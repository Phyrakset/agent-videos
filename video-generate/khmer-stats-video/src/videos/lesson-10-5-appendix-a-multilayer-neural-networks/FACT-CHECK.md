# Lesson A.5 source checks

Primary source: [appendix-A code-part1.ipynb §A.5](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb); book pp. 265–269 (PDF 287–291). Print PDF not reread.

- NeuralNetwork(num_inputs=50, num_outputs=3): Linear(50, 30) → ReLU → Linear(30, 20) → ReLU → Linear(20, 3) (printed model).
- Trainable parameters 2,213 (output). Recomputed: 50·30+30 = 1,530; 30·20+20 = 620; 20·3+3 = 63; total 2,213. Distractor 2,150 is invented.
- `model.layers[0].weight.shape` → torch.Size([30, 50]); `torch.manual_seed(123)` makes the random init reproducible.
- With seed 123, `X = torch.rand((1, 50))` → logits [[−0.1262, 0.1080, −0.1792]] (grad_fn AddmmBackward0); under `torch.no_grad()` no graph is kept; softmax → [[0.3113, 0.3934, 0.2952]] (outputs; sum = 0.9999 ≈ 1 from rounding).
- Returning logits: PyTorch's loss functions combine softmax (or sigmoid) with the negative log-likelihood for efficiency and numerical stability (book explanation, recollection — re-check wording).

## Local PDF check - 2026-11-22

Book Appendix A.5: commonly used losses combine softmax (or sigmoid for binary classification) with negative log likelihood for numerical efficiency and stability; models return logits. Independently checked against the user-provided PDF at knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf. This resolves the corresponding recollection flags above; narration/render/delivery status is unchanged.

## Book re-read by Claude (2026-11-23, PDF 287–291 = book pp. 265–269)

- Confirmed against the print: multilayer perceptron with two hidden layers, Figure A.9 (illustration with 10 → 6 → 4 → 3 units, p. 265); subclass torch.nn.Module, layers in `__init__`, data flow in `forward` (p. 265–266); Listing A.4 Linear(num_inputs, 30) → ReLU → Linear(30, 20) → ReLU → Linear(20, num_outputs), outputs called logits (p. 266); NeuralNetwork(50, 3) has 2213 trainable parameters (p. 267; recomputed 1530 + 620 + 63); first weight matrix torch.Size([30, 50]) (p. 267); manual_seed(123) (p. 268); torch.no_grad() for inference, logits because PyTorch losses combine softmax/sigmoid with the log-likelihood for efficiency and numerical stability (p. 269). No narration change.
- Real images (4): PyTorch docs for torch.nn.Module (l02), torch.nn.Linear weight shape (l06), CrossEntropyLoss with unnormalized logits (l08), Figure A.9 excerpt (l03, ≤ 8 s, citation as caption, note that the book figure uses smaller numbers).

## Production verification — Codex, 2026-11-23

Reused Claude's completed print-source and image preparation. Opened official PyTorch Module, Linear and CrossEntropyLoss documentation on 2026-11-23:
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.Module.html
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.Linear.html
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.CrossEntropyLoss.html

Coverage: nn.Module and __init__/forward (l02); two hidden layers and ReLU (l03); weights plus biases and 2,213 parameters (l04–l05); random initialization, seed and [30,50] shape (l06); no_grad, logits and softmax (l07); logits with the loss (l08); recap (l09). All supported by the prepared book re-read. Quiz distractor is illustrative. Recomputed parameter total: 50*30+30 + 30*20+20 + 20*3+3 = 2,213. Rounded displayed probabilities sum to 0.9999.

Measured narration has nine phrases and no fast-phrase flags. Human pronunciation listening remains pending.
