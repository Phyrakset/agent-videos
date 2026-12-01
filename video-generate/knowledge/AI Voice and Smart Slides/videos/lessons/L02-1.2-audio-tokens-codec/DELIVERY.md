# [AI Voice and Smart Slides] Lesson 1.2 — How Audio Becomes Tokens

DONE (voiced; human Khmer pronunciation and physical phone playback pending).

- [Full video](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-2-audio-tokens-codec/lesson-1-2-audio-tokens-codec-final.mp4>) — 1080×1920, 294.87 s, 8,846 frames at 30 FPS.
- [Preview](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-2-audio-tokens-codec/lesson-1-2-audio-tokens-codec-preview.mp4>) — 540×960, identical timing.
- [Subtitles](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-2-audio-tokens-codec/lesson-1-2-audio-tokens-codec.srt>) · [Validation](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-2-audio-tokens-codec/lesson-1-2-audio-tokens-codec-validation.json>) · [Audio QA](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-2-audio-tokens-codec/lesson-1-2-audio-tokens-codec-audio-qa.json>) · [Effects sheet](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-2-audio-tokens-codec/lesson-1-2-audio-tokens-codec-encoded-effects-review.jpg>)
- Sources and credits: [sources.md](<D:/My Agent/video-generate/khmer-stats-video/src/videos/lesson-1-2-audio-tokens-codec/sources.md>) · script generator: khmer-stats-video/scripts/prepare-avss-l02.py

25 VoxCPM2 phrases, live word-highlight captions. Facts from the Moshi paper (arXiv 2410.00037v2 §3.3, Table 4) and the kyutai/mimi card: 24 kHz, 80 ms frames (12.5/s), 8 codebooks × 2048, 1.1 kbps (11 × 8 × 12.5), split RVQ, causal streaming, MUSHRA 81.0 vs 58.8; worked example 2 s = 25 frames × 8 = 200 tokens; quiz answer B (100 tokens per second). Numbers recomputed in calculations.json.

QA: sync 0 ms (final + preview). Audio PASS −18.27 LUFS / −1.48 dBTP after a +2.9 dB re-mux (first export −21.17 LUFS; old files in khmer-stats-video/_archive/2026-11-24-lesson-1-2-audio-tokens-codec-pre-loudness-fix/). Image review PASS. 81 encoded effect samples checked: one highlighted caption word, ≤ 2 caption lines, presenter clear of content. H.264 BT.709 limited range; AAC encoded once from PCM.

Process note: the render's browser shutdown hung after all segments were written; fixed in render-lesson-segments.mjs (dispose capped at 60 s) and re-joined from the cached segments.

## Media credits

| File | Source | Licence | On-screen credit |
|---|---|---|---|
| sampling.png | Wikimedia Commons, File:Pcm.svg (https://commons.wikimedia.org/wiki/File:Pcm.svg) | CC BY-SA 3.0 | Wikimedia Commons (File:Pcm.svg) · CC BY-SA 3.0 |
| moshi-abstract.png (crop of moshi-paper.png) | arXiv abstract page 2410.00037 | page shown as citation of the paper (CC BY-NC-SA 4.0 paper) | arXiv 2410.00037 · Défossez et al. (Kyutai) |
| mimi-diagram.png (crop of mimi-card.png) | huggingface.co/kyutai/mimi | CC BY 4.0 (model card) | huggingface.co/kyutai/mimi · Kyutai · CC BY 4.0 |
| moshi-repo-top.png (crop of moshi-repo.png) | github.com/kyutai-labs/moshi | official repo page (Apache-2.0 / MIT code) | github.com/kyutai-labs/moshi |

Produced by: Claude Code (unattended series run; standing script approval 2026-11-24).

Not completed: human Khmer pronunciation listening and physical phone playback.
