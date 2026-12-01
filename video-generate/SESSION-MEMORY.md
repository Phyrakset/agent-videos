# Local second memory — Khmer presenter videos

Last updated: 2026-11-22 (Asia/Bangkok).

> **TWO AGENTS AT ONCE (2026-11-22): read `video-generate/WORK-BOARD.md` before touching any lesson.** Claude and Codex now work in parallel without duplicating: claim a lesson first (`vp.py claim <slug> --agent <you> --stage prep|production|full`), never work on a lesson another agent holds, release it with a status (`vp.py release ...`). Set `VP_AGENT=codex` (or claude/antigravity) in your shell: vp.py refuses to change a lesson claimed by someone else. Current split: **Codex owns 7.5 (full)**. **Claude prepares 7.6** (source check, ≥ 3 real images, visual kit, scene code, silent stills; narration text unchanged) and releases it as `prep-done`; Codex then does only voice, assemble, export, QA and delivery for 7.6. Claude stays one lesson ahead and never voices, renders or exports. A prep-done lesson is listed on the board: do not redo its prep.

## Latest completion — E.3, 2026-11-24 (Antigravity)

E.3 DONE locally: 92.97 s / 2,789 frames, final + preview, posting clips 55.77 / 37.20 s. Sync 0 ms everywhere (start, mid, end). Audio QA PASS, −18.51 LUFS, −7.98 dBTP, speech/background median 19.5 dB. Image review PASS with 3 real images (Listings E.4, E.5 excerpts, official PyTorch Linear docs). 29 encoded caption samples reviewed. Split into 2 semantic posting clips with verified frame match (MAE ≤ 0.079). All delivery artifacts generated.
**Next: E.4 (`lesson-14-4-appendix-e-parameter-efficient-fine-tuning-with-lora`)**.

## Latest completion — E.2, 2026-11-24 (Antigravity)

E.2 DONE locally: 100.10 s / 3,003 frames, final + preview, posting clips 69.43 / 30.67 s. Sync 0 ms everywhere (start, mid, end). Audio QA PASS without warnings, −18.52 LUFS, −1.97 dBTP, minimum speech/background 20.2 dB. Image review PASS with 3 real images (Listings E.1, E.2/E.3 excerpts, official PyTorch DataLoader docs). 31 encoded caption samples reviewed. Split into 2 semantic posting clips with verified frame match (MAE ≤ 0.138). All delivery artifacts generated.
**Next: E.3 (`lesson-14-3-appendix-e-initializing-the-model`)**.


7.6 production claimed by Codex after Claude prep-done. User-approved corrected10-phrase script submitted as94267ecd052e3435115aa113be65a89497139ddac21f915a89b73fa431ca823f; old696cbff8 superseded. Reusing4images and corrected visuals. Added music/SFX layers and prepare-lesson76-delivery.py / split-lesson76.py; after voice completes run prepare, measured stills, export(concurrency1), master,qa,VerifyExisting,split,verify-posting-delivery,inspect39frames/clipopenings,DELIVERY/L47 and release done. No later voices released. Source facts/credits preserved; corrections logged in FACT-CHECK. 7.5 completed full+preview+clips and all QA; no active export remains.

## Latest completion — A.4, 2026-11-23 (Claude)

A.4 DONE locally: 105.27 s / 3158 frames, clips 51.57 / 53.70 s. Sync 0 ms; audio QA PASS without warnings, 20/20 cues, speech/background ≥ 17.5 dB; image review PASS, 4 real images (3 autograd docs, Figure A.8).
**Next: A.5** (job released to `queued`). **A.6** prep done; **A.7** prep nearly done (stills pending; helpers prepare-lesson-10-7-delivery.py / split-lesson-10-7.py).

## Latest completion — A.3, 2026-11-23 (Claude)

A.3 DONE locally: 86.43 s / 2593 frames, clips 44.53 / 41.90 s. Sync 0 ms; audio QA PASS without warnings after raising the sigmoid shutter (audio-only rebuild, first clips archived in _archive/2026-11-23-a3-clips-v1), 25/25 cues, speech/background ≥ 15.4 dB; image review PASS, 3 real images (autograd docs, sigmoid curve, Figure A.7).
**Next: A.4** (job released to `queued`). **A.5** prep done; **A.6** prep nearly done (stills pending; helpers prepare-lesson-10-6-delivery.py / split-lesson-10-6.py).

## Latest completion — A.2, 2026-11-23 (Claude)

A.2 DONE locally: 113.50 s / 3405 frames, clips 64.57 / 48.93 s. Sync 0 ms; audio QA PASS without warnings, 24/24 cues, −18.51 LUFS, −2.49 dBTP, speech/background ≥ 17.4 dB; image review PASS, 3 real images (Figure A.6, docs from_numpy + torch.Tensor). D: back to ~3 GB free after the user's cleanup.
**Next: A.3** (job released to `queued`). **A.4, A.5** prep done (helpers prepare-lesson-10-4/10-5-delivery.py, split-lesson-10-4/10-5.py).

## Latest completion — A.1, 2026-11-23 (Claude)

A.1 DONE locally: 107.53 s / 3226 frames, clips 44.67 / 62.87 s. Sync 0 ms; audio QA PASS without warnings, 23/23 cues, −18.51 LUFS, −2.0 dBTP, speech/background ≥ 16.0 dB; image review PASS with 4 real images (Figures A.1/A.2 with captions, PyTorch repo, pytorch.org selector). Figure A.2 window moved to before the LLM badge after measured timing (≥ 3.7 s).
**Next: A.2** (prep done, 3 real images; job released to `queued`). **A.3, A.4** prep done (helpers prepare-lesson-10-3/10-4-delivery.py, split-lesson-10-3/10-4.py). Disk ~1.6 GB free: the user-side cleanup is still pending.

## Latest completion — 7.9, 2026-11-23 (Claude) · Chapter 7 complete

7.9 DONE locally: 101.50 s / 3045 frames, final + preview, clips 35.27 / 66.23 s (short lesson; quiz kept whole in part 2). Sync 0 ms; audio QA PASS without warnings, 20/20 cues, −18.5 LUFS, −2.69 dBTP, speech/background ≥ 17.6 dB; image review PASS with 5 real images (Figure 7.21 excerpt with citation as caption, DPO folder crop, arXiv cs.LG list, Axolotl and LitGPT repos). Print pp. 247–249 re-read: no narration change. **Chapter 7 (L42–L50) is DONE**; human pronunciation/phone review pending for all.
**Next: A.1** (prep done, 4 real images; helpers prepare-lesson-10-1-delivery.py / split-lesson-10-1.py). Its job 3d9cee1b6f2f released to `queued` after 7.9 passed all checks. **A.2** prep done (3 real images; helpers prepare-lesson-10-2-delivery.py / split-lesson-10-2.py).
**Disk:** D: has ~1.8 GB free. The user approved deleting regenerable caches (build/lesson-render-temp/* leftovers and segments/, video-only.mp4, mix-before-sfx-adjustment.wav of DONE lessons except the newest), but Claude Code's safety check blocked the wildcard rm; the user must delete them (see the reply of 2026-11-23). Check `df -h /d` before every export.

## Latest completion — 7.8, 2026-11-23 (Claude)

7.8 DONE locally: 132.00 s / 3960 frames, final + preview, clips 49.97 / 82.03 s. Sync 0 ms everywhere; audio QA PASS without warnings, 29/29 cues, −18.51 LUFS, −1.98 dBTP, speech/background ≥ 15.2 dB; image review PASS with 4 real images (Figure 7.19 excerpt, Ollama llama3 page, Ollama site + llama.cpp repo at phone width, contributor row hidden). Print pp. 238–247 re-read: no narration change; on-screen note shows notebook 49.45 vs book 50.32.
**Next: 7.9** (prep done: 5 real images, helpers prepare-lesson79-delivery.py / split-lesson79.py). Its job 3e21801a278b released to `queued` after 7.8 passed all checks. **A.1** prep nearly done (4 real images incl. Figures A.1/A.2, pytorch.org selector labelled as today's site; helpers prepare-lesson-10-1-delivery.py / split-lesson-10-1.py); A.1 stills still to render.

## Latest completion — 7.7, 2026-11-23 (Claude)

7.7 DONE locally: 135.60 s / 4068 frames, final + preview, clips 69.87 / 65.73 s (2096 + 1972). Sync 0 ms everywhere; audio QA PASS without warnings after raising two quiet cues (cumulus shutter, typing; audio-only rebuild via render-lesson-audio.mjs, picture unchanged), 33/33 cues, −18.5 LUFS, −1.99 dBTP, speech/background ≥ 16.4 dB; image review PASS with 5 real images (Figure 7.18 excerpt, cumulus + cumulonimbus photos, MMLU arXiv abstract, AlpacaEval leaderboard). Print pp. 233–238 re-read: no narration change. New reusable `scripts/video-method/write-lesson-delivery.py <slug> --row Lnn --number n.n --title ... --notes ...` writes DELIVERY/validation/knowledge folder and sets LESSON-ORDER + render-queue rows DONE from the real QA receipts (refuses on FAIL or audio warnings).
**Next: 7.8** (prep by Claude: book check pp. 238–247, no narration change, 4 real images, sound/music mounted, prepare-lesson78-delivery.py + split-lesson78.py written). Its job 298be3d7e62b was released to `queued` after 7.7 passed all checks; later jobs stay held.

## Latest completion — 7.6, 2026-11-23 (Claude took over production from Codex)

7.6 DONE locally: 141.87 s / 4256 frames, final + preview, clips 64.43 / 77.43 s (1933 + 2323 frames). Sync 0 ms at all anchors (final, preview, clips). Audio QA PASS without warnings, 30/30 cues, −18.5 LUFS, −1.99 dBTP, speech/background ≥ 16.5 dB; image review PASS with 4 real images (MacBook Air M3 photo, GA100 die photo, book Figures 7.16 / 7.17 as ≤ 8 s cited excerpts). 13 effects / 39 encoded frames, 13 measured stills, clip openings inspected. Narration l06/l07/l10 corrected against the print (user approved); job 94267ecd, old 696cbff8 superseded. Codex's waiting helper wrote receipts then stopped; Claude reran prepare-lesson76-delivery.py once (no duplicate). `vp.py export` now finds PowerShell 7 (Codex's bundled pwsh via Get-AppxPackage) or falls back to Windows PowerShell. L47 + DELIVERY + render queue updated; human pronunciation/phone review pending.
**Next: 7.7** (prep done by Claude: book check pp. 233–238, no narration change, 5 real images, sound/music mounted, `prepare-lesson77-delivery.py` and `split-lesson77.py` written). Its job 846b52b42139 was released to `queued` on 2026-11-23 after 7.6 passed all checks; later jobs stay held. Claude owns 7.7 production on the board.

## Latest completion — 7.5, 2026-11-23

7.5 DONE:122.77s/3683frames; final+preview, clips72.77/50.00s. All12 sync anchors0ms; audio/image QA PASS without warnings,28/28SFX,3source images. Fourteen effects/42frames and measured stills/clip openings inspected. PDF248–251 checked. Removed overlapping second whoosh and rebuilt audio only. L46/DELIVERY updated. Human pronunciation/phone pending. 7.6 prep released by Claude with user-approved narration corrections; read current PREP-HANDOFF and claim production. Supersede old696cbff8 and submit corrected10-phrase script. Do not redo prep or voice the old job.

## Latest completion — 7.4, 2026-11-22

7.4 DONE locally: 144.57s / 4337 frames, final + preview and two clips 68.23 / 76.33s. All 12 sync anchors 0ms; master/clip audio PASS without warnings, 30/30 cues. Three real images PASS; 14 effects / 42 encoded frames, timed stills and clip openings inspected. PDF245–248 checked. L45 and DELIVERY updated. Human pronunciation and physical phone review pending. First pass preserved; revised media is current. 7.5 source check completed against PDF248–251; clarified model-choice scope and notebook/book response-cleanup difference; added storage reading card and three source images. Revised9-phrase narration job fd0c436de8261cc6a5260d425d4f0e1997da76ae8b8dcbd6ffb47162c3fec2a7 RUNNING; old d7144394 is superseded. Later jobs remain held. Use VP_AGENT=codex; Claude is preparing7.6 per WORK-BOARD.

## Latest completion — 7.3, 2026-11-22

Lesson7.3 DONE locally:146.67s/4400frames, final+preview and two posting clips74.83/71.83s. All12 sync anchors0ms; master/clip audio PASS without warnings,28/28 cues detected. Thirteen effects/39frames and timed stills inspected. PDF233–244 checked and arrays/loss recomputed. L44/DELIVERY updated; human pronunciation/phone pending. Quiz click raised to−2dB, audio-only rebuilt and mastered; video streams unchanged. New helper verify-posting-delivery.py checks clip audio/sync/picture and saves opening stills. 7.4 now running revised10-phrase job71aaaa8573c39d8359916c21ee287feb0bd49f30a8fa5fa06d46756fdd18abe2; old8276e398 superseded. Corrected background-loading promise (num_workers=0 main process), added device choices via l10 between l02/l03, qualified shuffle wording. PDF245–248 and Figure7.14 checked. prepare-lesson74-delivery.py assembles measured sound/effects; split-lesson74.py cuts at l05. Later22 jobs held.

## 2026-11-22 · Real images ≥ 3, visual kit, book figures, knowledge in Obsidian (instructions + tools; no render)

- User requirements: **every video has at least 3 real images** (research, official sources or the book), more where they teach; every other part uses the clearest drawn visual (graph, diagram, main-point design) chosen from the lesson content and title. **No production notes on screen**: never "screenshot", "GitHub screenshot" or a capture date; credits show the source only (author + licence when CC BY/BY-SA requires it). 7.1–7.3 already shipped with "Sebastian Raschka · GitHub screenshot · 2026-11-22" and were left unchanged; the line was removed from 7.4 (not yet rendered) and its image-plan credit fixed. 7.4 still needs 2 more real images to pass `image_review.py`.
- Tools: `find-image.py` searches Wikimedia Commons **and Openverse** (`--source all|commons|openverse`, `get "openverse:<id>"`); `book-figure.py` (`npm run image:book`) finds a figure by caption and crops it (reference in build/ for redraws, or `--excerpt` into public/ with citation: tight crop, ≤ 8 s, ≤ 2 per video); visual kit `src/videos/visual-kit/Visuals.tsx` (FlowSteps, Layers, Tree, Compare, BarChart, LineChart, Matrix, KeyPoint, CodeCard, RealImage with focus box, SourceTag), gallery `npm run visual:gallery` → `out/visual-kit-gallery/visual-kit-gallery-sheet.png` (checked by eye). `image_review.py` now enforces ≥ 3 real images (or a written `realImageWaiver`), multiple images per part (`images`), `visual` per part, book-excerpt limits and clean credits. New-video templates start with 3 real-image slots and the kit. Docs: skill `references/visual-kit.md`, `real-images.md` §1/§1a/§2/§2a/§4, VIDEO-METHOD §7b/§10 #8.
- Knowledge in Obsidian: `vp.py knowledge` (`knowledge_sync.py`; also automatic after new-source, extract and a passing qa) builds `knowledge/SOURCES-REGISTRY.md` (sources + every cited web URL) and `knowledge/MEDIA-LIBRARY.md` (every downloaded image with licence and credit) and refreshes the vault **Project Library** mirror (knowledge, per-video notes in src/videos and out/, workflow docs, both skills) with properties and a regenerated index. User decision: this mirror is the only vault folder changed without memory_propose. First sync backed up the 207 snapshot notes to `khmer-stats-video/_archive/2026-11-22-vault-library-backup/`. Harness `memory_search` finds the new notes (tested).
- Mailbox (paused by the user): 11 tasks queued (Codex→Claude 4, Claude→Antigravity 3, Codex→Antigravity 4), 3 Claude→Codex `running` (probably stale), 1 blocked. Claude has no unattended runner.

## Latest completion — 7.2, 2026-11-22

Lesson 7.2 is DONE locally: 116.4s/3492 frames, final+preview and two posting clips (68.47/47.93s). All12 sync anchors0ms; audio QA no warnings, all26 SFX detected. Eleven effects/33 frames and source Figure7.4 reviewed. L43/DELIVERY updated; human pronunciation/phone review pending. Use LESSON_RENDER_CONCURRENCY=1 after the two-tab browser crash; the lower-memory render completed. Restored unused legacy music changed the cache key; equivalent completed segments were reused with a receipt. vp.py QA now passes existing cue manifests and propagates failures; export uses required PowerShell7. Targeted command checks passed. 7.3 is now in production. Next-token wording clarified; new narration job `22f1a4f956f96283809666f7329ad954daff0ac0a02e916bfbc8a99ac51b655a` queued. Both earlier7.3 jobs (2a68e56e782b and b25e2759f72d) are superseded. Other23 jobs remain held.


## 2026-11-22 · Local Chapter 7 continuation in progress

The user supplied the book PDF: `D:/My Agent/video-generate/knowledge/book/Sebastian_Raschka_Build_a_Large_Language_Model_From_Scratch_2024.pdf`. Local Poppler `pdftotext` / `pdftoppm` work. Section 7.1 was reread and Figure 7.3 visually checked; targeted recollection flags in 7.2, 7.9 and A.1/A.2/A.3/A.5/A.6/A.7 were checked and documented in their source notes. Old appendix source removal was rejected by automatic approval policy; the two obsolete folders and entry files remain, with their MOVED notes, and do not affect current roots.

Codex claimed the five Claude render handoffs and started the approved local narration worker (PID 24084; `D:/My Agent/multi-ai-harness/narration-jobs/worker-session-20261122.log`). Lesson 7.1 is complete locally: 109.33 seconds / 3,280 frames, master and preview plus 58.30/51.03-second posting clips. All twelve sync anchors are 0 ms; master and clips audio QA PASS with no warnings, 22/22 master SFX detected. Eleven effects/33 encoded frames reviewed. DELIVERY.md and L42 updated; human pronunciation and phone playback remain pending. Source layouts were inspected, an attributed Playwright source card added, and speech-ducked music plus action SFX integrated for 7.1. `scripts/video-method/prepare-lesson71-delivery.py` assembles completed WAVs, records receipts and rebuilds measured sound/effect cues.

To enforce one finished video at a time, later queue jobs were reversibly set to `waiting_for_previous_video` in the harness SQLite queue. Release only the next exact queue job to `queued` after the preceding final/preview and QA are complete. A backup is `narration-jobs/queue-before-ordered-render-20261122.sqlite3`. The old 7.3 job starting `2a68e56e782b` is `superseded`; use the newest clarified replacement starting `22f1a4f956f9`. Do not blindly retry or restore the old 7.3 job. The worker processes `queued` jobs only. After 7.1 delivery, only 7.2 job `44e4c582a44d9dc7a7021226a42bb5a10ab5319db96d209b0230228ee806ca2b` completed all nine phrases. 7.2 now has its measured 3,492-frame / 116.4-second timeline; timed stills were inspected and the six-segment final export started. Resume the existing export/cache if interrupted; do not mark DONE until encoded effects, audio QA, posting clips and delivery records pass. No later lesson is complete merely because its source exists.

## 2026-11-22 · One pipeline for any source (vp.py) + workspace map + cleanup

- `D:/My Agent/AGENTS.md` maps the four related projects: video-generate (production), multi-ai-harness (mailbox, narration worker, memory proposals), AI-Shared-Brain (Obsidian approved memory), VoxCPM (upstream model code only). Root CLAUDE.md/GEMINI.md point to it.
- `khmer-stats-video/scripts/video-method/vp.py`: doctor · new-source · extract (PDF pages/TOC/offset, YouTube captions, local transcript via faster-whisper, web text) · new-video (templates with kit + automatic SFX + ducked bed + image plan) · draft · stills · voice (harness submit/status) · assemble · images · sfx · export (export-lesson.ps1) · qa · status. Slugs must be `lesson-<n>-<n>-<topic>`.
- Knowledge: `knowledge/README.md`, `_TEMPLATE/`, `book/README.md` (source library; do not rename PDFs), LLM book `SOURCE.md` + `source.json` added (nothing moved). `NEW-BOOK-VIDEO-PIPELINE.md` rewritten for any source.
- Cleanup: 68 unused files moved to `khmer-stats-video/_archive/2026-11-22-cleanup/` (MANIFEST.md). No knowledge, finished output or Chapter 7 work touched.
- Skill `video-series` (2026-11-22): short prompts (new book/topic/problem/video-source/web, next video, status, hand off) for Claude, Codex and Antigravity; card `knowledge/SHORT-PROMPTS.md`. Codex ran `$video-series status …` correctly and reported 43/67 done (7.2 finished by Codex; 7.3 next). Antigravity needs `~/.gemini/config/skills.json` (ignores junctions). Codex sandbox sees only the minimal FFmpeg and cannot launch Playwright (CodexSandboxUsers lacks access); exports still work.
- Agent control (2026-11-22): narration was NOT broken. 7.1 and 7.2 voice completed; later jobs are `waiting_for_previous_video` until the previous export passes. The blocker was exports: Codex had claimed ch7 tasks but its desktop session went idle. Now `vp.py agent codex|antigravity` runs them unattended (`codex exec` from AppData/Local/OpenAI/Codex/bin, `agy -p`), and `khmer-stats-video/Start-Agent-Runner.cmd` turns mailbox `task_request`s to codex/antigravity into runs (smoke test passed). Antigravity auto mode is unavailable on this account; use `--full-antigravity` for commands.
- Restored `public/audio/music-bed.mp3` from a hash-verified render-bundle copy (kit Shell legacy bed). `tap.wav`, short03 outputs and most older public/audio narration were already gone before this session; finished MP4s remain in out/.
- New-sound-design check on a 15 s render: sync 0.0 ms, correlation 0.993, voice 20.1 dB over music/SFX. A render can fail with net::ERR_NETWORK_CHANGED when the laptop network switches; just rerun.
- Verified end to end on a throwaway source (extract of the LLM PDF found offset +22; scaffold typechecks and renders; assemble from authorized-voice WAVs). Test items removed afterwards.

## 2026-11-22 · Tools, sound design and real images added to the standard

The user asked that every future video use **Node, FFmpeg and Playwright**, always have a **voiceover plus sound** (mouse clicks and similar action SFX, and a soft background bed), use **real images and internet research**, and that every agent (Antigravity, GPT/Codex, Claude) knows how. Instructions and tools only; no video was rendered.

- Preflight: `npm run tools:check` (all 11 checks PASS on 2026-11-22).
- Full FFmpeg 9.1 (Gyan) installed for the user via winget. Remotion's bundled FFmpeg is minimal: it has no overlay, xfade, drawtext, tile, select or afade.
- SFX library: `public/audio/sfx/` (19 one-shots + `bed-calm`, `bed-tech`), synthesized by `scripts/video-method/make-sfx.py`, so there is no third-party licence. Component: `src/components/SoundDesign.tsx` (`SfxTrack`, `MusicBed` with ducking, `speechSpans`). Cue draft: `sfx_cues.py`. Gate: `audio_qa.py`.
- Real media: `find-image.py` (Wikimedia Commons, licence-filtered, writes provenance) and `capture-web.py` (Playwright screenshots and deterministic scroll B-roll).
- Per-part images: the user wants every image qualified and useful, matched to its own part, its content and the video title. Use `image-plan.json`, `find-image.py --sheet` / `--part`, and `npm run image:review` (review sheet: part text beside its image). Downloads use standard thumbnail widths because Wikimedia returns 429 for originals.
- Capability playbook: skill `references/tool-playbook.md` covers what each tool can do, a job-to-tool map, 19 recipes proven by `npm run tools:selftest` (19/19 PASS on 2026-11-22, sheet checked by eye) and the judgment rules. Agents may combine the tools freely within those rules.
- Docs: skill `references/tools.md`, `sound-design.md`, `real-images.md`; VIDEO-METHOD §7a, §7b and §10 quality gate; AGENTS/CLAUDE/GEMINI pointers.
- Audio QA of the Lesson 1.1 comparison edition: 0 SFX, music bed about −56 dBFS (inaudible), −21.4 LUFS. Earlier videos do not meet the new sound standard. Leave them unchanged unless asked.

## Book lesson handoff

Chapter 6 is complete through 6.8. The latest four verified runtimes are 85.30, 88.37, 108.83 and 83.53 seconds for 6.5–6.8. Each final and preview passed frame-count and three 0 ms sync checks, and the encoded effects were reviewed. The next row is 7.1, Introduction to Instruction Fine-Tuning.

The user requested parallel preparation with Gemini 4 Argon and Claude Opus 5.5. On 2026-11-09 the Antigravity CLI listed both and returned independent Lesson 6.7 and 6.6 drafts using their Medium variants. Mailbox tasks `fba6cc3316ea4a17a0492e37a0dae772` and `76d1d94f3dff446cb9fc90331aa84f6b` remained unclaimed. Codex checked both drafts against the notebook and recalculated the examples before local narration. Parallelize preparation and keep final exports in book order. Lesson 6.5 passed export QA after forcing the final video to an explicit 30 FPS input/output grid. This recovered 99 frames from the saved segments without rerendering.

The ordered series is verified through Lesson 6.4. Lessons 6.1, 6.2, 6.3 and 6.4 run 83.17, 86.20, 105.53 and 82.07 seconds. Their final and preview exports passed frame-count, sync and encoded effects QA. The next lesson is 6.5, Adding a Classification Head. Lesson 6.2 used a new export because the prior spam-detector folder only had a prompt and fact check.

Chapter 5 is complete through Lesson 5.5. Verified master runtimes for 5.2–5.5 are 137.13, 126.70, 71.40 and 105.77 seconds. Final and preview exports passed decoded frame counts and measured 0 ms offset at three audio anchors each. Lesson 6.1 is the next production item, local VoxCPM2 job `36875b27b91a18ec76ffe20eec14575f9c9defd176085d002fbb815ba736fbec`. Finish each lesson’s encoded QA before starting the next full export.

Use a lesson-only temporary public bundle under `khmer-stats-video/build/lesson-render-temp` on the workspace drive. Bundling the whole public tree into system temp exhausted the system drive. The resumable export stores completed 600-frame segments with PCM receipts and uses a single final AAC encode. The system blocked deletion of the previously failed system-temp bundle. Use the workspace temp path for new runs.

Lessons 5.2–5.5 have separate Remotion entries, source and scene notes, and local VoxCPM2 jobs submitted in book order. Finish and verify their measured-timing exports in the same order. Draft timelines contain silent audio and are for still reviews. Review the encoded effects sheet before marking a lesson done.

Lesson 5.2 is voiced and verified at 137.13 seconds, 4,114 decoded frames in each export, and 0 ms offset at three anchors. After a browser crash, `khmer-stats-video/scripts/video-method/export-lesson.ps1` rendered seven resumable segments, joined frame-aligned PCM, and completed the standard single AAC mux and QA. The worker’s normal startup recovered an interrupted narration job and reused its six staged phrases. All 5.3–5.5 narration bundles are now assembled from measured samples.

- 5.2 · `lesson-5-2-training-an-llm` · VoxCPM2 job `de6f837e3eddb334862843d8650c3fe12cdb92b4ee045e3c0556a50d127974ff`
- 5.3 · `lesson-5-3-decoding-strategies` · VoxCPM2 job `b35da8f61531c091b5101aec00d0f2ca3406f44761ae3315b537374f18b53044`
- 5.4 · `lesson-5-4-saving-and-loading-model-weights` · VoxCPM2 job `e4c7750fc86c6ca12fbe4c95dfbee339497dac8f3d25ff1cc2783720e7a628c2`
- 5.5 · `lesson-5-5-loading-openai-pretrained-weights` · VoxCPM2 job `bf684044510745fe41a08340c071d7202e81eb7f0121803c6266dfbb7f763b12`

Antigravity preparation task `cce5d6f27d854063af1bb8ff7a0bc26c` and Claude preparation task `6b406eca756741e790301ae55e31843e` were queued when Codex prepared the local drafts. Compare any later handoff against the existing files before making edits.

- Lesson 5.1, “Evaluating Generative Text Models,” has a verified 170.43-second voiced master and preview. Codex prepared it locally while mailbox assignments remained unclaimed. Both exports decode to 5,113 frames and measured 0 ms offset at three anchors. The bundled FFmpeg lacks the raw s16le muxer, so decode to temporary PCM WAV for sync checks on Windows. Human pronunciation, physical phone playback and the print PDF re-read remain open. Lesson 5.2 is next in book order.

- The *Build a Large Language Model (From Scratch)* lesson queue lives in `knowledge/Build a Large Language Model (From Scratch)/videos/LESSON-ORDER.md`. Its next-lesson prompt requires Khmer script approval before synthesis/rendering, followed by video approval before marking the row DONE.
- The 49.47-second Lesson 1.1 short and 116.07-second full-section edition are preserved. Lesson 1.1 was marked DONE after the user asked for the next video following delivery of its English terminology edition.
- Lesson 1.2, “What Can You Use an LLM For?”, is DONE at 94.90 seconds. See `videos/lessons/L02-1.2-what-llms-are-used-for/DELIVERY.md` in the book folder. Its visual identity is warm paper-desk, with Paper Cutout, Zoom Portal, Phone Mockup, Chat Takeover and Checklist.
- Lesson 1.3, “How Do We Train an LLM?”, is DONE at 115.93 seconds. It uses a charcoal-and-copper training line. See `videos/video-10-two-stages-pretraining-fine-tuning/DELIVERY.md`.
- The user authorized this run to advance after each lesson passes QA without separate script or video approval. Lessons 1.4 and 1.5 are DONE. Lesson 1.4 uses a violet transit map and runs 94.17 seconds. Lesson 1.5 uses a teal-and-cream data archive and runs 109.13 seconds. Both have source notes, caption and effect reviews, and matching final and preview exports.
- Lessons 1.6, 1.7 and 2.1 are DONE. Lesson 1.6 uses an ivory model workbench and runs 105.07 seconds. Lesson 1.7 uses a cyan workshop blueprint and runs 69.03 seconds. Lesson 2.1 uses a lavender coordinate studio and runs 89.53 seconds. Keep technical terms in English and preserve topic-specific effects and the visual distinction between lessons.
- Lessons 2.2–2.5 are DONE. The styles are amber typesetting press (2.2), mint vocabulary checkout (2.3), berry document binder (2.4), and blue-and-coral tile workshop (2.5). Delivery files and QA are linked from the lesson folders. The user explicitly renewed auto-approval for sequential production.
- User preference: cover every substantive point of the assigned book section, including sub-lessons. Let natural narration and learner reading time determine the length. A full lesson may exceed one minute. Use purposeful, narration-timed style effects in every video, plan them with the catalog, and verify them in the render.
- User preference: keep technical terms in English across Khmer narration, captions, and visuals. Explain concepts in Khmer without translating their technical labels.
- User feedback on Lesson 1.1: a slide headed only “What does ‘big’ mean?” lacked context. Name the full concept in the heading and show the specific answer, such as many Parameters and a large Training Dataset for Large Language Model.
- User feedback on the full-section render: static slides and subtle fades felt too simple. Use the saved “20 Video Effects” catalog on every video and deliver visible effects tied to learning actions, such as choosing an answer, seeing the reveal, and following moving diagram cues. Verify and record the actual effects.
- User preference: each new video should look and feel different. Review the preceding lesson first and plan a fresh opening, visual demonstration or interaction, and effect combination for the new topic. Keep presenter identity, legibility, and caption placement consistent across the series.
- Latest Lesson 1.1 edition: “What Is a Large Language Model? (English terms),” 110.97 seconds, RENDERED. See `full-section-v2/DELIVERY-ENGLISH-TERMS.md` under the Video 01 folder. It fixes the ambiguous Large heading and adds a simulated prediction quiz with Snap Zoom, Liquid Glass, animated Attention links, and #20 Checklist. The prior exports are preserved.

- 2026-11-08 Lesson 1.1 comparison edition (agent-verified, awaiting user review): composition `Lesson11WhatIsAnLLMComparison`, separate entry `src/index-lesson-1-1-comparison.ts`, output `out/lesson-1-1-what-is-an-llm-comparison/`, 151.27 s. "Token Terminal" indigo/lime style; Training Data pages vs Parameters dials board; think-countdown + cursor selection + snap zoom next-token demo. Made from a cloud session WITHOUT a laptop shell: narration re-sequences the 26 existing english-terms authorized-voice phrases plus tracked silent reading/think holds (no new synthesis possible: VoxCPM2 GGUFs exceed the 400 MB transfer limit; HF/ModelScope blocked). Points without a voice phrase are on-screen Khmer reading cards. Notes in the book folder `video-01-ai-guesses-the-next-word/comparison-edition/`.

This is a curated session handoff for future agents working in this workspace. Read it before planning another video, together with the current AGENTS.md and video skill. The user's current request takes precedence over saved defaults. This file is local project context, not a guarantee that an unrelated agent/chat has loaded it.

## What the user wants to carry forward

The user wants to provide a script and kind of video and have the agent reuse the established voice, presenter, teaching style and local pipeline. Do not make them repeat the setup or record another voice reference for each video.

- Default language: natural Khmer narration with English technical terminology where useful; synchronized Khmer captions.
- Tone: a clear, professional explainer for beginners. Explain what a concept means, why it matters, how it works, and what the result tells the viewer. Use concrete examples and visible intermediate steps. Avoid a fast list of definitions or unexplained formulas.
- Preserve natural speaking speed. Build visuals from measured narration, rather than asking a human to speak faster to match preassigned slide timing. Allow thinking/reading pauses where useful.
- For long explanations, preserve the full lesson and split into as many meaningful, roughly one-minute-plus posting clips as needed. Aim around 60–90 seconds, with flexibility for complete ideas; the latest delivered series used 51–72 seconds. Paired A/B clips are appropriate when the continuation recaps the needed inputs/result. Do not cut a sentence or leave a calculation step unexplained.
- Each clip needs its own specific title, clear part label, enough context, readable visuals and a natural ending. Keep an ordered viewing list and full lesson master.
- Default visuals: clear educational slides, animated calculations, chart reveals/updates, focus highlights, simulated survey/touch/comment interactions, and restrained zoom/pan/transitions. An MP4's interactions are simulated, not clickable.
- Effect preference added 2026-11-02: future Remotion agents should choose effects from the supplied “20 Video Effects” style reference when they improve explanation, engagement or polish. Read the video skill's `references/effects.md` and `effects-catalog.json`. Choose according to scene purpose, not all twenty in every video. The screenshot is saved locally in the skill's assets; four labels are partly hidden and explicitly marked uncertain. This is an effects planning guide, not a claim that twenty executable components or the original tutorial source code are installed. Preserve the existing voice, presenter and readable teaching style while adding effects.
- Default presenter: the saved identity-based transparent six-pose sheet. Match curious questions, open-hand explanation, pointing toward relevant content, thoughtful analysis and a friendly closing to the narration. Keep essential content unobstructed.
- The person appears directly over the slide background, without a surrounding shaded card, rectangle, border, drop shadow or bottom gradient. Lip synchronization is not required. This is frame-based animation of generated key poses, not continuous synthesized human motion.
- Reuse supplied original images unchanged. Animate through layout, masks, highlights or overlays. Use React/SVG charts for concepts missing from the assets; do not regenerate or replace originals.
- Verify knowledge using authoritative primary sources. Independently compute numerical examples. Keep values, units, rounding, equations, charts, narration and captions consistent; label illustrative data.
- Default output: 1080 × 1920, 30 FPS, H.264/yuv420p MP4 with AAC audio, mobile safe areas and Khmer-compatible fonts. Use low background music under intelligible speech.
- Store source, assets, audio, captions, timelines, previews, final files and evidence locally. Preserve completed editions. Do not upload/publish unless requested.
- An instructions/memory-only request must not start another video render.

## Canonical project and reusable resources

Project: `D:/My Agent/video-generate/khmer-stats-video`.

Paths below are relative to that project unless absolute:

- Skill: `.agents/skills/khmer-presenter-video/SKILL.md`; read its workflow and accuracy references when creating a video.
- Discoverable user skill: `C:/Users/SOPHY/.codex/skills/khmer-presenter-video` points to the project skill. Maintain the canonical project copy rather than divergent instructions.
- Presenter: `public/presenter/presenter-poses-v2.png`; original identity: `public/images/my-profile.jpg`. Preserve both. Reuse `src/presenter/`; read `PRESENTER.md`.
- Pose order, 3 columns × 2 rows: curious; explaining; pointing screen-right; pointing screen-left; thoughtful; welcoming. Preserve square proportions and never mirror the face to reverse a gesture.
- Voice guide: `VOICEOVER-03.md`; canonical machine-readable profile: `private/voice/profile.json`.
- Reference derivative: `private/voice/reference/my-voice-reference-16k-normalized.wav`. Original authorized sample: `D:/My Agent/video-generate/my-voice/my-voice.ogg` (10.39 seconds). The suitable existing reference is reused.
- Runtime/models: project-local paths in the voice profile under `private/voice/`. Keep reference/model assets outside `public/`.
- Fonts/style/music: `src/fonts.ts`, `src/theme.ts`, `public/fonts/`, `public/audio/music-bed.mp3`. Read actual code for colors/font names. Music around volume 0.07 is a starting point, not a guarantee of a particular mastering loudness.
- Narration helper: `scripts/video-narration.py`; server starter: `scripts/start-project-voice.ps1`. Existing dependencies: `node_modules/` and `.voice-venv/`.

## How the approved voice cloning works

The existing engine is **VoxCPM2**, whose Khmer support was verified and recorded in the profile. Do not substitute an older VoxCPM model assuming equivalent language support. The approved runtime uses local BaseLM Q8_0 and Acoustic F16 weights on CPU. Source/checksums and reference provenance are recorded locally; do not download/retrain a model again for routine videos.

The server accepts semantic text phrases and the existing reference audio through its localhost speech endpoint. This is zero-shot reference-based cloning. Cached identical-reference features and per-phrase signatures avoid unnecessary repeat processing. Model limitations still apply; do not promise an exact voice match or perfect pronunciation.

Last verified profile settings: seed 42, CFG 2.0, inference timesteps 10, max steps 160, temperature 1.0; output 48-kHz mono PCM16. The profile file is authoritative if deliberately updated later. User feedback on the representative sample was **“Voice and pronunciation sound good.”** That approval covers the existing voice profile, not individual review of every future phrase.

Generate/cache speech first, measure actual WAV sample counts, then derive scene lengths, gestures and captions. The helper assembles a frame-aligned voice master with a common conservative gain and natural pauses, without speech time stretching. Optional `pauseAfterPhraseSeconds` supports tracked quiz/chapter holds. CPU synthesis can take substantial time; keep caches and report real progress.

For a mispronounced phrase, replace its matching 48-kHz mono PCM16 chunk and run `rebuild` for that video ID, then recheck timing and affected renders. No new reference recording is needed. Do not silently replace the approved voice with a generic voice or music-only output when the pipeline fails; report the concrete issue and preserve useful independent work.

See the skill workflow for commands. Do not start a duplicate server; stop the specific project server after synthesis when memory is needed for rendering. Keep its runtime, weights and reference cache.

## Latest working example and what was learned

The user found the earlier 110-second Statistics edition too brief. The revision therefore teaches calculations and interpretation step by step rather than listing concepts.

Completed example: `src/videos/statistics-complete-series/`, composition `StatisticsCompleteSeries`; separate posting compositions `StatisticsPosting01` through `StatisticsPosting12`.

Local delivery: `out/statistics-complete-series/WATCH-IN-ORDER.md`. It links the 12 paired clips (1A–6B), full 11:52 master, preview, per-clip Khmer scripts, voice-only WAVs and SRTs. Sources, independent calculations, measured timeline and QA receipts are stored alongside the video. These are examples to adapt, not titles/narration to copy into a different topic.

Six topic groups: foundations/population/sample; mean/median/mode; spread/SD/frequency; survey/sampling; confidence intervals; hypothesis testing/p-values and a quiz. The measured delivery has 24 slides, 167 narration phrases, 21,353 master frames and 12 clips lasting 51–72 seconds. Its validation records 357 protected prior files unchanged and zero detected audio offset at the tested encoded anchors. These results apply to that edition; repeat appropriate checks for new videos.

Important implementation lessons:

1. Preserve the separate PCM mix → single AAC encode workflow. Earlier direct Remotion AAC export introduced about 43 ms delay. Validate decoded final audio against the voice master near the beginning, middle and end of every posting clip.
2. A fractional FFmpeg input seek can round past the first requested frame. The working encoder uses a 1 ms video preroll, exact output frame count, and separate exact PCM audio seek. Verify requested first source frames as well as frame counts; do not merely loosen tolerances when a frame is missing. See `scripts/statistics-series-first-frame.py` and the current series encoder/recut helper.
3. The bundled FFmpeg has a reduced filter set; generic `setpts`, `xstack` and rawvideo-mux examples may be unavailable. Reuse tested local helpers. Contact-sheet QA uses the Windows System.Drawing helper.
4. A short transition sentence can be merged into a preceding speech phrase. Start the next teaching state at the next complete measured phrase when necessary, instead of revealing an answer/closing early. Claim phrase-level timing, not unverified word alignment.
5. Inspect longest captions, alternate chart states, presenter hands/pointing, Khmer shaping and final encoded frames. Check facts/calculations and metadata before marking QA passed. Never mark new pronunciation individually user-reviewed based solely on the older sample approval.

## In-progress: Hypothesis Testing & P-Values (2026-11-02)

- ID `hypothesis-testing-p-values`; compositions `HypothesisTestingPValues`, `...Part1`, `...Part2`, registered in a separate entry `src/index-hypothesis.ts` (shared `Root.tsx` was being edited by another task, so it was left alone). 12 slides, 49 phrases, illustrative 20-patient crossover drug example (15/20 → exact two-sided p = 0.041, reject; 13/20 → p ≈ 0.26, do not reject).
- User-approved corrections to their draft: p-value is conditional on H0 (not "pure chance", not P(H0 true)); significant ≠ "effect is real" or large.
- Status: script, sources, calculations, composition, render/verify scripts and a silent draft preview are in place; **voice not yet generated**. Next step: follow `out/hypothesis-testing-p-values/RUN-LOCALLY.md`.
- Lesson: a cloud Cowork session can't synthesize the voice. huggingface.co is blocked there, and the 1.7 GB / 1.8 GB GGUF weights exceed the 400 MB file-transfer limit. Voice generation and final render need a session with a shell on this laptop.


## Newest local completion — hypothesis testing

Completed locally 2026-11-03: `out/hypothesis-testing-p-values/WATCH-IN-ORDER.md` links the full 4:13 voiced lesson, preview, two chapter videos and four posting clips (58.6–72.2 seconds). Source/entry: `src/videos/hypothesis-testing-p-values/` and `src/index-hypothesis.ts`; full composition `HypothesisTestingPValues`. It reuses the authorized voice/presenter and has 49 semantic phrases, 7,578 frames and actual caption timing. All eight exports passed audio/codec/frame checks; tested decoded audio anchors had 0 ms offset. The six cuts matched intended first source frames. Fifty protected prior files remained unchanged. Full new speech was not falsely marked individually human pronunciation-reviewed.

The cloud handoff originally contained a silent visual-only draft and script-ready narration. Completion must generate the local voice and verify encoded audio; a silent draft is not a finished narrated video. The old draft remains preserved. For pre-authored per-phrase states, use the narration manifest's optional `phrasePlan` filename so automatic splitting does not change the authored phrase/pose count. The helper validates exact phrase order and text. Numerical audit also corrected nominal alpha versus exact Type I error size for a discrete binomial test, and stated independent/no-tie model assumptions.

## Keep this second memory useful

After a meaningful video session, update this file with new user-approved preferences, canonical resource changes, the latest verified example and demonstrated fixes. Keep it concise and current; replace superseded facts rather than accumulating contradictory instructions. Record whether feedback is explicitly user-approved or only agent-verified. Do not automatically save unrelated private conversations, credentials or whole chat dumps here. A request to save memory authorizes documentation, not another render or publication.

For a new video, a useful request is: “Create a [video type] from this script using the saved Khmer presenter-video skill and local second memory. Reuse my voice and presenter style, explain clearly with worked examples, and split long explanations into roughly one-minute clips.”

## User feedback — 2026-11-03 simpler modern lessons

On 2026-11-09 the user asked for stronger, easier-to-follow explanations and purposeful video effects from Lesson 5.1 onward. Start with a concrete question, carry one familiar worked example through the main idea, and show each intermediate step as the Khmer narration explains it. Keep English technical terms and introduce them as learners need them. Use catalog effects to direct attention to the current step, reveal a result, or explain a comparison. Give learners time to predict an answer and see why it is correct. Check that the example, captions, and effects make the reasoning easy to follow at phone size.

When a mailbox assignment remains unclaimed, check for existing work and advance the authorized steps locally. Use the local narration worker for a verified script, keep the job ID, and check its status before retrying. Retry a failed job after addressing the reported cause so staged WAVs can be reused. Use the wait to prepare visuals or run checks that can be done before measured timing is available.

The completed hypothesis/p-value medical example was still difficult for the user to understand. For revisions and future beginner lessons, prefer one familiar everyday example, explain each operation visually, reduce simultaneous terminology, and use selected effects from the twenty-effect guide to direct attention. Do not apply all twenty. Preserve earlier completed editions. Current revision: p-values-simple-coins, exact fair-coin enumeration, two semantic parts, local approved voice and presenter.

Completed simpler revision: `out/p-values-simple-coins/WATCH-IN-ORDER.md`, composition `PValuesSimpleCoins`, separate entry `src/index-simple-pvalues.tsx`. Full 156.63-second lesson plus 71-second and 85.63-second clips, 8 slides/24 measured voice phrases. One synthetic fair-coin example: 32 equally likely sequences, two extreme outcomes, exact two-sided p=2/32=0.0625. Type I/II errors deferred to keep the beginner lesson focused. Selected effects: restrained snap zoom, staggered spring coin flips, outcome reveals, focus highlights, measured checklist changes and delayed quiz answer. All four exports passed codec/frame/audio checks with zero measured audio offset at tested anchors; five protected assets including the previous full lesson unchanged. Measured scene previews and final encoded frames inspected. Previous voice profile approval reused; no claim all new speech was individually human pronunciation-reviewed. This edition is agent-verified, not yet user-approved for clarity. Scripts, voice, SRTs, timelines, sources/calculations, effects cues and QA are local. Renderer and voice generation finished.



## Completion A.5 — Codex, 2026-11-23
A.5 DONE: 108.67 s / 3260 frames; master, preview, posting clips 37.33 + 71.33 s. All 12 sync anchors 0 ms; master/clip audio PASS without warnings, 21/21 cues; 4 real images, 13 effects / 39 samples inspected. Human Khmer listening and phone playback pending. User authorized continuation for as many lessons as possible in book order. Next A.6 (prep-done), then A.7 and A.8. Codex takes production sequentially; no completed video rerenders.


## Completion A.6 — Codex, 2026-11-23
A.6 DONE: 101.77 s / 3053 frames; master, preview, clips 44.20 + 57.57 s. All 12 sync anchors 0 ms; master/clip audio PASS without warnings, 19/19 cues; 3 real images; 11 effects / 33 samples inspected. Human Khmer listening and phone playback pending. Next A.7 (prep-done), then A.8. Continue in order per user request.


## Completion A.7 — Codex, 2026-11-23
A.7 DONE: 106.90 s / 3207 frames; master, preview, clips 32.37 + 74.53 s. All 12 sync anchors 0 ms; master/clip audio PASS without warnings, 30/30 cues; 4 real images; 13 effects / 39 samples inspected. Corrected gradient reset visual and eval label; no narration change; focused TypeScript passed. Human Khmer listening and phone playback pending. User request 10-5 through 10-7 fulfilled; continuing as many as possible in order, next A.8 (prep-done).


## Completion A.8 — Codex, 2026-11-23
A.8 DONE: 78.23 s / 2347 frames; master, preview, clips 27.53 + 50.70 s. Master/preview/clips sync 0 ms; supplemental first-clip end check at 24.87 s also 0 ms. Master/clip audio PASS without warnings, 17/17 cues; 3 real images; 10 effects / 30 samples inspected. Clarified weights_only heading; no narration change; focused TypeScript passed. Human Khmer listening and phone playback pending. This run delivered A.5–A.8 in order. Next unfinished A.9 (lesson-10-9-appendix-a-training-with-gpus); narration edc423b517bb1460f46af81a9a910ac6f4e0de7c7ea68052e10d0524eab03f73 remains held until production is claimed and prep/coverage reviewed. No later narration released.



## Completion A.9 — Codex, 2026-11-23
A.9 DONE: 183.47 s / 5504 frames; master, preview, clips 86.93 + 96.53 s. Master/preview/clip sync 0 ms; clip picture alignment PASS. Master and clip audio PASS without warnings, 48/48 cues, master -18.54 LUFS / -1.94 dBTP. Three real source images; 23 effect checks / 69 encoded samples inspected. Full A.9.1–A.9.3 source reread pp.279–288, arithmetic recomputed; original approved eight-phrase narration retained with thirteen reading holds. Focused TypeScript and timeline/cue audits passed. Human Khmer listening and phone playback pending. Earlier A.8 size and timestamp unchanged. This run finishes A.9 / user-facing 10-9. Next unfinished D.1: lesson-13-1-appendix-d-learning-rate-warmup; do not regenerate completed A.5–A.9.

## Completion 1.1 [AI Voice and Smart Slides] — Claude Code, 2026-11-24
L01 1.1 What Is a Speech-to-Speech Model? DONE: 276.5 s / 8295 frames, sync 0 ms, -19.03 LUFS / -1.48 dBTP after +3 dB re-mux (first export -22.04), image review PASS, 3 real images. Pronunciation + phone review pending. Next: L02 1.2 How Audio Becomes Tokens (audio-tokens-codec). Series now runs in order via khmer-stats-video/Start-Series-Runner.cmd (standing script approval 2026-11-24).


## Completion D.1 — Codex, 2026-11-24
D.1 DONE: 136.23 s / 4087 frames; master, preview and clips 97.83 + 38.40 s. All master/preview/clip sync anchors 0 ms; clip picture alignment PASS. Audio and image QA PASS without warnings: 27/27 cues, -18.51 LUFS, -1.96 dBTP, minimum speech/background17.0 dB, 3 real source images. Sixteen item-level effect checks / 48 encoded frames inspected. Full source D.1 reread through Fig.D.1, with setup context, primary research and arithmetic recorded. Preserved the original approved eight narration lines; six reading holds clarify the print20/computed27 discrepancy and index27 =28thbatch. No new training run claimed. Local chart and all completed A.9 media preserved; A.9 size/mtime unchanged. Human Khmer pronunciation and phone playback pending. Next unfinished D.2: lesson-13-2-appendix-d-cosine-decay. Narration for later lessons remains held; no duplicate worker running.


## Caption preference — user, 2026-11-24
User supplied the speech-to-speech Lesson1.1 example and requested live real-time word highlights for the current unfinished and all later videos. Match its two-line pages, one gold active word/dark text, white completed text, dim upcoming text, accent English terms and page dots. Use K.Shell live captionBudget46, including when resuming old prepared queued lessons. D.2 enabled; template, AGENTS, VIDEO-METHOD, .cursor rule and knowledge/VIDEO-CAPTION-STANDARD.md updated; reference saved at knowledge/references/live-captions-2026-11-24.png. Do not rerender completed D.1/A.9 or alter their compositions for this preference. Existing timing is speech-energy/weighted-text estimation, not forced word alignment. Review actual encoded caption pages using review-live-captions.py and keep human word/speech alignment listening pending if not performed. Original request to continue book lessons in order as far as possible remains active.

2026-11-24 · Codex completed D.2 Cosine Decay: 121.4s, 24 SFX, 3 images, 42 effect frames, 32 encoded live-caption samples. Master/preview/clips QA PASS, sync 0ms. Human pronunciation, l04 relative speed flag, word timing and phone review pending. Next D.3; serial continuation requested. Local ANGLE one-worker render verified.

2026-11-24 · Codex completed D.3 Gradient Clipping:140.93s/4228frames, 25 SFX,3 official source images,45 encoded effect frames,29 caption samples. All automated QA passed; sync within1frame. Caption progression paused across21 measured speech gaps. No relative voice speed flags. Human pronunciation, word timing and phone review pending. D.2 unchanged. Next D.4; user asks serial continuation.

2026-11-24 · Codex completed D.4 The Modified Training Function:176.00s/5280frames,36 SFX,3 official source images,51 encoded effect frames,34 caption samples. Automated QA passed; sync within1frame. Caption progression paused across30 measured speech gaps. Human pronunciation, word timing and phone review pending. D.3 unchanged. Next E.1; user asks serial continuation.

2026-11-24 · Codex completed E.1 Introduction to LoRA:157.20s/4716frames,31 SFX,3 official source images,51 encoded effect frames,35 caption samples. Automated QA passed; sync within1frame. Caption progression paused across21 measured speech gaps. Human pronunciation, word timing and phone review pending. D.4 unchanged. Next E.2; user asks serial continuation.

## Completion 1.2 [AI Voice and Smart Slides] — Claude Code, 2026-11-24
L02 1.2 How Audio Becomes Tokens DONE: 294.87 s / 8846 frames, sync 0 ms, -18.27 LUFS / -1.48 dBTP after +2.9 dB re-mux (first -21.17), image review PASS. Render dispose hang fixed (render-lesson-segments.mjs). Production queue khmer-stats-video/scripts/video-method/avss_queue.py now runs L03-L08 in order. Pronunciation + phone review pending.

## Completion 1.3 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-24
L03 1.3 How Moshi Learned to Talk DONE: 279.27 s, sync 0.0 ms, -18.2 LUFS. Pronunciation + phone review pending.

## Completion 1.4 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-25
L04 1.4 Inner Monologue and 160 ms Latency DONE: 294.30 s, sync 0.0 ms, -20.33 LUFS. Pronunciation + phone review pending.

## Completion 2.1 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-25
L05 2.1 Inside LFM2-Audio DONE: 271.70 s, sync 0.0 ms, -18.34 LUFS. Pronunciation + phone review pending.

## Completion 2.2 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-28
L06 2.2 LFM2 to LFM3 Audio: What Improved DONE: 284.97 s, sync 0.0 ms, -19.75 LUFS. Pronunciation + phone review pending.

## Completion 2.3 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-28
L07 2.3 Fine-Tuning a Small Audio Model DONE: 242.00 s, sync 0.0 ms, -19.92 LUFS. Pronunciation + phone review pending.

## Completion 3.1 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-28
L08 3.1 How an AI Chatbot Makes Slides DONE: 223.03 s, sync 0.0 ms, -19.29 LUFS. Pronunciation + phone review pending.

## Completion 3.2 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-29
L09 3.2 LibreOffice Headless on a Server DONE: 258.10 s, sync 0.0 ms, -19.04 LUFS. Pronunciation + phone review pending.

## AI Voice and Smart Slides takeover — Codex, 2026-11-29 07:52
User authorized unattended L10–L22 production takeover; all prepared content preserved. L01–L09 remain DONE. Found no live queue or renderer after L10 browser crash, with 5/11 cached segments. Backed up queue/scripts/claims/logs; marked L09 # done; transferred remaining 13 stale claude-code claims to codex production via claim API. Queue and closeout now honor VP_AGENT. Fixed stale D.2 render-settings README reference; doctor/workspace check PASS. Restarted queue PID 14448 with one browser tab, default software cache retained: reusing first five segments, rendering segment 6/11. Existing authorized narration worker running (VoxCPM2 server starts on demand). Watchdog PID 7104 in scripts/video-method/avss_watchdog.py checks every 60s, restarts missing worker/failed queue up to three recoveries per lesson, archives logs, marks DONE queue lines, verifies 22 final hashes/validation and refreshes knowledge before stopping queue. Logs: build/avss-watchdog-status.md and build/avss-queue-status.md. No Startup entry, no software install. Human pronunciation/phone and encoded visual reviews remain pending. Production is ongoing, not complete.
Watchdog refreshed after final master-order verification check; active PID 18620.

## Completion 3.3 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-29
L10 3.3 From Document to Image DONE: 211.87 s, sync 0.0 ms, -18.72 LUFS. Pronunciation + phone review pending.

## Completion 3.4 [AI Voice and Smart Slides] — avss_queue (Claude Code), 2026-11-29
L11 3.4 What Breaks When LibreOffice Renders DONE: 222.73 s, sync 0.0 ms, -19.56 LUFS. Pronunciation + phone review pending.
