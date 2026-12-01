# Build a Large Language Model (From Scratch) · A.9 · Fact check

Book read: printed pp. 279–288 / PDF 301–310, 2026-11-23. Complete extracted pages are in build/a9-source/. Figure page PDF 305 visually inspected.

Opened primary sources (2026-11-23):
- https://docs.pytorch.org/docs/2.15/generated/torch.Tensor.to.html
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.parallel.DistributedDataParallel.html
- https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/appendix-A/01_main-chapter-code/DDP-script.py

Coverage map:
- A.9.1 pp.279–280: available CUDA, .to, GPU IDs, vector addition and CPU/GPU mismatch: l01–l04, r01–r02. Apple Silicon note p.282: r03. Addition recomputed [1+4,2+5,3+6]=[5,7,9]. Same-device error is scoped visually to vector addition, not every possible PyTorch operator/scalar exception.
- A.9.2 p.281: device, model transfer, batch transfer: l05. Three conceptual changes; the formatted code occupies more than three lines. Printed loss log: r05; 3 epochs × 2 batches = 6 updates. Rounded 0.00 is not exact zero. No new GPU experiment claimed.
- Transfer overhead and Exercise A.4 p.281–282: r04. Small workloads may not speed up; compare matrix multiplication sizes using %timeit. No invented crossover or benchmark result.
- A.9.3 pp.282–284: model replicas, distinct minibatches, independent forward/backward, synchronized averaged gradients: l06, r06–r07. Two real book figures, A.12/A.13, each six seconds with citations. Four-GPU diagram is explicitly illustrative.
- Ideal scaling with communication overhead, multi-GPU optional p.284: r08. Idealized time fractions independently computed 1/2 and 1/8; not measured guarantees.
- Standalone script, mp.spawn, rank, world_size, address/port, NCCL, device selection and cleanup pp.284–286: l07, r09. Windows Gloo branch is from the opened current repository.
- DistributedSampler, shuffle=False, pin_memory, drop_last pp.285–286: r10. set_epoch is labeled current-repository guidance, not a claim it appears in print. Default sampler may pad indices when necessary; the diagram communicates the intended partitioning, not a guarantee of globally unique samples for all configurations.
- CUDA_VISIBLE_DEVICES examples 0 and 0,2 p.286: r11. Physical selection vs logical rank separated in the reading card.
- One/two GPU output, toy train/test accuracy 1.0 and duplicated prints p.287: r12. 5/5=1 and 2/2=1; not a generalization guarantee. if rank==0 suppresses repeated process output. Current script's small-data >2-GPU limitation is identified as repository guidance.
- Fabric alternative p.288: r13. Recap and transition to Appendix D: l08. Appendix A summary concepts have already been covered in completed A.1–A.8.

Original approved eight-phrase narration retained; expanded source coverage is delivered as timed reading holds. Opening speed statement is qualified by the transfer-overhead card. No voice time-stretching. Human pronunciation review pending.
