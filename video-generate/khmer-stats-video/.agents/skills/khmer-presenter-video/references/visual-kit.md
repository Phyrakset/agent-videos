# Visual kit: diagrams, charts, key points and real images

User requirement, 2026-11-22: every video explains its points with the clearest visual for each part (a graph, a diagram, a main-point design, or a real image from research or the book), chosen from the lesson content and title. Every video also has **at least 3 real images** (`real-images.md`).

Code: `src/videos/visual-kit/Visuals.tsx`. Use it with `const V = makeVisuals(theme)` (the template `Video.tsx` already does this). All parts are frame-driven (`f`, `start`), so stills and renders match. They fill the main stage (x 64–1016, y 430–950) by default; pass `x`, `y`, `w`, `h` to place them elsewhere. To see every part, open `out/visual-kit-gallery/visual-kit-gallery-sheet.png`, or rebuild it with `npm run visual:gallery`.

## Choose the visual per part

Write the choice in `image-plan.json` → `parts[].visual` (and `images` for real images). Ask: "what would a learner need to *see* to understand this sentence?"

| The part explains… | Use | Kit part | `visual` |
|---|---|---|---|
| A process, pipeline or ordered steps | numbered steps with arrows, the current step highlighted | `FlowSteps` | `flow` |
| A model or system built from layers | stack that builds bottom-up, repeated block marked ×N | `Layers` | `layers` |
| One idea that splits into kinds or options | root and branches | `Tree` | `tree` |
| Two things that are easy to confuse, or before/after | two columns with rows in pairs, winner outlined | `Compare` | `compare` |
| Amounts, counts, splits or sizes | growing bars with values | `BarChart` | `bar-chart` |
| Change over time or training steps | line that draws left to right | `LineChart` | `line-chart` |
| Weights, scores, a grid of numbers (attention, confusion matrix) | shaded cells with values | `Matrix` | `matrix` |
| The one sentence to remember | large key-point card with an underline sweep | `KeyPoint` | `keypoint` |
| Real code from the source | lines typing in, key lines highlighted | `CodeCard` | `code` |
| A figure from the book | redraw it with the parts above and show the citation | any + `SourceTag` | `book-redraw` (needs `source`) |
| A real object, place, tool, website, paper or book figure | framed image, Ken Burns, focus box, credit | `RealImage` | (an entry in `images`) |

Mix them: a part can open on a real image (proof) and then switch to a diagram (explanation). Keep one visual idea on screen at a time.

## Rules

- **Numbers:** charts show your own recomputed values or values from an opened source. Label illustrations with `note="ឧទាហរណ៍បង្ហាញ · illustration"`.
- **Terms:** English technical terms stay in English (`en`); the Khmer line (`kh`) explains them.
- **Look per video:** the kit takes the video's own `Theme`, so palettes differ per lesson. Vary which visuals lead each video (see the "fresh visual identity" rule in VIDEO-METHOD §6).
- **Focus box:** use `RealImage focus={{x, y, w, h, at, label}}` (fractions of the **frame**, not the image: with `fit="contain"` a narrower image is letterboxed, so convert, e.g. frame x = (offset + image x × shown width) / frame width; check the still) to point at the exact part of a photo, screenshot or book figure the narration names.
- **Book figures:** use `fit="contain" bg="#ffffff"` and put the citation in `caption` (a line under the frame) rather than `credit`, so the tag never covers the figure's own annotations. Check the still.
- **Credits on screen:** source only (`github.com/rasbt/LLMs-from-scratch · ch07`), plus author and licence when CC BY/BY-SA requires it (`William Hook, CC BY-SA 2.0, via Flickr`), plus figure and page for the book. **Never** the word "screenshot", a capture date or other production notes. Those belong in `provenance.json` and `DELIVERY.md`. `image_review.py` fails credits that break this rule.
- **Effects and SFX:** each kit entrance is a visible action. Give it a cue (`pop` for steps and cards, `whoosh-short` for charts, `shutter` for photos, `swipe` for book figures, `typing` for code) and name the catalog effect in `SCENE-PLAN.md`.
- **Layout:** keep clear of the presenter (y 985–1405) and captions (y 1420–1570). Check the stills contact sheet.
