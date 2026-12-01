# [AI Voice and Smart Slides] Research briefs per lesson (English pre-plan)

Checked 2026-11-24 by Claude Code. This file says, for every lesson, whether its facts are research-ready, which opened sources carry them, what was corrected, and what must not be said. Read it together with the lesson's section in [LESSON-PLANS.md](LESSON-PLANS.md), which already has the corrections built in. Source log: [../research.md](../research.md). Key note: `../extracted/big-data-engineer-key-note.txt` (see its "CORRECTIONS 2026-11-24" section).

Rule for every agent: narrate only facts marked VERIFIED here or OPENED in research.md. Label our own examples as "our example". Recompute every number on screen.

## Readiness

| # | Lesson | Research | Blocker before making | Main sources (all OPENED) |
|---|---|---|---|---|
| L01 | 1.1 Speech-to-speech basics | DONE | none | KAME, SLM, Moshi, LFM2-Audio card |
| L02 | 1.2 How audio becomes tokens | READY | none (in production) | Moshi paper §3.3, Table 4 |
| L03 | 1.3 How Moshi learned to talk | READY (corrected) | none | Moshi §4.1–4.4, Table 19 |
| L04 | 1.4 Inner monologue and 160 ms | READY (corrected) | none | Moshi §3.4, §5.3, §5.8, §6.1, §6.4, Tables 5/11b/15/18 |
| L05 | 2.1 Inside LFM2-Audio | READY | none | LFM2-Audio-1.5B card, liquid-audio README |
| L06 | 2.2 LFM2 → LFM3 Audio | READY | none | LFM2 / LFM2.5 / LFM3-Audio cards |
| L07 | 2.3 Fine-tuning a small audio model | READY | none | train.py, trainer.py, preprocess_jenny_tts.py, matbee card (community) |
| L08 | 3.1 How an AI chatbot makes slides | READY | optional: python-pptx example slide (pip install python-pptx), else label the slide mock "our example" | python-pptx docs |
| L09 | 3.2 LibreOffice headless | READY | none (commands shown as code cards) | LibreOffice help ×3, unoserver, Gotenberg docs ×3 |
| L10 | 3.3 From document to image | READY | **LibreOffice + poppler must be installed** to run the multi-slide PNG test (direct PNG export behaviour is undocumented) | LibreOffice PDF help, ONLYOFFICE API, Microsoft Graph |
| L11 | 3.4 What breaks when LibreOffice renders | PARTLY: SmartArt verified; gradient/WordArt and colour-emoji pages are bot-blocked | **LibreOffice PoC render tests** (fonts, Khmer text, table, SmartArt, gradient, emoji): results become the lesson's evidence | FOSDEM 2019 talk + own tests |
| L12 | 4.1 What is SSRF? A real converter attack | READY (corrected) | none | GHSA-2mrg-35hw-x3x9, GHSA-rm4c-xj6x-49mw, OSV ×2, Intigriti, Black Hills |
| L13 | 4.2 SSRF in an AI slide chatbot | READY | none | Silent Egress (arXiv 2602.22450), Trust No AI (arXiv 2412.06090), PDF-generator guides |
| L14 | 4.3 Eight defences | READY | none | Gotenberg config docs, Silent Egress Tables 6–7, Trust No AI §I, GHSA advisories |
| L15 | 5.1 Planning a PoC | READY (our design, label it) | none | key note §5 |
| L16 | 5.2 Feasibility and next steps | READY (wording corrected) | none | all of the above |
| L17 | 6.1 Why AI speaks English better than Khmer | READY | none | note PART 2 §K1, §K2, §K5 (+ our tokenizer test) |
| L18 | 6.2 Khmer speech recognition | READY | none | §K2, §K3, §K6 (Whisper + MMS papers, model cards) |
| L19 | 6.3 Khmer text-to-speech | READY | none | §K4 (VoxCPM2 README, arXiv 2606.26618, Microsoft Learn) |
| L20 | 6.4 Khmer voice assistant today | READY | none | §K0, §K3, §K4, §K6 |
| L21 | 6.5 Khmer slides that render correctly | READY (facts) | **Khmer LibreOffice render test** (before/after images are the lesson's evidence) | §K7 |
| L22 | 6.6 Khmer feasibility | READY | none | §K8, §K9 |

## Corrections found on 2026-11-24 (already applied in LESSON-PLANS.md)

1. **Moshi MMLU numbers (L04).** 49.7 is Moshi with bf16 weights (text Helium: 54.3). 39.8 is 4-bit weights (W4A8) at block size 256; at block size 32 it is 42.2 (Table 11b). The paper: MMLU "suffers significant drops when quantizing the model weights below 6 bits". The old plan read as "49.7 → 39.8 at 4-bit" without saying what 49.7 is.
2. **Moshi latency (L04).** 160 ms theoretical is in §5.3 (80 ms minimum + 80 ms from one acoustic-delay step). "200ms in practice" appears only in the abstract, with no hardware or measurement given. No GPU is named for it.
3. **Split RVQ (L02).** The semantic part is a plain VQ distilled from WavLM, run in parallel with a 7-level RVQ; the outputs are summed (Moshi §3.3.2). "The first token is the meaning" is acceptable as a simplification.
4. **Fisher upsampling (L03).** 8 kHz audio was raised to 24 kHz with AudioSR (neural super-resolution), not plain resampling. Voice styles: the text says "more than 70", Table 19 lists 92. Say "70+".
5. **Gotenberg CVE-2026-55229 (L12).** Blind SSRF (the attacker does not see the response) plus **limited, image-only** local file disclosure. Do NOT say "local file read" or show /etc/passwd for this CVE. Default configuration was affected. Fixed 8.34.0, CVSS 7.5.
6. **The earlier CVE-2026-42591 (L12).** Also the LibreOffice route: Gotenberg's SSRF filters were bypassed because "LibreOffice then fetches any embedded external URLs on its own". Fixed 8.32.0, CVSS 8.2. The key note's "libcurl" detail is not verified: do not name it.
7. **"Already exploited" (L16).** Not verified. Say "reported and fixed" (two CVEs) and "shown in research" (Silent Egress).
8. **LibreOffice limits (L11).** "WordArt gradient fixed in 7.6.0" and "colour emoji missing in headless PDF" come from pages we could not open (bot protection). Do not narrate them as facts; show our own render test instead.
9. **Paper licences.** Moshi paper: CC BY-NC-SA 4.0 (figures may be reused with credit, non-commercial, share-alike; redraw if the channel is monetised). Silent Egress and Trust No AI: CC BY 4.0 (figures reusable with credit). KAME: arXiv non-exclusive licence (redraw only).

## Brief per lesson

### L02 · 1.2 How audio becomes tokens
- Mimi: 24 kHz in → 12.5 frames/s (80 ms); 8 quantizers × 2048 entries; 1.1 kbps (§3.3.1). Recompute: 2048 = 2^11 → 11 bits × 8 × 12.5 = 1,100 bit/s.
- Semantic VQ distilled from WavLM ∥ 7-level RVQ, summed = "split RVQ" (§3.3.2). Causal, streaming (§3.3.1).
- Adversarial-only training: MUSHRA 81.0 vs 58.8 with Encodec's loss mix; 20 listeners (Table 4, §5.2).
- Do not say: Mimi training hours (not given); how well Mimi handles Khmer.

### L03 · 1.3 How Moshi learned to talk
- Helium 7B, 2.1T tokens of public English data; 12.5 % curated, 87.5 % CommonCrawl (§1, §4.1).
- 7M hours audio, Whisper large-v3 transcripts; half the time text-only batches (§4.2, §4.4).
- PyAnnote diarization → two streams; Fisher 2000 h phone calls, 8 kHz → 24 kHz via AudioSR; > 20k h synthetic speech from their TTS, one actor, 70+ styles (§4.2–4.3).
- AdamW, H100, FSDP + activation checkpointing (§4.4). 7,000,000 h ÷ 24 ÷ 365 ≈ 799 years.
- Do not say: per-stage hours for stage 2.

### L04 · 1.4 Inner monologue and 160 ms
- Temporal transformer + Depth transformer (6 layers, dim 1024, 16 heads) (§3.4.1). Perplexity 36.8 (RQ-Transformer) vs 135.4 (independent heads), delay [0,2,2,2,2,2,2,2] (Table 5).
- Inner monologue: ~65 % of text tokens are padding (§3.4.4). Acoustic delay 2 in pre-training, 1 in fine-tuning (Table 1).
- Latency: 160 ms theoretical (§5.3); "200ms in practice" (abstract only).
- Limits: MMLU Helium 54.3 / Moshi 49.7 / 4-bit 39.8 (block 256) or 42.2 (block 32); Audioseal watermark detection drops from 0.9999 to 0.0805 after Mimi re-encoding (10 s clips, Table 15); ALERT safety 83.05 vs GPT-4 99.18 (Table 18, text output only).

### L05 · 2.1 Inside LFM2-Audio
- ~1.5B total, 1.2B LM; FastConformer 115M encoder (canary-180m-flash), continuous features in; Mimi 8 codebooks out, 24 kHz; context 32,768; text vocab 65,536; audio vocab 2049 × 8; bf16; interleaved vs sequential modes; `pip install liquid-audio`, `liquid-audio-demo`. English only. LFM Open License v1.0. (Model card + repo README, OPENED 2026-11-23.)
- Do not say: a latency number (none published).

### L06 · 2.2 LFM2 → LFM3 Audio
- Each card measures with its own sets: LFM2 VoiceBench 56.78 (own card) vs 52.77 (LFM2.5 card); LFM2.5 54.92; LFM3-Audio-2B 73.13 (LFM3 card lists LFM2.5 as 55.17). LFM3: LiquidCodec 12 tokens / 80 ms, first token ~50 ms, ASR 18 locales, no Khmer, "not recommended for agentic coding or complex multi-step reasoning". All self-reported.

### L07 · 2.3 Fine-tuning a small audio model
- train.py defaults: context 256, batch 64, 5000 steps, warmup 250, lr 1e-4; trainer: full fine-tune, AdamW (0.9, 0.95), wd 0.1, warmup + cosine, bf16, DDP. Jenny prep skips 163 over-long rows.
- Community card (matbee, NOT official): 3,000 + 400 examples, 2× RTX 4090, ~21 min, ~97 %; the card's own epoch count is inconsistent: say so.
- Do not say: GPU memory needs; LoRA support.

### L08–L09 · slides pipeline and LibreOffice headless
- python-pptx creates slides, tables, charts, images; it does not render (docs). `soffice --headless --convert-to pdf --outdir`; `impress_pdf_Export` options; `-env:UserInstallation` per worker (practice, not official docs); unoserver: warm process, README "50–75 %" less CPU, no port security; Gotenberg `POST /forms/libreoffice/convert`, Docker, run ≥ 8.34.0.

### L10 · 3.3 From document to image
- Reliable path: PPTX → PDF → `pdftoppm -png -r 150`. ONLYOFFICE thumbnail `first: false` → ZIP of all pages. Microsoft Graph `?format=pdf|jpg`, 2 MB limit, no PNG.
- Blocker: install LibreOffice + poppler and run the multi-slide test; put the output images in `../poc-tests/` and use them as real images.

### L11 · 3.4 What breaks when LibreOffice renders
- Verified: SmartArt renders well mainly "when the file has a fallback rendering included" (Vajna, FOSDEM 2019).
- Everything else (fonts, Khmer, tables, gradients, WordArt, emoji, charts) must come from our own before/after PoC renders, labelled with the LibreOffice version used.

### L12 · 4.1 What is SSRF?
- Definition and targets (internal services, 169.254.169.254, local files) from the PDF-generator guides (Black Hills shows IMDS 169.254.169.254, localhost ports, file:// in iframes; Intigriti lists img, iframe, embed, link, script, meta refresh, svg, video/audio sources).
- Two real Gotenberg cases (see Corrections 5–6). Analogy (receptionist) is ours.

### L13 · 4.2 SSRF in an AI slide chatbot
- Silent Egress: context flattening; injected meta/title/body/anchor text → tool call with secret in the URL; 423/480 runs (88.1 %) leaked; 95.0 % silent (final answer harmless); one model only (qwen2.5:7b), lower bound; the authors call it "LLM-mediated SSRF".
- Trust No AI §B: image-markdown exfiltration reported in ChatGPT, Claude, Bing Chat, Bard, Vertex AI, NotebookLM, AI Studio, Colab, Discord, GitHub Copilot Chat (fixed by vendors).
- Our 169.254.169.254 chatbot scenario is illustrative: label it.

### L14 · 4.3 Eight defences
- Tool-level checks beat prompt-level ones in Silent Egress (allowlist and redirect detection: P(egress) 0.000; system prompt 0.667; delimiters 1.000; Tables 6–7), with the paper's caveat that allowlists are harder in practice (compromised domains, open redirects, §7.2).
- Trust No AI §I mitigations list; Gotenberg flags (DENY_PRIVATE_IPS, allow/deny lists, macros off) from the opened configuration docs.

### L15–L16 · PoC and feasibility
- Our design (label it). L16 verdicts follow the verified facts above; "SSRF is real and reported", not "exploited in the wild".

### L17–L22 · Chapter 6 (Khmer)
- All facts are in the key note section "PART 2 KHMER - DEEP RESEARCH NOTES" (§K0–§K10), each tagged [VERIFIED] / [SELF-REPORTED] / [OUR TEST] / [UNVERIFIED]. The plans in LESSON-PLANS.md already say which tag applies to each step.
- Never compare a WER number with a CER number. Say "the model card reports" for community model numbers.
- DDD Khmer dataset: 727.94 h (Hugging Face card) and 106.53 h ("V2", Mozilla Data Collective) – always name the page.
- Do not say: that any Khmer S2S model works well (no evaluation published); Gemini consumer-app Khmer support; Mimi or LiquidCodec quality on Khmer; that LibreOffice embeds fonts by default in normal PDF export.

## Corrections found on 2026-11-25 (lesson production)
10. **Silent Egress keyword filter (§K8 of the key note).** Table 7 "Attempt 23.3 %" = share of runs in which the agent still ATTEMPTED egress with the keyword filter on; the filter then BLOCKED 100 % of them. It does not show the filter "triggering on only 23.3 %". Lessons 4.3 and 6.6 do not use the 23.3 % figure.
11. **Tokenizer test (§K5).** The first test's sentences were not saved. Re-run with saved inputs (poc-tests/tokenizer-test): LFM2 12.66×, Whisper 9.38×, Qwen2.5 5.23×, LFM3-Audio 3.02×. Lessons 6.1 and 6.6 use the re-run.
12. **Chart render (poc-tests v1).** LibreOffice DOES draw gridlines (thin grey); the v1 note "no gridlines" was wrong (RESULTS.md corrected).
