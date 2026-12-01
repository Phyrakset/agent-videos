# Build a Large Language Model (From Scratch) · D.3 · Gradient Clipping

Full assigned section read: printed317–319 / PDF339–341, stopping before D.4. L2 length, threshold rescaling, worked matrix, backward/.grad, helper scans non-None gradients, flatten/max, and before/after are covered. Original approved seven narration phrases retained.

Exact arithmetic: sqrt(1+4+4+16)=5; G/5 has norm1. PyTorch adds epsilon so numerical norm may be just below1. Already-small gradients are unchanged. All parameter gradients share one norm, not independent per-value clipping. AdamW actual parameter updates also depend on optimizer state, LR and weight decay; gradient threshold alone does not bound update norm.

Print p319 gives largest positive component .0411→.0185. Current official notebook gives .0446→.0201 on MPS, matching narration ≈.045→.020. These are source-run outputs, not locally recomputed GPT training results, and are NOT the gradient norm or absolute maximum. Distinction is on screen.

Opened primary sources 2026-11-24:
- https://raw.githubusercontent.com/rasbt/LLMs-from-scratch/main/appendix-D/01_main-chapter-code/appendix-D.ipynb — D.3 and original code/output; cached build/d3-source/appendix-D.ipynb.
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.utils.clip_grad_norm_.html — total norm, in-place gradients, default norm2.
- https://docs.pytorch.org/docs/2.15/generated/torch.nn.utils.get_total_norm.html — concatenated-vector norm.
- https://docs.pytorch.org/docs/2.15/generated/torch.Tensor.backward.html — accumulation into .grad.

Three actual official documentation paragraph captures via Playwright, CSS reflow for readability, original source text. Source-only credits. No book excerpts. Human Khmer pronunciation and exact word timing remain unverified.

Visual identity: coral/charcoal dashes versus previous D.2 teal cosine. Hook is gradient length; central radius ruler shrinks an arrow to the threshold, followed by sequential matrix squares and scale fractions. Catalog effects: headline reveal, animated rescale, sequential matrix pop, focus reveal, countdown, simulated cursor selection/snap zoom, before/after bars, source media reveal, step reveal and recap checklist. Source readings 10–12 seconds; conceptual limits and workflow eight seconds. SFX on visible actions; bed-tech ducked under speech. Existing LiveCaption budget46, max2 lines, approximate speech-energy timing; inspect encoded pages and early/middle/late highlights.

Final measured QA:4228frames/140.93s, seven voice phrases with no relative speed flags. Existing caption progression paused across21 measured gaps;29 encoded caption samples inspected. Audio-only remix changed quiet paper cues to soft clicks; no picture rerender. Final25/25 cues detected; -18.52LUFS,-1.96dBTP,min speech/background16.9dB. Human pronunciation, exact word timing and phone playback pending.
