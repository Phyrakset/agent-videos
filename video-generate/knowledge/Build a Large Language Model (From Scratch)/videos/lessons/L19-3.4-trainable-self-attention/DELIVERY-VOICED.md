# Lesson 3.4 — Implementing Self-Attention with Trainable Weights (Voiced Edition)

Rendered at **217.87 s**, 1080 × 1920, 30 FPS, 6536 frames. Composition `Lesson34TrainableSelfAttentionVoiced` (in `src/RootComparisonEditions.tsx`). The silent reading-card draft `lesson-3-4-trainable-self-attention` is preserved unchanged as its own edition ([DELIVERY.md](DELIVERY.md)).

[Final MP4](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention-voiced/lesson-3-4-trainable-self-attention-voiced-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention-voiced/lesson-3-4-trainable-self-attention-voiced-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention-voiced/lesson-3-4-trainable-self-attention-voiced.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention-voiced/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention-voiced/lesson-3-4-trainable-self-attention-voiced-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention-voiced/lesson-3-4-trainable-self-attention-voiced-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-4-trainable-self-attention-voiced/lesson-3-4-trainable-self-attention-voiced-validation.json)

## Voice
- Authorized VoxCPM2 voice via the project's harness worker, job `433cb70ef0ae3fac6cdffbdbc7be1c9b647f52a36a3532346b65930c45cc0d9d`; 21 phrase WAVs in `public/audio/lesson-3-4-trainable-self-attention-voiced/chunks/` (48 kHz mono PCM16).
- Each WAV checked against the job's returned phrase ID, sample count and SHA-256: all 21 match; IDs cover l01–l21 exactly.
- No time-stretching; item timing from measured samples + 0.16 s pause, rounded to the 30 FPS grid. 5 holds unchanged (18.6 s).
- One common gain 1.1627: speech RMS -21.98 dBFS, peak -1.5 dBFS (gain limited by the −1.5 dBFS peak ceiling, so speech sits ~3 dB under the −20 dBFS target).

## QA performed
- Final and preview decode to 6536 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at l01 0.0 s, l11 98.73 s, l21 211.7 s: max offset 0.00 ms, min correlation 0.9996.
- 33 encoded frames reviewed (start/peak/settled of 11 effects); presenter present in all 654 sampled frames; captions follow speech frames only.

## Not completed / flags
- **Khmer pronunciation listening: pending** (the job reports pronunciation_review = pending; no audio playback in this session). Check number readings and code identifiers in particular.
- No physical phone test; PDF re-read not done; FACT-CHECK.md re-check items unchanged.
