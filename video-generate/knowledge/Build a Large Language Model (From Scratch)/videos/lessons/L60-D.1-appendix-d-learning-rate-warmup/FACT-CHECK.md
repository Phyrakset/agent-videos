# Build a Large Language Model (From Scratch) · D.1 · Fact check
Book read: printed pp.313–316 / PDF335–338. D.1 starts p.314, continues through Fig.D.1 and the transition on p.316. Text extracted to build/d1-source and Fig.D.1 page visually reviewed.

Primary sources opened 2026-11-23:
- https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/appendix-D/01_main-chapter-code/appendix-D.ipynb
- https://docs.pytorch.org/docs/2.15/generated/torch.optim.lr_scheduler.LinearLR.html
- https://huggingface.co/docs/transformers/main_classes/optimizer_schedules#get_constant_schedule_with_warmup

Coverage:
- Appendix introduction and setup pp.313–314: three techniques, Chapter 5 GPT_CONFIG_124M context256, The Verdict, batch2, 90/10 split: l01/l03/r02. Not a new training run.
- D.1 purpose p.314: small initial updates can reduce instability, not a stability guarantee: l02. HF real definition r01 is an API comparison; it starts at zero whereas the book example starts at0.0001.
- Parameters p.315:15epochs, initial0.0001, peak0.01: l03. Book guidance0.1–20%, illustrative choice20%, not a universal optimum: l04.
- Count p.315 and current notebook: int(.2*total)=27; with15epochs, train_loader has9batches and total135. Independently computed9*15=135, .2*135=27: l05/h01/h02/l06.
- Erratum: printed leftover warmup_steps20 is overwritten by the computed27; notebook explicitly identifies it. Figure caption and p.316 prose also retain20. r04 clearly identifies caption20 as leftover and uses computed27. The figure is a short six-second cited excerpt, not presented as a new benchmark.
- Increment(.01-.0001)/27=.0003666666667: l07/r05. Exact arithmetic saved in calculations.json. The display uses approximation sign.
- Loop p.315: global_step starts-1 then increments to0; optimizer is AdamW(weight_decay0.1), assign LR to every parameter group and record in track_lrs; loss/weight updates omitted: r05/r06. Index0 uses.0001; index26=.0096333333; index27 firstpeak.01 (28thbatch). Samples0..134 give135steps. Local chart axis corrected to0..134 without editing shared chart.
- Plot and transition p.316: ramp then plateau for D.1, D.2 will add cosine decay: l07/l08. PyTorch LinearLR r03 is a separately labeled API illustration, not a claim that the book calls this API.

Approved eight narration lines retained. No numerical benchmark, speed claim, or new training accuracy reported. Human Khmer pronunciation listening pending.

Short print evidence: p.314 “gradually increasing the learning rate”; p.315 “This prints 27”; p.315 “for param_group in optimizer.param_groups”; p.315 “omitted here for simplicity”. The source code and arithmetic resolve the leftover20 wording.
