# What is Statistics? — detailed Khmer series

This revision answers the request for a complete, easier explanation. It is not an overwrite of the prior 110-second edition. Six connected topics, split into twelve paired posting clips, preserve worked calculations and reasoning rather than forcing everything into one Short.

1. Questions, data, population/sample, and descriptive versus inferential scope.
2. Worked mean/median/mode, even-size median and sensitivity to an extreme value.
3. Same center/different spread, sample SD calculation, frequency table and chart.
4. Illustrative 100-person survey, percentages, sampling quality and variability.
5. Point estimate, Wilson confidence interval, repeated-sampling interpretation and bias.
6. Hypotheses, exact two-sided binomial example, p-value interpretation and a classification question.

Actual speech controls all timing. Aim for approximately one minute plus per meaningful part; allow longer for a complete idea. Each paired topic opens with its specific topic and part number and closes at a semantic boundary. This preference is saved in `.agents/skills/khmer-presenter-video/SKILL.md`, discoverable through the user's existing skill junction.

Use the approved local VoxCPM2 voice profile, reference and settings. Do not retrain, re-record, download a replacement model or accelerate speech. New phrases can be replaced with manual 48-kHz mono PCM16 WAVs, then retimed with `video-narration.py rebuild --id statistics-complete-series`. Earlier sample approval is not individual pronunciation approval of every phrase in this edition.

## Reproduce

From the project directory:

```
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/start-project-voice.ps1
.voice-venv/Scripts/python.exe -X utf8 scripts/video-narration.py generate --id statistics-complete-series
.voice-venv/Scripts/python.exe -X utf8 scripts/statistics-series-pauses.py
npm run typecheck
node scripts/statistics-complete-series.mjs stills
```

Run scripts/statistics-series-contact-sheets.ps1 for derived review sheets. Inspect rendered phrase-state stills and actual longest captions before writing visual-review.json. Stop the specific voice server to free memory once all narration is generated. Then:

```
node scripts/statistics-complete-series.mjs final
.voice-venv/Scripts/python.exe -X utf8 scripts/statistics-series-verify.py
```

The renderer produces a full lesson master and preview, twelve numbered A/B MP4s, per-clip voice-only WAVs, zero-based SRTs/scripts/timelines, a viewing order and source/calculation notes under `out/statistics-complete-series/`. Clip audio is encoded once from the original PCM mix, not transcoded from AAC. The verifier checks technical output, protected files, phrase durations and decoded audio correlations near each export's beginning/middle/end. Inspect encoded frames too; correlation does not verify pronunciation or visual lip synchronization.

The approved presenter is rendered directly over the slide background without a surrounding card/shadow. Only generated key poses are animated; lip synchronization and continuous human-motion generation are not claimed. Numerical teaching visuals are React/SVG. Original images and prior videos stay intact.

Measured topics were about two minutes each. The posting edition therefore uses two consecutive teaching slides per clip, labeled 1A, 1B, …, 6B. Continue a worked example only after a completed step; the continuation preserves the previously calculated inputs. The full master keeps all twelve clips together. Actual durations are recorded in parts.json; approximately a minute is a target, not a reason to accelerate speech or pad meaningless content.

Posting export fix: use the current encoder with a 1 ms video preroll and exact output frame cap, while audio seeks the exact PCM boundary. This avoids losing a frame through fractional-seek rounding. `scripts/statistics-series-recut.py` repairs cuts from the existing video-only.mp4 and final-mix.wav without rerendering Remotion. Run `scripts/statistics-series-first-frame.py` to compare each decoded first frame with its intended and adjacent source frames, in addition to the normal duration/audio verifier.
