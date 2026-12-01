# Real images, internet research and screenshots

User requirement, 2026-11-22: videos may use **real images found on the internet** and should research topics online, so each video reaches a high, verified standard. This file says how to do that legally, accurately and reproducibly.

## 1. When to use a real image vs. a drawn visual

| Use a real image / capture | Use SVG/React (existing approach) |
|---|---|
| A real place, object, person in history, product, device, website, tool UI, paper figure the narration names | Concepts, processes, comparisons, calculations, charts with our own computed numbers |
| Evidence ("this is what GPT-3's paper says", "this is the Playwright site") | Anything where a real photo would be decorative or misleading |

A real image must **teach or prove something**. One strong image per idea, shown long enough to read (≥ 2.5 s), is better than a slideshow of stock photos.

**Minimum (user requirement, 2026-11-22): every video has at least 3 real images** from research or the book, and more wherever they teach. They can be photos, official screenshots (docs, repos, websites), paper figures, or book figures (§2a). Each one must fit its own part. Everything else is drawn with the visual kit (`visual-kit.md`): diagrams, charts, key-point cards and code cards. Only when a topic truly has fewer fitting real images, write the reason in `realImageWaiver`. `image_review.py` fails a video with fewer than 3 real images and no waiver.

## 1a. Per-part image plan (required whenever a video uses real images)

User requirement, 2026-11-22: every image must be **qualified and useful for the lesson**, chosen **for each part and its own content**, and must **match the video title and that part's title**. A good photo in the wrong part is a defect.

Write `src/videos/<slug>/image-plan.json` **after the script is locked and before searching**. The full schema is in `scripts/video-method/image_review.py`. For each part (a group of timeline items under one on-screen heading), record:

- `partTitle`: the same heading the viewer sees. `videoTitle`: the same title as the opening slide.
- `teachingPoint`: the one idea of that part. `narration`: its Khmer lines.
- `needsImage`: if false, give `whyNoImage` and name the drawn visual in `visual` (`flow`, `layers`, `tree`, `compare`, `bar-chart`, `line-chart`, `matrix`, `keypoint`, `code`, `book-redraw`, `quiz`, `title`, `checklist`). Not every part needs a photo, but the whole video needs at least 3 real images.
- `images`: a part may hold several images, as a list of entries with the image fields below (`image`, `kind`, `purpose`, `credit`, `fitCheck`, `status`, `seconds`). The old single-image fields still work.
- `purpose`: what this image proves or shows for that point, e.g. "shows the real moat width", not "nice temple photo".

Then, part by part:

1. **Search for the part's teaching point, not the video topic.** For a part about the moat, search "Angkor Wat moat aerial", not "Angkor Wat". Add `--sheet` and **look at the numbered candidate sheet**: titles mislead (a "west facade" search returned galleries and an engraving, not the facade).
2. **Choose with this rubric.** An image qualifies only if all seven are true. Record them as `fitCheck`:
   `showsExactSubject` · `supportsTeachingPoint` · `matchesPartTitle` · `fitsVideoTitle` · `readableAtUsedSize` · `noWatermarkTextOrPrivatePerson` · `factuallyCorrect`.
   If none qualifies, refine the query, try another source, or set `needsImage:false` and draw it. Never settle for a near miss.
3. **Download with the part tag:** `npm run image:find -- get "File:…" --slug <slug> --part part-2 --purpose "…" --name <descriptive-name>`. The provenance then remembers which part the image belongs to.
4. **Review:** `npm run image:review -- <slug>` writes `out/<slug>/<slug>-image-review.png`, one row per part with the part title, teaching point and narration beside its image. Look at every row and ask: "would a learner, hearing this narration, see exactly what is being said?" Then fill `fitCheck` and set `status:"verified"`.
   - FAIL (must fix): missing title or plan for another slug; a part needs an image but has none or the file is missing; no provenance; licence not reusable; image downloaded for another part; `verified` with any fitCheck not true; items not in the timeline.
   - WARN: same image reused across parts, under 1080 px, attribution required but no credit, still `planned`.
5. In the composition, show each image only during its own part's items (`showFrom` / `seconds`), with its credit line if required.

Verified 2026-11-22 on a test plan with planted mistakes. The reviewer caught the image reused from another part, the false `verified`, and the missing image, and it passed the deliberate no-image part.

## 2. Where to get images (in order)

1. **Wikimedia Commons + Openverse** with `scripts/video-method/find-image.py`. One search covers both (Openverse adds Flickr, museums and other CC collections). It filters licences automatically and records provenance:
   ```
   npm run image:find -- search "Angkor Wat moat aerial" --limit 12 --sheet     # both sources; look at the PNG sheet
   npm run image:find -- search "gpu graphics card" --source openverse          # or --source commons
   npm run image:find -- get "File:<exact title>"  --slug <slug> --part part-3 --purpose "…" --name moat-aerial
   npm run image:find -- get "openverse:<id>"      --slug <slug> --part part-3 --purpose "…" --name gpu-card
   ```
   Downloads use standard thumbnail widths (330/500/960/1280/1920, default 1920, never larger than the original). Wikimedia rate-limits original-file downloads (HTTP 429). The script retries politely. If 429 persists, wait about 15 minutes and do not loop requests.
   Allowed: CC0, Public Domain, CC BY, CC BY-SA. Rejected: NC, ND, fair use, unknown.
2. **Official sources** for products and tools: press kits, official docs, and official GitHub/website screenshots made with `capture-web.py`. Logos and trademarks may only identify the product. Never imply endorsement, alter the logo, or use it as the video's own branding.
3. **Primary-source figures** (papers, official reports): cite them on screen («Source: Brown et al., 2020, Fig. 1»). Many arXiv papers are CC BY: capture the figure with `capture-web.py` and record the licence. Otherwise redraw it with the visual kit and cite it.
4. **The book itself:** see §2a.
5. **Unsplash / Pexels / Pixabay** (free licences) when no Commons or Openverse image fits. Download manually and add an entry to `public/images/<slug>/provenance.json` by hand, with page URL, author, licence name and date.

## 2a. Figures from the book (real images from the source)

`scripts/video-method/book-figure.py` (`npm run image:book`) finds a figure by its caption and crops it from the source PDF (the source's `source.json` gives the PDF and page offset):
```
npm run image:book -- find --source "<Source title>" "Figure 7.4"                     # PDF page + printed page
npm run image:book -- crop --source "<Source title>" --pdf-page 230 --slug <slug> --name fig-7-4-ref        # reference crop in build/, look first
npm run image:book -- crop --source "<Source title>" --pdf-page 230 --slug <slug> --name fig-7-4 \
     --box 0.06,0.46,0.90,0.92 --figure "Figure 7.4" --part part-3 --purpose "…" --excerpt               # into public/, with provenance
```
- **Redraw (always allowed):** rebuild the figure with the visual kit and show «Source: Raschka, Build a LLM (From Scratch), Fig. 7.4, p. 208». Plan it as `visual: "book-redraw"` with `source`.
- **Excerpt (counts as a real image):** the real figure, cropped tight to one figure (never a whole page), with the citation on screen, shown at most 8 s, and at most 2 per video. The book is copyrighted: list each excerpt in `DELIVERY.md` under Media credits as "short cited excerpt" so the user can check before public posting. Use `RealImage fit="contain" bg="#ffffff"` and a `focus` box on the part being explained.

Never take images from Google Images results, social media, news photos, stock-photo watermarks, or any page that does not state a reusable licence. Do not use photos of identifiable private people. Do not use AI-generated "photos" presented as real.

## 3. Check every image (look at it)

Open the downloaded file and confirm:
- it shows what the narration says (the top Commons result for "Angkor Wat" was an interior shrine, not the temple exterior);
- it has no watermark, logo overlay, embedded text in another language, or personal data;
- it is sharp enough at the used size (≥ 1080 px on its displayed axis for full-width use);
- a diagram is factually correct (check against your primary source; do not trust a random diagram);
- it fits the video's palette, or can sit in a frame or card without clashing.

## 4. Show it well in Remotion

- Place images inside the main stage zone (y ≈ 430–950) or a frame/phone mockup. Never cover captions or the presenter, and never put a card behind the presenter.
- Move it with a slow Ken Burns push (scale 1.0 → 1.06 over the shot), `b-roll-overlay`, `frame-escape` or `zoom-portal`. Do not distort, mirror or recolour the content of the photo.
- Add a small credit line on screen when the licence requires attribution (CC BY / BY-SA): `<author>, CC BY-SA 4.0, via Wikimedia Commons`, 18–20 px, bottom of the image frame. For screenshots show only the short source (`github.com/rasbt/LLMs-from-scratch · ch07.ipynb`); for the book show author, title, figure and page. Also list every credit in `DELIVERY.md`.
- **Never put production notes on screen** (user request 2026-11-22): no "screenshot", "GitHub screenshot", capture or access dates. Dates, URLs and capture details stay in `provenance.json` and `DELIVERY.md`. `image_review.py` fails credits that contain them.
- Add the `shutter` (photo) or `swipe` (overlay) SFX on entry (see `sound-design.md`).

## 5. Internet research standard (facts, not only pictures)

Follows `accuracy.md`. Use web search to find and **open** primary sources (official docs, papers, standards bodies, government statistics). Do not rely on search snippets. Then:
- record each claim with its URL, page or section, and access date in `FACT-CHECK.md`;
- prefer the newest official version for software facts (tool versions, model names, prices change). State the date on screen when a fact is time-sensitive;
- recompute any number yourself.

If web access is unavailable, say so and use only the local book, notes and local assets. Do not fill gaps from memory as if verified.

## 6. Records

`public/images/<slug>/provenance.json` and `public/video/<slug>/provenance.json` are written by the tools. Copy their contents into the lesson's `DELIVERY.md` "Media credits" section. Never overwrite an image a finished video used. Download under a new `--name` instead.
