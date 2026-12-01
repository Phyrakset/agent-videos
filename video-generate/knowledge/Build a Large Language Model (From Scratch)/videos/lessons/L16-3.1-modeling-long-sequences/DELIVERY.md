# Lesson 3.1 — The Problem with Modeling Long Sequences (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **127.37 s**, 1080 × 1920, 30 FPS, 3821 frames. Composition `Lesson31ModelingLongSequences`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-3-1-modeling-long-sequences/lesson-3-1-modeling-long-sequences-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-1-modeling-long-sequences/lesson-3-1-modeling-long-sequences-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-1-modeling-long-sequences/lesson-3-1-modeling-long-sequences.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-1-modeling-long-sequences/lesson-3-1-modeling-long-sequences-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-1-modeling-long-sequences/lesson-3-1-modeling-long-sequences-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-1-modeling-long-sequences/lesson-3-1-modeling-long-sequences-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-3-1-modeling-long-sequences/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 18 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-3-1-modeling-long-sequences/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of §3.1: why word-by-word translation fails (Figure 3.3), encoder-decoder roles, how an RNN feeds each step's output into the next step, the hidden state, the decoder starting from the final state, the key limitation (no access to earlier encoder states, so context is lost over long dependencies), and the motivation for attention.
- A dashed preview of attention (the decoder reaching every state) bridges to §3.2.
- The illustrative curve is labelled on screen as not from the book.

## QA performed on the encoded draft
- Final and preview decode to lesson-3-1-modeling-long-sequences-final.mp4: 127.38 s, lesson-3-1-modeling-long-sequences-preview.mp4: 127.38 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 27 encoded frames reviewed (start, peak and settled for 9 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 383 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 18.0 s for think, select, answer and reading time.
- Fixes after the still review: Lock glyph replaced with a drawn ✕ (no emoji font in the renderer).

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page range pp. 52–53 is from LESSON-ORDER.md (PDF unavailable).
- Recollection-based statements marked re-check in FACT-CHECK.md (the author notebook has only short bullets for §3.1).
