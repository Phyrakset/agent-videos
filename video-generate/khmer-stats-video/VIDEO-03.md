# Video 3 — Data Science ជាអ្វី?

Composition: `DataScienceShort03`. Vertical 1080 × 1920, 30 fps. Editorial duration: 4,202 frames / 140.07 seconds. Music-only edition, following the user's preference to add their own voice later. Khmer text is timed for reading; it is not synchronized to speech. The original duplicate opening title and all supplied wording are retained in `src/short03/script.txt` and the 25 semantic segments in `narration.json`.

## Deliverables

- `out/short03/data-science-short03-final.mp4`: full-resolution H.264, yuv420p, AAC stereo, music fades and loops, no preview label.
- `out/short03/data-science-short03-preview.mp4`: downscaled review copy.
- `out/short03/subtitles.srt`: editable Khmer/English captions with editorial timing.
- `out/short03/timeline.json`: frame-based scene/segment timing.
- `out/short03/*.png`: full-resolution scene previews and detail states.
- `src/short03/Video.tsx`, `Components.tsx`, `timeline.ts`: deterministic scenes, reusable data table, charts, workflow steps, panels and highlights.

## Scenes

1. Opening question with the unchanged supplied portrait.
2. Data from user behavior, transactions, sensors and social media.
3. Statistics + programming + domain knowledge, animated Venn diagram.
4. Skills with narration-segment-driven focus changes.
5. Collection and cleaning: explicitly illustrative duplicate/missing-data table, then a cleaned state. Age 28 is an illustrative imputation, not a prescribed general method.
6. EDA, modeling and communication: illustrative scatter/line/cluster/bar graphics and evaluation reminders.
7. Engineer, analyst and scientist: complementary responsibilities. On-screen qualifications make clear that roles overlap and are not a fixed hierarchy. Data science also includes explanation and experimentation.
8. Recommendations, fraud review, forecasting and clinician decision support. These are examples, not performance claims.

The original script contains broad statements about data value, cleaning time and job roles. It is preserved verbatim; visuals qualify role overlap, varying cleaning effort, validation and human review. No fabricated performance metrics or real patient records are presented. Charts are labeled illustrative. No source image was regenerated or edited.

## Commands

From the project directory:

```
npm run studio
npm run typecheck
npm run check:short03
npm run stills:short03
npm run render:short03
```

On Windows set `REMOTION_BROWSER_EXECUTABLE` to your installed Chrome executable if Remotion cannot find its downloaded browser. The final command checks the original asset hashes, script fidelity and visual QA, renders, and normalizes the output to limited-range yuv420p with fast-start MP4 metadata. Video 1 and Video 2 retain their compositions, scenes, settings and outputs.

## Add narration later

Use the existing authorized reference at `D:/My Agent/video-generate/my-voice/my-voice-reference-24k.wav` if cloning. VoxCPM2's local README lists Khmer support; actual generation still needs listening and pronunciation review. See `VIDEO-PIPELINE.md` for details. Do not regenerate the reference for each video.

Save segment audio under `public/audio/short03/`, and set each segment's `audio` path in `narration.json`. Run `npm run audio:short03` to measure real audio durations and regenerate the scene timeline. Add speech-aligned, segment-relative `cues` and mark `pronunciationApproved` only after listening. Change `edition` to `narrated`; the composition will play narration, duck music and display those cues. Check the voiced preview and set `speechSync` in `qa.json` after review. The final command requires validated narration in narrated mode. Keep `edition: music-only` to export the current instrumental version. Replacing audio resets its approvals and cue timing after sync.
