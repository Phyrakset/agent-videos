# Select effects for clear, professional Remotion videos

User preference saved 2026-11-02: agents should know when to use the effects suggested by the supplied “20 Video Effects Created by Claude” screenshot to make future videos more engaging and polished. Select effects for the actual script; do not insert all twenty into every video.

Read `effects-catalog.json` for the twenty reference slots, stable planning IDs, use cases, implementation hints and limitations. The catalog is a planning reference, **not an installed twenty-component effect pack**. Inspect existing components first; implement a missing effect only when the current video needs it. Do not claim an effect is available, tested or identical to the tutorial merely because it appears in the catalog.

The original screenshot is saved unchanged at `../assets/video-effects-20-reference.png` relative to this reference directory. It is a style reference, not a supplied presenter asset, verified tutorial, motion demonstration or reusable source-code license. The screenshot's person must not replace the user's saved presenter. Do not reproduce its creator branding, social-app UI or watermarks in the user's videos.

Some labels are obscured: #6 “Headline Stor…”, #16 “Gree…”, #17 “Fram…”, and #18 “Digital …m”. Working interpretations are explicitly marked in the catalog. Do not invent their full original names or claim to have watched the underlying video. Use confirmed effects or a plainly described alternative; request the original video only if an exact replica of an unclear effect is actually required.

## Choose by teaching purpose

- Opening question/title: a clear headline reveal, restrained snap zoom, studio reveal or magazine-style title when suited to the video type.
- Explain relationships: orbit icons around a central concept, a portal into the relevant diagram, or a contextual overlay. Keep actual numbers and captions readable.
- Walk through a method: checklist/checklist pop, step highlights, progressive equations and chart reveals. Hold completed results long enough to understand them. During dense arithmetic, reduced motion is usually the best choice.
- Show measured change: a data-driven growth curve, with truthful axis scale, units, values and illustrative/observed labels. Animate the reveal rather than inventing an intermediate claim.
- Show a survey/app/product workflow: phone mockup, simulated selection and chat takeover. Clearly label fictional conversations/respondents; do not fabricate real testimonials or findings.
- Shift between connected ideas: zoom-through cut or zoom portal with a meaningful common anchor. Preserve orientation and reading time; avoid transitions that jump over reasoning.
- Add context/evidence: a sourced/authorized B-roll overlay or paper cutout. Keep the source bitmap intact and clearly distinguish illustration from evidence.
- Closing: a comment/chat cue or checklist recap aligned with the actual invitation to act.

Use a coherent small set of effect families throughout a video. Prefer one dominant motion at a time, plus unobtrusive emphasis if useful. An effect should guide attention, reveal structure, or establish context. “Make it more standard/quality” does not mean continuous movement, excessive blur, flashy transitions or a new visual style every scene.

## Plan and implement from narration

Record an effect cue in the new video's data-driven scene configuration, for example:

```json
{
  "effectId": "checklist-pop",
  "purpose": "Reveal the completed data-cleaning step when it is explained",
  "cueRef": "s03-02",
  "target": "cleaning-checklist-row-2",
  "startFrame": 420,
  "durationInFrames": 15,
  "params": {"emphasis": "gentle"},
  "implementationStatus": "planned"
}
```

The numbers above illustrate the schema; derive real frames from the new measured narration. `cueRef` must refer to that video's actual phrase/semantic timeline. Stable catalog IDs identify intended effects; they are not imports or callable runtime APIs. Change implementation status to implemented/verified only after the actual component and review exist.

Reuse `src/components/anim.ts` easing/spring/seeded-random helpers, `src/presenter/` components, and existing teaching visuals before adding code. When implementing a missing reusable effect, give it explicit typed props for timing, target/children and parameters; export it from the actual module and document that real import path. Do not add speculative dependencies or build all unused effects for an instructions-only request.

Use `useCurrentFrame()`, composition FPS, `interpolate`, `spring`, deterministic SVG/CSS transforms/masks and seeded randomness where needed. Avoid wall-clock timers, unseeded randomness, uncontrolled CSS keyframes or animations depending on browser interaction. Keep effect state reproducible at an arbitrary frame.

Keep subtitles and essential UI in a stable overlay outside scene camera transforms. Do not scale or distort Khmer glyphs to create an effect. Animate a surrounding container, mask, highlight or underline while preserving readable text. Zoom/pan original assets through layout without changing source pixels. Do not warp the user's face, mirror their identity to reverse a gesture, or synthesize new body motion merely to satisfy a catalog name.

The user's no-presenter-background rule still applies: a frame escape, glass panel, paper card or magazine layout must not introduce a shaded card, border, shadow or bottom gradient around the person. Frame diagrams/media separately; place the transparent presenter directly over the slide.

Dolly-zoom/orbit treatments from a flat asset are 2D simulations, not verified 3D camera motion. Prefer SVG/CSS layers when sufficient. Glass/blur/perspective treatments should earn their rendering cost; preserve contrast and remove them if they slow the pipeline or obscure content. Sound cues are required on visible actions (see `sound-design.md` for the effect-to-SFX map). They must remain below speech and serve the action rather than cover it.

## Quality gate

For each selected effect, verify its purpose, narration cue, target and implemented component. Inspect its start, peak and settled state, plus longest captions and the mobile safe area. Ensure it does not hide a calculation, imply a false data trend, point away from the target, blur identity/text, or reveal a quiz answer early. Allow the result to settle before the next concept or clip boundary.

Check actual encoded output and audio alignment using the established workflow. Keep master/clip cuts accurate. Record only effects truly implemented and reviewed in that video's QA notes; retain earlier videos unchanged. Update the local second memory with explicit user feedback on effect strength/style after a meaningful session.
