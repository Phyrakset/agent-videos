# Lesson 4.5 — Connecting Attention and Linear Layers in a Transformer Block (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **108.67 s**, 1080 × 1920, 30 FPS, 3260 frames. Composition `Lesson45TransformerBlock`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-4-5-transformer-block/lesson-4-5-transformer-block-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-4-5-transformer-block/lesson-4-5-transformer-block-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-4-5-transformer-block/lesson-4-5-transformer-block.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-4-5-transformer-block/lesson-4-5-transformer-block-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-4-5-transformer-block/lesson-4-5-transformer-block-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-4-5-transformer-block/lesson-4-5-transformer-block-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-4-5-transformer-block/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 12 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-4-5-transformer-block/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of §4.5: the transformer block as GPT's core unit, repeated 12 times in GPT-2 124M; its components; the two sub-paths (LN → MHA → Dropout → + shortcut and LN → FF → Dropout → + shortcut); Pre-LayerNorm vs Post-LayerNorm; attention across tokens vs feed-forward per position; input/output shape (2, 4, 768); outputs as context vectors; and parameters per block (own arithmetic).
- Shapes and counts were recomputed with notebook-equivalent classes.

## QA performed on the encoded draft
- Final and preview decode to lesson-4-5-transformer-block-final.mp4: 108.67 s, lesson-4-5-transformer-block-preview.mp4: 108.67 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 33 encoded frames reviewed (start, peak and settled for 11 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 326 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 18.0 s for think, select, answer and reading time.
- Fixes after the still review: .

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 113–116 is from LESSON-ORDER.md (PDF unavailable).
- Three recollection-based statements marked re-check.
