# Build a Large Language Model (From Scratch) · D.2 · Fact check
Source reread: printed316–317 / PDF338–339, through Fig.D.2 before D.3. Master lesson list understated the end page. Fig.D.2 visually reviewed. Captures and arithmetic checked2026-11-24.
Primary sources opened:
- https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/appendix-D/01_main-chapter-code/appendix-D.ipynb
- https://huggingface.co/docs/transformers/main_classes/optimizer_schedules#get_cosine_schedule_with_warmup
- https://docs.pytorch.org/docs/2.15/generated/torch.optim.lr_scheduler.CosineAnnealingLR.html
- https://arxiv.org/html/2402.00838v1 (OLMo §3.2)

Coverage and corrections:
- p.316 half-cosine after warmup, smaller later updates aim to reduce overshooting risk: l01/l02. Not guaranteed improved weights or monotonically falling loss; heading qualifies the narration.
- pp.316–317 formula, warmup branch preserved, decay progress, positive floor min_lr=.1*initial_lr: l03/r04. Equations and cards replace programming blocks. Formula assigned to every optimizer group and recorded for plotting: r04.
- Reuse D.1 values W27,T135,initial.0001,peak.01,min.00001. Printed20-step prose/caption retains the known leftover; r01 explicitly qualifies it. Book figure excerpt six seconds with source citation.
- Exact midpoint index81: progress(81-27)/(135-27)=.5; cos(pi/2)=0; LR=.005005 ≈.005: l04/h01/h02/l05/r05. Recomputed independently in calculations.json.
- Last sampled index134: progress107/108, LR≈.0000121131, above min.00001. Index135 would be the mathematical endpoint but is outside135 samples0..134. Local chart labels0..134; recap says toward min_lr: r05.
- HF API definition is a separately labeled zero-start/zero-end example, unlike the book nonzero initial/floor. PyTorch docs confirm cosine formula without mandatory restarts; not a new API implementation claim.
- Notebook D.2 adds cosine-vs-linear discussion: often preferred for smooth transitions, not universally better. l06 preserves approved source narration; r03 qualifies no universal winner. OLMo2024 §3.2 verifies linear decay after warmup to a tenth of peak with different hyperparameters. Overlay is a same-endpoint illustration, not actual OLMo settings or a new experiment.
- No training benchmark, accuracy or convergence guarantee claimed. Original seven approved Khmer narration phrases retained. Reading holds complete coverage.
Short print evidence: p.316 “half-cosine cycle”; p.316 “risk of overshooting”; p.317 “plot the learning rate”.
