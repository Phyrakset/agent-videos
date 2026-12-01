# Lesson 2.2 — Tokenizing Text (Comparison Edition)

Rendered at **115.53 s**, 1080 × 1920, 30 FPS, 3466 frames. Composition `Lesson22TokenizingTextComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text-comparison/lesson-2-2-tokenizing-text-comparison-final.mp4) · [Preview MP4](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text-comparison/lesson-2-2-tokenizing-text-comparison-preview.mp4) · [Captions](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text-comparison/lesson-2-2-tokenizing-text-comparison.srt) · [Voice-only WAV](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text-comparison/narration.wav) · [Timeline](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text-comparison/lesson-2-2-tokenizing-text-comparison-timeline.json) · [Encoded effects review](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text-comparison/lesson-2-2-tokenizing-text-comparison-encoded-effects-review.jpg) · [Validation](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text-comparison/lesson-2-2-tokenizing-text-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-2-2-tokenizing-text](../../../../khmer-stats-video/out/lesson-2-2-tokenizing-text/lesson-2-2-tokenizing-text-final.mp4) (93.20 s).

## What improved
- Full §2.2 coverage: sample text, whitespace split, punctuation split, extra symbols, case, whitespace trade-off.
- 20,479 characters and 4,690 Tokens recomputed from the author's the-verdict.txt with the book's regex rule.
- Viewer predicts the Token count before the reveal; comma quiz answered.
- Runtime 115.53 s vs 93.20 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 20 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-2-2-tokenizing-text/chunks/`, SHA-256 in the timeline), no time-stretching, plus 8 tracked silent holds (24.6 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- the-verdict.txt has 20,479 characters (h01)
- Whole story → 4,690 Tokens without whitespace (h04)
- Regex symbol list ?"'--!;:() on the rail
- Quiz answer (h07)

## QA performed
- Final and preview decode to 3466 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p11 53.43 s, p20 94.27 s: max offset 0.00 ms, min correlation 0.9996.
- Preview stills reviewed before render; 30 encoded frames reviewed (start, peak, settled of 10 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Presenter rendered with awaited Img; presenter check found no missing frames.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- “Hello, Dara.” is a classroom example, not from the book (labelled by context).
