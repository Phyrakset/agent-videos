# Video 2 and Video 3 workflow

Video 2 is `StatisticsShort02` (1080 × 1920, 30 fps). Run `npm run studio` to inspect it. Existing Video 1 scene files, narration settings, assets and output are preserved; Root.tsx adds a separate composition.

## Current delivery status

At the user's request, Video 2 is a **music-only edition** with timed Khmer on-screen text, ready for a voiceover to be added later. Narration has not been generated. The fixed duration is 82.2 seconds using editorial timing; it is not speech alignment. `src/short02/narration.json` sets `edition: "music-only"`, so final export checks visual QA and original assets without requiring narration. Music loops with fade-in/fade-out. The clean export has no preview label. The composition and final MP4 are 1080 × 1920 at 30 fps.

The existing reference is `../my-voice/my-voice.ogg` (10.38 seconds, mono Opus, 48 kHz). A derived untrimmed PCM WAV is available at `../my-voice/my-voice-reference-24k.wav` (24 kHz mono). The OGG remains unchanged. Level checks found no clipped samples; this does not establish pronunciation or speaker similarity. Reference paths are recorded privately in `src/short02/voice-reference.json`; no reference recording is bundled in public assets.

The user also identified `D:/My Agent/VoxCPM`. Its local `README.md` explicitly lists **Khmer** for **VoxCPM2** (lines 39–53), with `openbmb/VoxCPM2` loading and `reference_wav_path` cloning examples. The implementation in `src/voxcpm/core.py` limits this reference-WAV API to V2 models. This is documented Khmer support, not an acoustic validation. Do not substitute an older VoxCPM model based on the family name. No dependencies, weights or voice generation were run as part of the music-only delivery.

## Exact script and semantic audio segments

`src/short02/script.txt` holds the supplied Khmer wording, including English terminology. `src/short02/narration.json` has 16 semantic segments and six scene assignments. `npm run check:short02` verifies narration text against the script and hashes of all supplied images, and exports `out/short02/timeline.json` and `subtitles.srt`. Whitespace is normalized for comparison; words and punctuation are retained.

For a narrated edition, change `edition` to `narrated`. Reuse the prepared reference WAV with the documented VoxCPM2 cloning API in the existing VoxCPM environment. Verify the actually loaded checkpoint is VoxCPM2; the repo's presence does not prove weights or dependencies are installed. Do not request a new recording if that WAV is suitable. Before generation, verify **that exact model/version** supports Khmer from its documented language list; a multilingual label alone is insufficient. If unsupported, do not claim voice preservation or generate a final with it. Document the provider/model/version, reference path, supported-language evidence and generation settings. Keep the reference private; it need not be copied into public assets.

Generate each segment's `text` verbatim, in semantic order, using the same reference and stable settings. English terms are part of the source text. Save resulting files inside `public/audio/short02/`, then set each segment's `audio`, for example `audio/short02/s01.wav`. Segment files may be manually replaced with corrected recordings or regenerated audio at the same path.

Run `npm run audio:short02`. It probes every audio file using ffprobe, reads its actual duration, and rebuilds the frame timeline. Frames round up to avoid clipping speech. The composition reads those durations directly, so its length follows narration plus a 1.2-second outro. Do not time-stretch speech to force the estimated 75–90-second target. `FFPROBE` may specify a different ffprobe executable; Windows defaults to the Remotion bundled executable.

After sync, listen to every segment with a fluent Khmer reviewer. Check Khmer pronunciation, English terminology, speaker similarity, pacing, joins and intelligibility. Add phrase-level `cues` with **segment-relative seconds**, e.g. `{"start":0.12,"end":1.95,"text":"...exact phrase..."}`. Cue text concatenated must reproduce the segment. Set `pronunciationApproved: true` only after listening. The composition displays these actual cues when present. Missing cues use marked estimated captions for preview only. Replacing audio and running sync resets approval and cues for changed files, preventing stale alignment. Audio content hashes are rechecked for final export.

## Visual review and export

1. `npm run typecheck` and `npm run check:script` (Video 1) and `npm run check:short02`.
2. `node scripts/short02-previews.mjs` renders all six scenes and the survey inference state. Set `REMOTION_BROWSER_EXECUTABLE` if needed; the Windows default uses installed Chrome.
3. `npm run preview:short02 -- --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe"` produces `out/short02/statistics-short02-preview.mp4`.
4. Inspect Khmer shaping, combined vowel signs, all text bounds, scene transitions and original image framing. Critical content stays between x=76–970 and y=164–1630; platform UI varies, so inspect on target devices.
5. Listen to the complete voiced preview and verify every cue, especially scene joins. Record actual checks in `src/short02/qa.json`. `speechSync` must remain false until audio has been reviewed.
6. `npm run render:short02` produces `out/short02/statistics-short02-final.mp4` after visual/asset checks for the music-only edition. With `edition: "narrated"`, it additionally requires all audio, pronunciation and cue checks to pass. Optionally set `REMOTION_BROWSER_EXECUTABLE`. The final is H.264 / yuv420p MP4. The renderer's default audio encoding is AAC when audio is present.

## Statistical verification

The descriptive example is [2,3,3,4,8]: mean 4, median 3, mode 3, **sample** SD √5.5 = 2.35. Frequency counts are 1,2,1,1. The newspaper data are explicitly illustrative, not a real survey: General 45, Sports 30, Business 25. Each respondent chooses one category. The estimated General proportion is 45%, with a calculated two-sided 95% Wilson interval of approximately 35.6–54.8%. This assumes representative independent sampling; the interval does not correct selection bias. The 95% refers to repeated-sampling coverage. P-values are described conditional on the null model, not as the probability that the null hypothesis is true. Medical visuals simulate data collection and make no treatment efficacy claim.

## Reuse for Video 3

Keep Video 1 and Video 2 files in place. Add `src/short03/` with its own exact script, narration manifest, scene mapping and composition ID. Reuse Background, TapCursor, font loader, theme and the frame-based Population, SurveyBars, Metric and IntervalPlot components in short02/Statistics.tsx; parameterize chart data if a new example needs different values. Copy the segment timing approach and adapt the validation/export script to short03 paths. Reuse the same suitable authorized voice reference and verified Khmer-capable model. Replace only narration text, segment audio, data and scene content. Measure audio first, align subtitles, inspect previews, and complete QA before final rendering. New explanatory diagrams should use React/SVG; supplied images must remain byte-identical.

The review MP4 may be downscaled to 540 × 960; full-resolution scene PNGs and the final MP4 retain 1080 × 1920. After adding voice, run audio sync and regenerate the text cues before exporting a narrated edition.
