# Lesson 4.4 — Adding Shortcut Connections (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **115.00 s**, 1080 × 1920, 30 FPS, 3450 frames. Composition `Lesson44ShortcutConnections`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-4-4-shortcut-connections/lesson-4-4-shortcut-connections-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-4-4-shortcut-connections/lesson-4-4-shortcut-connections-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-4-4-shortcut-connections/lesson-4-4-shortcut-connections.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-4-4-shortcut-connections/lesson-4-4-shortcut-connections-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-4-4-shortcut-connections/lesson-4-4-shortcut-connections-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-4-4-shortcut-connections/lesson-4-4-shortcut-connections-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-4-4-shortcut-connections/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 13 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-4-4-shortcut-connections/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of §4.4: the vanishing-gradient problem; shortcut/skip/residual connections adding a layer's input to its output; the origin in residual networks (computer vision); ExampleDeepNeuralNetwork with five Linear+GELU layers sized [3, 3, 3, 3, 3, 1]; input [1, 0, −1], target 0, MSELoss and backward; mean absolute weight gradients with and without shortcuts; the shape check (the last 3→1 layer gets no shortcut); and the preview of use in the transformer block.
- All gradient values were recomputed and match the notebook.

## QA performed on the encoded draft
- Final and preview decode to lesson-4-4-shortcut-connections-final.mp4: 115.01 s, lesson-4-4-shortcut-connections-preview.mp4: 115.01 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 33 encoded frames reviewed (start, peak and settled for 11 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 345 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 17.0 s for think, select, answer and reading time.
- Fixes after the still review: .

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 109–112 is from LESSON-ORDER.md (PDF unavailable).
- One recollection-based statement marked re-check.
