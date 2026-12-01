# Lesson A.8 source checks

Primary source: [appendix-A code-part1.ipynb §A.8](https://github.com/rasbt/LLMs-from-scratch/blob/main/appendix-A/01_main-chapter-code/code-part1.ipynb); book p. 278 (PDF 300). Print PDF not reread.

- `torch.save(model.state_dict(), "model.pth")`; `model = NeuralNetwork(2, 2)  # needs to match the original model exactly`; `model.load_state_dict(torch.load("model.pth", weights_only=True))` → `<All keys matched successfully>` (notebook code/comment/output).
- state_dict maps each layer to its parameters (weights and biases) — book description.
- `weights_only=True` restricts unpickling to tensors and simple types (PyTorch documentation behaviour); the same save/load pattern appears in 5.4, 6.8 and 7.7.
- Shapes in the state-dict table derive from NeuralNetwork(2, 2): layers.0.weight [30, 2], layers.0.bias [30], layers.2.weight [20, 30], layers.2.bias [20], layers.4.weight [2, 20], layers.4.bias [2].

## Book re-read by Claude (2026-11-23, PDF 300–301 = book pp. 278–279)

- Confirmed against the print: `torch.save(model.state_dict(), "model.pth")`; state_dict maps each layer to its trainable parameters; .pth/.pt conventions; `model.load_state_dict(torch.load("model.pth"))`; NeuralNetwork(2, 2) must match the original architecture (pp. 278–279). The print omits `weights_only=True`; it comes from the official notebook and is confirmed by the PyTorch torch.load docs shown on screen (default weights_only=True, "Never load data from an untrusted source"). No narration change.
- Real images (3): docs torch.save, pytorch.org tutorial "What is a state_dict?", docs torch.load (weights_only). No figure in this section.


## Production checks — Codex, 2026-11-23
Reused Claude print re-read pp. 278–279 and three prepared primary-source images. Opened official sources on 2026-11-23:
- https://docs.pytorch.org/docs/2.15/generated/torch.save.html
- https://docs.pytorch.org/docs/2.15/generated/torch.load.html
- https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html
Coverage: why preserve trained weights (l01); save state_dict and layer-to-parameter mapping (l02); recreate matching architecture before load_state_dict (l03–l04); restricted loading and earlier chapter connections (l05); recap (l06). Numerical tensor shapes follow Linear(out,in): [30,2], [30], [20,30], [20], [2,20], [2]. weights_only=True is notebook/official-doc guidance beyond the printed example. It restricts deserialized types; it does not make arbitrary untrusted files safe. Clarified the heading to Restrict Loaded Types; the official source image retains its untrusted-source warning. No narration change.
