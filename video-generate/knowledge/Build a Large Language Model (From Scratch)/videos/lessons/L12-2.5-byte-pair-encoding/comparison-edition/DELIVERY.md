# Lesson 2.5 — Byte Pair Encoding (Comparison Edition)

Rendered at **101.63 s**, 1080 × 1920, 30 FPS, 3049 frames. Composition `Lesson25BytePairEncodingComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding-comparison/lesson-2-5-byte-pair-encoding-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding-comparison/lesson-2-5-byte-pair-encoding-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding-comparison/lesson-2-5-byte-pair-encoding-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding-comparison/lesson-2-5-byte-pair-encoding-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding-comparison/lesson-2-5-byte-pair-encoding-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding-comparison/lesson-2-5-byte-pair-encoding-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-2-5-byte-pair-encoding](../../../../../khmer-stats-video/out/lesson-2-5-byte-pair-encoding/lesson-2-5-byte-pair-encoding-final.mp4) (71.73 s).

## What improved
- Viewer chooses a BPE merge before the reveal; both merges counted on screen.
- Book §2.5 sentence encoded with GPT-2 BPE: 20 IDs incl. <|endoftext|> = 50256, someunknownPlace → some · unknown · Place.
- Akwirw ier → [33901, 86, 343, 86, 220, 959] and the 50,257-entry vocabulary recomputed.
- Runtime 101.63 s vs 71.73 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 14 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-2-5-byte-pair-encoding/chunks/`, SHA-256 in the timeline), no time-stretching, plus 9 tracked silent holds (32.2 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Toy example is illustrative, not a GPT-2 merge trace (h03)
- Book sentence “Hello, do you like tea? <|endoftext|> In the sunlit terraces of someunknownPlace.” → [15496, 11, 466, 345, 588, 8887, 30, 220, 50256, 554, 262, 4252, 18250, 8812, 2114, 286, 617, 34680, 27271, 13] with allowed_special (h04)
- Akwirw ier IDs 33901 · 86 · 343 · 86 · 220 · 959; ID 220 is one space (h05)
- Quiz answer (h08)

## QA performed
- Final and preview decode to 3049 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p08 40.1 s, p14 78.8 s: max offset 0.00 ms, min correlation 0.9996.
- Preview stills reviewed before render; 27 encoded frames reviewed (start, peak, settled of 9 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Quiz heading shortened to avoid a line break inside “GPT-2”.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
