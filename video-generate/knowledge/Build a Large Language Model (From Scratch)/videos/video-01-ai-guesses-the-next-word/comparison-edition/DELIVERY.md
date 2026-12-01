# Lesson 1.1: What Is an LLM? (Comparison Edition)

The video renders at **151.27 s** (2:31), 1080 × 1920, 30 FPS, 4,538 frames.

- Composition: `Lesson11WhatIsAnLLMComparison`, entry `src/index-lesson-1-1-comparison.ts`.
- The shared `Root.tsx`, the baseline composition and the baseline MP4 are unchanged.

[Final MP4](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-comparison/lesson-1-1-what-is-an-llm-comparison-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-comparison/lesson-1-1-what-is-an-llm-comparison-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-comparison/lesson-1-1-what-is-an-llm-comparison.srt) · [Voice-only WAV](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-comparison/narration.wav) · [Timeline](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-comparison/lesson-1-1-what-is-an-llm-comparison-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-comparison/lesson-1-1-what-is-an-llm-comparison-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-comparison/lesson-1-1-what-is-an-llm-comparison-validation.json)

Supporting documents: [Scene and effects plan](SCENE-PLAN.md) · [Narration table](narration-table.md) · [Fact-check](FACT-CHECK.md)

Baseline for comparison: [English-terms edition, 110.97 s](../../../../../khmer-stats-video/out/lesson-1-1-what-is-an-llm-english-terms/lesson-1-1-what-is-an-llm-english-terms-final.mp4)

## How the voice was produced

This session ran in the cloud. It had file access to the laptop but no shell, so it could not start the local VoxCPM2 server. The 1.7 GB and 1.8 GB model files exceed the 400 MB transfer limit, and the model download sites are blocked from the cloud.

The narration is therefore built **only from authorized-voice phrase files that already existed**: 26 phrases from `public/audio/lesson-1-1-what-is-an-llm-english-terms/chunks/`. They were re-ordered and timed to measured sample counts, with no time stretching. The SHA-256 hash of each source phrase file is in the timeline.

There are 12 tracked silent holds:

- 2 think pauses with a countdown ring;
- 1 simulated selection;
- 1 answer reveal;
- 8 reading holds.

The section points with no existing voice phrase are taught by Khmer reading cards during those holds:

- "tens to hundreds of billions" of Parameters;
- the internet-scale training text;
- the "simple task, surprising result" note;
- the definition of AI;
- "learn without being explicitly programmed", and the spam filter minimizing errors;
- deep learning means "3+ layers";
- manual versus learned features;
- the other AI approaches.

## QA performed

**Format.** Final and preview both decode to 4,538 frames. Both are H.264 yuv420p, limited range, BT.709, with AAC 48 kHz audio encoded once from the PCM mix.

**Audio sync.** Decoded audio was cross-correlated against the voice master at 0.00 s, 60.83 s and 133.80 s. The offset was 0.00 ms at all three points (correlation ≥ 0.9997), in both files.

**Visuals.** I inspected 31 preview stills and 27 encoded frames, covering the start, peak and settled state of 9 effects. Problems found and fixed before the final render:

- the presenter overlapped the reading cards;
- the AI rings were too large;
- the spam envelopes disappeared;
- the escaping pages went behind the dials;
- the think ring lingered into the next state.

**Text and layout.** Khmer shaping renders correctly with the bundled Noto Sans Khmer in the inspected frames, including coeng clusters such as ស្ស and ណ្ណ. English terms are kept intact. The smallest on-screen text is 22–24 px at 1080 px width. Captions stay in a fixed area at y ≈ 1420–1570, and the presenter is a transparent cutout with no card or shadow.

**Not completed:**

- No one has listened to the Khmer pronunciation. This session had no audio playback or Khmer ASR. The phrases are the same files that shipped in the baseline, which also had pronunciation review pending.
- There was no physical phone playback test.
- PDF pp. 24–26 were not re-read, because the PDF is not in the workspace (see the fact-check).

## Optional: new narration later

To replace the reading-card holds with spoken lines, run the voice server locally (`npm run voice:start`). Then add phrases to `src/videos/lesson-1-1-what-is-an-llm-comparison/plan.py` and re-run `assemble.py`. That edits `plan.py` and points `CH` at the new chunk folder. The composition retimes itself from `timeline.json`.
