# Lesson 2.6 — Data Sampling with a Sliding Window (Comparison Edition)

Rendered at **110.23 s**, 1080 × 1920, 30 FPS, 3307 frames. Composition `Lesson26SlidingWindowComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-comparison/lesson-2-6-sliding-window-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-comparison/lesson-2-6-sliding-window-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-comparison/lesson-2-6-sliding-window-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-comparison/lesson-2-6-sliding-window-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-comparison/lesson-2-6-sliding-window-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-comparison/lesson-2-6-sliding-window-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-2-6-sliding-window-training-examples](../../../../../khmer-stats-video/out/lesson-2-6-sliding-window-training-examples/lesson-2-6-sliding-window-training-examples-final.mp4) (81.97 s).

## What improved
- Viewer traces the Stride-2 window before the reveal; overlap 13 · 14 highlighted.
- Book example recomputed with GPT-2 BPE: 5,145 Tokens; x/y pair and “and → established → himself → in → a”.
- Book Data Loader batch (batch 8, max_length 4, stride 4) shown with all 32 Input IDs.
- Runtime 110.23 s vs 81.97 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 18 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-2-6-sliding-window-training-examples/chunks/`, SHA-256 in the timeline), no time-stretching, plus 8 tracked silent holds (30.6 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- the-verdict.txt = 5,145 Tokens; x [290, 4920, 2241, 287], y [4920, 2241, 287, 257] and the four next-word pairs (h01)
- Book batch Inputs shape (8, 4) starting [40, 367, 2885, 1464], [1807, 3619, 402, 271] …; Targets same shape shifted (h04)
- Quiz answer 15 (h07)

## QA performed
- Final and preview decode to 3307 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p10 52.2 s, p18 90.13 s: max offset 0.00 ms, min correlation 0.9995.
- Preview stills reviewed before render; 30 encoded frames reviewed (start, peak, settled of 10 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: .

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
