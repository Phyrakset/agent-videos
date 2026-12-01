# AI Voice and Smart Slides · Chapter 6 · Khmer: voice AI and slides for Cambodia · concepts

Page rule: n/a. "Where" = section of `extracted/big-data-engineer-key-note.txt`, part "PART 2 KHMER - DEEP RESEARCH NOTES" (§K0–§K10), researched 2026-11-24. Tags: [VERIFIED] say plainly · [SELF-REPORTED] say "the card reports" · [OUR TEST] say "in our test" · [UNVERIFIED] do not narrate.

## Low-resource language
- **Simple explanation:** a language with little open data for AI; for Khmer speech, about 100–750 hours of mostly read speech from few speakers, while English models train on hundreds of thousands to millions of hours.
- **Where:** §K2, §K5.
- **Why it matters:** data size decides what a model can learn; Japanese J-Moshi needed ~69,000 h.
- **Good visual for video:** data-hours bar chart (log scale).

## Token cost (tokenizer fertility)
- **Simple explanation:** the same sentence becomes many more tokens in Khmer than in English. Our test: LFM2 12.8×, Whisper 9.2×, Qwen2.5 5.5× [OUR TEST]; published: 8.88× on GPT-3.5/4's tokenizer [VERIFIED].
- **Where:** §K5.
- **Why it matters:** more tokens = less text per context, slower and more expensive answers.
- **Good visual for video:** one Khmer word split into byte tokens.

## CER (character error rate)
- **Simple explanation:** the share of wrong letters; used for Khmer because there are no spaces between words, so word error rate stays near 100 %.
- **Where:** §K3.
- **Why it matters:** never compare Khmer WER with CER.
- **Good visual for video:** one sentence, 4 wrong letters out of 30 → 13.3 % CER vs 100 % WER (our example).

## Khmer ASR options
- **Simple explanation:** Whisper alone fails (WER 99.7 %); MMS Khmer adapter CER 19.7 (10.3 fine-tuned); community fine-tunes report ~2–13 % CER [SELF-REPORTED]; cloud: Google chirp, Azure km-KH.
- **Where:** §K3, §K1.4.
- **Good visual for video:** CER bars, same test set (FLEURS).

## Khmer TTS and LoRA voice
- **Simple explanation:** VoxCPM2 lists Khmer; a LoRA on 3.3 h of Khmer raised MOS 3.85 → 4.23; Azure has two Khmer voices; MMS-TTS-khm is non-commercial.
- **Where:** §K4.
- **Good visual for video:** before/after MOS bars; recording checklist.

## Khmer cascade assistant
- **Simple explanation:** Khmer ASR → an LLM whose card lists Khmer (SeaLLMs-v3, Sailor2, SEA-LION v4, Qwen3) → Khmer TTS; the only open route today.
- **Where:** §K0, §K6.
- **Good visual for video:** three boxes with Khmer labels.

## Khmer script shaping
- **Simple explanation:** subscript consonants use the invisible COENG (U+17D2); some vowels are drawn left but stored after the consonant; HarfBuzz in LibreOffice (since 5.3) reorders them; a dotted circle means an invalid order.
- **Where:** §K7.
- **Good visual for video:** animation of a syllable being reordered.

## Complex-script font (a:cs) and ZWSP
- **Simple explanation:** python-pptx `font.name` only sets the Latin font; Khmer runs need `<a:cs typeface="…Khmer…"/>`; insert U+200B between words because ICU's Khmer line breaking is "not 100% accurate".
- **Where:** §K7.
- **Good visual for video:** XML code card; line-break before/after.

## Khmer feasibility
- **Simple explanation:** cascade assistant, Khmer TTS, cloud real-time Khmer and Khmer slides: yes; end-to-end Khmer S2S and fine-tuning LFM2-Audio to Khmer: not now; SSRF defences unchanged.
- **Where:** §K8, §K9.
- **Good visual for video:** feasible / not-feasible matrix.
