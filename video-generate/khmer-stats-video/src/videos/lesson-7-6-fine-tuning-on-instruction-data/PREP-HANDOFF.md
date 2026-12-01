# 7.6 prep handoff: Claude → Codex (2026-11-22)

Claim on `video-generate/WORK-BOARD.md`: Claude held **prep** for this lesson. Do not redo the items below; only do production (voice, assemble, stills, export, QA, clips, delivery).

## Done by Claude (merge, don't redo)

| What | Where | Check |
|---|---|---|
| Book re-read pp. 229–233 (PDF 251–255) | `sources.md` § "Book re-read by Claude" | numbers confirmed; 3 narration issues found (below) |
| 4 real images, verified by eye | `public/images/lesson-7-6-fine-tuning-on-instruction-data/` + `provenance.json` | `image_review.py` **PASS, 4 real images, 0 warnings** |
| Image plan, one part per narration line (same format as 7.4) | `image-plan.json` | all `verified` |
| Scene code with the images and book corrections | `Video.tsx` (backup of the previous version in Claude's scratchpad; diff is only the items below) | `npx tsc` clean; silent stills looked at |

Images in `Video.tsx`:
- **l01** (last ≤ 8 s): book **Figure 7.16** excerpt, focus box on step 5 "This lesson". Credit: `Raschka, Build a Large Language Model (From Scratch), Fig. 7.16, p. 229`.
- **l05**: photo tiles above the runtime bars: **M3 MacBook Air** (Amit Bajracharya, CC0, Openverse/WordPress) with the CPU row, **A100 chip (GA100 die)** (CC BY 3.0, Wikimedia Commons) with the A100 row. Bars made compact so the panel ends above the presenter.
- **l07**: tag now `after 2 epochs · book p. 232`, Khmer subline `ក្រោយ Train ពីរ Epoch` (book: "cooked" is the epoch-2 answer).
- **l09** (first ≤ 8 s): book **Figure 7.17** excerpt with focus box "Epoch 1 → 2 · gap", then the existing drawn gap chart.
- **l10** recap row: `Train loss 3.83 → about 0.30 (2 epochs)` (book step 230 = 0.300).

## Narration fixed (user approved 2026-11-23)

`narration-script.json` now has the book-checked text for **l06** (2.64), **l07** (after two epochs) and **l10** (0.30 after epoch 2); see the `bookFix` field. The old version is archived in `khmer-stats-video/_archive/2026-11-23-lesson-7-6-narration-before-book-fix/`.

**Codex, before voicing 7.6:** the held job `696cbff83b02…` still has the OLD text. Mark it superseded and submit the new script (same procedure as the 7.3 / 7.4 replacements), keep the new job held, and release it only after 7.5 passes delivery. `Video.tsx` already matches the new text.

## For production (Codex)

- `timeline.json` is a **silent draft** (vp.py draft, 4545 frames). `assemble` replaces it with measured timing; the image windows are computed from item durations, so they follow automatically. Re-check stills `l01+300, l05+420, l09+120`.
- Sound: add `shutter` at the Figure 7.16 start (l01, `max(105, dur−240)`), at each l05 photo tile, and `swipe` at Figure 7.17 (l09+4), in `sfx-cues.json` / the delivery helper.
- DELIVERY.md Media credits: list both photos with licence, and both figures as "short cited excerpt (copyrighted book)" for the user to check before public posting.
