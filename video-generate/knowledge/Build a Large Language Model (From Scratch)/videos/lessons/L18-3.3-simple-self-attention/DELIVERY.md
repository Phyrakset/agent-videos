# Lesson 3.3 — Attending to Different Parts of the Input with Self-Attention (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **160.80 s**, 1080 × 1920, 30 FPS, 4824 frames. Composition `Lesson33SimpleSelfAttention`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-3-3-simple-self-attention/lesson-3-3-simple-self-attention-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-3-simple-self-attention/lesson-3-3-simple-self-attention-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-3-simple-self-attention/lesson-3-3-simple-self-attention.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-3-simple-self-attention/lesson-3-3-simple-self-attention-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-3-simple-self-attention/lesson-3-3-simple-self-attention-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-3-simple-self-attention/lesson-3-3-simple-self-attention-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-3-3-simple-self-attention/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 22 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-3-3-simple-self-attention/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of 3.3.1 and 3.3.2: the meaning of “self”, the simplified mechanism without trainable weights (illustration only), the inputs, context vectors as weighted sums, step 1 dot-product scores (0.9544 worked by hand), step 2 normalization (simple sum vs softmax, and why torch.softmax), step 3 z2, and the matrix generalization (6 × 6 scores, row-wise softmax, all context vectors, row 2 = z2).
- Every value was recomputed with PyTorch and matches the notebook outputs.

## QA performed on the encoded draft
- Final and preview decode to lesson-3-3-simple-self-attention-final.mp4: 160.81 s, lesson-3-3-simple-self-attention-preview.mp4: 160.81 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 33 encoded frames reviewed (start, peak and settled for 11 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 483 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 18.2 s for think, select, answer and reading time.
- Fixes after the still review: Fader value and label fonts raised from 20/21 px to 22/23 px for mobile readability.

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 55–63 is from LESSON-ORDER.md (PDF unavailable).
- Two recollection-based statements marked re-check.
