# [AI Voice and Smart Slides] Lesson 6.6 · Khmer AI: What Works Now and What Cambodia Still Needs · sources

| Fact | Source |
|---|---|
| Verdict matrix (cascade yes; Khmer TTS yes; slides yes; cloud yes, paid; end-to-end no; LFM2 for Khmer not advised; SSRF-safe yes) | key note §K9 (2026-11-24) + our tests — OUR assessment, labelled |
| LFM2-Audio "Supported languages: English" | huggingface.co/LiquidAI/LFM2-Audio-1.5B (lfm2-lang.png, from Lesson 6.1) |
| J-Moshi 69,000 h vs open Khmer ≈100–750 h | arXiv 2506.02979 (jmoshi-69k.png); key note §K2 |
| Tokenizer test 12.66× (LFM2), 3.02× (LFM3-Audio) | OUR TEST re-run 2026-11-25 (token-split.png); poc-tests/tokenizer-test |
| Khmer slides render correctly with fonts; dotted circle on bad order | OUR TESTS (poc-khmer-variants.png, poc-order.png); poc-tests/RESULTS.md |
| Network/tool checks blocked 100 % in Silent Egress Table 7; English keyword filters do not read Khmer (§K8) | arXiv 2602.22450 (se-table7.png), CC BY 4.0 |
| Common Voice 27.0 Khmer: 0.28 h validated | key note §K2 (opened 2026-11-24; site does not render for our capture tool) |
| What Cambodia needs; what would change the verdict | our recommendation (key note §K9 open questions), labelled |

Correction applied: the "keyword filter triggered on only 23.3 %" reading of Table 7 is not used (RESEARCH-BRIEFS correction 10).

## Media credits
Reused captures: huggingface.co (LFM2-Audio card), arXiv 2506.02979 (J-Moshi), arXiv 2602.22450 (Silent Egress, CC BY 4.0); our own test images credited "Our test".
