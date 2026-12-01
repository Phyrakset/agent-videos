# Lesson 7.4 — Creating Instruction Data Loaders

DONE (voiced; human pronunciation and physical phone playback pending), 2026-11-22.

- [Full video](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/lesson-7-4-creating-instruction-data-loaders-final.mp4>) — 1080 × 1920, 144.57 seconds, 4,337 frames at 30 FPS.
- [Preview](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/lesson-7-4-creating-instruction-data-loaders-preview.mp4>) — 540 × 960, identical timing.
- [Posting clips in order](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/VIEWING-ORDER.md>) — 68.23 and 76.33 seconds; every master frame preserved.
- [Subtitles](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/lesson-7-4-creating-instruction-data-loaders.srt>) · [Voice-only audio](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/narration.wav>)
- [Validation](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/lesson-7-4-creating-instruction-data-loaders-validation.json>) · [Facts and sources](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/FACT-CHECK.md>)

Ten approved VoxCPM2 phrases at natural pace, no fast-phrase flags. PDF pages 245–248 and Figure 7.14 checked. Corrected the background-loading claim: num_workers=0 prepares batches in the main process. Added CPU/CUDA and optional MPS device choices; independently checked batch counts and token tails.

Fourteen effects / 42 encoded frames, timed stills, three real source images and both clip openings visually inspected. Master and both clips pass audio QA without warnings: 30/30 cues detected, −18.51 LUFS, −2.94 dBTP; minimum speech/background separation 17.1 dB. All 12 master/preview/clip sync anchors measure 0 ms. Clip frame counts 2,047 + 2,290 = 4,337. H.264 limited-range BT.709; AAC encoded once from lossless PCM. Earlier completed videos remain unchanged.

## Media credits

Three source captures from Sebastian Raschka, LLMs-from-scratch, Chapter 7 notebook (Apache-2.0): customized collate partial, loader settings, and printed batch shapes. Source-only credits appear on screen. [Detailed provenance and credits](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-7-4-creating-instruction-data-loaders/MEDIA-CREDITS.md>).

Not completed: human Khmer pronunciation listening and physical phone playback. Automated timing checks do not replace these reviews.
