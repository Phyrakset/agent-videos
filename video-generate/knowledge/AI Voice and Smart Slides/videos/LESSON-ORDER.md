# AI Voice and Smart Slides · lesson video order

Make videos strictly top to bottom. Status: TODO → SCRIPT-OK → NARRATION-QUEUED → VOICED → RENDERED → DONE.
`vp.py new-video` appends a row below the marker. Slug rule (narration worker): `lesson-<n>-<n>-<topic>`, ≤ 64 chars.

## Planned series (master list)

**Standing approval (user, 2026-11-24):** make the lessons one after another in order without stopping for Khmer script approval (`Start-Series-Runner.cmd`). Scripts stay in each lesson folder for later review; pronunciation review stays pending.

**Detailed step-by-step plan for every lesson (hook, steps, worked example, limitations, mistakes, key points, quiz, "do not say yet"): [LESSON-PLANS.md](LESSON-PLANS.md). Follow it step by step.**

Source for every fact: `../extracted/big-data-engineer-key-note.txt` (note §), plus the URLs it names. Only narrate items marked [VERIFIED] in the note; open the cited URL again before using a number. When you scaffold a lesson, use the planned `--number`, `--topic` and `--title` below, then update its Status here.

| # | Lesson | Title (use as `--title`) | `--topic` | Note § | Real images to look for (≥ 3) | Kit visuals | Status |
|---|---|---|---|---|---|---|---|
| L01 | 1.1 | What Is a Speech-to-Speech Model? | speech-to-speech-basics | §0, §1.1 | Moshi paper figure (arXiv 2410.00037), Liquid AI LFM2-Audio model card, KAME paper figure | 3-box cascade vs 1-box diagram; latency bar; "error passes along" animation | DONE |
| L02 | 1.2 | How Audio Becomes Tokens | audio-tokens-codec | §0, §1.2a | Mimi figure from the Moshi paper, Kyutai Mimi Hugging Face page, waveform photo/diagram (Commons) | waveform → 8 token rows, 80 ms frames; "sketch then detail" RVQ layers | DONE |
| L03 | 1.3 | How Moshi Learned to Talk | moshi-training-stages | §1.2b, §1.2f, §1.3, §1.4 | Moshi paper Table 1, Kyutai Moshi model card, Fisher corpus page (LDC) | staircase timeline (7M h → 2000 h → 20k h); data-mix pie (12.5 / 87.5 %) | DONE |
| L04 | 1.4 | Inner Monologue and 160 ms Latency | moshi-inner-monologue | §1.2c–e, §1.2g–h | Moshi paper architecture figure, Moshi paper inner-monologue figure, Kyutai site | temporal vs depth transformer grid; 80 + 80 = 160 ms timeline; quantization-drop chart (49.7 → 39.8) | DONE |
| L05 | 2.1 | Inside LFM2-Audio | lfm2-audio-parts | §2.1, §2.2, §2.6 | LFM2-Audio-1.5B model card, liquid-audio GitHub repo, LFM2 technical report figure | parts pipeline (115M encoder → 1.2B backbone → 8 codebooks, 24 kHz); interleaved vs sequential token strips; code card (pip install / generate) | DONE |
| L06 | 2.2 | LFM2 to LFM3 Audio: What Improved | lfm-audio-generations | §2.3, §2.4, §2.5 | LFM2.5-Audio card, LFM3-Audio-2B card, Hugging Face open-asr-leaderboard | VoiceBench bars (label which card each number comes from); language map (18 locales, no Khmer) | DONE |
| L07 | 2.3 | Fine-Tuning a Small Audio Model | audio-model-fine-tuning | §2.7, §2.8, §2.9, §1.4 | liquid-audio examples/train.py on GitHub, Jenny TTS dataset page, community fine-tune card (matbee) | code card of train.py defaults; ChatMessage segment diagram; "3,000 examples · 21 min · 2 GPUs" stat tiles | DONE |
| L08 | 3.1 | How an AI Chatbot Makes Slides | ai-chatbot-makes-slides | §3.1, §4.1 | python-pptx documentation, LibreOffice Impress (Document Foundation), a real generated slide from the PoC | animated pipeline chat → LLM → JSON → PPTX → PNG; JSON code card | DONE |
| L09 | 3.2 | LibreOffice Headless on a Server | libreoffice-headless | §4.2–§4.5 | LibreOffice help page (start parameters), unoserver GitHub, Gotenberg docs | command code card; three-way integration comparison table; dependency checklist | DONE |
| L10 | 3.3 | From Document to Image | document-to-image | §4.8, §4.6 | LibreOffice PDF export help page, poppler / pdftoppm page, ONLYOFFICE conversion API page | PPTX → PDF → PNG strip; thumbnail grid mock; alternatives table | DONE |
| L11 | 3.4 | What Breaks When LibreOffice Renders | rendering-limits | §4.7 | FOSDEM 2019 SmartArt talk page, LibreOffice Bugzilla gradient bug 139618, our own before/after test renders | pass / issue / broken table; before/after slide pairs | DONE |
| L12 | 4.1 | What Is SSRF? A Real Converter Attack | what-is-ssrf | §0, §3.2 | NVD CVE-2026-55229 page, Gotenberg docs/repo, OSV entry | attacker → server → 169.254.169.254 arrow; "receptionist opens the locked door" analogy card | TODO |
| L13 | 4.2 | SSRF in an AI Slide Chatbot | ssrf-in-ai-chatbot | §3.3 | arXiv 2602.22450 (silent egress) abstract page, arXiv 2412.06090 page, Intigriti PDF-generator SSRF guide | prompt-injection flow: hidden text → LLM → img tag → renderer fetch; exfiltration URL example | TODO (open the arXiv papers in full first) |
| L14 | 4.3 | Eight Defences for a Safe Slide Pipeline | ssrf-defences | §3.4 | Gotenberg configuration docs, Docker network docs, NVD CVE page | 8 key-point cards; "wall" animation (network off); checklist | TODO |
| L15 | 5.1 | Planning a Small Proof of Concept | poc-plan | §5 | liquid-audio repo, Gotenberg docs, python-pptx docs | two-track plan board; measure table; 3 security test cards | TODO |
| L16 | 5.2 | Can We Build It? Feasibility and Next Steps | feasibility-verdict | §6, §8 | LFM3-Audio card (language list), LibreOffice site, Moshi paper (scale) | feasible / not feasible matrix; risk list; roadmap | TODO |
| L17 | 6.1 | Why AI Speaks English Better Than Khmer | khmer-data-and-tokens | §K1, §K2, §K5 | OpenSLR SLR42 page, Mozilla Common Voice Khmer page, FLEURS dataset card (Hugging Face) | data-hours bar chart (69,000 h vs ~100–750 h); tokenizer bars (our test 12.8× / 9.2× / 5.5×); one Khmer word split into tokens | TODO |
| L18 | 6.2 | Teaching AI to Hear Khmer: Speech Recognition | khmer-speech-recognition | §K2, §K3, §K6 | Whisper paper Table 13 (arXiv, redraw), MMS paper (arXiv), Tha-ASR model card (Hugging Face) | CER vs WER worked example; FLEURS Khmer CER bars 128.9 → 19.7 → 10.3; fine-tune recipe code card | TODO |
| L19 | 6.3 | Giving AI a Khmer Voice: Text-to-Speech | khmer-text-to-speech | §K1.4, §K4, §K6 | VoxCPM2 Hugging Face card / repo, LoRA VoxCPM2 Khmer paper (arXiv 2606.26618), Microsoft Learn custom voice page | TTS options table; MOS 3.85 → 4.23 bars; recording checklist | TODO |
| L20 | 6.4 | Building a Khmer Voice Assistant Today | khmer-voice-assistant | §K0, §K3, §K4, §K6 | SeaLLMs-v3 model card, Gemini Live API language page, Azure Speech language-support page | cascade diagram with Khmer parts; end-to-end data-needs staircase (404K / 880K / 69,000 h) | TODO |
| L21 | 6.5 | Khmer Slides That Render Correctly | khmer-slides-rendering | §K7 | Noto Sans Khmer on Google Fonts, Unicode Khmer code chart, our own before/after Khmer slide renders | COENG + vowel reordering animation; a:cs code card; ZWSP line-break demo; dotted-circle example; 8-step checklist | TODO (needs the Khmer LibreOffice render test first) |
| L22 | 6.6 | Khmer AI: What Works Now and What Cambodia Still Needs | khmer-feasibility | §K8, §K9, §K10 | Mozilla Common Voice Khmer page, SEA-SpeechBench paper (arXiv 2609.09672), Gemini Live API page | feasible / not-feasible matrix; data-gap chart; 'how you can help' card | TODO |

22 videos in total: chapter 1 = 4, chapter 2 = 3, chapter 3 = 4, chapter 4 = 3, chapter 5 = 2, chapter 6 (Khmer, added 2026-11-24) = 6. Chapter 6 facts: note section "PART 2 KHMER" (§K0–§K10).

## Scaffolded videos (written by `vp.py new-video`)

| # | Lesson | Title | Slug | Composition | Status | Lesson folder |
|---|---|---|---|---|---|---|
| 1 | 1.1 | What Is a Speech-to-Speech Model? | `lesson-1-1-speech-to-speech-basics` | `Lesson11WhatIsASpeechToSpeechModel` | DONE | lessons/L01-1.1-speech-to-speech-basics/ |
| 2 | 1.2 | How Audio Becomes Tokens | `lesson-1-2-audio-tokens-codec` | `Lesson12HowAudioBecomesTokens` | DONE | lessons/L02-1.2-audio-tokens-codec/ |
| 1 | 1.3 | How Moshi Learned to Talk | `lesson-1-3-moshi-training-stages` | `Lesson13HowMoshiLearnedToTalk` | DONE | lessons/L01-1.3-moshi-training-stages/ |
| 1 | 1.4 | Inner Monologue and 160 ms Latency | `lesson-1-4-moshi-inner-monologue` | `Lesson14InnerMonologueAnd160MsLatency` | DONE | lessons/L01-1.4-moshi-inner-monologue/ |
| 1 | 2.1 | Inside LFM2-Audio | `lesson-2-1-lfm2-audio-parts` | `Lesson21InsideLfm2Audio` | DONE | lessons/L01-2.1-lfm2-audio-parts/ |
| 1 | 2.2 | LFM2 to LFM3 Audio: What Improved | `lesson-2-2-lfm-audio-generations` | `Lesson22Lfm2ToLfm3AudioWhatImproved` | DONE | lessons/L01-2.2-lfm-audio-generations/ |
| 1 | 2.3 | Fine-Tuning a Small Audio Model | `lesson-2-3-audio-model-fine-tuning` | `Lesson23FineTuningASmallAudioModel` | DONE | lessons/L01-2.3-audio-model-fine-tuning/ |
| 1 | 3.1 | How an AI Chatbot Makes Slides | `lesson-3-1-ai-chatbot-makes-slides` | `Lesson31HowAnAiChatbotMakesSlides` | DONE | lessons/L01-3.1-ai-chatbot-makes-slides/ |
| 1 | 3.2 | LibreOffice Headless on a Server | `lesson-3-2-libreoffice-headless` | `Lesson32LibreofficeHeadlessOnAServer` | DONE | lessons/L01-3.2-libreoffice-headless/ |
| 1 | 3.3 | From Document to Image | `lesson-3-3-document-to-image` | `Lesson33FromDocumentToImage` | DONE | lessons/L01-3.3-document-to-image/ |
| 1 | 3.4 | What Breaks When LibreOffice Renders | `lesson-3-4-libreoffice-render-limits` | `Lesson34WhatBreaksWhenLibreofficeRenders` | DONE | lessons/L01-3.4-libreoffice-render-limits/ |
| 1 | 4.1 | What Is SSRF? A Real Converter Attack | `lesson-4-1-what-is-ssrf` | `Lesson41WhatIsSsrfARealConverterAttack` | TODO | lessons/L01-4.1-what-is-ssrf/ |
| 1 | 4.2 | SSRF in an AI Slide Chatbot | `lesson-4-2-ssrf-ai-chatbot` | `Lesson42SsrfInAnAiSlideChatbot` | TODO | lessons/L01-4.2-ssrf-ai-chatbot/ |
| 1 | 4.3 | Eight Defences for a Safe Slide Pipeline | `lesson-4-3-eight-defences` | `Lesson43EightDefencesForASafeSlidePipeline` | TODO | lessons/L01-4.3-eight-defences/ |
| 1 | 5.1 | Planning a Small Proof of Concept | `lesson-5-1-planning-poc` | `Lesson51PlanningASmallProofOfConcept` | TODO | lessons/L01-5.1-planning-poc/ |
| 1 | 5.2 | Can We Build It? Feasibility and Next Steps | `lesson-5-2-feasibility` | `Lesson52CanWeBuildItFeasibilityAndNextSteps` | TODO | lessons/L01-5.2-feasibility/ |
| 1 | 6.1 | Why AI Speaks English Better Than Khmer | `lesson-6-1-why-ai-english-better-than-khmer` | `Lesson61WhyAiSpeaksEnglishBetterThanKhmer` | TODO | lessons/L01-6.1-why-ai-english-better-than-khmer/ |
| 1 | 6.2 | Teaching AI to Hear Khmer | `lesson-6-2-khmer-speech-recognition` | `Lesson62TeachingAiToHearKhmer` | TODO | lessons/L01-6.2-khmer-speech-recognition/ |
| 1 | 6.3 | Giving AI a Khmer Voice | `lesson-6-3-khmer-text-to-speech` | `Lesson63GivingAiAKhmerVoice` | TODO | lessons/L01-6.3-khmer-text-to-speech/ |
| 1 | 6.4 | Building a Khmer Voice Assistant Today | `lesson-6-4-khmer-voice-assistant` | `Lesson64BuildingAKhmerVoiceAssistantToday` | TODO | lessons/L01-6.4-khmer-voice-assistant/ |
| 1 | 6.5 | Khmer Slides That Render Correctly | `lesson-6-5-khmer-slides-render` | `Lesson65KhmerSlidesThatRenderCorrectly` | TODO | lessons/L01-6.5-khmer-slides-render/ |
| 1 | 6.6 | Khmer AI: What Works Now and What Cambodia Still Needs | `lesson-6-6-khmer-ai-feasibility` | `Lesson66KhmerAiWhatWorksNowAndWhatCambodiaStillN` | TODO | lessons/L01-6.6-khmer-ai-feasibility/ |
<!-- vp:rows -->
