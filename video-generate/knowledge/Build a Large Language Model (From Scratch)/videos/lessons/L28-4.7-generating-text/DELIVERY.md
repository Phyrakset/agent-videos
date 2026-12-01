# Lesson 4.7 — Generating Text (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **103.00 s**, 1080 × 1920, 30 FPS, 3090 frames. Composition `Lesson47GeneratingText`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-4-7-generating-text/lesson-4-7-generating-text-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-4-7-generating-text/lesson-4-7-generating-text-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-4-7-generating-text/lesson-4-7-generating-text.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-4-7-generating-text/lesson-4-7-generating-text-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-4-7-generating-text/lesson-4-7-generating-text-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-4-7-generating-text/lesson-4-7-generating-text-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-4-7-generating-text/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 13 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-4-7-generating-text/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of §4.7: one-token-at-a-time generation; logits shape and taking the last position; softmax → argmax (greedy decoding); softmax being monotonic so argmax(logits) gives the same token; generate_text_simple with context cropping; encoding "Hello, I am" → [15496, 11, 314, 716]; model.eval() to disable dropout; 6 new tokens → 10 IDs; the decoded gibberish; and why (untrained weights, near-uniform probabilities). Chapter 5 preview.
- Output token IDs and text were recomputed and match the notebook exactly.

## QA performed on the encoded draft
- Final and preview decode to lesson-4-7-generating-text-final.mp4: 103.02 s, lesson-4-7-generating-text-preview.mp4: 103.02 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 33 encoded frames reviewed (start, peak and settled for 11 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 309 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 13.0 s for think, select, answer and reading time.
- Fixes after the still review: .

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 122–127 is from LESSON-ORDER.md (PDF unavailable).
- The step-scene bars are illustrative (labelled).
- One recollection-based statement marked re-check.
