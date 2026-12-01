# Lesson 3.5 — Hiding Future Words with Causal Attention (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **133.70 s**, 1080 × 1920, 30 FPS, 4011 frames. Composition `Lesson35CausalAttention`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-3-5-causal-attention/lesson-3-5-causal-attention-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-5-causal-attention/lesson-3-5-causal-attention-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-5-causal-attention/lesson-3-5-causal-attention.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-5-causal-attention/lesson-3-5-causal-attention-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-5-causal-attention/lesson-3-5-causal-attention-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-5-causal-attention/lesson-3-5-causal-attention-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-3-5-causal-attention/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 18 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-3-5-causal-attention/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of 3.5.1–3.5.3: why causal/masked attention; the tril mask; masking after softmax and renormalizing (journey row 0.5517 / 0.4483); the no-leakage note; the efficient −∞ + softmax trick; dropout (purpose, placement after the weights, rate 0.5, scale 1/(1−p) = 2, real seed-123 patterns, lower 0.1–0.2 for GPT, OS variation); the CausalAttention class (batch (2, 6, 3) → (2, 6, 2), register_buffer, training-only dropout).
- All matrices were recomputed with PyTorch and match the notebook, including the dropout patterns on this platform.

## QA performed on the encoded draft
- Final and preview decode to lesson-3-5-causal-attention-final.mp4: 133.72 s, lesson-3-5-causal-attention-preview.mp4: 133.72 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 30 encoded frames reviewed (start, peak and settled for 10 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 402 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 18.6 s for think, select, answer and reading time.
- Fixes after the still review: Dropout-on-ones demo corrected to the real seed-123 pattern (it had reused the attention-weight pattern); Grid cells narrowed to 122 px to fit the panel.

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 74–81 is from LESSON-ORDER.md (PDF unavailable).
- Two recollection-based statements marked re-check.
