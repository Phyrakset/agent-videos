# Lesson 4.3 — Implementing a Feed Forward Network with GELU Activations (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **119.30 s**, 1080 × 1920, 30 FPS, 3579 frames. Composition `Lesson43FeedForwardGELU`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-4-3-feed-forward-gelu/lesson-4-3-feed-forward-gelu-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-4-3-feed-forward-gelu/lesson-4-3-feed-forward-gelu-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-4-3-feed-forward-gelu/lesson-4-3-feed-forward-gelu.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-4-3-feed-forward-gelu/lesson-4-3-feed-forward-gelu-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-4-3-feed-forward-gelu/lesson-4-3-feed-forward-gelu-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-4-3-feed-forward-gelu/lesson-4-3-feed-forward-gelu-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-4-3-feed-forward-gelu/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 15 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-4-3-feed-forward-gelu/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of §4.3: why activations; ReLU vs GELU; exact GELU x·Φ(x) and the tanh approximation used to train GPT-2; the curve comparison (smooth, small negative outputs, non-zero gradient for negatives); the FeedForward module Linear(768→3,072) → GELU → Linear(3,072→768); input and output shape (2, 3, 768); why expand (a richer representation space); same shape in and out makes stacking easy; and the parameter count.
- All values were recomputed with the notebook GELU class.

## QA performed on the encoded draft
- Final and preview decode to lesson-4-3-feed-forward-gelu-final.mp4: 119.32 s, lesson-4-3-feed-forward-gelu-preview.mp4: 119.32 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 36 encoded frames reviewed (start, peak and settled for 12 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 358 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 17.8 s for think, select, answer and reading time.
- Fixes after the still review: .

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 105–108 is from LESSON-ORDER.md (PDF unavailable).
- Three recollection-based statements marked re-check.
