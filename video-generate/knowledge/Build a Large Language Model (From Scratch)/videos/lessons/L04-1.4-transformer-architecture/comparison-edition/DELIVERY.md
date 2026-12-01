# Lesson 1.4 — Inside the Transformer (Comparison Edition)

Rendered at **119.90 s**, 1080 × 1920, 30 FPS, 3597 frames. Composition `Lesson14InsideTheTransformerComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer-comparison/lesson-1-4-inside-the-transformer-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer-comparison/lesson-1-4-inside-the-transformer-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer-comparison/lesson-1-4-inside-the-transformer-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer-comparison/lesson-1-4-inside-the-transformer-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer-comparison/lesson-1-4-inside-the-transformer-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer-comparison/lesson-1-4-inside-the-transformer-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-1-4-inside-the-transformer](../../../../../khmer-stats-video/out/lesson-1-4-inside-the-transformer/lesson-1-4-inside-the-transformer-final.mp4) (94.17 s).

## What improved
- Viewer predicts the attention context words before the explanation.
- Closing question answered (Decoder writes the output).
- Adds layers + self-attention, the paper title, BERT/GPT expansions, toxic-content detection and Zero/Few-Shot definitions as reading cards.
- Encoder→Vectors→Decoder shown as one continuous animation; 119.90 s vs 94.17 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 22 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-1-4-inside-the-transformer/chunks/`, SHA-256 in the timeline), no time-stretching, plus 9 tracked silent holds (28.0 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Encoder and Decoder have many layers connected by self-attention; paper title “Attention Is All You Need” (h01)
- BERT and GPT expansions; X (Twitter) uses BERT to detect toxic content (h04)
- Zero-Shot: unseen tasks without examples; Few-Shot: learn from a few examples (h05)
- Attention quiz options; Decoder quiz answer (h08)

## QA performed
- Final and preview decode to 3597 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p12 50.73 s, p22 98.63 s: max offset 0.00 ms, min correlation 0.9996.
- Preview stills reviewed before render; 30 encoded frames reviewed (start, peak, settled of 10 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: None beyond standard layout (cards placed opposite presenter).

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- The X/Twitter BERT example and ‘many layers connected by self-attention’ wording are from recollection of pp. 7–9.
