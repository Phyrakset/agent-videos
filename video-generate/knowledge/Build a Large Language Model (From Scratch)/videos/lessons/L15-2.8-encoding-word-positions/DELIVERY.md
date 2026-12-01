# Lesson 2.8 — Encoding Word Positions (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **205.80 s**, 1080 × 1920, 30 FPS, 6174 frames. Composition `Lesson28EncodingWordPositions`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-2-8-encoding-word-positions/lesson-2-8-encoding-word-positions-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-2-8-encoding-word-positions/lesson-2-8-encoding-word-positions-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-2-8-encoding-word-positions/lesson-2-8-encoding-word-positions.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-2-8-encoding-word-positions/lesson-2-8-encoding-word-positions-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-2-8-encoding-word-positions/lesson-2-8-encoding-word-positions-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-2-8-encoding-word-positions/lesson-2-8-encoding-word-positions-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-2-8-encoding-word-positions/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 27 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-2-8-encoding-word-positions/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of §2.8: order-blind lookup, why Self-Attention needs position, Absolute vs Relative (definitions, generalization to unseen lengths, a shared goal, and that the choice depends on the application), GPT's learned absolute embeddings vs the original Transformer's fixed encodings, the book's code shapes, and the Figure 2.19 pipeline.
- Real numbers recomputed with the author's code: the first batch's Token IDs (8 × 4), and the shapes (8, 4, 256), (4, 256) and (8, 4, 256).
- Two hands-on moments, each with think time, a simulated selection and an explained answer.
- Two-column Absolute vs Relative contrast board (6 s reading hold).

## QA performed on the encoded draft
- Final and preview decode to lesson-2-8-encoding-word-positions-final.mp4: 205.80 s, lesson-2-8-encoding-word-positions-preview.mp4: 205.80 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 36 encoded frames reviewed (start, peak and settled for 12 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 618 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 28.8 s for think, select, answer and reading time.
- Fixes after the still review: none needed after the still review (Khmer shaping, card placement and z-order checked at 23 offsets).

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 43–49 is from LESSON-ORDER.md (PDF unavailable).
- Six recollection-based statements marked re-check in FACT-CHECK.md.
