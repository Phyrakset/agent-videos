# AI Voice and Smart Slides · chapters and lessons

Page rule: n/a (topic source). References are to sections of the research note `extracted/big-data-engineer-key-note.txt` (copy of `knowledge/book/big data engineer key note.txt`, version 2 of 2026-11-23), written "note §x.y". Each note section lists its primary URLs; `research.md` logs which were opened in full.

Teaching order: basics → how the models work → our product (slides) → security → PoC and verdict. Every one of the 10 research points in the note is covered (see the coverage column).

| Ch | Lesson | Title | Note section | Research point(s) covered | What it teaches (one sentence) |
|---|---|---|---|---|---|
| 1 | — | **Speech-to-speech models** | §0, §1 | 1 | |
| 1 | 1.1 | What is a speech-to-speech model? Cascade vs end-to-end | §0, §1.1 | 1 | Three models in a row (ASR → LLM → TTS) vs one model that hears and speaks, and why latency, errors and tone differ. |
| 1 | 1.2 | How audio becomes tokens: codec, RVQ and codebooks | §0, §1.2a | 1 | A codec turns 80 ms frames of sound into 8 small codes (rough sketch first, detail after) and back into sound. |
| 1 | 1.3 | How Moshi was trained: from a text LLM to a talking model | §1.2b, §1.2f, §1.3, §1.4 | 1 | The 7B text model plus 4 audio stages (7M h audio → diarized two-speaker → 2000 h phone calls → 20k h synthetic dialogue). |
| 1 | 1.4 | Inner Monologue, RQ-Transformer and 160 ms latency | §1.2c, §1.2d, §1.2e, §1.2g, §1.2h | 1 | How one model predicts text + 8 codebooks per frame, why it "thinks in text" first, and its limits. |
| 2 | — | **Liquid AI audio models and fine-tuning** | §2 | 2, 3 | |
| 2 | 2.1 | LFM2-Audio: the parts and the two generation modes | §2.1, §2.2, §2.6 | 2 | Encoder → LFM2 backbone → Mimi tokens; interleaved mode for live chat, sequential for ASR/TTS; how to run it. |
| 2 | 2.2 | LFM2 → LFM2.5 → LFM3 Audio: what improved | §2.3, §2.4, §2.5 | 2 | Three generations compared with each card's own benchmarks, and the language limits (no Khmer). |
| 2 | 2.3 | Fine-tuning a small audio model | §2.7, §2.8, §2.9, §1.4 | 3 | Data as chat messages, the official trainer settings (full fine-tune), and a real 3,000-example, ~21-minute run. |
| 3 | — | **Smart slides: generating and rendering Office files** | §3.1, §4 | 5, 6, 7, 8 | |
| 3 | 3.1 | How an AI chatbot makes slides | §3.1, §4.1 | 5 | LLM → strict JSON → python-pptx with a template → renderer → images in the chat. |
| 3 | 3.2 | LibreOffice headless: turning Office files into PDF on a server | §4.2, §4.3, §4.4, §4.5 | 6 | The convert command and options, three ways to integrate (soffice, unoserver, Gotenberg) and what to install. |
| 3 | 3.3 | From document to image: showing slides in the chat | §4.8, §4.6 | 8 | PPTX → PDF → one PNG per page with pdftoppm; alternatives (ONLYOFFICE, Microsoft Graph); display design. |
| 3 | 3.4 | What breaks: fonts, SmartArt, gradients and tables | §4.7 | 7 | The known rendering limits for images, tables and styling, and how to test them. |
| 4 | — | **SSRF: keeping the converter safe** | §0, §3 | 4 | |
| 4 | 4.1 | What is SSRF? A real converter attack (Gotenberg CVE) | §0, §3.2 | 4 | How a document can make your own server fetch internal URLs or local files, and why the first fix failed. |
| 4 | 4.2 | SSRF in an AI slide chatbot: prompt injection to the renderer | §3.3 | 4 | Untrusted LLM output, URL tools and image-based data leaks as SSRF paths. |
| 4 | 4.3 | Eight defences for a safe slide pipeline | §3.4 | 4 | JSON-only output, image allow-list fetcher, renderer with no network, sandbox, macros off, logging. |
| 5 | — | **Proof of concept and feasibility** | §5, §6, §8 | 9, 10 | |
| 5 | 5.1 | Planning a limited proof of concept | §5 | 9 | The two PoC tracks, what to measure and the three security tests. |
| 5 | 5.2 | Feasibility verdict and what comes next | §6, §8 | 10 | What is feasible now (English S2S fine-tune, LibreOffice rendering), what is not (Khmer S2S), risks and future work. |
| 6 | — | **Khmer: voice AI and slides for Cambodia** (added 2026-11-24, note "PART 2 KHMER") | §K0–§K10 | 1–10 for Khmer | |
| 6 | 6.1 | Why AI speaks English better than Khmer | §K1, §K2, §K5 | 1, 2 | No open S2S model speaks Khmer; open Khmer speech is ~100–750 h; Khmer costs 5–13× more tokens (our test). |
| 6 | 6.2 | Teaching AI to hear Khmer: speech recognition | §K2, §K3, §K6 | 1, 3 | Whisper fails on Khmer; measure CER; MMS and community fine-tunes reach ~2–13 % CER (self-reported). |
| 6 | 6.3 | Giving AI a Khmer voice: text-to-speech | §K1.4, §K4, §K6 | 1, 3 | VoxCPM2 lists Khmer; LoRA on 3.3 h raised MOS 3.85 → 4.23; how to record a voice. |
| 6 | 6.4 | Building a Khmer voice assistant today | §K0, §K3, §K4, §K6 | 1, 2, 3, 10 | A Khmer cascade from existing parts, and the data an end-to-end model would need. |
| 6 | 6.5 | Khmer slides that render correctly | §K7 | 5, 6, 7, 8 | Fonts, the a:cs complex-script font, ZWSP line breaks and dotted circles in the LLM → PPTX → LibreOffice → PNG pipeline. |
| 6 | 6.6 | Khmer AI: what works now and what Cambodia still needs | §K8, §K9, §K10 | 4, 9, 10 | Khmer feasibility verdict, SSRF in Khmer, and the data gaps. |

Counts: 6 chapters, 22 lessons (4 + 3 + 4 + 3 + 2 + 6). Chapter 6 repeats the 10 research points for the Khmer language (note "PART 2 KHMER", §K0–§K10). Note §7 (video series plan) is the source of this list; §8 (open questions) must be checked before narrating the affected lessons (3.3, 3.4, 2.3, 4.2, 5.2).
