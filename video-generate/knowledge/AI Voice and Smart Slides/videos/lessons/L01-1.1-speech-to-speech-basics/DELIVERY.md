# [AI Voice and Smart Slides] Lesson 1.1 — What Is a Speech-to-Speech Model?

DONE (voiced; human Khmer pronunciation and physical phone playback pending).

- [Full video](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/lesson-1-1-speech-to-speech-basics-final.mp4>) — 1080×1920, 276.5 s, 8,295 frames at 30 FPS.
- [Preview](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/lesson-1-1-speech-to-speech-basics-preview.mp4>) — 540×960, identical timing.
- [Subtitles](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/lesson-1-1-speech-to-speech-basics.srt>) · [Voice-only audio](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/narration.wav>) · [Validation](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/lesson-1-1-speech-to-speech-basics-validation.json>) · [Audio QA](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/lesson-1-1-speech-to-speech-basics-audio-qa.json>) · [Effects sheet](<D:/My Agent/video-generate/khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/lesson-1-1-speech-to-speech-basics-encoded-effects-review.jpg>)
- Sources and full credits: [sources.md](<D:/My Agent/video-generate/khmer-stats-video/src/videos/lesson-1-1-speech-to-speech-basics/sources.md>)

24 VoxCPM2 phrases (266.08 s speech, job 1fad6b96…), live word-highlight captions and live presenter. Facts from the KAME paper (arXiv 2510.02327, Table 2: Unmute median latency 2.1 s, end of question → start of answer), the SLM paper (arXiv 2310.00230 §7.4: CoVoST2 Fr→En BLEU 38 vs 32), the Moshi paper and the LFM2-Audio-1.5B model card; 38 − 32 = 6 recomputed. Bank/tank example labelled as an illustration, not from a paper.

QA: sync 0 ms max at l01/l13/l24 (final + preview, correlation ≥ 0.991). Audio PASS: −19.03 LUFS, −1.48 dBTP, speech-to-background min 17.6 dB (SFX are inline in Video.tsx: title, whooshes, shutter, think ticks, quiz click, answer chime). Image review PASS. 72 encoded effect samples inspected: one highlighted word per caption, captions ≤ 2 lines (incl. l21 recap), presenter clear of content. H.264 limited-range BT.709; AAC encoded once from PCM.

Fix after first export: it measured −22.04 LUFS (gate −20..−13), so the single mux was redone with +3 dB from the same video-only.mp4 + mix.wav (old files archived in khmer-stats-video/_archive/2026-11-23-lesson-1-1-speech-to-speech-basics-pre-loudness-fix/).

## Media credits

- microphone.jpg — Lucasbosch, CC BY-SA 3.0, Wikimedia Commons (File:AKG_C214_Condenser_microphone.jpg)
- speaker.jpg — Jacek Halicki, CC BY-SA 4.0, Wikimedia Commons (File:2016_Kolumna_głośnikowa_Altus_110.jpg)
- lfm2-card.png — Liquid AI, LFM2-Audio-1.5B model card, Hugging Face (official page capture, source-only on-screen credit)
- Moshi and KAME figures redrawn as kit diagrams (paper licences do not allow reuse), cited on screen.

Approved local presenter and VoxCPM2 voice; project-generated SFX and music bed.

Produced by: Codex (partial prep) → Claude Code (prep audit, fix, voice, export, QA, close-out).

Not completed: human Khmer pronunciation listening and physical phone playback.
