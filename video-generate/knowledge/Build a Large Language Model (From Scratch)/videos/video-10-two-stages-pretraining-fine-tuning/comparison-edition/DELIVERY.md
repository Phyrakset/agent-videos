# Lesson 1.3 — How Do We Train an LLM? (Comparison Edition)

Rendered at **139.23 s**, 1080 × 1920, 30 FPS, 4177 frames. Composition `Lesson13PretrainingAndFineTuningComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning-comparison/lesson-1-3-pretraining-and-fine-tuning-comparison-final.mp4) · [Preview MP4](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning-comparison/lesson-1-3-pretraining-and-fine-tuning-comparison-preview.mp4) · [Captions](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning-comparison/lesson-1-3-pretraining-and-fine-tuning-comparison.srt) · [Voice-only WAV](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning-comparison/narration.wav) · [Timeline](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning-comparison/lesson-1-3-pretraining-and-fine-tuning-comparison-timeline.json) · [Encoded effects review](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning-comparison/lesson-1-3-pretraining-and-fine-tuning-comparison-encoded-effects-review.jpg) · [Validation](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning-comparison/lesson-1-3-pretraining-and-fine-tuning-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-1-3-pretraining-and-fine-tuning](../../../../khmer-stats-video/out/lesson-1-3-pretraining-and-fine-tuning/lesson-1-3-pretraining-and-fine-tuning-final.mp4) (115.93 s).

## What improved
- Viewer predicts the Pretraining target («blue») before it is explained.
- Closing question is answered on screen (Email + Class Label → Classification Fine-Tuning).
- Adds privacy and on-device (laptop/smartphone) motivation, ‘pre’ = initial stage, Raw Text without labels, and self-supervised labelling as reading cards.
- Two-branch track makes Instruction vs Classification Fine-Tuning visibly different; 139.23 s vs 115.93 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 27 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-1-3-pretraining-and-fine-tuning/chunks/`, SHA-256 in the timeline), no time-stretching, plus 8 tracked silent holds (25.4 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Privacy: companies may not want to share sensitive data with external LLM providers; small models can run on laptops or smartphones (h01)
- ‘pre’ means the initial stage; Raw Text has no labels; the model generates labels from the data (self-supervised learning) (h04)
- Mini-quiz options and answer explanation (h02–p13)
- Spam quiz answer (h07)

## QA performed
- Final and preview decode to 4177 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p14 69.23 s, p27 121.9 s: max offset 0.00 ms, min correlation 0.9995.
- Preview stills reviewed before render; 33 encoded frames reviewed (start, peak, settled of 11 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Raw-text example line changed to avoid an unneeded numeric fact; Latency label enlarged to 26 px.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- Privacy/on-device and ‘pre’/self-supervised wording are from recollection of pp. 5–7.
