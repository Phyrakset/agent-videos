# Sources and fact check · Lesson 1.1 · What Is a Speech-to-Speech Model?

Source: AI Voice and Smart Slides (`knowledge/AI Voice and Smart Slides/extracted/big-data-engineer-key-note.txt`, §0 and §1.1, all [VERIFIED]) plus the primary sources below, opened 2026-11-23 by claude-code (prep task avss-1-1-prep2). Codex's partial prep was audited and corrected (see "Audit" at the end).

| # | Claim in narration / on screen | Exact quote or data | Where | Status |
|---|---|---|---|---|
| 1 | l01 hook "wait 2–3 s, flat voice" | Lesson plan hook; consistent with #7 | LESSON-PLANS L01 A | Illustration (spoken as «ស្ថានការណ៍ឧទាហរណ៍») |
| 2 | l02–l03 S2S = spoken audio in, spoken audio out | "Speech-to-speech (S2S) model: spoken audio in, spoken audio out." | key note §0 | Supported |
| 3 | l04 ASR speech→text, LLM text→text, TTS text→speech | "ASR: … (speech -> text)", "TTS: … (text -> speech)" | key note §0 | Supported |
| 4 | l05 cascade = ASR → LLM → TTS, three models in a row | "Cascaded pipeline: ASR -> LLM -> TTS, three separate models in a row." | key note §0, §1.1 | Supported |
| 5 | l06 latency adds up because each step waits | "High latency (three models in a row)"; KAME: "this sequential process introduces latency" | key note §1.1; Kuroki et al. 2025 §1 | Supported |
| 6 | l06 Unmute cascade median 2.1 s (end of user speech → start of reply) | KAME Table 2: Unmute (w/ GPT-4.1) latency 2.1 s | https://arxiv.org/html/2510.02327v1 Table 2 (2026-11-23) | Supported (table value; other rows show 0.0, likely extraction artefact; only the Unmute value is used) |
| 7 | l07 an ASR error is passed to the LLM and TTS | "Errors pile up: an ASR mistake is passed to the LLM and the TTS." | key note §1.1 | Supported |
| 8 | l08 SLM, CoVoST2 Fr→En: end-to-end 38, cascade 32 BLEU | "…cascaded pipeline has significantly worse performance than the end-to-end SLM (i.e., CoVoST2 Fr-to-En BLEU degraded from 38 to 32)." Cascade = USM-LAS ASR + mT0-MT | Wang et al. 2023, SLM §7.4, https://arxiv.org/html/2310.00230v1 (2026-11-23) | Supported |
| 9 | l09 authors blame ASR errors ("likely") | "This is presumably due to ASR errors." | SLM §7.4 | Supported |
| 10 | l10 only text passes, so tone/emotion/prosody are lost | "Tone, emotion and prosody are lost, because only text passes along." | key note §1.1 | Supported |
| 11 | l11 end-to-end = one model, audio tokens in and out | "End-to-end S2S: one model reads audio tokens and writes audio tokens." | key note §0 | Supported (codec omitted, shown as simplification) |
| 12 | l12 Moshi: full-duplex, lower latency, interruptions | Abstract: "full-duplex spoken dialogue framework"; "theoretical latency of 160ms, 200ms in practice" (number not narrated: L04) | Défossez et al. 2024, https://arxiv.org/abs/2410.00037 (OPENED in research.md) | Supported |
| 13 | l13 LFM2-Audio: end-to-end audio foundation model, low latency, real-time conversation | "LFM2-Audio-1.5B is Liquid AI's first end-to-end audio foundation model. Designed with low latency and real time conversation in mind" | https://huggingface.co/LiquidAI/LFM2-Audio-1.5B (capture 2026-11-23) | Supported |
| 14 | l14 KAME: Moshi-based front end; back-end text LLM sends "oracle" guidance | "adapts the Moshi architecture"; candidate responses "are fed into the front-end S2S transformer as 'oracle' tokens to guide its output" | Kuroki et al. 2025 §2.1–2.2 | Supported |
| 15 | On screen: front every 80 ms, back every 100–500 ms | "at the cycle of discrete audio tokens (e.g., 80 ms)"; back end "(e.g., 100 - 500 ms)" | KAME §2 | Supported (paper says "e.g.") |
| 16 | l15–l17 bank → tank example | invented | — | Illustration, labelled «ឧទាហរណ៍បង្ហាញ · មិនមែនពីប្រភព» and spoken as not from the paper |
| 17 | l18 end-to-end harder to train, needs lots of audio, less visibility/control | "Harder to train, needs a lot of audio; less visibility and control." | key note §1.1 | Supported |
| 18 | l19 cascade: swap parts, big text-LLM knowledge | "Easy to swap parts; uses the knowledge of a big text LLM." | key note §1.1; KAME §1 "knowledge extensibility" | Supported |
| 19 | l20–l23 mistakes, key points, quiz (A = cascade) | follows #7, #10, #17 | LESSON-PLANS L01 F–H | Supported |
| 20 | l24 next: audio codec → audio tokens | key note §0 codec definition | LESSON-PLANS L02 | Supported |

Not narrated (kept out on purpose): KAME MT-Bench 2.05 → 6.43 and SLM Table 2 averages (not needed for this lesson); Moshi 160/200 ms (Lesson 1.4).

## Calculations (recomputed)

- BLEU gap: 38 − 32 = **6** points (BLEU points, not a percentage; relative drop 6/38 = 15.8 %, not narrated).
- Latency bar is qualitative (equal-width ASR/LLM/TTS segments, no measured durations); the only number is Unmute median 2.1 s, quoted from KAME Table 2.

## Licences of the primary sources (for image decisions)

| Paper | Licence | Decision |
|---|---|---|
| SLM, Wang et al. 2023 (arXiv 2310.00230) | CC BY 4.0 | Figure 1 (`https://arxiv.org/html/2310.00230v1/fig1.jpeg`) may be used with credit; download needs approval (see report). BLEU shown as our own bar chart. |
| Moshi, Défossez et al. 2024 (arXiv 2410.00037) | CC BY-NC-SA 4.0 | NC rejected by `real-images.md`: concept redrawn, cited on screen |
| KAME, Kuroki et al. 2025 (arXiv 2510.02327) | arXiv non-exclusive licence | not reusable: Fig. 2 redrawn as a kit flow, cited on screen |

## Media credits

| File | Part | Credit (on screen) | Licence | Source URL |
|---|---|---|---|---|
| microphone.jpg | definition (l02) | Lucasbosch · CC BY-SA 3.0 · Wikimedia Commons | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:AKG_C214_Condenser_microphone.jpg |
| speaker.jpg | output (l03) | Jacek Halicki · CC BY-SA 4.0 · Wikimedia Commons | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:2016_Kolumna_g%C5%82o%C5%9Bnikowa_Altus_110.jpg |
| lfm2-card.png | lfm (l13) | Liquid AI · LFM2-Audio-1.5B model card · Hugging Face | web capture of official page | https://huggingface.co/LiquidAI/LFM2-Audio-1.5B |

## Audit of Codex's partial prep (2026-11-23, claude-code)

- Kept: 24-line structure, SLM numbers (now verified against §7.4), bank/tank illustration, limitations, image picks.
- Changed: l06 (added the sourced Unmute 2.1 s latency point), l13 (LFM2 wording now matches the model card exactly; removed the unverified "no separate ASR/TTS" claim), l14 (KAME: Moshi-based front end, "oracle" guidance), l20 (second mistake now the plan's "forgetting cascade errors compound"), l21 (recap now has all plan key points: slow + error chain + flat voice), l22/l23 (quiz no longer gives the answer away in the question; prompt on screen matches).
- Filled: sources.md, SCENE-PLAN.md (were TODO); research.md KAME + SLM rows → OPENED.
- Visuals: cascade and end-to-end now horizontal 3-box vs single-model flows; limitations get a Cascade vs End-to-end compare board; source tags for KAME and Unmute; recap reduced to 4 cards so the presenter no longer covers the last one.


## Fix1 (2026-11-23, task avss-1-1-fix1)
- l06: Unmute 2.1 s now stated as the **median** latency, measured from the end of the user's speech to the start of the reply (KAME Table 2).
- l21 + recap card: "slow / flat voice / fast" softened to "latency adds up / tone lost / can be faster + more natural"; limits2 compare row matched.
- lfm2-card.png re-cropped tighter (title row + description); full capture archived at archive/lesson-1-1-speech-to-speech-basics/images-20261123/lfm2-card.full.png.
- No 4th image added (by request).
