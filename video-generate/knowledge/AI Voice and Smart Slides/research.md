# AI Voice and Smart Slides · online research log

Primary sources opened in full (official docs, papers, standards, government statistics). Never cite a search snippet.

Status column: **OPENED** = page read in full on 2026-11-23 (via fetch); **SEARCH-ONLY** = seen only as a search result, must be opened before any fact from it is narrated.

| Date | URL | Title / author | What it supports | Status | Used in video |
|---|---|---|---|---|---|
| 2026-11-23 | https://huggingface.co/LiquidAI/LFM2-Audio-1.5B/raw/main/README.md | LFM2-Audio-1.5B model card, Liquid AI | parts (115M FastConformer, 1.2B LM, Mimi 8 codebooks, 24 kHz, 32,768 ctx), modes, VoiceBench 56.78, WER 7.24, English only, license | OPENED | 2.1, 2.2 |
| 2026-11-23 | https://github.com/Liquid4All/liquid-audio | liquid-audio repo README, Liquid AI | install, API, fine-tuning 1.2.0, data segments, LFM2.5 + JP release notes | OPENED | 2.1, 2.3 |
| 2026-11-23 | https://raw.githubusercontent.com/Liquid4All/liquid-audio/main/examples/train.py | train.py, Liquid AI | defaults: ctx 256, batch 64, 5000 steps, warmup 250, lr 1e-4 | OPENED | 2.3 |
| 2026-11-23 | https://raw.githubusercontent.com/Liquid4All/liquid-audio/main/examples/preprocess_jenny_tts.py | preprocess_jenny_tts.py, Liquid AI | Jenny rows → system/user/assistant messages; 163 rows skipped | OPENED | 2.3 |
| 2026-11-23 | https://raw.githubusercontent.com/Liquid4All/liquid-audio/main/src/liquid_audio/trainer.py | trainer.py, Liquid AI | full fine-tune, AdamW 0.9/0.95, wd 0.1, warmup + cosine, bf16, DDP | OPENED | 2.3 |
| 2026-11-23 | https://huggingface.co/LiquidAI/LFM2.5-Audio-1.5B | LFM2.5-Audio-1.5B card, Liquid AI | VoiceBench 54.92 / LFM2 52.77; WER 7.53 / LFM2 9.38 (8 test sets); GGUF | OPENED | 2.2 |
| 2026-11-23 | https://huggingface.co/LiquidAI/LFM3-Audio-2B | LFM3-Audio-2B card, Liquid AI | 2B, LiquidCodec 12 tokens/80 ms, TTFT ~50 ms, 18 ASR locales, VoiceBench 73.13, limits | OPENED | 2.2, 5.2 |
| 2026-11-23 | https://huggingface.co/matbee/lfm2.5-audio-tool-aware-v2 | community fine-tune card (matbee) | 3,000 + 400 examples, 2x RTX 4090, ~21 min, ~97 % (community, not official; card has an epoch-count inconsistency) | OPENED | 2.3 |
| 2026-11-23 | https://arxiv.org/html/2410.00037v2 | Moshi paper, Kyutai (Défossez et al.) | Mimi (12.5 Hz, 8 x 2048, 1.1 kbps), Helium 7B / 2.1T, 4 training stages, inner monologue, 160/200 ms, limits | OPENED (late §5 + appendices only summarised) | 1.2, 1.3, 1.4 |
| 2026-11-23 | https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html | LibreOffice help: command line | --headless, --convert-to, --outdir, -env:UserInstallation | OPENED | 3.2 |
| 2026-11-23 | https://help.libreoffice.org/latest/en-US/text/shared/guide/convertfilters.html | LibreOffice help: filter names | impress_pdf_Export; PNG/SVG graphic filters | OPENED | 3.2, 3.3 |
| 2026-11-23 | https://help.libreoffice.org/latest/en-US/text/shared/guide/pdf_params.html | LibreOffice help: PDF options | PageRange, Quality, MaxImageResolution, ExportNotes, PDF/A | OPENED | 3.2, 3.3 |
| 2026-11-23 | https://gotenberg.dev/docs/libreoffice/convert | Gotenberg LibreOffice route | endpoint, form fields, formats | OPENED | 3.2, 4.3 |
| 2026-11-23 | https://gotenberg.dev/docs/configuration | Gotenberg configuration | LIBREOFFICE_* flags incl. DENY_PRIVATE_IPS, ENABLE_MACROS | OPENED | 3.2, 4.3 |
| 2026-11-23 | https://gotenberg.dev/docs/getting-started/installation | Gotenberg installation | docker run command, 9-libreoffice image, UID 1001 | OPENED | 3.2 |
| 2026-11-23 | https://github.com/unoconv/unoserver | unoserver README | warm LibreOffice, 50–75 % less CPU, ports, no port security | OPENED | 3.2 |
| 2026-11-23 | https://python-pptx.readthedocs.io/ | python-pptx docs | what it can create; no rendering | OPENED | 3.1 |
| 2026-11-23 | https://api.onlyoffice.com/docs/docs-api/additional-api/conversion-api/ (+ /request, /conversion-tables) | ONLYOFFICE Conversion API | endpoint, thumbnail first=false → all pages ZIP, pptx → png/jpg/pdf | OPENED | 3.3 |
| 2026-11-23 | https://learn.microsoft.com/en-us/graph/api/driveitem-get-content-format | Microsoft Graph convert | pdf / jpg (width, height), 2 MB limit | OPENED | 3.3 |
| 2026-11-23 | https://nvd.nist.gov/vuln/detail/cve-2026-55229 | NVD: CVE-2026-55229 (Gotenberg) | SSRF + local file read, fixed 8.34.0 | NVD page did not render (2026-11-24) – facts taken from OSV + GHSA rows below | 4.1 |
| 2026-11-23 | https://osv.dev/vulnerability/CVE-2026-55229 | OSV entry | affected range | OPENED 2026-11-24: Gotenberg, CWE-918, CVSS 7.5 AV:N/AC:L/PR:N/UI:N/C:H, fixed 8.34.0; aliases GHSA-2mrg-35hw-x3x9, GO-2026-5060 | 4.1 |
| 2026-11-23 | https://nvd.nist.gov/vuln/detail/CVE-2026-42591 | NVD: CVE-2026-42591 | earlier Gotenberg SSRF | NVD page did not render – see OSV/GHSA rows for CVE-2026-42591 below | 4.1 |
| 2026-11-23 | https://arxiv.org/html/2602.22450 | "silent egress" paper (eBay) | LLM-mediated SSRF / confused deputy | OPENED 2026-11-24 (Lan, Kaul, Jones, Westrum; eBay; CC BY 4.0) | 4.2 |
| 2026-11-23 | https://arxiv.org/pdf/2412.06090 | LLM data exfiltration via images | exfiltration through image URLs | OPENED 2026-11-24 (Rehberger, "Trust No AI", CC BY 4.0; PDF text) | 4.2 |
| 2026-11-23 | https://www.intigriti.com/researchers/blog/hacking-tools/exploiting-pdf-generators-a-complete-guide-to-finding-ssrf-vulnerabilities-in-pdf-generators | Intigriti guide | SSRF in PDF generators (img, iframe, file://) | OPENED 2026-11-24 (blackbird-eu, 27 Jan 2025) | 4.1, 4.2 |
| 2026-11-23 | https://www.blackhillsinfosec.com/hunting-for-ssrf-bugs-in-pdf-generators/ | Black Hills InfoSec | SSRF in PDF generators | OPENED 2026-11-24 (Sean Verity, 11 Jan 2024) | 4.2 |
| 2026-11-23 | https://archive.fosdem.org/2019/schedule/event/improving_smartart_import_in_libreoffice_impress/ | FOSDEM 2019 SmartArt talk | SmartArt renders well mainly with fallback drawing | OPENED 2026-11-24 (Miklos Vajna, 2 Feb 2019): "only do a good job ... when the file has a fallback rendering included" | 3.4 |
| 2026-11-23 | https://www.libreoffice.org/bugzilla/show_bug.cgi?id=139618 | LibreOffice bug 139618 | WordArt gradient fill, fixed 7.6.0 | BLOCKED by bot protection 2026-11-24 – do not narrate; use own PoC test | 3.4 |
| 2026-11-23 | https://ask.libreoffice.org/t/convert-pptx-to-pdf-not-rendering-emojis-in-color/97091 | Ask LibreOffice | colour emoji not rendered headless | BLOCKED by bot protection 2026-11-24 – do not narrate; use own PoC test | 3.4 |
| 2026-11-23 | https://arxiv.org/html/2510.02327v1 | KAME paper, Kuroki, Kubo, Akiba, Tang (Sakana AI), ICASSP 2026; arXiv non-exclusive licence (figures not reusable) | hybrid: Moshi-based front end + back-end text LLM sending "oracle" tokens; front 80 ms / back 100–500 ms cycles; Unmute cascade latency 2.1 s (Table 2: *median* latency, end of user question → start of answer, §4.1; re-checked 2026-11-23 — the 0.0 for Moshi/KAME is real, not an extraction error: "for at least half of the sessions, the model starts responding before the questions end", §4.2); MT-Bench Moshi 2.05 → KAME 6.43 | OPENED (v1 HTML, by claude-code) | 1.1 |
| 2026-11-23 | https://arxiv.org/html/2310.00230v1 | SLM paper, Wang et al. (Google), 2023; CC BY 4.0 | §7.4: CoVoST2 Fr→En BLEU end-to-end SLM 38 vs cascade (USM-LAS + mT0-MT) 32, "presumably due to ASR errors" | OPENED (v1 HTML, by claude-code) | 1.1 |
| 2026-11-24 | https://arxiv.org/html/2410.00037v2 (§3.3, Table 4, §4.2) | Moshi paper, Kyutai — re-opened verbatim (full HTML downloaded and searched, by claude-code) | Mimi: 24 kHz → 12.5 Hz, 80 ms frame, causal/streaming, Q=8 × 2048, 1.1 kbps, WavLM distillation into first level (cosine distance), split RVQ (plain VQ ‖ 7-level RVQ, summed), adversarial-only training; Table 4 MUSHRA ground truth 90.6, adv. only 81.0, recon+adv ("non adv. only") 58.8; 7M h = Moshi audio pre-training (§4.2, majority English); Mimi training hours/languages not stated. Paper licence CC BY-NC-SA 4.0 (figures redrawn, not copied) | OPENED | 1.2 |
| 2026-11-24 | https://huggingface.co/kyutai/mimi | Mimi model card, Kyutai; CC BY 4.0 | 12.5 Hz, 1.1 kbps, semantic + acoustic tokens; architecture diagram; "training data is detailled in the paper"; no language stated | OPENED | 1.2 |
| 2026-11-24 | https://github.com/kyutai-labs/moshi | moshi repo README/About, Kyutai | "It uses Mimi, a state-of-the-art streaming neural audio codec"; Apache-2.0 / MIT | OPENED | 1.2 |

| 2026-11-24 | https://github.com/gotenberg/gotenberg/security/advisories/GHSA-2mrg-35hw-x3x9 | GHSA: SSRF via LibreOffice document processing in Gotenberg (CVE-2026-55229), reporter basikCc | crafted DOCX on /forms/libreoffice/convert → LibreOffice fetches external resources; blind SSRF; local disclosure limited to image-loadable files; default config; CVSS 7.5; patched 8.34.0 | OPENED | 4.1, 4.3 |
| 2026-11-24 | https://osv.dev/vulnerability/CVE-2026-42591 | OSV: CVE-2026-42591 (GO-2026-5627) | Gotenberg ≤ 8.31.0, fixed 8.32.0, CVSS 8.2, CWE-918 | OPENED | 4.1 |
| 2026-11-24 | https://github.com/gotenberg/gotenberg/security/advisories/GHSA-rm4c-xj6x-49mw | GHSA: SSRF in gotenberg/v8 (CVE-2026-42591) | LibreOffice route; "LibreOffice then fetches any embedded external URLs on its own, completely bypassing the SSRF filters"; internal services, 169.254.169.254 | OPENED | 4.1 |
| 2026-11-24 | https://arxiv.org/html/2410.00037v2 (re-check) | Moshi paper, all sections + appendices read | verified: split RVQ (semantic VQ ∥ 7-level RVQ), MUSHRA 81.0 vs 58.8, 7M h + Whisper large-v3, half text-only batches, PyAnnote, Fisher 2000 h via AudioSR, >20k h synthetic, 70+ styles (Table 19: 92), Depth 6 layers, ppl 36.8 vs 135.4, padding ~65 %, delay 1–2, 160 ms (§5.3; 200 ms abstract only), MMLU Helium 54.3 / Moshi 49.7 / W4A8 39.8 (block 256) 42.2 (block 32), Audioseal removed by Mimi (Table 15), ALERT 83.05 vs GPT-4 99.18 (Table 18), AdamW/H100/FSDP; licence CC BY-NC-SA 4.0 | OPENED (full) | 1.2, 1.3, 1.4 |

Not readable on 2026-11-23 (bot protection): https://sdk.collaboraonline.com/docs/conversion_api.html, https://wiki.documentfoundation.org/Development/UNO. The Liquid AI blog post URL returned 404.

2026-11-24: every SEARCH-ONLY source was opened or marked BLOCKED. Two LibreOffice pages (bug 139618, colour-emoji forum) are behind bot protection: lesson 3.4 must show our own PoC render results for those points instead. Per-lesson readiness: videos/RESEARCH-BRIEFS.md.

## Part 2 Khmer (2026-11-24)

About 90 primary sources on Khmer speech-to-speech, Khmer speech data, ASR, TTS, fine-tuning, LFM2 and Khmer, and Khmer slide rendering were opened on 2026-11-24. The full list with tags ([VERIFIED] / [SELF-REPORTED] / [OUR TEST] / [UNVERIFIED]) is in `extracted/big-data-engineer-key-note.txt`, section "PART 2 KHMER - DEEP RESEARCH NOTES" (K0-K10 + SOURCES). Model-card numbers are self-reported: say "the card reports".
