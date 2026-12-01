# [AI Voice and Smart Slides] Lesson 3.4 · What Breaks When LibreOffice Renders · sources

| Fact | Source |
|---|---|
| Same poc-deck.pptx (11 slides, python-pptx) rendered by PowerPoint 16.0 and LibreOffice 26.8.3.1 headless, PDF → pdftoppm | OUR TEST: knowledge/AI Voice and Smart Slides/poc-tests/RESULTS.md (Windows 11, Khmer fonts installed, 2026-11-24/25) |
| Missing "Futura PT": each renderer used a different substitute, line breaks moved; Calibri (installed): identical | same, slide 9 (poc-font.png) |
| Colour emoji drawn by both (this machine) | same, slide 4 (poc-gradient-emoji.png) |
| Khmer shaping correct in both; PowerPoint split អាគ្នេយ៍ across lines, LibreOffice broke between words | same, slide 8 (poc-khmer-break.png) |
| 2-stop gradient close, not identical; 3-stop gradient matched | same, slides 4 and 10 (poc-gradient3.png) |
| Chart: bars/values match; gridline style and legend placement differ | same, slide 3 (poc-chart.png) |
| Merged cells correct; table header bold lost in LibreOffice | same, slides 2 and 11 (poc-merged.png) |
| SmartArt: "we only do a good job of rendering this shape type when the file has a fallback rendering included" | https://archive.fosdem.org/2019/schedule/event/improving_smartart_import_in_libreoffice_impress/ (fosdem-smartart.png; Miklos Vajna, FOSDEM 2019) |

Logic, not a source claim: PDF/PNG are static, so animation, transitions and media do not play. Our advice: install the deck's fonts, pin one LibreOffice version, embed images (Chapter 4).
NOT narrated (UNVERIFIED, pages bot-blocked): WordArt "fixed in 7.6.0", colour emoji in headless PDF on Linux, gradient history by version. Not tested: Linux without fonts, SmartArt, WordArt.

## Media credits
Our own PoC renders (PowerPoint 16.0 vs LibreOffice 26.8.3, Windows 11), credited "Our test"; exact-passage capture of archive.fosdem.org (FOSDEM 2019 talk abstract, Miklos Vajna), source-only credit.
