# [AI Voice and Smart Slides] Lesson 5.2 · Can We Build It? Feasibility and Next Steps · sources

| Fact | Source |
|---|---|
| Verdicts (S2S from scratch no; English fine-tune yes; Khmer S2S not short-term; LibreOffice yes with limits; Graph/commercial for fidelity; SSRF manageable; risks; future work) | key note PART 6 [DESIGN] — OUR assessment, labelled; corrected 2026-11-24 |
| Moshi pre-training audio: about 7 million hours | arXiv 2410.00037 §4.2 (moshi-audio-data-crop.png, from Lesson 1.3), CC BY-NC-SA 4.0 |
| Community fine-tune: about 21 minutes on 2× RTX 4090 (community card, not official) | https://huggingface.co/matbee/lfm2.5-audio-tool-aware-v2 (matbee-training-lines.png, from Lesson 2.3) |
| SmartArt renders well mainly with a fallback rendering | FOSDEM 2019 (fosdem-smartart.png, from Lesson 3.4) |
| Graph conversion: 2 MB limit; file in OneDrive/SharePoint | learn.microsoft.com Microsoft Graph (graph-2mb.png, from Lesson 3.3) |
| Two Gotenberg CVEs reported and fixed (8.32.0, 8.34.0); default configuration affected | GHSA-2mrg-35hw-x3x9 (ghsa-default.png, from Lesson 4.1), GHSA-rm4c-xj6x-49mw, OSV |
| LLM-mediated SSRF shown in research | arXiv 2602.22450 (Lesson 4.2) |
| Open questions answered by our test: direct PNG → 1 file; merged cells OK, header bold lost; Khmer shaping OK on Windows | knowledge/AI Voice and Smart Slides/poc-tests/RESULTS.md |

Not said: "exploited in the wild" (not verified).

## Media credits
Reused exact-passage captures: arXiv 2410.00037 (Moshi, CC BY-NC-SA 4.0), huggingface.co/matbee (community card), archive.fosdem.org, learn.microsoft.com (Microsoft Graph), github.com/gotenberg advisory GHSA-2mrg-35hw-x3x9; source-only credits.
