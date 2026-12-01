# Build a Large Language Model (From Scratch) · E.1 · Introduction to LoRA

Full assigned section and appendix introduction read: printed322–324 / PDF344–346, ending immediately before E.2. All eight original approved narration lines retained. Covers task adaptation, rank as a low-dimensional subspace, full W+ΔW versus LoRA W+AB, linear-layer scope, distributive law, separate frozen base, task/customer-specific adapter storage, and applicability to spam and instruction fine-tuning. Existing finished video-13 composition preserved; this new ordered lesson uses the current live-caption standard.

Independent calculated example:768×768=589824; each small matrix768×16=12288; sum24576; ratio24;4.1667% of full matrix. Rank(AB)≤16, not necessarily exactly16. Row-vector book convention A(768,16),B(16,768); paper uses another orientation. Diagram dimensions are schematic. Full-fine-tuning base reference is not labelled frozen; LoRA W is frozen. LoRA adds trainable matrices, rather than selecting a few entries of W to update.24× applies only to trainable matrix parameters in this illustrative layer, excluding bias; base weights, activations and other model costs remain. No24× total memory/time claim. Scaling is deferred toE.4 as in the book schematic.

Opened primary sources2026-11-24:
- Book PDF printed322–324 / PDF344–346, including storage continuation on324.
- https://arxiv.org/abs/2106.09685 — Hu et al.,2021, frozen base plus trainable rank decomposition.
- https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/appendix-E/01_main-chapter-code/appendix-E.ipynb — E.1; cached build/e1-source/appendix-E.ipynb.
- https://github.com/microsoft/LoRA — original authors' implementation, frozen original weights.
- https://huggingface.co/docs/peft/main/en/conceptual_guides/lora — rank and target layers; scaling and optional merge distinguished from separate-adapter use.
- https://huggingface.co/docs/peft/main/en/developer_guides/checkpoint — adapter state dict excludes base weights. Captured first sentence only, omitting the unrelated IA3 size example.

Three real official source excerpts via Playwright, unchanged wording, CSS reflow and padding, source-only credits. No paper or copyrighted book figure copied. Human pronunciation and exact spoken-word alignment remain pending.

Visual identity: magenta/plum rings versus D.4 indigo hex/code. Central effect factorizes a large ΔW square into narrow A and B, then illustrates parallel frozen/trainable paths. Catalog effects: headline reveal, sequential term reveal, matrix/shape comparison, factorization crossfade, step cards, source media reveal, prediction countdown, simulated cursor selection/snap zoom, parameter bars and counters, distributive paired-card reveal, checklist.3.4s think+1.4s selection. Saved presenter, VoxCPM2, existing LiveCaption budget46 and two-line pages. SFX aligned to measured visible actions, ducked bed-tech. Final encoded layout/word pages and audio sync require QA.
