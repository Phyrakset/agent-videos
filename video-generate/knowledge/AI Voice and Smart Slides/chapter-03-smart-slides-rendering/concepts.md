# AI Voice and Smart Slides · Chapter 3 · Smart slides: generating and rendering Office files · concepts

Page rule: n/a. "Where" = section of `extracted/big-data-engineer-key-note.txt` + primary URL (see `research.md`).

## The slide-automation workflow
- **Simple explanation:** chat message → LLM plans and writes slide content → server builds a PPTX → renderer makes PDF/PNG → chatbot shows images and a download link. Users may also upload their own Office files.
- **Why it matters:** every step where the server fetches or opens something is also a security point (chapter 4).
- **Where:** note §3.1 (DESIGN).
- **Good visual for video:** animated pipeline.

## python-pptx
- **Simple explanation:** a Python library that creates and edits .pptx files without PowerPoint: slides, placeholders, images, text boxes, tables, shapes, bar/line/pie charts. It cannot turn slides into images.
- **Why it matters:** our code, not the LLM, builds the file from a template.
- **Where:** note §4.1 · python-pptx docs.
- **Good visual for video:** JSON on the left → slide on the right.

## Headless LibreOffice conversion
- **Simple explanation:** `soffice --headless --convert-to pdf --outdir /out deck.pptx`; PDF filter `impress_pdf_Export` with JSON options (PageRange, Quality, MaxImageResolution, ExportNotes, PDF/A).
- **Why it matters:** free, server-side rendering of Office files.
- **Where:** note §4.2 · LibreOffice help pages.
- **Good visual for video:** terminal code card.

## Separate profile per instance
- **Simple explanation:** `-env:UserInstallation=file:///tmp/lo-profile-1` gives each worker its own profile folder.
- **Why it matters:** parallel conversions sharing one profile can fail (common practice, not in the official docs).
- **Where:** note §4.2.
- **Good visual for video:** two workers, two folders.

## Three integration options
- **Simple explanation:** (a) call soffice per file; (b) unoserver keeps one LibreOffice warm (README: 50–75 % less CPU; ports have no security); (c) Gotenberg Docker HTTP API (`POST /forms/libreoffice/convert`).
- **Why it matters:** speed vs simplicity vs operations.
- **Where:** note §4.3 · unoserver README, Gotenberg docs.
- **Good visual for video:** comparison table.

## Dependencies
- **Simple explanation:** LibreOffice, fonts (Carlito/Caladea for Calibri/Cambria, Noto, emoji, Khmer fonts), poppler-utils (pdftoppm), Python + python-pptx; or the Gotenberg image.
- **Why it matters:** missing fonts are the biggest cause of bad output.
- **Where:** note §4.4 (package names UNVERIFIED per distro).
- **Good visual for video:** checklist card.

## Document → image
- **Simple explanation:** PPTX → PDF → `pdftoppm -png -r 150 deck.pdf slide` → slide-1.png, slide-2.png …; direct `--convert-to png` multi-slide behaviour is UNVERIFIED (often reported as first slide only).
- **Why it matters:** the chatbot shows images, not PowerPoint files.
- **Where:** note §4.8.
- **Good visual for video:** file → pages → thumbnail strip.

## Alternatives
- **Simple explanation:** ONLYOFFICE Conversion API (thumbnail first=false gives all pages as ZIP); Microsoft Graph `?format=pdf` or `jpg` (2 MB limit, needs Microsoft 365); Collabora (docs not readable); Aspose (commercial).
- **Why it matters:** a fallback when LibreOffice output is not good enough.
- **Where:** note §4.6 · ONLYOFFICE and Microsoft docs.
- **Good visual for video:** options table.

## Display design
- **Simple explanation:** thumbnails in chat, large viewer on click or PDF.js; cache images by file hash; always offer the original PPTX.
- **Where:** note §4.8 (DESIGN).
- **Good visual for video:** chat mock with thumbnails.

## Rendering limits
- **Simple explanation:** font substitution; colour emoji; complex-script spacing (test Khmer); SmartArt mainly OK with fallback drawing; gradients (multi-colour since ~24.2); WordArt effects; chart styling; no animations in static output; importer differences; tables UNVERIFIED; linked images blocked by our SSRF protection.
- **Why it matters:** sets user expectations and drives the PoC test table.
- **Where:** note §4.7.
- **Good visual for video:** before/after pairs, pass / issue / broken table.

## Local tool status (2026-11-23)
- LibreOffice and python-pptx NOT installed on this laptop; pdftoppm installed (TeX Live). Tests for lessons 3.3 / 3.4 need LibreOffice first.
- **Where:** note §4.5.
