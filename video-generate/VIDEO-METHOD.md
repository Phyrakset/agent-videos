# VIDEO-METHOD: read this first for every video

**Status:** user-approved method. On 2026-11-08 the user said the Lesson 1.1 comparison edition was "better" and asked that every AI agent use this method.

**Scope:** every explainer, lesson, presentation or promotional video in `D:/My Agent/video-generate`. Read this file before planning, scripting or rendering. The user's current request still overrides it. An instructions-only request must not trigger a render.

**Reference implementation:** use this as the pattern to copy, adapting it to each new topic.

- Composition: `Lesson11WhatIsAnLLMComparison`.
- Source: `khmer-stats-video/src/videos/lesson-1-1-what-is-an-llm-comparison/`, containing `plan.py`, `assemble.py`, `timeline.json` and `Video.tsx`.
- Entry files: `src/index-lesson-1-1-comparison.ts` and `src/RootLesson11Comparison.tsx`.
- Script templates: `khmer-stats-video/scripts/video-method/`.
- Notes: `knowledge/Build a Large Language Model (From Scratch)/videos/video-01-ai-guesses-the-next-word/comparison-edition/`.

## 0. Read order (mandatory)

0. `D:/My Agent/AGENTS.md` (how this workspace connects to the harness, the shared vault and VoxCPM) and, for a new book/PDF/video/web topic, `knowledge/NEW-BOOK-VIDEO-PIPELINE.md`. All steps below are driven by `khmer-stats-video/scripts/video-method/vp.py`.

1. This file.
2. `AGENTS.md` (workspace root), then `khmer-stats-video/AGENTS.md`.
3. `khmer-stats-video/.agents/skills/khmer-presenter-video/SKILL.md`, plus its `references/`: effects, accuracy, workflow, and, since 2026-11-22, **tools** and **tool-playbook** (Node, FFmpeg, Playwright: setup, capability map, proven recipes, judgment rules), **sound-design** (voiceover, SFX, music bed) and **real-images** (internet images, screenshots, research).
3a. Run the preflight: `cd khmer-stats-video && npm run tools:check`. Fix every FAIL before planning.
4. `SESSION-MEMORY.md`.
5. For book lessons, `knowledge/<book>/videos/NEXT-LESSON-VIDEO-PROMPT.md`.
6. Review the previous video, or the baseline edition, before storyboarding: its opening, its layout and its main effect.

## 1. Voice: always the user's authorized voice, never another

- **Preferred:** with a shell on the laptop, generate new phrases with the local VoxCPM2 server (`npm run voice:start`, then `scripts/video-narration.py`). The approved settings are in `private/voice/profile.json`.
- **Cloud session without a laptop shell:** the voice cannot be synthesized there. The GGUF model files are 1.7 GB and 1.8 GB, above the 400 MB transfer limit, and Hugging Face and ModelScope are blocked. In that case:
  1. Tell the user in one short message.
  2. Build the narration only from existing authorized-voice phrase files in `public/audio/<earlier-video>/chunks/`.
  3. Use only phrases whose wording fits. Never use phrases that translate an English technical term the user wants kept in English.
  4. Record each source file and its SHA-256 hash.
  5. Teach any points with no matching phrase by on-screen reading cards (step 3).
  6. Never substitute a generic text-to-speech voice, and never present music-only as narrated.
- Do not time-stretch speech. Timing always comes from measured sample counts.

## 2. Plan the video as a list of items (`plan.py`)

Each item has the form `(id, kind, ref_or_seconds, scene, pose, effect)`:

- `say` items reference a phrase WAV. `hold` items are tracked silent seconds.
- Poses: 0 curious, 1 explain, 2 point screen-right, 3 point screen-left, 4 thoughtful, 5 welcoming.
- Write the catalog effect name on every item. That makes the scene plan and effect cues one source of truth.

Proven hold lengths:

| Hold type | Length |
|---|---|
| Reading card | 3.0–4.4 s; up to 6 s for a two-column contrast |
| Think pause | 3.2–3.6 s, with a countdown ring |
| Simulated selection | about 1.4 s, cursor travels then presses |
| Final checklist reveal | about 4.6 s |

## 3. Coverage: teach the whole section

- List every substantive point in the assigned section, including sub-points and examples, before scripting.
- Map each point to a spoken item, or to a reading card on a hold. Keep a coverage table in `FACT-CHECK.md`, with a short source cue, the page and the status (Supported, Illustration, or re-check). Label illustrations on screen, e.g. «ឧទាហរណ៍បង្ហាញ» or "not from the book".
- Length follows the coverage. A full lesson running 2–3 minutes is fine.

## 4. Assemble audio and timeline (`assemble.py`)

- Read each phrase WAV (48 kHz mono PCM16). Add a 0.16 s pause after each phrase and round each item up to the 30 FPS frame grid. Holds become silence.
- Apply one common gain: about −20 dBFS speech RMS, with peaks at or below −1.5 dBFS.
- Write the following:
  - `public/audio/<id>/narration.wav`;
  - `src/videos/<id>/timeline.json`, with every item's `startFrame`, `durationFrames`, `speechFrames`, text, pose, scene and effect;
  - the SRT, built from the speech frames only.
- The composition reads `timeline.json`, so all scene states, captions and poses follow the measured audio.

## 5. Screen layout rules (1080 × 1920)

These rules fixed the overlap problems.

| Zone | Position |
|---|---|
| Top label | y ≈ 112 |
| Heading | y 178–330 (English heading plus a Khmer subline) |
| Main stage panels | y ≈ 430–950 |
| Presenter | 420 × 420 transparent cutout at top ≈ 985, ending about y 1405 |
| Captions | fixed area at y ≈ 1420–1570, Noto Khmer about 38 px, line height about 1.6 |

Placement rules:

- **Presenter.** Place by pose: pose 2 (pointing right) goes bottom-left, pose 3 (pointing left) goes bottom-right, and other poses go right, or centre for title and recap. No card, shadow, border or gradient. Never mirror the face.
- **Secondary cards** (reading cards, counters, target or spam panels) sit at y ≈ 975, 560 px wide, on the side **opposite** the presenter (the `cardBox()` helper). Never place them behind or over the person.
- **Live captions and live presenter (default for new videos since 2026-11-23, user request).** **Since 2026-11-24 live is the default of `K.Shell` for every video from every agent (Claude, Claude Desktop, Codex, Antigravity).** Finished older videos pin `live={false}` so they stay unchanged; never add `live={false}` to a new video, and when you copy an older lesson's Video.tsx, delete its `live={false}`. Captions show at most two lines at a time and follow the voice word by word: the spoken word is highlighted gold, spoken words are bright, upcoming words dimmed, English terms in the accent colour, page dots below. Timing comes from `speechRuns` and `env`, which `vp.py assemble` measures from each line's WAV (words move only while the voice sounds; sentences snap to the longest pauses). The presenter changes gesture at each sentence on long explaining lines (poses 0/1/5, short crossfade), alternates medium shot / close-up / slow push-in between lines, moves slightly with the loudness of the voice and nods on English terms, and glides when changing side. It uses only the saved pose photos: no face warping, no fake mouth movement. Older finished videos keep the block caption (no `live` prop) and are unchanged. Check in the stills that exactly one word is highlighted and the close-up does not cover stage content.
- **During holds,** the caption area shows a small label instead of a caption: «ពេលគិត · Think», «ជ្រើសរើស · Select», «អានលើអេក្រង់ · Read» or «ចម្លើយ · Answer».
- **Text size.** Body text 26 px or larger, labels 22–24 px or larger. Keep English technical terms intact and headings self-explanatory, e.g. "What Does 'Large' Mean in Large Language Model?". Never use a standalone translated term as a heading.

## 6. Teaching visuals that worked

- **Concrete contrast boards for concepts that are easy to confuse.** Example: Training Data shown as a stack of text pages next to Parameters shown as a grid of turning dials (learned values). Pages fly into the board (frame escape), then a two-row comparison card follows.
- **Choice interaction, in order:**
  1. Ask the question (spoken).
  2. Show the options.
  3. Think hold with a countdown ring and "?" bars.
  4. Selection hold: the cursor travels, presses with a ripple, and the choice snap-zooms.
  5. Reveal (spoken), with illustrative bars carrying no fake numbers.
  6. Explain why, then tie the result back to the concept (for example, the dials nudge).
- **Others:**
  - Nested zoom-portal rings for hierarchies.
  - Paper-cutout items sorted into labelled bins.
  - Attention beams drawn between tokens.
  - A magazine-style title for a new term.
  - A checklist pop recap after a quiz think pause.
- **A fresh visual identity per video:** palette, background motif, opening treatment and effect mix. Record it in `SCENE-PLAN.md`, in a table comparing it with the previous or baseline video.

## 7. Effects

Choose from `references/effects-catalog.json` (the saved "20 Video Effects") by teaching purpose. Typically use 8–10 effects per lesson. Name each one with its cue item in `SCENE-PLAN.md`. Each effect must visibly serve the explanation. Keep motion deterministic (`useCurrentFrame`, `spring`, `interpolate`), with no wall-clock timers or unseeded randomness.

## 7a. Sound design (required, added 2026-11-22)

Every video has three audio layers: the authorized **voiceover**, **SFX** on visible actions (mouse click on the cursor press, pop on checklist rows, whoosh on zooms, tick on think pauses, chime on reveals), and a ducked **music bed**. After `assemble.py`, draft cues with `npm run sfx:cues -- src/videos/<slug>/timeline.json`, align each cue to its action frame, and mount `SfxTrack` + `MusicBed` from `src/components/SoundDesign.tsx`. The full mapping and levels are in the skill's `references/sound-design.md`.

## 7b. Real images, web captures and the visual kit

**At least 3 real images per video** (user requirement, 2026-11-22), from research or the book, more wherever they teach; every other part uses the clearest drawn visual from the visual kit (`src/videos/visual-kit/`, skill `references/visual-kit.md`): flow steps, layer stacks, trees, comparisons, bar and line charts, matrices, key-point cards, code cards and book-figure redraws. Book figures: `npm run image:book` (skill `real-images.md` §2a). On-screen credits show the source only: never "screenshot" or a capture date.

Use real, openly licensed photos (`npm run image:find`, Wikimedia Commons and Openverse, licence-checked) and Playwright captures of real websites and tools (`npm run web:capture`) when the narration names a real thing. Look at every image, credit CC BY/BY-SA on screen, and list all credits in `DELIVERY.md`. **Plan images per part:** write `src/videos/<slug>/image-plan.json` (part title, teaching point, purpose, seven-point fitCheck), search for each part's point with `--sheet`, download with `--part`, and run `npm run image:review -- <slug>`. Each image must fit its own part, its content and the video title. See `references/real-images.md` §1a.

## 8. Build and render pipeline

1. Use a new slug, a new composition ID, and a **separate entry file** (`src/index-<slug>.ts` plus `src/Root<Name>.tsx`), so the shared `Root.tsx` and earlier compositions stay untouched. Copy the presenter sheet into `public/presenter/<slug>/`.
2. Typecheck (`npx tsc`).
3. **Stills before the full render.** Use `scripts/video-method/stills.mjs` at key item offsets (`"p03+60,h04+50,..."`) at half scale, then build a contact sheet (`sheet.py`) and look at it. Fix overlaps, empty panels, off-target cursors, lingering rings and z-order before rendering.
4. Render the video with a separate PCM mix (`render.mjs`: `audioCodec 'pcm-16'`, `separateAudioTo`). In the cloud, concurrency is at most the number of cores, and Chromium is at `/opt/pw-browsers/.../chrome`.
5. Mux once and normalize the colour range:

   ```
   ffmpeg -i video-only.mp4 -i mix.wav -map 0:v -map 1:a -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -crf 17 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart <slug>-final.mp4
   ```

   Remotion's JPEG frames come out full-range (`yuvj420p`). Always convert them to limited-range BT.709.
6. Make the preview: 540 × 960, CRF 24, audio copied.
7. Verify:
   - **Frame counts:** ffprobe `-count_frames` on both files.
   - **Audio sync:** `sync.py` cross-correlates decoded audio against `narration.wav` at the beginning, middle and end. The target is ≤ 1 frame; recent renders measured 0 ms.
   - **Effects:** `effects_review.py` builds a sheet of encoded frames at each effect's start, peak and settled state. Look at it.
   - **Audio:** `npm run audio:qa -- <final.mp4> <narration.wav> <timeline.json> --cues <sfx-cues.json> --json out/<slug>/<slug>-audio-qa.json`. It must not FAIL. If loudness warns, apply its `suggestedMuxGainDb` as `-af volume=XdB` in the single mux and re-run.
8. Write `<slug>-validation.json`: formats, hashes, sync results, audio-QA result (loudness, speech-to-background, SFX detected), fixes made after review, and a `notCompleted` list.

## 9. Delivery and record keeping

- **Outputs** go in `khmer-stats-video/out/<slug>/`: final MP4, preview MP4, SRT, `narration.wav`, timeline, `sfx-cues.json`, sync, audio QA, validation and the effects review image.
- **Notes** go in the lesson's knowledge folder: `DELIVERY.md` (with a **Media credits** section listing every real image or capture and its licence), `SCENE-PLAN.md` (with the SFX plan), `FACT-CHECK.md` (with source URLs and access dates) and `narration-table.md`.
- **Preservation:** never overwrite earlier editions. Confirm the baseline MP4's size and modification time are unchanged.
- **Records:** update `SESSION-MEMORY.md`, plus `LESSON-ORDER.md` when the lesson is in the queue.
- **Reply to the user with:**
  - direct links to the new MP4, and to the baseline when comparing;
  - the measured runtime;
  - a short comparison table covering coverage, terminology, pacing, visual style and interaction;
  - an honest list of checks not completed, for example no human listen to the pronunciation, no physical phone test, or no PDF re-read.

## 10. Professional quality gate (every video, every agent)

Do not report a video as done until each line is true, or is listed under "not completed" in the reply:

| # | Check | How |
|---|---|---|
| 1 | Preflight passed | `npm run tools:check` |
| 2 | Facts verified from opened primary sources; numbers recomputed | `FACT-CHECK.md` with URLs and dates |
| 3 | Topic-specific title in the opening, the composition ID and the filenames | stills + file list |
| 4 | Authorized Khmer voiceover on every spoken item; English terms kept | timeline + listen notes |
| 5 | SFX aligned to visible actions; music bed ducked under speech | `sfx-cues.json` status `aligned`; `audio-qa.json` no FAIL; speech-to-background ≥ 15 dB |
| 6 | Loudness −20 to −13 LUFS, true peak ≤ −1.0 dBTP | `audio-qa.json` |
| 7 | 8–10 catalog effects, each visible at start, peak and settled | effects review sheet |
| 8 | At least 3 real images (research or book), each fitting its own part, teaching point and the video title; licensed and credited (source only, no "screenshot"/date); other parts use a named kit visual | `image-plan.json` all `verified`; `npm run image:review` no FAIL; review sheet looked at |
| 9 | No overlap: captions, presenter (no card or shadow), stage panels | stills contact sheet |
| 10 | Sync ≤ 1 frame at start, middle and end; frame counts match | `sync.py`, ffprobe |
| 11 | Single AAC encode, limited-range BT.709 | ffprobe on final |
| 12 | Earlier videos untouched | size and mtime of the baseline |


### Caption reference reaffirmed — 2026-11-24
For the current unfinished lesson and all future videos, match `knowledge/references/live-captions-2026-11-24.png`: use `<K.Shell live captionBudget={46} />`, at most two readable caption lines per page, one yellow/gold active-word highlight with dark text, bright completed words, dim upcoming words, accent-coloured English terms, and page dots. Apply this when claiming an already-prepared lesson too; older prepared files may omit `live`. Measure timing from the actual authorized narration, pause the highlight with speech pauses, and inspect early/middle/late words and page changes in the encoded output. The existing `LiveCaption` energy/weighted-text timing is approximate, not forced word alignment; never claim exact spoken-word boundaries without verification. Preserve Khmer shaping and keep captions clear of the presenter and stage. Do not rerender or alter finished lesson compositions solely to change captions.
