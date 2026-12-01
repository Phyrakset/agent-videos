# Short 3 — Data Science, presenter edition

Composition: `DataScienceShort03Presenter`. This is a separate edition; prior compositions, original photographs and completed MP4s are preserved.

The edition reuses the approved Khmer VoxCPM2 narration from `src/short03voiced/narration.json` and its exact 50 phrase cues. The frame-aligned master is copied byte-for-byte to `public/audio/short03presenter/narration.wav`. Total: 6237 frames, 207.90 seconds, 1080 × 1920 at 30 FPS. No speech acceleration or new synthesis.

`src/short03presenter/config.ts` defines 25 focused teaching slides and derives semantic presenter events from actual phrase boundaries. `Slides.tsx` provides deterministic source-collection simulations, workflow progress, cleaning before/after records, a distribution sketch, code highlights, EDA, model comparisons, dashboards and use-case diagrams. All synthetic data/charts are illustrative. The model workflow explicitly splits data before training and evaluates held-out examples. Role descriptions emphasize overlapping responsibilities, and medical support assists qualified clinicians.

The presenter reuses `public/presenter/presenter-poses-v2.png` and `src/presenter/AnimatedPresenter` (exported from `Presenter.tsx`). It uses curious, explaining, thoughtful, screen-left/right pointing, and welcoming key poses. No background card, border or shadow surrounds the person. Key-pose animation does not synthesize continuous human motion or lip sync. Portrait and pose assets are unchanged.

## Commands

```powershell
npm run typecheck
npm run check:short03presenter
npm run stills:short03presenter
node scripts/short03presenter.mjs details
npm run render:short03presenter
.voice-venv/Scripts/python.exe -X utf8 scripts/short03presenter-sync.py out/short03presenter/data-science-short03-presenter-final.mp4
.voice-venv/Scripts/python.exe -X utf8 scripts/short03presenter-delivery.py
```

Stills are rendered with a shared browser, including each segment's longest caption cue and alternate cleaning/fraud/forecast states. Review flags are recorded in `out/short03presenter/visual-review.json`. `preserved-files.json` checks the existing source/assets/videos. The final render exports a lossless PCM audio mix separately and encodes AAC once in the final mux, retaining the synchronization fix.

## Output files

All deliveries are under `out/short03presenter/`:

- `data-science-short03-presenter-final.mp4`: full-resolution master with music and Khmer captions.
- `data-science-short03-presenter-preview.mp4`: smaller 540 × 960 review copy.
- `data-science-kh-part-01.mp4` / `data-science-kh-part-02.mp4`: 83.7- and 124.2-second posting copies, split at the start of the workflow explanation. Each has its own SRT.
- `subtitles.srt`, `narration.wav`, `timeline.json`.
- `validation.json` and `data-science-short03-presenter-final-sync.json`: delivery and encoded-audio checks.

The complete narration is longer than three minutes; the two posting copies retain its natural speed and complete sentences. The original voice profile approval is reused; this edition does not claim a new individual pronunciation review of every phrase. See `VOICEOVER-03.md` for phrase replacement and audio regeneration, and `PRESENTER.md` for presenter assets and future reuse.

## Completion checks

All 25 longest-cue preview frames and alternate cleaning/fraud/forecast states were inspected. Final encoded frames at 55, 150 and 205 seconds were inspected. Full-length audio correlation at four anchors measured 0 ms offset with correlation above 0.999. Narration is byte-identical to the approved voiced edition. Delivery validation probes H.264 1080 × 1920 / 30 FPS / yuv420p with AAC and checks all phrase durations.
