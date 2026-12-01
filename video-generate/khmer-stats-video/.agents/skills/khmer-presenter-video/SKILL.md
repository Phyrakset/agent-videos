---
name: khmer-presenter-video
description: Create explainer, educational, presentation, or promotional videos in this local Remotion workspace from the user's script and video type, using their saved presenter poses and approved Khmer cloned voice.
---

> **READ FIRST, before any video work:** `D:/My Agent/video-generate/VIDEO-METHOD.md` is the user-approved method from the Lesson 1.1 comparison edition (2026-11-08). It covers the voice rules, the item plan with think and reading holds, full section coverage, layout zones, the choice interaction, effects, the stills-first render, the single AAC mux with range normalization, sync and effects QA, and the delivery report. Every agent (Claude, Codex, Cursor and others) must read it, together with this file, before planning, scripting or rendering a video. The user's current request overrides it, and an instructions-only request must not trigger a render.

> **ALSO REQUIRED (2026-11-22): tools, sound and real images.** Every video uses **Node** (Remotion), **FFmpeg** (full build 9.1, plus Remotion's minimal build for the mux) and **Playwright** (real web screenshots and scroll B-roll). Every video has the authorized Khmer **voiceover**, **SFX** on visible actions (mouse clicks, pops, whooshes, ticks, chimes) and a ducked **music bed**. Use **at least 3 real, licensed images** per video (research, official sources or the book) and online primary-source research, and explain every other part with the clearest visual from the **visual kit** (diagrams, charts, key-point cards, code cards, book-figure redraws). On-screen credits show the source only: never "screenshot" or a capture date. Run `npm run tools:check` in `khmer-stats-video/` first, then read the skill references `tools.md`, `sound-design.md`, `real-images.md` and `visual-kit.md`, and pass the quality gate in `VIDEO-METHOD.md` §10.

> **NEW SOURCE OR NEW VIDEO (2026-11-22):** read `D:/My Agent/AGENTS.md` (map of video-generate, multi-ai-harness, AI-Shared-Brain vault, VoxCPM) and `knowledge/NEW-BOOK-VIDEO-PIPELINE.md`. Run everything through `python scripts/video-method/vp.py` in `khmer-stats-video/` (new-source → extract → new-video → draft/stills → voice → assemble → export → qa). Script map: `khmer-stats-video/scripts/video-method/README.md`.


# Khmer presenter video workflow

Project: `D:/My Agent/video-generate/khmer-stats-video`. Work in this existing project and read its `AGENTS.md`. A script and video type are sufficient to begin; infer routine layout, pacing and filename choices. Ask only for genuinely missing subject/product facts. Explicit user preferences override these defaults. Do not render a new video when the user only requests saving instructions or assets.

Before planning another video, read the [local second memory](<D:/My Agent/video-generate/SESSION-MEMORY.md>) for the user's tone/style preferences, canonical assets, approved voice setup and latest verified example. After meaningful video sessions, update that curated handoff with demonstrated changes or explicit user feedback. Keep current user instructions authoritative; do not treat memory as automatic access to unrelated chats.

## Outcome and standing preferences

- Produce an accurately explained, visually clear video with the user's authorized Khmer cloned voice, contextual presenter expressions/body-language poses, animated teaching visuals, and synchronized Khmer captions. English technical terminology is welcome.
- Reuse `public/presenter/presenter-poses-v2.png`. Show the cutout person directly on the slide: no shaded card, rectangular backdrop, border, drop shadow or bottom gradient around the presenter.
- Pose cells, reading order in a 3-column × 2-row sheet: curious question; confident open-hand explanation; pointing screen-right; pointing screen-left; thoughtful analysis; welcoming close. Keep square proportions and never mirror the face to reverse a gesture.
- Reuse the approved VoxCPM2 voice, natural pace, and professional low-volume music mix. Lip sync is not required. This is generated key-pose animation, not continuously synthesized human motion.
- Preserve original photos, completed compositions, audio and rendered videos. Use a new video/edition ID and separate output directory. Do not regenerate presenter images or retrain/download the voice model for each video.
- Explain thoroughly for beginners: show reasoning, worked examples and what the results mean rather than listing definitions. For a long explanation, deliver a series of approximately one-minute-plus clips (aim around 60–90 seconds, flexible for a complete idea), with as many meaningful parts as needed. Preserve the full explanation; never rush speech or omit essential steps to force a single Short. Split at semantic boundaries, never mid-sentence or midway through an unexplained calculation step. If a longer worked example spans paired clips, label them clearly and recap the inputs/previous result in the continuation. Each clip needs a topic-specific title, part number, brief context and natural ending. Derive actual lengths from narration. Save the lesson master, numbered posting clips, per-clip subtitles/timelines and an ordered viewing list. These are the user's defaults unless overridden.

## Specific video titles

For book lessons, map the script and visuals to all substantive points in the assigned section and sub-lessons before requesting approval. Make the complete lesson master as long as the material needs at natural pace. A minute is not a limit. Use purposeful style effects in every video, selected from the effects catalog and verified against the measured narration and rendered frames. Keep any shorter posting copies separate from the complete master.

Keep technical terms and acronyms in their original English form throughout Khmer narration, captions, and slides. Explain their meaning in natural Khmer prose without translating the labels.

Use the saved “20 Video Effects” catalog on every video. Put the selected effect names and cues in the scene plan, implement visible motion that supports the explanation, and sample its start, peak, and settled state. When a scene asks learners to make a choice, give them thinking time and visibly animate a simulated selection before revealing the answer.

Review the preceding video before storyboarding. Give each new video its own opening treatment, central visual or simulated interaction, and mix of catalog effects. Vary composition, framing, diagram or demo format and pacing with the material. Record the specific visual idea and how it differs from the preceding video in the scene plan, then confirm it is visible in the render. Reuse the saved presenter, legible typography and stable caption area for continuity.

Every new video needs a clear, accurate title specific to its actual topic and purpose. Use the user's supplied title when it fits; otherwise derive an appropriate title from the script. Prefer readable Khmer with English technical terminology where helpful. Do not reuse a previous video's topic, title or series number as a placeholder, and avoid vague titles such as “Explainer Video” or misleading promotional claims.

Show the specific title in the opening/title slide. Keep the topic consistent across the composition's unique descriptive ID, project/output slug, MP4/preview/SRT filenames, delivery notes, and any requested publishing metadata. Use a filesystem-safe slug rather than forcing Khmer punctuation into filenames. The human-readable title and identifier need not have identical formatting, but must clearly identify the same video. Give split copies the same base topic plus “Part 1”, “Part 2”, etc.; editions may add a clear version suffix. Check the rendered opening and final deliverable names for stale titles before delivery. Never rename or overwrite completed videos merely to apply this default retroactively.

## Accurate knowledge and arithmetic

Before writing or rendering teaching material, follow [references/accuracy.md](references/accuracy.md). Research the actual topic using authoritative primary sources, distinguish established facts from assumptions, and independently check every numerical result. A supplied script is narration source, not proof its claims are correct. Resolve material factual errors before speech synthesis; if exact wording is required, explain the correction needed rather than silently changing it.

For addition, subtraction, multiplication, division, percentages, statistics and other calculations: compute independently in code, state units and rounding, label synthetic examples, and verify that equation, chart, spoken number and subtitle all agree. Save source attribution and calculations alongside the new video's source. Do not claim unsupported product benefits or invented research results in promotional videos.

## Reuse the proven implementation

When planning visuals, read [references/effects.md](references/effects.md) and choose relevant entries from its twenty-slot effects catalog. The user wants polished, more engaging Remotion videos with context-appropriate effects. Use effects to explain/highlight, not as a mandatory twenty-effect checklist. Preserve narration pace, readable Khmer captions, the transparent presenter style and factual chart accuracy. The catalog is planning guidance; verify an actual implementation exists before claiming an effect is callable or tested.

Read [references/workflow.md](references/workflow.md) for new-video steps, local commands, asset paths, voice settings, audio export and verification. The completed example is `DataScienceShort03Presenter`, in `src/short03presenter/` (its rendered outputs are no longer in the workspace; for the current pattern use a kit-based lesson such as `src/videos/lesson-7-9-conclusions/` or scaffold one with `vp.py new-video`). Read `VIDEO-03-PRESENTER.md` for that example. It is an example to adapt, not a fixed Data Science script to repeat.

- Narration first: split semantic phrases, synthesize/cache, measure actual WAV sample counts. Derive scene, gesture and caption timing from that audio; never rush speech to fit estimated video length.
- Use one clear teaching idea per slide and visual progression: relevant images or SVG/React diagrams, simulated selections/touch, collection progress, chart reveals, comparisons and focus highlights. Match gestures to the meaningful narration phrase.
- Keep essential diagrams and subtitles unobstructed. Default 1080 × 1920 at 30 FPS, with Khmer-compatible bundled fonts. Let measured speech determine final duration; for longer scripts, create shorter posting copies at semantic boundaries without cutting sentences.
- Preview representative frames including longest captions and alternate chart states; inspect likeness, hands, gesture direction, Khmer shaping, units, layout and mobile safe areas. Then render the final MP4, inspect encoded frames and verify audio alignment near the beginning, middle and end.
- Preserve the AAC fix: render the Remotion audio mix separately as lossless PCM WAV and encode AAC only once during final FFmpeg muxing. A passing audio correlation check verifies track timing, not visual lip sync.

Deliver final MP4, smaller preview, script, voice-only audio, SRT, timeline, source/calculation notes, and validation receipts locally in the new video's folder. Link the usable files in the reply. Do not publish or upload them unless requested.

## Tools, sound design and real images (required since 2026-11-22)

Run `npm run tools:check` before planning. Then read:

- [references/tool-playbook.md](references/tool-playbook.md): **what each tool can do and how to decide yourself.** It has a job-to-tool map, 19 recipes proven on this laptop (`npm run tools:selftest`), allowed vs. not-allowed choices, and known pitfalls. Use your own judgment within those rules.
- [references/tools.md](references/tools.md): Node/Remotion, the two FFmpeg builds and what each can do, and Playwright web captures. Includes a command table.
- [references/sound-design.md](references/sound-design.md): voiceover + SFX + music bed in every video. Covers the action-to-sound map, levels, the `SfxTrack`/`MusicBed` component, the `sfx_cues.py` draft and the `audio_qa.py` gate.
- [references/real-images.md](references/real-images.md): the **per-part image plan** (each image must fit its own part, teaching point and the video title, checked with `npm run image:review`), when a real image teaches, licence-checked sources (`find-image.py`), checking images by eye, on-screen credits, the internet research standard, and provenance.
- [references/visual-kit.md](references/visual-kit.md): **which visual explains each part**: flow steps, layer stacks, trees, comparisons, bar/line charts, matrices, key-point cards, code cards, real-image frames and book-figure redraws (`src/videos/visual-kit/`, gallery `npm run visual:gallery`). Every video needs at least 3 real images; book figures come from `npm run image:book`.

Deliver only after the quality gate in VIDEO-METHOD §10. Record the audio-QA result and media credits in the validation JSON and `DELIVERY.md`.
