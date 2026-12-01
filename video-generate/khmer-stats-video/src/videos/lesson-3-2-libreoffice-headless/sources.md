# [AI Voice and Smart Slides] Lesson 3.2 · LibreOffice Headless on a Server · sources

| Fact | Source |
|---|---|
| --headless: "without user interface", controlled by external clients | https://help.libreoffice.org/latest/en-US/text/shared/guide/start_parameters.html (lo-headless.png) |
| --convert-to OutputFileExtension[:OutputFilterName[:OutputFilterParams]] [--outdir]; without --outdir → current working directory | same (lo-convert.png) |
| impress_pdf_Export; JSON options PageRange, Quality, MaxImageResolution, ExportNotes, PDF/A | https://help.libreoffice.org/latest/en-US/text/shared/guide/pdf_params.html (opened 2026-11-23) |
| listener mode lowers CPU load "between 50% and 75%", 2–4× more documents | https://github.com/unoconv/unoserver README (uno-cpu.png) |
| defaults: XML-RPC 127.0.0.1:2003, LibreOffice 127.0.0.1:2002; --user-installation option | same (uno-ports.png) |
| POST /forms/libreoffice/convert | https://gotenberg.dev/docs/libreoffice/convert (gb-curl.png) |
| libreoffice-restart-after: "Number of conversions after which LibreOffice will automatically restart", default 10 | https://gotenberg.dev/docs/configuration (gb-restart.png; default read from the page text 2026-11-24) |
| Gotenberg ≥ 8.34.0 (two SSRF CVEs) | GHSA-2mrg-35hw-x3x9, GHSA-rm4c-xj6x-49mw (lesson 4.1) |

Our advice (labelled): keep unoserver on localhost; one profile per worker (common practice, not in official docs); a/b/c comparison.

## Media credits
Exact-passage captures of help.libreoffice.org (LibreOffice Help), github.com/unoconv/unoserver (README) and gotenberg.dev (Gotenberg docs), source-only credits.
