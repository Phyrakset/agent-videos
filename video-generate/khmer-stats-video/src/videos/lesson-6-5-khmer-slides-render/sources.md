# [AI Voice and Smart Slides] Lesson 6.5 · Khmer Slides That Render Correctly · sources

| Fact | Source |
|---|---|
| COENG U+17D2 + consonant = subscript; vowels drawn left but stored after → reordering | key note §K7 (Unicode ch. 16, Microsoft OpenType Khmer spec, W3C) |
| LibreOffice uses HarfBuzz since 5.3; Khmer = CTL script / CTL font slot | key note §K7 (LWN; TDF bug 89870; source code) |
| LibreOffice ships no Khmer font (TDF bug 72079); missing font → substitute "and the lines break elsewhere" (Gotenberg troubleshooting); fonts-noto-core / fonts-khmeros; fc-list :lang=km | key note §K7 |
| python-pptx 1.0.2 font.name writes only <a:latin>; add <a:cs> | key note §K7 (python-pptx source code) |
| ICU Khmer dictionary breaks "not 100% accurate" (TDF bug 59448); punctuation may take the Western font (TDF bug 45381) | key note §K7 |
| ZWSP (U+200B) "can be used for word boundaries" | https://learn.microsoft.com/en-us/typography/script-development/khmer (ms-zwsp.png) |
| Invalid combinations → "a new cluster … has the dotted circle as the base glyph" | same (ms-dotted-crop.png) |
| Slides 5–7 (with / without <a:cs> / missing font) all rendered correctly on Windows 11 with Khmer fonts | OUR TEST: poc-tests/RESULTS.md v1 (poc-khmer-variants.png) |
| PowerPoint split អាគ្នេយ៍ even with ZWSP; LibreOffice broke between words | OUR TEST v1 slide 8 (poc-khmer-break.png) |
| Wrong order (vowel sign first / COENG first) → dotted circle in PowerPoint 16.0 and LibreOffice 26.8.3 | OUR TEST v3: poc-tests/khmer-order (poc-order.png) |
| pdffonts: all fonts embedded incl. KhmerUI (this deck) | OUR TEST v3: pdffonts-lo.txt (poc-pdffonts.png) |
| Fonts: Noto Sans/Serif Khmer, Kantumruy Pro, Battambang, Hanuman (OFL); Khmer OS (LGPL-2.1+) | key note §K7 (Google Fonts, Debian) |

Not tested: a Linux server without Khmer fonts. "Normal PDF export embeds fonts by default" is not claimed in general (checked for our deck only).

## Media credits
Exact-passage captures of learn.microsoft.com (Developing OpenType fonts for Khmer script); our own PoC render tests credited "Our test".
