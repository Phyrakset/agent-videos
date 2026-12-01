# Scene plan · Lesson 1.1 · What Is a Speech-to-Speech Model?

Source: AI Voice and Smart Slides · slug `lesson-1-1-speech-to-speech-basics` · composition `Lesson11WhatIsASpeechToSpeechModel` · scaffolded 2026-11-23 (Codex), prep completed 2026-11-23 (claude-code). First video of this source. Live captions + live presenter (`<K.Shell live />`).

## Visual identity (must differ from the previous video)

| | Previous video (Build an LLM, Appendix A.8, last delivered) | This video |
|---|---|---|
| Palette / motif | book series palette | deep teal `#071f24` → `#123b40`, mint `#8aecd1`, amber `#ffc778`, coral `#ff9b95`; ring motif (sound waves) |
| Opening treatment | book lesson title | title card "What Is a Speech-to-Speech Model?" with chips Cascade / End-to-end / Hybrid, Khmer subline «សំឡេងចូល → សំឡេងចេញ» |
| Central visual or interaction | code / tensor cards | 3-box cascade chain vs one-box end-to-end model; latency bar ASR+LLM+TTS; "ASR error →" chip travelling along the chain; BLEU bar chart 38 vs 32 |
| Effect mix (catalog names) | — | headline, b-roll-overlay, checklist-pop, growth-curve, frame-escape, zoom-portal, orbit, chat-takeover, zoom-through, checklist, prediction (think + select + reveal) |

## Scenes (one teaching idea each)

| Item | Scene | Teaching point | Visual (kit) | Pose | Effect | SFX | Real image? |
|---|---|---|---|---|---|---|---|
| l01 | title | hook: why the wait and the flat voice (illustration) | Title card | 0 | headline | whoosh-short | no |
| l02 | definition | S2S = speech in, speech out | RealImage | 1 | b-roll-overlay | shutter | microphone.jpg |
| l03 | output | output must be speech, not text | RealImage | 2 | b-roll-overlay | shutter | speaker.jpg |
| l04 | terms | ASR / LLM / TTS | FlowSteps (vertical) | 3 | checklist-pop | whoosh-short | no |
| l05 | cascade | three models in a row | FlowSteps horizontal 3-box | 4 | checklist-pop | whoosh-short | no |
| l06 | latency | waits add up; Unmute median 2.1 s | FlowSteps + latency bar + SourceTag | 5 | growth-curve | whoosh-short | no |
| l07 | errors | ASR error passes along | FlowSteps + travelling "ASR error →" chip | 0 | frame-escape | whoosh-short | no |
| l08 | bleu | SLM 38 vs cascade 32 | BarChart (own numbers from SLM §7.4) | 1 | growth-curve | whoosh-short | no |
| l09 | bleu | 38 − 32 = 6 BLEU points; "presumably ASR errors" | FlowSteps | 2 | headline | whoosh-short | no |
| l10 | prosody | text drops tone / emotion / prosody | FlowSteps | 3 | checklist-pop | whoosh-short | no |
| l11 | e2e | one model, audio tokens in and out | FlowSteps horizontal (1-box model) | 4 | zoom-portal | whoosh-short | no |
| l12 | moshi | Moshi full-duplex | FlowSteps + concept-redraw citation | 5 | orbit | whoosh-short | no (CC BY-NC-SA: redraw) |
| l13 | lfm | LFM2-Audio real end-to-end model | RealImage | 0 | b-roll-overlay | shutter | lfm2-card.png |
| l14 | hybrid | KAME front end + back-end oracle | FlowSteps + SourceTag "Redrawn from Kuroki et al. 2025, Fig. 2" | 1 | checklist-pop | whoosh-short | no (arXiv licence: redraw) |
| l15–l17 | example1–3 | bank → tank illustration, cascade vs end-to-end | FlowSteps + error chip; heading label «ឧទាហរណ៍បង្ហាញ · មិនមែនពីប្រភព» | 2/3/4 | chat-takeover / frame-escape / zoom-through | whoosh-short | no |
| l18 | limits | end-to-end costs | FlowSteps | 5 | checklist | whoosh-short | no |
| l19 | limits2 | cascade strengths; neither is best | Compare board Cascade vs End-to-end | 0 | checklist | whoosh-short | no |
| l20 | mistakes | two common mistakes | FlowSteps | 1 | headline | whoosh-short | no |
| l21 | recap | 4 key-point cards | FlowSteps | 2 | checklist-pop | whoosh-short | no |
| l22–h02 | quiz | Which design loses the speaker's emotion? | Quiz + ThinkRing + cursor | 3/4/2 | prediction, think, snap-zoom | tick ×3, click | no |
| l23 | answer | A · Cascade, with caveat | FlowSteps | 4 | answer reveal | chime-reveal | no |
| l24 | next | codec → audio tokens (L02) | FlowSteps | 5 | headline | whoosh-short | no |

## Sound

SFX cues are generated in `Video.tsx` from the timeline (whoosh-short per item, shutter on image items, tick ×3 on the think hold, click on the selection, chime on the answer). Music bed `bed-tech`, ducked under speech via `speechSpans`. Re-check alignment with `npm run sfx:cues` after `vp.py assemble`.

## Coverage (LESSON-PLANS L01)

| Plan step | Item(s) |
|---|---|
| A Hook | l01 |
| Step 1 Definition | l02, l03 |
| Step 2 Three helper words | l04 |
| Step 3 Cascade | l05 |
| Step 4 Why slow | l06 |
| Step 5 Errors pile up (BLEU 38 → 32) | l07, l08, l09 |
| Step 6 What is lost | l10 |
| Step 7 End-to-end | l11, l12, l13 |
| Step 8 Hybrid (KAME) | l14 |
| D Example (bank/tank, labelled illustration) | l15, l16, l17 |
| E Limitations | l18, l19 |
| F Mistakes | l20 |
| G Key points | l21 |
| H Quiz | l22, h01, h02, l23 |
| I Next | l24 |
