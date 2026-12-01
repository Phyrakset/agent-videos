# Lesson 4.7 — Generating Text (Voiced Edition)

Rendered at **121.10 s**, 1080 × 1920, 30 FPS, 3633 frames. Composition `Lesson47GeneratingTextVoiced` (in `src/RootComparisonEditions.tsx`). The silent reading-card draft `lesson-4-7-generating-text` is preserved unchanged as its own edition ([DELIVERY.md](DELIVERY.md)).

[Final MP4](../../../../../khmer-stats-video/out/lesson-4-7-generating-text-voiced/lesson-4-7-generating-text-voiced-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-4-7-generating-text-voiced/lesson-4-7-generating-text-voiced-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-4-7-generating-text-voiced/lesson-4-7-generating-text-voiced.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-4-7-generating-text-voiced/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-4-7-generating-text-voiced/lesson-4-7-generating-text-voiced-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-4-7-generating-text-voiced/lesson-4-7-generating-text-voiced-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-4-7-generating-text-voiced/lesson-4-7-generating-text-voiced-validation.json)

## Voice
- Authorized VoxCPM2 voice via the project's harness worker, job `2bf92e6b120a63281b960755a7fbb0d7585f754cd2d85dc653dd3fdcfad4d95f`; 13 phrase WAVs in `public/audio/lesson-4-7-generating-text-voiced/chunks/` (48 kHz mono PCM16).
- Each WAV checked against the job's returned phrase ID, sample count and SHA-256: all 13 match; IDs cover l01–l13 exactly.
- No time-stretching; item timing from measured samples + 0.16 s pause, rounded to the 30 FPS grid. 4 holds unchanged (13.0 s).
- One common gain 1.3092: speech RMS -20.61 dBFS, peak -1.5 dBFS (gain limited by the −1.5 dBFS peak ceiling, so speech sits ~3 dB under the −20 dBFS target).

## QA performed
- Final and preview decode to 3633 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at l01 0.0 s, l07 50.17 s, l13 112.4 s: max offset 0.00 ms, min correlation 0.9996.
- 33 encoded frames reviewed (start/peak/settled of 11 effects); presenter present in all 364 sampled frames; captions follow speech frames only.

## Not completed / flags
- **Khmer pronunciation listening: pending** (the job reports pronunciation_review = pending; no audio playback in this session). Check number readings and code identifiers in particular.
- No physical phone test; PDF re-read not done; FACT-CHECK.md re-check items unchanged.
