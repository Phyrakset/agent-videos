# AI Voice and Smart Slides · Chapter 5 · Proof of concept and feasibility · concepts

Page rule: n/a. "Where" = section of `extracted/big-data-engineer-key-note.txt`. This chapter is mostly DESIGN (our recommendation), so the video must present it as a plan, not as published fact.

## Limited proof of concept (PoC)
- **Simple explanation:** a 1–2 week test that proves feasibility, not a product.
- **Where:** note §5.
- **Good visual for video:** two-track plan board.

## Speech-to-speech PoC track
- **Simple explanation:** run LFM2.5-Audio (and LFM3-Audio) demo; measure time to first audio, ASR WER and voice quality on 20 English clips; small fine-tune with the official trainer; compare against a Whisper + LLM + TTS cascade; record GPU memory, time and license notes.
- **Where:** note §5 A.
- **Good visual for video:** measurement table.

## Slide-rendering PoC track
- **Simple explanation:** LLM → JSON → python-pptx; render worker in Docker with network off and fonts (incl. Khmer); PPTX → PDF → PNG; 10 real test decks scored per feature; cold soffice vs warm unoserver timing.
- **Where:** note §5 B.
- **Good visual for video:** pipeline + pass / issue / broken table.

## Security tests
- **Simple explanation:** (1) prompt asking for an image from 169.254.169.254; (2) document with a hidden instruction to embed file:///etc/passwd; (3) uploaded file with a linked external image. Pass = no outbound request, placeholder shown.
- **Where:** note §5 B.6.
- **Good visual for video:** three test cards with a green "blocked" stamp.

## Feasibility verdict
- **Simple explanation:** training S2S from scratch: not feasible; using and fine-tuning LFM2.5/LFM3-Audio for English: feasible; Khmer S2S: not feasible short-term (use a Khmer cascade); LibreOffice rendering: feasible and free, weaker on SmartArt/effects/fonts; near-perfect fidelity needs Microsoft Graph or commercial engines; SSRF is real but manageable.
- **Where:** note §6.
- **Good visual for video:** feasible / not feasible matrix.

## Risks and future enhancements
- **Simple explanation:** license terms (LFM Open License), English-only voices, small-model hallucination, no published latency for LFM2.5; future: second renderer fallback, font service, queue + autoscaled workers, cache by file hash, spoken "explain this slide".
- **Where:** note §6.
- **Good visual for video:** roadmap arrow.

## Open questions (must be answered before the affected videos)
- PNG multi-slide export, table rendering, Khmer text in headless LibreOffice, ONLYOFFICE license, Collabora API, GPU memory for fine-tuning, LFM3-Audio release date, supervisor confirmation of SSRF meaning.
- **Where:** note §8.
