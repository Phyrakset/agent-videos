# Handoff: continue the Chapter 7 + appendix render queue (from Lesson 7.2)

Written 2026-11-22 from the latest Codex handoff, checked against the laptop. Corrections vs that handoff: use `powershell`, **not `pwsh`** (PowerShell 7 is not installed); the old appendix folders were archived on 2026-11-22 (`khmer-stats-video/_archive/2026-11-22-cleanup/`), so ignore notes about them. The narration worker is ONE process (PID 24084 with its own Python child 1864); do not start another.

## Read first
`D:/My Agent/AGENTS.md` · `D:/My Agent/video-generate/VIDEO-METHOD.md` · `video-generate/AGENTS.md` · skill `khmer-stats-video/.agents/skills/khmer-presenter-video/SKILL.md` (the Codex path `C:/Users/SOPHY/.codex/skills/khmer-presenter-video` links to the same files) · `SESSION-MEMORY.md` · `CHAPTER-7-RENDER-QUEUE.md` and `LESSON-ORDER.md` in this folder. Book PDF: `D:/My Agent/video-generate/knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf`.

## Objective
Finish one lesson completely before starting the next, in book order: 7.2–7.9, A.1–A.9, D.1–D.4, E.1–E.4. Approved VoxCPM2 Khmer voice and presenter only. Preserve finished videos (7.1 is DONE: do not rerender or overwrite `out/lesson-7-1-introduction-to-instruction-fine-tuning/`). Do not publish. A silent or source-ready video is not finished.

## Current: Lesson 7.2 (`lesson-7-2-preparing-the-instruction-dataset`, composition `Lesson72PreparingTheInstructionDataset`)
Narration completed (9 phrases); measured timeline 3492 frames / 116.4 s; facts, dataset counts (1100 = 935 train / 110 test / 55 val), stills, image review and 26 sound cues done.
Export stopped after a browser crash in segment 3. Reusable cache: `out/<slug>/segments/abedc75d8782e519/000.done` (frames 0–599) and `001.done` (600–1199). Keep it. No final MP4 yet.

Next action (check first that no renderer for this slug is running):
```powershell
Set-Location -LiteralPath 'D:\My Agent\video-generate\khmer-stats-video'
$env:LESSON_RENDER_CONCURRENCY = '1'
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/video-method/export-lesson.ps1 -Lesson lesson-7-2-preparing-the-instruction-dataset -Composition Lesson72PreparingTheInstructionDataset
```
If Chromium fails with `net::ERR_NETWORK_CHANGED`, the laptop network switched: rerun (completed segments are reused).

## After the 7.2 export
1. Look at the encoded effects sheet.
2. `python scripts/video-method/audio_qa.py out/<slug>/<slug>-final.mp4 public/audio/<slug>/narration.wav src/videos/<slug>/timeline.json --cues src/videos/<slug>/sfx-cues.json --json out/<slug>/<slug>-audio-qa.json` (or `out/<slug>/sfx-cues.json`, whichever the composition uses).
3. Sound fixes only if needed: `scripts/video-method/render-lesson-audio.mjs`; mastering: `python -X utf8 scripts/video-method/master-lesson71-audio.py --lesson <slug>` (accepts any lesson). Recheck audio + sync after any remux.
4. Posting clips: `python -X utf8 scripts/video-method/split-lesson72.py`; verify: `python -X utf8 scripts/video-method/verify-lesson71-clips.py <slug>` (frame counts, audio, opening labels, first frames).
5. `DELIVERY.md` in `lessons/L43-7.2-preparing-the-instruction-dataset/`; update validation, `out/<slug>/production-status.json`, LESSON-ORDER, the render queue and SESSION-MEMORY. `export-lesson.ps1 -VerifyExisting` regenerates validation.json with generic pending fields: re-record the checks you actually did.
6. Report mailbox task `c7bd48eb153d404aa7b46df8f281f7fe` completed only after real QA; keep human pronunciation and phone playback pending unless done.

## Narration queue (multi-ai-harness/narration-jobs/queue.sqlite3)
All later jobs are intentionally `waiting_for_previous_video`. After a lesson passes delivery, release ONLY the next exact job to `queued`; the running worker then synthesizes it. Next: 7.3 = `b25e2759f72d76f299ea92e1ee68a18e46e0e020fdb380d7320a140c67c1e717`. Never retry the superseded 7.3 job `2a68e56e782b…`, never restore the queue backup, never release all jobs at once. Then continue 7.3 with `vp.py assemble/stills/export/qa` as for 7.2.

## Mailbox tasks
7.2 `c7bd48eb153d404aa7b46df8f281f7fe` · 7.3 `db7fe6a02fe84b099a5c48b1bd2cf1ea` · 7.4–7.9 `64b4dd74dd384520acd6a2aa8d57a027` · appendices `312551823dbc40c29ba2eef501836281` (7.1 `7e5fad0e…` completed).

## Known fixes already in place
Ducking continues across music loops; PCM joining trims only bounded tail samples; clips enforce 30-fps input and verify frame counts; full FFmpeg (Gyan 9.1) is installed for drawtext (always pass `fontfile=` on Windows); no voice speed change or replacement voice. Appendix slugs use A=10, D=13, E=14; displayed names keep the letters.
