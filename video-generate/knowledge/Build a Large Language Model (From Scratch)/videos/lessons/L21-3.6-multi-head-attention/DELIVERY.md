# Lesson 3.6 — Extending Single-Head Attention to Multi-Head Attention (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **148.10 s**, 1080 × 1920, 30 FPS, 4443 frames. Composition `Lesson36MultiHeadAttention`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention/lesson-3-6-multi-head-attention-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention/lesson-3-6-multi-head-attention-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention/lesson-3-6-multi-head-attention.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention/lesson-3-6-multi-head-attention-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention/lesson-3-6-multi-head-attention-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention/lesson-3-6-multi-head-attention-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-3-6-multi-head-attention/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 17 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-3-6-multi-head-attention/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of 3.6.1–3.6.2: single-head vs multi-head; stacking CausalAttention heads with their own weights; the parallel learned projections idea; the wrapper's concatenated (2, 6, 4) output (head 1 = earlier CausalAttention); sequential heads; MultiHeadAttention with weight splits (head_dim, view, transpose(1, 2), batched queries @ keys.transpose(2, 3), recombining, out_proj); d_out as the total output (2, 6, 2); out_proj optional and torch.nn.MultiheadAttention; GPT-2 small 12 heads × 64 = 768 and largest 25 × 64 = 1600; a 768-dim 12-head MHA has 2,360,064 parameters.
- All tensors were recomputed and match the notebook.

## QA performed on the encoded draft
- Final and preview decode to lesson-3-6-multi-head-attention-final.mp4: 148.12 s, lesson-3-6-multi-head-attention-preview.mp4: 148.12 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 33 encoded frames reviewed (start, peak and settled for 11 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 445 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 18.2 s for think, select, answer and reading time.
- Fixes after the still review: none needed after the still review (22 offsets).

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 82–91 is from LESSON-ORDER.md (PDF unavailable).
- The parameter count is my own calculation (exercise-style), labelled as computed.
