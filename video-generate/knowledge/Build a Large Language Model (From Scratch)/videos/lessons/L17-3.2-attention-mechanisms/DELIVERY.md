# Lesson 3.2 — Capturing Data Dependencies with Attention Mechanisms (Full-Section Lesson) — NEEDS NARRATION

Status: **NEEDS NARRATION.** The visuals, interaction, coverage and fact-check are complete. Narration is written but not voiced yet.
Draft rendered at **122.53 s**, 1080 × 1920, 30 FPS, 3676 frames. Composition `Lesson32AttentionMechanisms`, registered in `src/RootComparisonEditions.tsx`. There is no original edition, so this is a new lesson.

[Draft MP4](../../../../../khmer-stats-video/out/lesson-3-2-attention-mechanisms/lesson-3-2-attention-mechanisms-final.mp4) · [Preview MP4](../../../../../khmer-stats-video/out/lesson-3-2-attention-mechanisms/lesson-3-2-attention-mechanisms-preview.mp4) · [Captions](../../../../../khmer-stats-video/out/lesson-3-2-attention-mechanisms/lesson-3-2-attention-mechanisms.srt) · [Timeline](../../../../../khmer-stats-video/out/lesson-3-2-attention-mechanisms/lesson-3-2-attention-mechanisms-timeline.json) · [Encoded effects review](../../../../../khmer-stats-video/out/lesson-3-2-attention-mechanisms/lesson-3-2-attention-mechanisms-encoded-effects-review.jpg) · [Validation](../../../../../khmer-stats-video/out/lesson-3-2-attention-mechanisms/lesson-3-2-attention-mechanisms-validation.json)

[Scene and effects plan](SCENE-PLAN.md) · [Fact-check and coverage](FACT-CHECK.md) · [Narration table](narration-table.md) · Narration script for synthesis: `khmer-stats-video/src/videos/lesson-3-2-attention-mechanisms/narration-script.json`

## Why it needs narration
- This session had file-only access to the laptop, with no shell, so VoxCPM2 could not run.
- This lesson has no original edition, so there are no authorized phrase clips to reuse.
- No substitute voice was used. All 16 narration lines appear as timed Khmer reading captions in the caption area, and the soundtrack is the low music bed only.

## To finish (on the laptop)
1. Start the authorized voice (`npm run voice:start`).
2. Synthesize each line in `narration-script.json` to `public/audio/lesson-3-2-attention-mechanisms/chunks/<id>.wav` (48 kHz mono).
3. Change `'line'` to `'say'` in `plan.py`, with the chunk id as the reference, then run `assemble_generic.py`, render, mux and run the sync QA.
4. Listen to the pronunciation, especially numbers (spell them out in Khmer if needed) and code identifiers.

## What this lesson does
- Covers all of §3.2: RNNs are fine for short text but not long; Bahdanau attention (2014) lets the decoder selectively access all inputs at each step; some tokens matter more, measured by attention weights; the 2017 Transformer drops RNNs and uses self-attention inspired by Bahdanau; self-attention lets each position attend to all positions in the same sequence; it is core to GPT; Chapter 3's focus.
- Uses the book's Chapter 3 sentence “Your journey starts with one step” for the self-attention ring.
- Contrast board (5.4 s) separates encoder-decoder attention from self-attention.

## QA performed on the encoded draft
- Final and preview decode to lesson-3-2-attention-mechanisms-final.mp4: 122.54 s, lesson-3-2-attention-mechanisms-preview.mp4: 122.54 s. H.264 yuv420p limited-range BT.709; AAC 48 kHz encoded once from the PCM mix (music bed only).
- 30 encoded frames reviewed (start, peak and settled for 10 effects). Khmer shaping is correct in the reviewed frames, captions stay in the fixed area, and cards sit opposite the presenter.
- Presenter present in every 10th frame: 368 frames checked, 0 missing.
- Reading pace: each caption is held for max(3.2 s, 1.0 s + characters ÷ 13). Holds total 18.6 s for think, select, answer and reading time.
- Fixes after the still review: none needed after the still review (20 offsets checked).

## Not completed / flags
- **Voice narration (NEEDS NARRATION)** and the audio-sync check against a voice track. Sync is not applicable to this draft.
- Khmer pronunciation listening; physical phone test (readability judged from frame geometry, with body text at least 26 px).
- Book PDF not re-read in this session. Items marked re-check in FACT-CHECK.md come from recollection of the book text.
- Page p. 54 is from LESSON-ORDER.md (PDF unavailable).
- Recollection-based statements marked re-check in FACT-CHECK.md.
