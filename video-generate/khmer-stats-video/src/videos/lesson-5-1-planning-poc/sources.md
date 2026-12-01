# [AI Voice and Smart Slides] Lesson 5.1 · Planning a Small Proof of Concept · sources

| Fact | Source |
|---|---|
| PoC plan: 1–2 weeks; speech track (demo, 20 clips: time to first audio, WER, 1–5 quality by 3 listeners; small fine-tune; cascade baseline; record GPU memory, time, licence); slides track (JSON → python-pptx → Docker renderer without network, fonts incl. Khmer → PDF → PNG → web page; 10 decks pass/minor/broken; cold soffice vs warm unoserver; three security tests); report | key note "big data engineer key note.txt" PART 5 [DESIGN] — OUR plan, labelled |
| `pip install liquid-audio`, demo usage; examples/preprocess + train.py commands | https://github.com/Liquid4All/liquid-audio README (repo-commands.png, Lesson 2.3); `pip install liquid-audio`: https://huggingface.co/LiquidAI/LFM2-Audio-1.5B model card (card-run.png, Lesson 2.1) |
| 8-slide deck → 8 PNG files; missing font → different line breaks | OUR TEST: knowledge/AI Voice and Smart Slides/poc-tests/RESULTS.md (poc-pages.png, poc-font.png) |
| First cold run PPTX→PDF 76.5 s (8 slides); warm run 12 s (11 slides) | same, log.txt — busy shared PC; soffice per call, not unoserver |

Measurement table: empty template; values come from the real PoC.

## Media credits
github.com/Liquid4All/liquid-audio README captures (reused from Lessons 2.1 and 2.3), and our own PoC render test images credited "Our test".
