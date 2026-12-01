# Lesson 2.4 — Adding Special Context Tokens (Comparison Edition)

Rendered at **88.90 s**, 1080 × 1920, 30 FPS, 2667 frames. Composition `Lesson24SpecialContextTokensComparison` (entry `src/index-comparison-editions.ts`). The original edition, its composition, narration and notes are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens-comparison/lesson-2-4-special-context-tokens-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens-comparison/lesson-2-4-special-context-tokens-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens-comparison/lesson-2-4-special-context-tokens-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens-comparison/lesson-2-4-special-context-tokens-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens-comparison/lesson-2-4-special-context-tokens-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens-comparison/lesson-2-4-special-context-tokens-comparison-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md)

Original for comparison: [lesson-2-4-special-context-tokens](../../../../../khmer-stats-video/out/lesson-2-4-special-context-tokens/lesson-2-4-special-context-tokens-final.mp4) (77.37 s).

## What improved
- Full §2.4 coverage including BOS/EOS/PAD, padding and why GPT-2 needs no <|unk|>.
- Book example re-encoded with the author's current code: [1131, 5, 355, 1126, 628, 975, 10, 1130, 55, 988, 956, 984, 722, 988, 1131, 7].
- Vocabulary 1,130 + 2 = 1,132 recomputed; older transcription values footnoted on screen.
- Runtime 88.90 s vs 77.37 s.

## Voice
Cloud session with file-only laptop access: no new VoxCPM2 synthesis. Narration re-sequences 15 authorized-voice phrase files from this lesson's own original edition (`public/audio/lesson-2-4-special-context-tokens/chunks/`, SHA-256 in the timeline), no time-stretching, plus 8 tracked silent holds (27.0 s) for think, selection, answer and reading time.

On-screen-only points (reading cards, no matching voice clip):
- Encode/decode of “Hello, do you like tea? <|endoftext|> In the sunlit terraces of the palace.” (h03)
- Vocabulary 1,130 + 2 = 1,132 with IDs 1130/1131, and the footnote that the older regex gives 1,159 + 2 = 1,161 (h04)
- Quiz answer (h07)

## QA performed
- Final and preview decode to 2667 frames; H.264 yuv420p limited-range BT.709, AAC 48 kHz encoded once from the PCM mix.
- Audio sync (decoded vs voice master) at p01 0.0 s, p08 31.73 s, p15 70.33 s: max offset 0.00 ms, min correlation 0.9997.
- Preview stills reviewed before render; 27 encoded frames reviewed (start, peak, settled of 9 effects). Khmer shaping correct in reviewed frames; captions in the fixed area; presenter transparent, cards placed opposite.
- Fixes after still review: Omitted narration clips s03-02/s03-03 to avoid conflicting numbers.

## Not completed / flags
- Khmer pronunciation not listened to (no audio playback or Khmer ASR in this session); phrases are the original edition's authorized clips.
- No physical phone playback test (readability judged from frame geometry: body text ≥ 26 px, labels ≥ 22 px at 1080 px width).
- Book PDF is not in the workspace and the folder-access request was declined; see FACT-CHECK.md for items marked re-check.
- Discrepancy: the original narration clips s03-02/s03-03 say 1159 → 1161 (from the book transcription used in the original fact-check, likely an earlier edition). The author's current repository code yields 1,130 → 1,132 (IDs 1130/1131). Those two clips were left out; the repository values are shown with the older values as an on-screen footnote. Confirm against your copy of the book.
