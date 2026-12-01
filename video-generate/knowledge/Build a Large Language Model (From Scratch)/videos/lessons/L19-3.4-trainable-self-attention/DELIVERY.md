# Lesson 3.4 — Implementing Self-Attention with Trainable Weights (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **166.33 s**, 1080 × 1920, 30 FPS, 4990 frames. Composition `Lesson34TrainableSelfAttention`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention/lesson-3-4-trainable-self-attention-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention/lesson-3-4-trainable-self-attention-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention/lesson-3-4-trainable-self-attention.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention/lesson-3-4-trainable-self-attention-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention/lesson-3-4-trainable-self-attention-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention/lesson-3-4-trainable-self-attention-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-3-4-trainable-self-attention/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 21 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-3-4-trainable-self-attention/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of 3.4.1 and 3.4.2: scaled dot-product attention as used in GPT; W_q, W_k, W_v projections; d_in 3 → d_out 2; requires_grad; the Q/K/V naming from information retrieval; scores q·k (ω22 = 1.8524); scaling by √d_k and why; context vector from values; weight parameters vs attention weights; SelfAttention_v1; v2 with nn.Linear (bias off, better initialization); why v1 and v2 differ.
- All matrices, scores, weights, z2 and both class outputs were recomputed and match the author's notebook.

## QA performed on the encoded draft
- Final and preview decode to lesson-3-4-trainable-self-attention-final.mp4: 166.34 s, lesson-3-4-trainable-self-attention-preview.mp4: 166.34 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 33 encoded frames reviewed (start, peak and settled for 11 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 499 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 18.6 s for think, select, answer and reading time.
- Fixes after the still review: Query slip moved above the drawer rows (z-order); Value bars given explicit widths (they had all rendered full width); Code font raised to 22 px.

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 64–73 is from LESSON-ORDER.md (PDF unavailable).
- Three recollection-based statements marked re-check.
