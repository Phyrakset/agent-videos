# Lesson 2.1 — Words Become Vectors (Understanding Word Embeddings) (Comparison Edition)

Rendered at **110.23 s**, 1080 × 1920, 30 FPS, 3307 frames. Composition `Lesson21WordEmbeddingsComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings-comparison/lesson-2-1-word-embeddings-comparison-final.mp4) · [Preview MP4](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings-comparison/lesson-2-1-word-embeddings-comparison-preview.mp4) · [Captions](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings-comparison/lesson-2-1-word-embeddings-comparison.srt) · [Voice-only WAV](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings-comparison/narration.wav) · [Timeline](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings-comparison/lesson-2-1-word-embeddings-comparison-timeline.json) · [Encoded effects review](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings-comparison/lesson-2-1-word-embeddings-comparison-encoded-effects-review.jpg) · [Validation](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings-comparison/lesson-2-1-word-embeddings-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-2-1-word-embeddings](../../../../khmer-stats-video/out/lesson-2-1-word-embeddings/lesson-2-1-word-embeddings-final.mp4) (89.53 s).

## What improved
- Full §2.1 coverage: categorical text, modality-specific models, retrieval/RAG, Word2Vec, dimensionality and model-learned embeddings.
- Dimension bars animate to verified widths 768 (GPT-2 Small) and 12,288 (GPT-3 175B); 12,288 ÷ 768 = 16 recomputed.
- Quick Check answered with a reason (sparrow · eagle).
- Runtime 110.23 s vs 89.53 s, with reading time for on-screen-only points.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 20 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-2-1-word-embeddings/chunks/`, SHA-256 in the timeline), no time-stretching, plus 7 tracked silent holds (23.0 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Text is categorical, so it must become numbers first (h01)
- Star-map coordinates are illustrative, clusters by shared context (h02)
- 12,288 ÷ 768 = 16; Dimensions ≠ Parameters (h03)
- Quiz answer and reason (h06)

## QA performed
- Final and preview decode to 3307 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p11 49.07 s, p20 91.0 s: max offset 0.00 ms, min correlation 0.9997.
- Preview stills reviewed before render; 30 encoded frames reviewed (start, peak, settled of 10 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Presenter rendered with awaited Img; presenter check found no missing frames; Recap checklist kept clear of presenter.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- Star-map coordinates are invented for display (labelled as an example on screen).
