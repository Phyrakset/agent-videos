# Sound design: voiceover + SFX + music bed (required in every video)

User requirement, 2026-11-22: **every video must have a voiceover and sound design**: action sounds such as mouse clicks, plus a soft background music bed, so the video feels professional. The approved voice is always the foreground. Sound supports what is on screen and never covers the speech.

## 1. Three layers

| Layer | Source | Level | Rule |
|---|---|---|---|
| **Voiceover** (required) | The user's authorized VoxCPM2 Khmer voice only (VIDEO-METHOD §1) | about −20 dBFS speech RMS, peaks ≤ −1.5 dBFS (set by `assemble.py`) | No music-only videos and no generic TTS. If the voice cannot be synthesized, follow VIDEO-METHOD §1 (existing phrases + reading cards) and say so. |
| **SFX** (required) | `public/audio/sfx/*.wav`, 19 one-shots | `gainDb` from `catalog.json` (about −10 to −18 dB) | One sound per visible action, landing on the action frame. |
| **Music bed** (required) | `bed-calm` (lessons), `bed-tech` (AI/product/tools), legacy `music-bed.mp3` | `MusicBed` defaults: −18 dB in holds, −26 dB under speech | Ducks automatically under every spoken phrase, with a 30-frame fade in and 45-frame fade out. |

All library sounds are **synthesized in this project** (`scripts/video-method/make-sfx.py`, fixed seeds), so there is no third-party licence to track. If a video needs a sound the library lacks, either add a function to `make-sfx.py` under a new id, or use a CC0 or royalty-free file with its source and licence recorded in `public/audio/<slug>/provenance.json`. Do not take audio from YouTube, TikTok, Facebook or commercial songs.

## 2. Which sound for which action

| On-screen action (catalog effect) | SFX |
|---|---|
| Simulated cursor press, option selected, button (`TapCursor`, choice interaction step 4) | `click` (`double-click` to open a file or app) |
| Typing a prompt, code or terminal command | `typing` trimmed with `durationFrames`, `key` for Enter |
| Checklist row, badge, token or bubble pops in (`checklist-pop`, `checklist`) | `pop` (one per row, ≥ 6 frames apart) |
| Think pause countdown (VIDEO-METHOD §6) | `tick` once per second |
| Answer reveal / correct | `chime-reveal` or `ding` |
| Wrong option / common mistake | `error-soft` |
| Snap zoom, zoom portal, zoom-through cut, dolly zoom | `whoosh` |
| Card fly-in, orbit start, scene change | `whoosh-short` |
| Panel slide, b-roll overlay, frame escape, chart wipe | `swipe` |
| Title or magazine cover, big number lands | `impact` (optionally preceded by `riser` ending on the same frame) |
| Phone mockup message, chat takeover | `notification` |
| Real photo / screenshot appears | `shutter` |
| Paper cutout, page flip | `paper` |
| Liquid glass, sparkle on a key term | `shimmer` |

Density: about 1 cue per 2–4 seconds on average, at most one every 12 frames, and the same sound at most once per 3 s (ticks excepted). Dense arithmetic and careful explanation get fewer sounds. Silence is allowed; random decoration is not.

## 3. Workflow (after `assemble.py`, before stills)

1. Draft cues: `npm run sfx:cues -- src/videos/<slug>/timeline.json [--bed bed-tech]` writes `src/videos/<slug>/sfx-cues.json` from the effect names, holds and scene changes.
2. **Align each cue to the exact action frame** in `Video.tsx` (cursor press frame, row-pop spring start, zoom peak). Delete cues that do not serve a moment, add missing ones, and set `"status": "aligned"`.
3. In the composition:
   ```tsx
   import {SfxTrack, MusicBed, speechSpans} from '../../components/SoundDesign';
   import sfx from './sfx-cues.json';
   import timeline from './timeline.json';
   // inside the root <AbsoluteFill>, next to the narration <Audio>:
   <SfxTrack cues={sfx.cues as any} />
   <MusicBed bed={sfx.bed as any} speech={speechSpans(timeline.items)} total={timeline.durationInFrames} />
   ```
   Copy only the sounds the video uses into the lesson-only public bundle (`public/audio/sfx/<id>.wav`).
4. Render as usual. The Remotion mix goes out as PCM (`separateAudioTo`), and AAC is encoded once in the final mux.
5. Run the audio gate:
   `npm run audio:qa -- out/<slug>/<slug>-final.mp4 public/audio/<slug>/narration.wav src/videos/<slug>/timeline.json --cues src/videos/<slug>/sfx-cues.json --json out/<slug>/<slug>-audio-qa.json`
   - **FAIL** (must fix): voice missing (r < 0.6), clipping (true peak > 0 dBTP), music/SFX too loud (speech-to-background median < 12 dB).
   - **WARN** (fix or report): loudness outside −20 to −13 LUFS (apply `suggestedMuxGainDb` as `-af volume=XdB` in the single mux), no audible bed, SFX cues not detected.
6. Record the bed, cue count, `audio-qa.json` result and any warnings in `<slug>-validation.json` and `DELIVERY.md`. Say plainly that no human listening test was done unless the user listened.

## 4. Do not

- Let music or SFX sit on top of a Khmer word the viewer must hear (key term, number). Move the cue to the gap or lower its gain.
- Time-stretch speech to fit a sound.
- Use a sound that implies a false meaning, such as a success ding on a wrong answer, or a sound effect implying real interaction in a simulated demo without the on-screen "simulated" context.
- Overwrite a library file a finished video used. Add a new id instead.

Verified 2026-11-22: a 6 s Node-API test render confirmed SFX timing, the bed fade and ducking. `audio_qa.py` on the Lesson 1.1 comparison edition correctly reported 0 SFX and a bed at −56 dBFS (too quiet), so older videos do not meet this standard. Do not change finished videos unless asked.
