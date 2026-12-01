# [AI Voice and Smart Slides] Lesson 3.3 · From Document to Image · sources

| Fact | Source |
|---|---|
| pdftoppm converts PDF pages to images; `-png` "Generates a PNG file instead a PPM file" | https://manpages.debian.org/testing/poppler-utils/pdftoppm.1.en.html (pdftoppm-intro.png) |
| `-r`: "Specifies the X and Y resolution, in DPI. The default is 150 DPI." | same (pdftoppm-r.png) |
| 13.333 in × 150 = 2000 px, 7.5 in × 150 = 1125 px (measured output 2000×1125) | calculations.json + our test |
| `soffice --convert-to png` on an 8-slide deck → 1 file; PDF → pdftoppm → 8 files | OUR TEST: knowledge/AI Voice and Smart Slides/poc-tests/RESULTS.md (LibreOffice 26.8.3, Windows 11, 2026-11-24) (poc-direct.png, poc-pages.png) |
| ONLYOFFICE `thumbnail.first` default true; false → zip archive of thumbnails for all pages | https://api.onlyoffice.com/docs/docs-api/additional-api/conversion-api/request/ (oo-thumb.png) |
| Graph `format=pdf` accepts pptx, docx, xlsx …; `format=jpg` needs width + height; formats listed: pdf, jpg, html (no png); "maximum size limit … is 2 MB" | https://learn.microsoft.com/en-us/graph/api/driveitem-get-content-format (graph-pdf.png, graph-2mb.png; width/height row read 2026-11-24) |

Our advice (labelled): thumbnails in chat, large viewer / PDF on click, cache by file hash, always offer the original; "check the ONLYOFFICE licence before use".
Not said: LibreOffice PixelWidth/PixelHeight PNG options (not re-opened); timings (our machine was shared and busy).

## Media credits
Exact-passage captures of manpages.debian.org (pdftoppm(1), poppler-utils), api.onlyoffice.com (Conversion API) and learn.microsoft.com (Microsoft Graph), source-only credits. Our own PoC renders (poc-pages.png, poc-direct.png) are credited "Our test · LibreOffice 26.8.3 · Windows 11".
