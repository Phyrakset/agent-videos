# Lesson 1.6 — A Closer Look at GPT (Comparison Edition)

Rendered at **125.97 s**, 1080 × 1920, 30 FPS, 3779 frames. Composition `Lesson16GPTDecoderOnlyLoopComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop-comparison/lesson-1-6-gpt-decoder-only-loop-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop-comparison/lesson-1-6-gpt-decoder-only-loop-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop-comparison/lesson-1-6-gpt-decoder-only-loop-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop-comparison/lesson-1-6-gpt-decoder-only-loop-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop-comparison/lesson-1-6-gpt-decoder-only-loop-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop-comparison/lesson-1-6-gpt-decoder-only-loop-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-1-6-gpt-decoder-only-loop](../../../../../khmer-stats-video/out/lesson-1-6-gpt-decoder-only-loop/lesson-1-6-gpt-decoder-only-loop-final.mp4) (105.07 s).

## What improved
- Autoregressive loop is a continuously moving conveyor showing each longer input.
- Closing question answered on screen (“We drink water”).
- Layer comparison drawn to scale with the computed ratio 96 ÷ 6 = 16.
- Adds self-supervised labelling and an Emergent Behavior definition as reading cards; 125.97 s vs 105.07 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 24 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-1-6-gpt-decoder-only-loop/chunks/`, SHA-256 in the timeline), no time-stretching, plus 7 tracked silent holds (23.2 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Next word in the original text becomes the label, so no human labels are needed (h01)
- 96 ÷ 6 = 16 calculation; Layers ≠ Parameters (h02)
- Emergent Behavior definition (h03)
- Quiz answer (h06); ChatGPT launch year 2022 shown as historical context

## QA performed
- Final and preview decode to 3779 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p13 53.1 s, p24 105.93 s: max offset 0.00 ms, min correlation 0.9994.
- Preview stills reviewed before render; 30 encoded frames reviewed (start, peak, settled of 10 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Loop sequence timing simplified so each step holds long enough to read.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
