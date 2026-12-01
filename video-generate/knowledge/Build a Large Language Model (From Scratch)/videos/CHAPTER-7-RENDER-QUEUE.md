# Book render queue (Chapter 7 onward) (prepared by Claude, cloud session 2026-11-22)

Claude prepared each lesson below in a cloud session with no laptop shell: verified facts against `ch07.ipynb`, wrote the Khmer narration, plan, scene plan, sources and `Video.tsx`, and checked layout with estimated-timing stills. Claude also queued the local VoxCPM2 narration. **Codex finishes each lesson locally, one at a time in book order**, using the same pipeline as Lessons 5.1–6.8.

## Per-lesson steps (Codex, on the laptop)

Local continuation 2026-11-22: all five handoffs claimed; worker running; 7.1 final, preview and two posting clips delivered and verified. Later approved jobs are held as `waiting_for_previous_video` until the preceding video passes delivery checks. The superseded 7.3 job beginning `2a68e56e782b` is excluded; the row below has the current job. L42–L47 are DONE with human pronunciation/phone review pending; 7.7 onward remain unfinished (7.7 job 846b52b42139 released 2026-11-23, Claude producing).

1. `narration_status <job>` → wait until completed. Copy the WAVs into the voiced chunk folder the plan expects (`plan.py` `SRC`, e.g. `public/audio/<slug>-voiced/chunks/l01.wav`) and verify hashes / sample counts.
2. Assemble the measured timeline exactly as for 6.8 (`scripts/comparison-editions/assemble_generic.py <slug>`, adapting `CHROOT` / `build/texts/<SRC>.json` from `narration-script.json`). This writes `src/videos/<slug>/timeline.json`, `public/audio/<slug>/narration.wav` and the SRT. Copy `public/presenter/presenter-poses-v2.png` to `public/presenter/<slug>/`.
3. Render a few stills at the busiest frames and look at them (Khmer shaping, presenter not over content, captions readable).
4. `pwsh -File scripts/video-method/export-lesson.ps1 -Lesson <slug> -Composition <Composition>` (resumable segments, single AAC mux, sync + effects QA, validation.json).
5. Review the encoded effects sheet. Write `DELIVERY.md` in the lesson folder listed below and set the LESSON-ORDER row to `DONE (voiced; pronunciation review pending)` with the delivery link. Add a line to `SESSION-MEMORY.md`.
6. `task_report` with runtime, frames, max sync offset and any issues. Only then start the next lesson's export.

If a narration job fails, fix the cause and retry with `narration_retry` (staged WAVs are reused). Flag any phrase spoken more than 1.5× the lesson's median characters per second as possibly skipped words.

## Notes

- Each lesson has `src/index-<slug>.ts` and `src/Root…tsx`; Video.tsx imports `./timeline.json`, which does not exist until step 2.
- Khmer decimals in narration are read as two-digit groups (0.52 = សូន្យចុចហាសិបពីរ) because digit-by-digit reading is ambiguous (ប្រាំពីរ = 7).
- 7.9 sources.md flags §7.9.2 wording for a print re-check.
- Appendix slugs use numeric lesson IDs because the narration worker only accepts `lesson-<n>-<n>-…`: Appendix A = 10, D = 13, E = 14 (hex-style). Composition IDs keep the letters (LessonA1…, LessonD1…, LessonE1…). Delete the two superseded folders `src/videos/lesson-a-1-what-is-pytorch`, `lesson-a-2-understanding-tensors` and their `src/index-lesson-a-*.ts` (each has MOVED.md).
- Appendix lessons use the shared helpers in `src/videos/appendix-kit/` (Boards.tsx, LogRegGraph.tsx, LRChart.tsx).
- The narration worker showed every job `queued` with 0 phrases staged during the cloud session (2026-11-22): start the VoxCPM2 worker first.

7.3 update: jobs beginning `2a68e56e782b` and `b25e2759f72d` are superseded. The current clarified narration job is `22f1a4f956f96283809666f7329ad954daff0ac0a02e916bfbc8a99ac51b655a`.

7.4 update: old8276e398 job is superseded. Current71aaaa8573c3 script corrects the num_workers=0 background-loading claim and adds device choices.

## Queue (book order — export strictly in this order)

| # | Lesson | Slug | Composition | Narration job | Lesson folder | Status |
|---|---|---|---|---|---|---|
| L42 | 7.1 Introduction to instruction fine-tuning | lesson-7-1-introduction-to-instruction-fine-tuning | Lesson71IntroductionToInstructionFineTuning | fdf21780746e698c48e52a855a3fd1212d7dea8136dd48fb57799221ff531be5 | lessons/L42-7.1-introduction-to-instruction-fine-tuning/ | DONE · voiced; pronunciation review pending |
| L43 | 7.2 Preparing the instruction dataset | lesson-7-2-preparing-the-instruction-dataset | Lesson72PreparingTheInstructionDataset | 44e4c582a44d9dc7a7021226a42bb5a10ab5319db96d209b0230228ee806ca2b | lessons/L43-7.2-preparing-the-instruction-dataset/ | DONE · voiced; pronunciation review pending |
| L44 | 7.3 Organizing data into training batches | lesson-7-3-organizing-data-into-training-batches | Lesson73OrganizingDataIntoTrainingBatches | 22f1a4f956f96283809666f7329ad954daff0ac0a02e916bfbc8a99ac51b655a | lessons/L44-7.3-organizing-data-into-training-batches/ | DONE · voiced; pronunciation review pending |
| L45 | 7.4 Creating instruction data loaders | lesson-7-4-creating-instruction-data-loaders | Lesson74CreatingInstructionDataLoaders | 71aaaa8573c39d8359916c21ee287feb0bd49f30a8fa5fa06d46756fdd18abe2 | lessons/L45-7.4-creating-instruction-data-loaders/ | DONE · voiced; pronunciation review pending |
| L46 | 7.5 Loading a pretrained LLM | lesson-7-5-loading-a-pretrained-llm | Lesson75LoadingAPretrainedLLM | fd0c436de8261cc6a5260d425d4f0e1997da76ae8b8dcbd6ffb47162c3fec2a7 | lessons/L46-7.5-loading-a-pretrained-llm/ | DONE · voiced; pronunciation review pending |
| L47 | 7.6 Fine-tuning on instruction data | lesson-7-6-fine-tuning-on-instruction-data | Lesson76FineTuningOnInstructionData | 94267ecd052e3435115aa113be65a89497139ddac21f915a89b73fa431ca823f | lessons/L47-7.6-fine-tuning-on-instruction-data/ | DONE · voiced; pronunciation review pending (141.87 s; old job 696cbff8 superseded) |
| L48 | 7.7 Extracting and saving responses | lesson-7-7-extracting-and-saving-responses | Lesson77ExtractingAndSavingResponses | 846b52b421397b9e4b06f9a234e5d47b194d9ad239b5fef26e7349e25ea53430 | lessons/L48-7.7-extracting-and-saving-responses/ | DONE · voiced; pronunciation review pending (135.60 s) |
| L49 | 7.8 Evaluating the fine-tuned LLM | lesson-7-8-evaluating-the-fine-tuned-llm | Lesson78EvaluatingTheFineTunedLLM | 298be3d7e62bc49e52f441c8a36bfe8f489561f77c408c8556301975c1633191 | lessons/L49-7.8-evaluating-the-fine-tuned-llm/ | DONE · voiced; pronunciation review pending (132.00 s) |
| L50 | 7.9 Conclusions | lesson-7-9-conclusions | Lesson79Conclusions | 3e21801a278b0eea188d52832e9b704bb382ff91a451aa09f2ebf1dfdb02c0b2 | lessons/L50-7.9-conclusions/ | DONE · voiced; pronunciation review pending (101.50 s) |
| L51 | A.1 What is PyTorch? | lesson-10-1-appendix-a-what-is-pytorch | LessonA1WhatIsPyTorch | 3d9cee1b6f2f61fe6d48122e88c55ee9575c6d756c14fad624db41632145ccdb | lessons/L51-A.1-appendix-a-what-is-pytorch/ | DONE · voiced; pronunciation review pending (107.53 s) |
| L52 | A.2 Understanding tensors | lesson-10-2-appendix-a-understanding-tensors | LessonA2UnderstandingTensors | 5ec409f87d8a2ee99c3ee7319b919a56ae4d79d4e300a9fb113e4388d2645f1e | lessons/L52-A.2-appendix-a-understanding-tensors/ | DONE · voiced; pronunciation review pending (113.50 s) |
| L53 | A.3 Computation graphs | lesson-10-3-appendix-a-computation-graphs | LessonA3ComputationGraphs | 6644b4a0d82e143ec736784c5af2c6a8872ce700ac6844bea4f5f94148ecca3e | lessons/L53-A.3-appendix-a-computation-graphs/ | DONE · voiced; pronunciation review pending (86.43 s) |
| L54 | A.4 Automatic differentiation | lesson-10-4-appendix-a-automatic-differentiation | LessonA4AutomaticDifferentiation | d99df8097ac78b0fb5b383bbc82fc04d24c554f5f0f304d897f788bc2e376e6e | lessons/L54-A.4-appendix-a-automatic-differentiation/ | DONE · voiced; pronunciation review pending (105.27 s) |
| L55 | A.5 Multilayer neural networks | lesson-10-5-appendix-a-multilayer-neural-networks | LessonA5MultilayerNeuralNetworks | 80bd7ac8240c67ad8d65c8c84f54fe46646a0eb28ef98436ca978ba172243397 | lessons/L55-A.5-appendix-a-multilayer-neural-networks/ | DONE · voiced; pronunciation review pending (108.67 s) |
| L56 | A.6 Efficient data loaders | lesson-10-6-appendix-a-efficient-data-loaders | LessonA6EfficientDataLoaders | 3dd4e1dc2a1ccc2a448d62abb05c1996eafe1dc46a1aa941cc59e546b35d4c2e | lessons/L56-A.6-appendix-a-efficient-data-loaders/ | DONE · voiced; pronunciation review pending (101.77 s) |
| L57 | A.7 A typical training loop | lesson-10-7-appendix-a-typical-training-loop | LessonA7TypicalTrainingLoop | 750afc97b58dda3acc9adffff527486f7d6dbc064c73b5bd0a86586ddd84b025 | lessons/L57-A.7-appendix-a-typical-training-loop/ | DONE · voiced; pronunciation review pending (106.90 s) |
| L58 | A.8 Saving and loading models | lesson-10-8-appendix-a-saving-and-loading-models | LessonA8SavingAndLoadingModels | b8f0884f1802b6501a1b931985a50fcd0c6af1f1bf92cc1ac27cbd8ca355d6cc | lessons/L58-A.8-appendix-a-saving-and-loading-models/ | DONE · voiced; pronunciation review pending (78.23 s) |
| L59 | A.9 Training with GPUs | lesson-10-9-appendix-a-training-with-gpus | LessonA9TrainingWithGPUs | edc423b517bb1460f46af81a9a910ac6f4e0de7c7ea68052e10d0524eab03f73 | lessons/L59-A.9-appendix-a-training-with-gpus/ | DONE · voiced; pronunciation review pending (183.47 s) |
| L60 | D.1 Learning rate warmup | lesson-13-1-appendix-d-learning-rate-warmup | LessonD1LearningRateWarmup | f1b4a719a633426ce2bf560d8a8b646e3c70269f7603b67ea350042d87f9f461 | lessons/L60-D.1-appendix-d-learning-rate-warmup/ | DONE · voiced; pronunciation review pending (136.23 s) |
| L61 | D.2 Cosine decay | lesson-13-2-appendix-d-cosine-decay | LessonD2CosineDecay | 57f58e3d1b873d9e905ac236ec06bd0846ae79a0f6781fb1f7264a6ba88e66e2 | lessons/L61-D.2-appendix-d-cosine-decay/ | DONE · voiced; pronunciation review pending (121.40 s) |
| L62 | D.3 Gradient clipping | lesson-13-3-appendix-d-gradient-clipping | LessonD3GradientClipping | 2f8b73967019f17aa06f850128431e0b41d40ac81aeb7a613b5597c93ba30499 | lessons/L62-D.3-appendix-d-gradient-clipping/ | DONE · voiced; pronunciation review pending (140.93 s) |
| L63 | D.4 The modified training function | lesson-13-4-appendix-d-modified-training-function | LessonD4ModifiedTrainingFunction | c2059fe16f7c3ebee796a8ccda46eb0e26e1eceb7d9fbba9afaefea22fd7b025 | lessons/L63-D.4-appendix-d-modified-training-function/ | DONE · voiced; pronunciation review pending (176.00 s) |
| L64 | E.1 Introduction to LoRA | lesson-14-1-appendix-e-introduction-to-lora | LessonE1IntroductionToLoRA | 750e5827c4b8fb4ae7bec4a965c68197b3f739421d36fc797e07b5ca86647c89 | lessons/L64-E.1-appendix-e-introduction-to-lora/ | DONE · voiced; pronunciation review pending (157.20 s) |
| L65 | E.2 Preparing the dataset | lesson-14-2-appendix-e-preparing-the-dataset | LessonE2PreparingTheDataset | c40a32a1e6429a8afd5e39b4454f0bf80a71880e9aba5ae7c6c0c00cf307aa3f | lessons/L65-E.2-appendix-e-preparing-the-dataset/ | SOURCE-READY · narration queued |
| L66 | E.3 Initializing the model | lesson-14-3-appendix-e-initializing-the-model | LessonE3InitializingTheModel | 7808a5ddb9c4aa0d182b640b45d73e19685592c6c69719963390b6ab2cf13882 | lessons/L66-E.3-appendix-e-initializing-the-model/ | SOURCE-READY · narration queued |
| L67 | E.4 Parameter-efficient fine-tuning with LoRA | lesson-14-4-appendix-e-fine-tuning-with-lora | LessonE4FineTuningWithLoRA | 31d2616e5d519dc3a3a982521cb7137f02e1730446e3987869eb23a610558045 | lessons/L67-E.4-appendix-e-fine-tuning-with-lora/ | SOURCE-READY · narration queued |
