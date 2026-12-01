# Handoff prompt: continue the series "AI Voice and Smart Slides" (L02 to L16)

Paste everything below the line into a new Claude Code session opened in `D:\My Agent` on the laptop (interactive, so it can run long renders). It contains all context needed to continue from where the coordinator stopped on 2026-11-24.

---

You are continuing the Khmer video series **"AI Voice and Smart Slides"** (project video-generate). The series has 16 lessons, L01 to L16, made strictly in order. Its purpose: teach Cambodian IT students and junior engineers how speech-to-speech (S2S) voice models and AI slide pipelines work, as a **study towards building a Khmer speech model** (and a safe Khmer slide chatbot). The narration is Khmer, and technical terms stay in English on screen.

## 0. Read first (in this order)

1. `D:/My Agent/AGENTS.md`, then `D:/My Agent/video-generate/VIDEO-METHOD.md` (the §10 gate is the definition of done).
2. `D:/My Agent/video-generate/WORK-BOARD.md`: active claims. Never work on a lesson another agent holds.
3. `knowledge/AI Voice and Smart Slides/videos/LESSON-ORDER.md`: the master queue and status. It records the user's **standing script approval (2026-11-24)**, so do not stop for Khmer script approval.
4. `knowledge/AI Voice and Smart Slides/videos/LESSON-PLANS.md`: the step-by-step plan per lesson (hook, steps, worked example, Limitations, mistakes, key points, quiz, "Do not say yet"). Follow it exactly.
5. `knowledge/AI Voice and Smart Slides/videos/HANDOFF-PREP.md` and `HANDOFF-FINISH.md`: the prep and finish procedures.
6. `knowledge/AI Voice and Smart Slides/research.md`: the source log. Narrate only facts from OPENED rows and from `extracted/big-data-engineer-key-note.txt` items marked [VERIFIED].
7. `knowledge/AI Voice and Smart Slides/videos/lessons/L01-1.1-speech-to-speech-basics/DELIVERY.md`: the finished reference lesson. Match its quality and layout.

All paths below are relative to `D:/My Agent/video-generate/` unless they start with `D:`. Tool: `python scripts/video-method/vp.py` inside `khmer-stats-video/`.

## 1. Where things stand (2026-11-24, about 07:40 Cambodia time)

| Lesson | State |
|---|---|
| L01 · 1.1 | **DONE.** `khmer-stats-video/out/lesson-1-1-speech-to-speech-basics/…-final.mp4` and `-preview.mp4`, 276.5 s. Sync 0 ms, −19.03 LUFS, −1.48 dBTP, image review PASS (3 real images), captions OK. **Open issue:** audio QA found 0 SFX cues (the brief asks for SFX). Re-render only after the series, or when the user asks. |
| L02 · 1.2 | **In progress, stalled.** Slug `lesson-1-2-audio-tokens-codec`, claimed by claude-code. Script, images and stills are done. Narration job `43bd3ea49ea152bf91a399cac5824e5a03f4f5a7a89c4970e1dd6a442bdf7d4f` is complete (25/25 phrases, 284.16 s of speech). Timeline assembled. Export: only segments 000–002 of about 15 exist in `out/lesson-1-2-audio-tokens-codec/segments/75d706125a2555e5/`; the render was killed by the 10-minute background limit. **Resume it; do not redo the prep or the voice.** |
| L03–L16 | TODO, not scaffolded. |

**Why L02 stopped:** unattended Claude Code ends background tasks 10 minutes after its last step, and one render takes 1–3 hours. The user changed `Start-Series-Runner.cmd` to allow renders of up to 5 hours and to retry an unfinished lesson once. Only the user may start that window. Do not bypass the safety check or the oversight limits; if you need a long render, run it in the foreground of this interactive session.

**Disk:** about 6.2 GB free on D: after about 2.7 GB of old temp files were moved to `C:\Users\SOPHY\video-generate-offload\`. If free space drops below 1.5 GB, **move** (never delete) finished lessons' `out/<slug>/segments`, `video-only.mp4` and `mix.wav` there.

**Mailbox tasks queued by the coordinator (they may or may not have run; check `task_inbox` or the files before redoing them):**

- `avss-libreoffice-1`: install LibreOffice (`winget install TheDocumentFoundation.LibreOffice`), then test `soffice --headless --convert-to pdf` on a 3-slide python-pptx deck (bullets; a table with merged cells; Khmer text "សួស្តី ពិភពលោក" plus an emoji), `pdftoppm -png -r 150`, and `soffice --convert-to png` (how many PNGs for a multi-slide deck). Save the deck, PDF, PNGs and `RESULTS.md` under `knowledge/AI Voice and Smart Slides/poc-tests/`. **Needed before L10 and L11.**
- `avss-research-l11-l12-1` and `avss-research-l13-1`: update `research.md` with the facts in section 4 below.

## 2. How to make each lesson (loop until L16 is DONE)

For the first row in LESSON-ORDER that is not DONE:

1. `vp.py doctor`, then `vp.py claims`. If someone else holds the slug, stop and report. Otherwise `vp.py claim <slug> --agent claude-code --stage full`.
2. If the lesson folder does not exist yet: `vp.py new-video --number <n> --topic <topic> --title "<title>"` with the planned values from the table in section 3.
3. **Prep** (follow HANDOFF-PREP.md): open the lesson's SEARCH-ONLY sources in full and mark them OPENED, or leave those facts out. Write `narration-script.json` in Khmer with English terms, one idea per line, every plan step in order, a labelled worked example, the Limitations part, mistakes, key points, a quiz with a think hold, and a next-lesson teaser. Recompute every number in `calculations.json`. Use ≥ 3 real licensed images with credits (no CC BY-NC-SA figures; redraw them as kit diagrams with the source on screen), kit visuals, SFX cues in `sfx-cues.json`, and a music bed. `Video.tsx` uses `<K.Shell live />`. Then run `vp.py images`, `vp.py draft` and `vp.py stills`, and look at the sheet.
4. **Voice:** submit the slug to the VoxCPM2 narration worker (authorized Khmer voice only; `Start-Narration-Worker.cmd` must be open). Wait until it completes.
5. **Finish** (follow HANDOFF-FINISH.md): `vp.py assemble`, `vp.py stills` (exactly one highlighted caption word, captions ≤ 2 lines, presenter clear of content), `vp.py export`, `vp.py qa`. Fix and rebuild until the §10 gate passes: sync ≤ 33 ms, −20 to −13 LUFS, true peak ≤ −1.0 dBTP, image review PASS, **SFX cues detected > 0**.
6. Write `videos/lessons/LNN-<n>-<topic>/DELIVERY.md`, set the planned row to DONE, add one SESSION-MEMORY.md line, run `vp.py release <slug> --agent claude-code --status done` and `vp.py knowledge`.
7. Tell the user in 3–5 lines: lesson, final path, runtime, QA, pending (Khmer pronunciation listening and phone playback). Then continue with the next row.

If a lesson cannot be finished (missing tool, failing source, usage limit), set its row to `BLOCKED: <reason>`, release the claim with `--status blocked`, and tell the user exactly what they must do. Do not skip ahead: the order is fixed.

## 3. Plan for all 16 lessons, with the Khmer-model angle

Every lesson ends its Limitations part with **one short "what this means for a Khmer model" line**, stated only from verified facts or framed as an open question to test. It must never claim that a model speaks Khmer unless a source says so. These Khmer lines are the series' red thread: they show what is missing today for a Khmer S2S model.

| # | Lesson | `--topic` | Core content (see LESSON-PLANS.md) | Khmer-model angle (verified or framed as a question) | Before making |
|---|---|---|---|---|---|
| L01 | 1.1 What Is a Speech-to-Speech Model? | speech-to-speech-basics | cascade vs end-to-end vs hybrid; SLM BLEU 38 → 32; Unmute 2.1 s | DONE | — |
| L02 | 1.2 How Audio Becomes Tokens | audio-tokens-codec | waveform, 80 ms frames, codec, RVQ, Mimi 8 × 2048, 1.1 kbps, semantic vs acoustic, causal | Mimi's training languages are not stated, so how well it handles Khmer is an open question to test | resume the render (section 1) |
| L03 | 1.3 How Moshi Learned to Talk | moshi-training-stages | Helium 7B/2.1T; 7M h audio; diarization; Fisher 2000 h; 20k h synthetic; recipe | Moshi's pre-training audio is mostly English; a Khmer model would need a large Khmer audio corpus, which is far beyond 2000 h of conversations | — |
| L04 | 1.4 Inner Monologue and 160 ms Latency | moshi-inner-monologue | temporal + depth transformer; inner monologue; acoustic delay; 80 + 80 = 160 ms (200 ms in practice); limits | inner monologue needs time-aligned text, so a Khmer version needs Khmer ASR transcripts and word timing (state as a requirement, not a fact about Moshi) | — |
| L05 | 2.1 Inside LFM2-Audio | lfm2-audio-parts | 115M encoder → 1.2B LFM2 → Mimi 8 codebooks, 24 kHz; interleaved vs sequential; pip install | the model card says English only, so no Khmer | — |
| L06 | 2.2 LFM2 to LFM3 Audio: What Improved | lfm-audio-generations | LFM2.5; LFM3-Audio-2B, LiquidCodec, 50 ms; benchmarks with the source card named | LFM3 ASR covers 18 locales and **Khmer is not listed**; voice chat is English only | — |
| L07 | 2.3 Fine-Tuning a Small Audio Model | audio-model-fine-tuning | prompting first; chat-segment data; train.py defaults; full fine-tune; community run 3,000 ex / 21 min | a new language is a big project: Khmer would need far more data plus a check of the encoder and codec (§2.9) | — |
| L08 | 3.1 How an AI Chatbot Makes Slides | ai-chatbot-makes-slides | chat → LLM → JSON → python-pptx → renderer → images; templates; validation | Khmer slide text needs Khmer-capable fonts in the template (link to L11) | — |
| L09 | 3.2 LibreOffice Headless on a Server | libreoffice-headless | soffice command; filter options; profiles; soffice / unoserver / Gotenberg; dependencies | Khmer fonts (Noto Sans Khmer) are a dependency | LibreOffice installed is helpful (`avss-libreoffice-1`) |
| L10 | 3.3 From Document to Image | document-to-image | PDF then pdftoppm; direct PNG; ONLYOFFICE; Microsoft Graph; display design | show our own PoC render of a Khmer slide | **must have** the `poc-tests/RESULTS.md` multi-slide PNG test |
| L11 | 3.4 What Breaks When LibreOffice Renders | rendering-limits | fonts, emoji, complex scripts, SmartArt, gradients, WordArt, charts, static output, versions, tables | **Khmer text test result from poc-tests** (pass / issue / broken) | **must have** the PoC tests (table, Khmer, emoji); bug 139618 and the Ask LibreOffice emoji thread opened in a browser |
| L12 | 4.1 What Is SSRF? A Real Converter Attack | what-is-ssrf | SSRF, metadata 169.254.169.254, linked resources, Gotenberg CVEs, fix at network level | same risk for any Khmer slide service | research rows from section 4 |
| L13 | 4.2 SSRF in an AI Slide Chatbot | ssrf-in-ai-chatbot | LLM output untrusted; prompt injection; three paths; exfiltration via image URL | a Khmer chatbot is just as exposed; hidden text can be in any language | research rows from section 4 |
| L14 | 4.3 Eight Defences for a Safe Slide Pipeline | ssrf-defences | JSON-only output; image fetcher allow-list; no network for the renderer; sandbox; macros off; Gotenberg ≥ 8.34.0; sanitize; log | — | — |
| L15 | 5.1 Planning a Small Proof of Concept | poc-plan | two tracks (speech, slides); measurements; cascade baseline; 3 security tests; report | include a Khmer track: Khmer ASR + TTS cascade baseline and the Khmer render test (our design, labelled as such) | — |
| L16 | 5.2 Can We Build It? Feasibility and Next Steps | feasibility-verdict | feasible / not-feasible matrix; risks; roadmap; open questions | **Khmer S2S is not feasible short-term (§6); use a Khmer cascade now** and collect data for later | update with the poc-tests results |

## 4. Research already verified by the coordinator (2026-11-24; check `research.md` and add these if missing)

- **CVE-2026-55229** (OSV + GHSA-2mrg-35hw-x3x9, Gotenberg): before 8.34.0, `/forms/libreoffice/convert` lets LibreOffice fetch external HTTP(S) resources and local files → blind SSRF and limited local-file disclosure via linked images ("limited to resources loadable as images"). CWE-918, CVSS 7.5, fixed in 8.34.0 (advisory published Jun 17 2026). The 8.34.0 release sets `BlockUntrustedRefererLinks` in the LibreOffice profile: linked content no longer loads, embedded content still does.
- **CVE-2026-42591** (GHSA-rm4c-xj6x-49mw): CVSS 8.2, versions ≤ 8.31.0, fixed in 8.32.0 (Apr 30 2026). The SSRF hardening in 8.31.0 covered only Go's http.Client; "LibreOffice is a separate process that makes its own HTTP connections via libcurl". Trigger: OOXML `TargetMode="External"`. Targets include 169.254.169.254. The reporter suggests `unshare --net`.
- **L12 correction:** the "first fix failed" story is CVE-2026-42591 (fixed 8.32.0). CVE-2026-55229 (fixed 8.34.0) is the later linked-image/local-file issue. Tell them as two steps. NVD pages are JavaScript-only, so cite OSV and GHSA.
- **FOSDEM 2019 SmartArt talk** (Miklos Vajna, 2 Feb 2019): SmartArt renders well mainly when the PPTX has a pre-rendered fallback; LibreOffice 6.3 work targets the no-fallback case; rough edges remain.
- **arXiv 2602.22450** "Silent Egress" (Lan, Kaul, Jones, Westrum, 25 Feb 2026): hidden text in URL previews makes an agent leak context while its answer looks harmless. 480 runs with a qwen2.5:7b agent: P(egress) = 0.89; 95 % of successful attacks were missed by output-based safety checks; sharded exfiltration cuts Leak@1 by 73 %. Domain allow-lists and redirect-chain checks beat prompt defences. The paper does **not** call this SSRF.
- **arXiv 2412.06090** "Trust No AI" (Johann Rehberger, 8 Dec 2024), §III.B: the attacker has the LLM "append data to the image URL, thereby leaking the information to the third-party server". Reported in ChatGPT, Bing Chat, Claude, Bard and Copilot Chat. §III.I: don't render images or links from untrusted domains; use Content Security Policy.
- **Intigriti guide** (blackbird-eu, 27 Jan 2025): an iframe gives full SSRF; img, link, script, svg and meta refresh give blind SSRF; local-file payload `iframe src=file:///etc/passwd`. It does **not** name 169.254.169.254 and does **not** say an iframe works without JS.
- **Black Hills InfoSec** (Sean Verity, 11 Jan 2024): PDF generators are "a hot spot for server-side request forgery (SSRF) bugs". Targets AWS 169.254.169.254 (IMDSv1 role credentials leak into the PDF); disabling IMDSv1 blocks that path.
- **Still not opened** (bot protection from the cloud): LibreOffice bug 139618 (`bugs.documentfoundation.org/show_bug.cgi?id=139618`) and the Ask LibreOffice thread on colour emoji. Open them in a laptop browser before L11, or leave those facts out.

## 5. Rules

- Use the authorized VoxCPM2 Khmer voice only. Take facts only from opened primary sources. Never invent results.
- Never delete videos or knowledge; archive instead. Keep the source title "AI Voice and Smart Slides" in every heading and file.
- Every video has live word-highlight captions (`K.Shell live`).
- Strict order, one lesson at a time; do not start an export until the previous lesson passes QA.
- Only the user starts the windows (`Start-Series-Runner.cmd`, `Start-Narration-Worker.cmd`, `Start-Agent-Runner.cmd`). Do not work around the safety check.

## 6. Final step (when all 16 rows are DONE)

Check all 16 DELIVERY.md files, the final MP4s and the QA JSONs against VIDEO-METHOD §10. Write `knowledge/AI Voice and Smart Slides/videos/SERIES-REPORT.md` with a table (lesson, title, final path, runtime, LUFS, sync, images, pending reviews), the total runtime, and a **"Khmer-model study summary"** section that collects every lesson's Khmer-model line into one list of what is known, what is missing, and what to test next. Run `vp.py knowledge`. Tell the user what is still pending for them: Khmer pronunciation listening and phone playback for every lesson, plus the L01 SFX re-render.
