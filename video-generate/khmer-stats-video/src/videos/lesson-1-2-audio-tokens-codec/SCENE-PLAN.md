# Scene plan · Lesson 1.2 · How Audio Becomes Tokens

Source: AI Voice and Smart Slides · slug `lesson-1-2-audio-tokens-codec` · composition `Lesson12HowAudioBecomesTokens` · scaffolded and made 2026-11-24 (claude-code, unattended series run). Live captions + live presenter (`<K.Shell live />`). Generator: `scripts/prepare-avss-l02.py` (script, plan, scene data, image plan, calculations) and `scripts/prepare-avss-l02-crops.py` (capture crops + provenance).

## Visual identity (differs from the previous video)

| | Previous video (L01 · 1.1 What Is a Speech-to-Speech Model?) | This video |
|---|---|---|
| Palette / motif | deep teal `#071f24`, mint, amber, coral; ring motif | deep indigo `#0b0d24` → violet `#22184a`, signal cyan `#5fe1ff`, amber `#ffb85c`, pink `#ff7fb0`; **waves** motif |
| Opening | title card + chips Cascade / End-to-end / Hybrid | title card "How Audio Becomes Tokens", Khmer subline «សំឡេង → លេខ → audio tokens», chips Codec / RVQ / Mimi |
| Central visuals | 3-box chain, latency bar, BLEU bars | live sample counter (24,000/s), 80 ms frame ruler (12.5 frames), 1,920 samples → 8 code boxes, RVQ curve that sharpens codebook by codebook, 8-row token grid, split-RVQ redraw, causal streaming lanes, MUSHRA bars, 200-token grid |
| Effect mix | headline, b-roll-overlay, checklist-pop, growth-curve, frame-escape, zoom-portal, orbit, chat-takeover, zoom-through, checklist, prediction | studio-reveal, checklist-pop, b-roll-overlay, growth-curve, paper-cutout, snap-zoom, zoom-portal, zoom-through-cut, frame-escape, orbit, checklist, headline-story-provisional, phone-mockup (quiz) |

## Scenes (one teaching idea each)

| Item | Scene | Plan step | Teaching point | Visual | Pose | Effect | SFX | Real image |
|---|---|---|---|---|---|---|---|---|
| l01 | title | A Hook | LLM reads tokens; how can it read a voice? | Title | 0 | studio-reveal | impact | — |
| l02 | recap | B Recap | L1.1: end-to-end reads/writes audio tokens; today: where they come from | FlowSteps (3) | 5 | checklist-pop | whoosh-short | — |
| l03 | waveform | Step 1 | sound = list of numbers (samples) | RealImage | 2 | b-roll-overlay | shutter | sampling.png (Commons Pcm.svg) |
| l04 | samplerate | Step 1 | 24 kHz = 24,000 samples / s | SampleStream counter | 3 | growth-curve | whoosh-short | — |
| l05 | frames | Step 2 | 80 ms frames; 1000/80 = 12.5 | FrameRuler 1 s | 2 | paper-cutout | whoosh-short | — |
| l06 | frames | Step 2 | 24,000 × 0.08 = 1,920 samples per frame | KeyPoint + squeeze to 8 boxes | 4 | snap-zoom | whoosh-short | — |
| l07 | codec | Step 3 | encoder → codes → decoder; codes = audio tokens | RealImage (focus "neural audio codec") → FlowSteps | 3 | zoom-portal | shutter | moshi-abstract.png |
| l08 | rvq | Step 4 | codebook = dictionary; codebook 1 = rough sketch | RvqRefine (k = 1) | 1 | checklist-pop | whoosh-short | — |
| l09 | rvq | Step 4 | residual; each codebook adds detail | RvqRefine (k 2 → 8) | 4 | zoom-through-cut | whoosh-short | — |
| l10 | mimi | Step 5 | 8 codebooks × 2048; frame → 8 tokens | TokenGrid 8 × 7 (illustrative codes) | 2 | b-roll-overlay | whoosh-short | — |
| l11 | bitrate | Step 5 | 2048 = 2¹¹ → 11 × 8 × 12.5 = 1.1 kbps | FlowSteps | 3 | growth-curve | whoosh-short | — |
| l12 | semantic | Step 6 | token 1 distilled from WavLM, cosine distance | RealImage (focus WavLM) | 2 | b-roll-overlay | shutter | mimi-diagram.png (kyutai/mimi card, CC BY 4.0) |
| l13 | semantic | Step 6 | split RVQ: 1 semantic VQ ‖ 7 acoustic RVQ, summed | SplitRvq redraw → TokenGrid (row 1 gold) | 4 | frame-escape | whoosh-short | — |
| l14 | streaming | Step 7 | causal → streaming; first 80 ms in → tokens out | RealImage (focus About) → Streaming lanes | 2 | b-roll-overlay | shutter | moshi-repo-top.png |
| l15 | training | Step 8 | adversarial losses only; no mel reconstruction | FlowSteps | 5 | orbit | whoosh-short | — |
| l16 | mushra | Step 8 | MUSHRA 81.0 vs 58.8 (ground truth 90.6) | BarChart | 1 | growth-curve | whoosh-short | — |
| l17 | example | D Example | 2 s ÷ 0.08 s = 25 frames | FrameRuler 2 s | 3 | paper-cutout | whoosh-short | — |
| l18 | example | D Example | 25 × 8 = 200 tokens vs 48,000 samples | TokenGrid 8 × 25 + counter | 4 | snap-zoom | whoosh-short | — |
| l19 | limits | E Limitations | 1.1 kbps loses detail; 81.0 < 90.6 | FlowSteps | 5 | checklist | whoosh-short | — |
| l20 | limits | E Limitations | Mimi data hours/languages not stated; other languages = open question | FlowSteps | 4 | checklist | whoosh-short | — |
| l21 | mistakes | F Mistakes | 24 kHz ≠ 12.5 Hz; 7M h = Moshi pre-training | Compare | 1 | headline-story-provisional | whoosh-short | — |
| l22 | recap2 | G Key points | 5 cards | Checklist | 5 | checklist-pop | pop × 5 | — |
| l23–h02 | quiz | H Quiz | 1 s = ? tokens: 12.5 / 100 / 24,000 | Quiz + ThinkRing + cursor | 3/4/2 | phone-mockup, think, snap-zoom | tick × 3, click | — |
| l24 | answer | H Answer | B · 100 = 12.5 × 8 | KeyPoint | 4 | checklist-pop | chime-reveal | — |
| l25 | next | I Next | L1.3 How Moshi Learned to Talk | FlowSteps | 5 | headline-story-provisional | whoosh-short | — |

## Sound

SFX cues are built in `Video.tsx` from the measured timeline: impact on the title, whoosh-short at each item's visual entrance (+10 frames), shutter on each real image (+6), pop on each recap row, tick × 3 on the think hold, click on the quiz press (+22 into h02), chime on the answer. Music bed `bed-tech`, ducked under speech via `speechSpans`.

## "Do not say yet" respected

How well Mimi handles Khmer is **not** claimed: l20 says only that the paper does not state Mimi's training hours or languages, so it is an open question to test.
