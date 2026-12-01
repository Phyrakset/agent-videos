# Standing video creation preferences

> **READ FIRST, before any video work:** `D:/My Agent/video-generate/VIDEO-METHOD.md` is the user-approved method from the Lesson 1.1 comparison edition (2026-11-08). It covers the voice rules, the item plan with think and reading holds, full section coverage, layout zones, the choice interaction, effects, the stills-first render, the single AAC mux with range normalization, sync and effects QA, and the delivery report. Every agent (Claude, Codex, Cursor and others) must read it, together with this file, before planning, scripting or rendering a video. The user's current request overrides it, and an instructions-only request must not trigger a render.

> **ALSO REQUIRED (2026-11-22): tools, sound and real images.** Every video uses **Node** (Remotion), **FFmpeg** (full build 9.1, plus Remotion's minimal build for the mux) and **Playwright** (real web screenshots and scroll B-roll). Every video has the authorized Khmer **voiceover**, **SFX** on visible actions (mouse clicks, pops, whooshes, ticks, chimes) and a ducked **music bed**. Use **at least 3 real, licensed images** per video (research, official sources or the book) and online primary-source research, and explain every other part with the clearest visual from the **visual kit** (diagrams, charts, key-point cards, code cards, book-figure redraws). On-screen credits show the source only: never "screenshot" or a capture date. Run `npm run tools:check` in `khmer-stats-video/` first, then read the skill references `tools.md`, `sound-design.md`, `real-images.md` and `visual-kit.md`, and pass the quality gate in `VIDEO-METHOD.md` §10.

> **NEW SOURCE OR NEW VIDEO (2026-11-22):** read `D:/My Agent/AGENTS.md` (map of video-generate, multi-ai-harness, AI-Shared-Brain vault, VoxCPM) and `knowledge/NEW-BOOK-VIDEO-PIPELINE.md`. Run everything through `python scripts/video-method/vp.py` in `khmer-stats-video/` (new-source → extract → new-video → draft/stills → voice → assemble → export → qa). Script map: `khmer-stats-video/scripts/video-method/README.md`.

These defaults apply to future explainer, educational, presentation and promotional videos unless the user specifies otherwise.

## Presenter

- Always reuse `public/presenter/presenter-poses-v2.png`: the user's approved six-pose identity-based presenter sheet. Avoid regenerating it for every video.
- Display only the cutout person directly on the slide background. No presenter card, shaded rectangle, border, box shadow, drop shadow or bottom gradient.
- Match pose and expression to the narration: curious question (cell 0), open-hand explanation (1), pointing screen-right (2), pointing screen-left (3), thoughtful analysis (4), welcoming close (5).
- Sheet layout: three columns, two rows, reading order; preserve square cell proportions. Never mirror the face to reverse a pointing gesture.
- Use contextual body-language pose changes, lightbulb/question reactions, chart focus and smooth layouts. Lip sync is not required; do not add a lip-sync engine or remote-GPU prerequisite.
- Reuse `src/presenter/` components. Read `PRESENTER.md`; use `AnimatedPresenterDemo` as the working example.
- Original photos are immutable. Generated pose assets are separate. The first sheet is also saved as `public/presenter/presenter-poses-studio.png`.
- The second photo `WIN_20250510_15_22_47_Pro.jpg` was not available during setup; do not assume it exists.

## Voice, slides and verification

- Reuse the approved VoxCPM2 profile in `src/short03voiced/voice-model.json` and authorized reference at `D:/My Agent/video-generate/my-voice/my-voice.ogg`. Read `VOICEOVER-03.md`; no new reference recording or voice retraining for each video.
- Generate semantic speech segments first. Actual WAV duration controls slides, gestures and Khmer captions; preserve natural narration speed.
- Default video format: 1080 × 1920, 30 FPS. Build explanatory slides with clear visual progression, collection/selection simulations, chart reveals and accurate illustrative labels.
- Keep the presenter away from essential diagrams and subtitles. Verify likeness, hand anatomy, correct pointing direction, Khmer shaping and mobile safe areas.
- Preserve the AAC fix: export the Remotion mix separately as PCM WAV and encode AAC once in the final mux. Check encoded audio synchronization.
- Preserve completed compositions and rendered videos. Create a separate composition/output for each new video or edition.
- Accurately describe the presenter as generated key poses with frame-based animation, not continuously synthesized human video.

## Reusable video skill and factual accuracy

Before creating another video, read `.agents/skills/khmer-presenter-video/SKILL.md` and its relevant references. This is the reusable workflow for a new script plus video type. Reuse project-local assets and voice settings. Verify teaching claims against authoritative primary sources, independently compute every numerical result, and align the spoken value, chart/equation, captions and presenter gesture. Label illustrative data and record sources, calculations and actual QA. Instructions-only requests must not trigger a video render.

- Every new video must have a clear title specific to its actual topic/purpose, shown in its opening and consistently reflected in its descriptive composition ID, output filenames and delivery notes. Respect a suitable user-supplied title; never carry over a stale prior-video title. Split copies retain the topic and add part numbers. Preserve completed videos.
- **Live captions on every new video (user, 2026-11-24):** captions stream word by word with the spoken word highlighted, and the presenter changes pose and shot. `K.Shell` does this by default. Never pass `live={false}` in a new video; if you copy an older lesson's Video.tsx, remove its `live={false}`. Check the stills: exactly one highlighted word, at most two caption lines.

## Tools, sound design and real images (standing preference, 2026-11-22)

- **Preflight first:** `npm run tools:check`. Every FAIL blocks the video.
- **Node** runs Remotion and the pipeline scripts. **FFmpeg:** prefer the full build (on PATH in new shells, located by `scripts/video-method/_tools.py`). Remotion's bundled FFmpeg has no overlay, xfade, drawtext, tile or select. **Playwright** (Python) captures real websites, tools and docs as 2× screenshots or smooth scroll B-roll (`npm run web:capture`). Details: skill `references/tools.md`. **What each tool can do, and freedom to combine them with your own judgment:** `references/tool-playbook.md` (19 recipes proven by `npm run tools:selftest`, plus the limits you must not break).
- **Every video has sound design:** the authorized voiceover, plus SFX on visible actions, plus a music bed ducked under speech. Use the project-generated library `public/audio/sfx/` (royalty-free) with `src/components/SoundDesign.tsx`. Draft cues with `npm run sfx:cues`, align each to its action frame, and gate the final with `npm run audio:qa`. Details: `references/sound-design.md`.
- **Real images and research:** use openly licensed real photos (`npm run image:find`, Wikimedia Commons, licence-filtered with provenance) and official screenshots when the narration names a real thing. Plan images **per part** in `image-plan.json`: each image must support that part's teaching point and match its heading and the video title. Compare candidates on the `--sheet`, download with `--part`, and pass `npm run image:review`. Look at every image, credit CC BY/BY-SA on screen, and research facts from opened primary sources with URLs in `FACT-CHECK.md`. Details: `references/real-images.md`.
- Finish with the 12-point quality gate in `VIDEO-METHOD.md` §10, and list anything not verified.
