# Lesson 3.6 — Extending Single-Head Attention to Multi-Head Attention (Voiced Edition)

Rendered at **195.13 s**, 1080 × 1920, 30 FPS, 5854 frames. Composition `Lesson36MultiHeadAttentionVoiced` (in `src/RootComparisonEditions.tsx`). The silent reading-card draft `lesson-3-6-multi-head-attention` is preserved unchanged as its own edition ([DELIVERY.md](DELIVERY.md)).

[Final MP4](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention-voiced/lesson-3-6-multi-head-attention-voiced-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention-voiced/lesson-3-6-multi-head-attention-voiced-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention-voiced/lesson-3-6-multi-head-attention-voiced.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention-voiced/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention-voiced/lesson-3-6-multi-head-attention-voiced-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention-voiced/lesson-3-6-multi-head-attention-voiced-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-6-multi-head-attention-voiced/lesson-3-6-multi-head-attention-voiced-validation.json)

## Voice
- Authorized VoxCPM2 voice via the project's harness worker, job `9b74e89149386b4733e61f542c9cf44f8d40246e78d8bf58cca8c217439cd894`; 17 phrase WAVs in `public/audio/lesson-3-6-multi-head-attention-voiced/chunks/` (48 kHz mono PCM16).
- Each WAV checked against the job's returned phrase ID, sample count and SHA-256: all 17 match; IDs cover l01–l17 exactly.
- No time-stretching; item timing from measured samples + 0.16 s pause, rounded to the 30 FPS grid. 5 holds unchanged (18.2 s).
- One common gain 1.2614: speech RMS -20.99 dBFS, peak -1.5 dBFS (gain limited by the −1.5 dBFS peak ceiling, so speech sits ~3 dB under the −20 dBFS target).

## QA performed
- Final and preview decode to 5854 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at l01 0.0 s, l09 91.4 s, l17 188.33 s: max offset 0.00 ms, min correlation 0.9997.
- 33 encoded frames reviewed (start/peak/settled of 11 effects); presenter present in all 586 sampled frames; captions follow speech frames only.

## Not completed / flags
- **Khmer pronunciation listening: pending** (the job reports pronunciation_review = pending; no audio playback in this session). Check number readings and code identifiers in particular.
- No physical phone test; PDF re-read not done; FACT-CHECK.md re-check items unchanged.
