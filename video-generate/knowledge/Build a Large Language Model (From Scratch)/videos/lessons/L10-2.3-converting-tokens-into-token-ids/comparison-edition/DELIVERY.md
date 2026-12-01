# Lesson 2.3 — Converting Tokens into Token IDs (Comparison Edition)

Rendered at **93.33 s**, 1080 × 1920, 30 FPS, 2800 frames. Composition `Lesson23HowTokensGetTheirIDsComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids-comparison/lesson-2-3-how-tokens-get-their-ids-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids-comparison/lesson-2-3-how-tokens-get-their-ids-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids-comparison/lesson-2-3-how-tokens-get-their-ids-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids-comparison/lesson-2-3-how-tokens-get-their-ids-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids-comparison/lesson-2-3-how-tokens-get-their-ids-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids-comparison/lesson-2-3-how-tokens-get-their-ids-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-2-3-how-tokens-get-their-ids](../../../../../khmer-stats-video/out/lesson-2-3-how-tokens-get-their-ids/lesson-2-3-how-tokens-get-their-ids-final.mp4) (65.07 s).

## What improved
- Full §2.3 coverage including the book's SimpleTokenizerV1 example (21 IDs, recomputed).
- Vocabulary size 1,130 recomputed from the author's the-verdict.txt.
- Viewer predicts the IDs before the reveal; quiz (ID 2 → Dara) answered.
- Runtime 93.33 s vs 65.07 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 17 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-2-3-how-tokens-get-their-ids/chunks/`, SHA-256 in the timeline), no time-stretching, plus 9 tracked silent holds (30.6 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Verdict vocabulary 1,130 Tokens starting ('!', 0), ('"', 1), ("'", 2) (h01)
- Book sentence “It's the last he painted, you know,” Mrs. Gisburn said with pardonable pride. → [1, 56, 2, 850, 988, 602, 533, 746, 5, 1126, 596, 5, 1, 67, 7, 38, 851, 1108, 754, 793, 7] (h09)
- “Hello, do you like tea?” fails with KeyError on the Verdict vocabulary (h04)
- Quiz answer (h07)

## QA performed
- Final and preview decode to 2800 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p09 43.6 s, p17 74.77 s: max offset 0.00 ms, min correlation 0.9997.
- Preview stills reviewed before render; 30 encoded frames reviewed (start, peak, settled of 10 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Added the book's SimpleTokenizerV1 example (re-render) for full-section coverage.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- “Hello, Dara.” lockers are a classroom illustration, not GPT vocabulary IDs.
