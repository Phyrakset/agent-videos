# Khmer presenter: voiceover, expressions, gestures, and educational slides

## Current scope

The user clarified that lip sync is NOT required. The requested result is Khmer voiceover plus a presenter based on their image who changes expression and body pose, points toward diagrams, and reacts to the narration. Educational slides should be more visual and interactive.

The working local solution uses six generated, identity-referenced key poses and deterministic Remotion animation. It visibly changes facial expressions and arm/hand positions; it is not just an original photo with a moving arrow. It is also not a continuously synthesized live-action body-motion video: poses change as discrete keyframes, with camera/layout motion between them. No talking-avatar GPU installation or lip-sync approval is required.

## Local files

- `public/images/my-profile.jpg`: unchanged original identity reference.
- `public/presenter/presenter-poses-studio.png`: first generated six-pose sheet, saved locally as requested.
- `public/presenter/presenter-poses-v2.png`: transparent derivative used by the demo.
- `src/presenter/demo.json`: measured speech and semantic event timeline, pose-sheet hash.
- `public/audio/presenter/`: three cached phrase WAVs and frame-aligned narration master.
- `out/presenter/subtitles.srt`: exact phrase-level subtitle timing.
- `out/presenter/animated-presenter-demo-preview.mp4`: 1080 × 1920, 30-FPS preview.
- `out/presenter/validation.json`: technical/visual validation receipt.

Only my-profile.jpg was available. The second named photo WIN_20250510_15_22_47_Pro.jpg was not found; it was not invented or required to complete this demo. All prior videos and original photos remain unmodified, verified against `out/presenter/preserved-assets.json`.

## Presenter poses and animation

The built-in image generation tool created one 3-column × 2-row pose sheet from the authorized portrait, followed by a background-extraction pass. Both outputs are saved locally; no local image model was installed. Prompts are saved in `out/presenter/pose-prompts.txt`. The final transparent image retains its alpha channel and is displayed through CSS sprite viewports, without editing its source pixels.

Pose order: curious question; confident open-hand explanation; pointing screen-right; pointing screen-left; thoughtful hand-to-chin; friendly welcoming close. Each pose was visually inspected for likeness, visible hands, gesture direction, and expression. Generated likeness is approximate and the user can request a specific pose correction. Expressions are key poses, not phoneme/mouth animation. Do not claim realistic lip sync.

`PresenterGestureController`, `SpeechGestureTimeline`, and `FacialExpressionTimeline` select the intended state from actual narration timing. `AnimatedPresenter` selects the pose. `PresenterLayout` provides full, lower-third, left, and right arrangements; frame-based interpolation moves between them. The original photographs are never mirrored, regenerated in place, or overwritten.

The demo asks a question with a curious pose, explains with open hands and a lightbulb, points toward collected data, changes to a thoughtful pose beside the chart, and returns to a welcoming close. Captions remain in their own safe area.

## More visual teaching slides

`Slides.tsx` supplies a collection panel with simulated selection, exact response counters and progress, plus a three-step collect/analyze/present indicator. Charts reveal an explicitly illustrative dataset: A=40, B=35, C=25, total=100. A sample insight shows 40/100 = 40%. These are illustrative counts, not observed survey results or a population estimate. Highlights, pointing cues, and slide changes follow the voiceover. Interactivity in an MP4 is simulated animation, not clickable controls.

Reusable components are exported from `src/presenter/index.ts`. The optional `AvatarVideoSegment` component remains available for later motion clips, but is not used or needed for this demo.

## Voiceover

Reuse the existing authorized voice reference and VoxCPM2 CPU server, documented in `VOICEOVER-03.md`. The new generator reads and verifies `src/short03voiced/voice-model.json`; it uses the approved seed/settings without retraining. Previously approved voice-profile quality is reused; the full new demo is not falsely marked individually pronunciation-reviewed.

Exact narration:

តើស្ថិតិជាអ្វី? ស្ថិតិគឺជាវិទ្យាសាស្ត្រដែលទាក់ទងនឹងការប្រមូល ការវិភាគ និងការបង្ហាញទិន្នន័យ។

```powershell
npm run voice:presenter
```

The script measures each cached WAV, adds a short pause, aligns to 30 FPS, and builds the timeline. No speech time stretching. If no new speech is needed:

```powershell
.voice-venv/Scripts/python.exe -X utf8 scripts/presenter-voice.py --rebuild
```

The voice server may be stopped to free RAM after generation. Do not remove its reusable model cache or record another voice reference unnecessarily.

## Render and validate

```powershell
npm run typecheck
npm run stills:presenter
npm run preview:presenter
npm run check:presenter
```

Inspect all event stills and transition frames for pose cropping, hands, caption readability, Khmer shaping, diagram overlap and safe areas. `out/presenter/visual-review.json` records the actual review. Preview export retains the existing AAC fix: render the mix as PCM WAV separately, then encode AAC once during the final FFmpeg mux. The validation script cross-correlates decoded MP4 audio with the narration master at every phrase, independently of visual mouth movement.

Render scripts use installed Chrome and bundled Remotion FFmpeg. Override Chrome with REMOTION_BROWSER_EXECUTABLE if necessary. A changed voice file or pose sheet fails hash validation until timing/assets are rechecked. For a poor hand or expression, regenerate only a separate versioned pose asset and update the manifest after visual review. Keep original photographs and completed videos intact.

Earlier optional avatar-engine research is archived in `out/presenter/model-research-archive.md`; lip-sync and remote-GPU steps in that archive are superseded by the user's simplified scope and are not required by this workflow.

## Standing preference for future agents

The user approved this presenter style and asked future explainer, presentation and promotional videos to reuse it by default. Show the cutout directly on the slide, without a shaded card, border, shadow or bottom gradient. Persistent instructions are in the project and parent AGENTS.md, CLAUDE.md, and .cursor/rules/video-presenter.mdc. These apply within this workspace; the user can override them explicitly.
