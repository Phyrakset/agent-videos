# Lesson 1.5 — How Much Text Did GPT-3 Read? (Comparison Edition)

Rendered at **132.30 s**, 1080 × 1920, 30 FPS, 3969 frames. Composition `Lesson15GPT3TrainingDataComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data-comparison/lesson-1-5-gpt-3-training-data-comparison-final.mp4) · [Preview MP4](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data-comparison/lesson-1-5-gpt-3-training-data-comparison-preview.mp4) · [Captions](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data-comparison/lesson-1-5-gpt-3-training-data-comparison.srt) · [Voice-only WAV](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data-comparison/narration.wav) · [Timeline](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data-comparison/lesson-1-5-gpt-3-training-data-comparison-timeline.json) · [Encoded effects review](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data-comparison/lesson-1-5-gpt-3-training-data-comparison-encoded-effects-review.jpg) · [Validation](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data-comparison/lesson-1-5-gpt-3-training-data-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-1-5-gpt-3-training-data](../../../../khmer-stats-video/out/lesson-1-5-gpt-3-training-data/lesson-1-5-gpt-3-training-data-final.mp4) (109.13 s).

## What improved
- Viewer computes 410 + 19 + 12 + 55 + 3 = 499 before the reveal.
- Token example is real GPT-2 BPE output (6 Tokens), not an illustration.
- Mixture weights 60/22/8/8/3 explained as rounded (sum 101%), so no misleading 100% chart.
- Closing quiz answered and all four numbers disambiguated; 132.30 s vs 109.13 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 25 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-1-5-gpt-3-training-data/chunks/`, SHA-256 in the timeline), no time-stretching, plus 8 tracked silent holds (25.2 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Approximate mixture weights 60/22/8/8/3% and why they sum to 101% (h03)
- Estimated GPT-3 pretraining cost about $4.6 million in cloud credits (h04)
- Sum quiz and final quiz explanations (h01–h02, h07)

## QA performed
- Final and preview decode to 3969 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p13 58.13 s, p25 113.27 s: max offset 0.00 ms, min correlation 0.9994.
- Preview stills reviewed before render; 33 encoded frames reviewed (start, peak, settled of 11 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Warning glyph removed (font coverage).

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- The $4.6 million cost estimate is from recollection of §1.5 and was not re-read.
