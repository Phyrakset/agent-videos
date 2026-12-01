# Build a Large Language Model (From Scratch) · D.4 · The Modified Training Function

Full assigned printed319–321 / PDF341–343 read before preparation. Original approved seven narration phrases unchanged. Book coverage: function arguments and four return lists; peak LR from optimizer; total steps; warmup increment; zero_grad/global_step; warmup/cosine; all optimizer groups and track_lrs; loss/backward/clip/step; token count; periodic train/validation evaluation; epoch sample generation; demo configuration and logs; overfitting; recommendation to compare a larger dataset with train_model_simple.

Current official notebook corrections are explicitly taught: global_step>=warmup_steps clips at index27 instead of printed> beginning28. Explicit AdamW(lr=peak_lr), peak .001; printed variable5e-4 was not passed. Narration agrees with corrected notebook. Initial=min=1e-5,15epochs,27warmup,135steps. First six bars are source notebook train losses10.969,9.337,7.823,6.343,6.083,5.677. Source final notebook iter130 train1.312/val6.158 (gap4.846); print .041/6.915 (gap6.874). Different runs are not merged. No fresh GPT training or guaranteed improvement claimed. Larger-data comparison is an invitation, not a reported benchmark. Laptop runtime from print is not promised for this machine.

Opened primary sources 2026-11-24:
- Book PDF pp319–321, PDF341–343.
- https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/appendix-D/01_main-chapter-code/appendix-D.ipynb — current code, corrections, source output and interpretation, cached build/d4-source/appendix-D.ipynb.
- https://docs.pytorch.org/docs/2.15/generated/torch.optim.AdamW.html — lr parameter and optimizer algorithm.
- https://docs.pytorch.org/docs/2.15/generated/torch.optim.Optimizer.zero_grad.html — reset old gradients.
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.utils.clip_grad_norm_.html — modifies combined parameter gradients in place.
- https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/LICENSE.txt — excludes related images, so extracted plots kept reference-only and not included as Apache-licensed media.

Three real official documentation excerpts captured via Playwright with unchanged wording, CSS reflow for readability. Source-only credits; provenance retained. Voice timing and human pronunciation remain separate checks.

Visual identity: indigo/amber hex motif, branching LR code and pipeline rather than D.3 coral radius/matrix. Catalog effects: headline reveal, sequential code reveal, line focus highlight, step cards, media reveal, loss bars with numeric ticker, prediction countdown, simulated cursor choice/snap zoom, paired answer cards and recap checklist. 3.4s think+1.4s selection. Eight reading holds preserve all source coverage; measured narration determines length. SFX tied to visible actions; ducked bed-tech. Existing LiveCaption explicit budget46, max2 lines; encoded pages, page changes and early/middle/late highlights require review. No old completed composition changed.

Measured production QA:5280frames/176s,7 authorized phrases, no relative speed flags;30 measured speech gaps preserve caption progression;34 encoded caption samples and51 effect frames inspected. Three real official docs images inspected. Two redundant quiet setup sounds removed via audio-only remix (picture streams preserved); final36/36 cues detected, -18.51LUFS,-1.95dBTP,min speech/background16.7dB. Human pronunciation, exact word timing and phone playback pending.
