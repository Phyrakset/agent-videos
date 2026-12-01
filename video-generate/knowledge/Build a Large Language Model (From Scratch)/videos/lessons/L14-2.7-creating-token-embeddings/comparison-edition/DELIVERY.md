# Lesson 2.7 — Creating Token Embeddings (Comparison Edition)

Rendered at **104.80 s**, 1080 × 1920, 30 FPS, 3144 frames. Composition `Lesson27EmbeddingLayerLookupComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup-comparison/lesson-2-7-embedding-layer-lookup-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup-comparison/lesson-2-7-embedding-layer-lookup-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup-comparison/lesson-2-7-embedding-layer-lookup-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup-comparison/lesson-2-7-embedding-layer-lookup-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup-comparison/lesson-2-7-embedding-layer-lookup-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup-comparison/lesson-2-7-embedding-layer-lookup-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-2-7-embedding-layer-lookup](../../../../../khmer-stats-video/out/lesson-2-7-embedding-layer-lookup/lesson-2-7-embedding-layer-lookup-final.mp4) (75.63 s).

## What improved
- Real weights from the author's ch02 notebook (torch.manual_seed(123)) instead of illustrative numbers.
- Viewer predicts the row before the reveal; quiz answer shows the sixth row [−2.8400, −0.7849, −1.4096].
- Adds the notebook's note that an Embedding Layer is an efficient one-hot × matrix multiplication.
- Runtime 104.80 s vs 75.63 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 17 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-2-7-embedding-layer-lookup/chunks/`, SHA-256 in the timeline), no time-stretching, plus 10 tracked silent holds (36.2 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Real 6 × 3 weights (h01)
- embedding_layer(torch.tensor([3])) → [−0.4015, 0.9666, −1.1481] (h04, replaces the original's illustrative clip)
- Real (4, 3) output for [2, 3, 5, 1] (h05)
- Embedding Layer = efficient one-hot × Weight Matrix (h06)
- Quiz answer (h09)

## QA performed
- Final and preview decode to 3144 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p09 39.4 s, p17 99.13 s: max offset 0.00 ms, min correlation 0.9996.
- Preview stills reviewed before render; 27 encoded frames reviewed (start, peak, settled of 9 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Clip s03-03 (illustrative vector −1, 2, 0) omitted so the narration doesn't contradict the real weights; Sequence labels widened to stop wrapping; reading cards moved clear of panels.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- Page range pp. 41–42 is from the tracker (PDF unavailable).
