# Khmer Statistics & Data Science Explainer (Remotion)

A 1080 × 1920, 30 fps vertical explainer video (~44 s) in Khmer with highlighted English technical terms.

## Quick start

```bash
npm install
npm run studio          # Remotion Studio preview (http://localhost:3000)
npm run render          # → out/stats-explainer-kh.mp4
npm run render:guides   # same video with a scene/timing overlay for retiming
npm run check:script    # verifies the captions reproduce the script exactly
```

Requires Node 18+. On first render Remotion downloads its headless Chrome automatically.

## Project layout

```
src/
  config/timeline.ts   ← THE timeline: script, caption timings, scene↔segment map, audio
  Video.tsx            ← composes background, scenes, header, captions, audio
  Root.tsx             ← compositions (main + timing-guides variant)
  fonts.ts             ← loads bundled Noto Sans Khmer + Inter (offline, delayRender)
  theme.ts             ← colors, fonts, safe areas
  components/          ← Captions, TapCursor (touch/drag/tap + SFX), Shell, Header, Icons, Background
  scenes/              ← IntroHost, Descriptive, Inferential, Regression, Clustering, Audience, Series, Outro
public/
  images/my-profile.jpg   ← your supplied image (used unmodified)
  fonts/                  ← Khmer + Latin woff2
  audio/music-bed.mp3     ← procedurally generated ambient pad (royalty-free)
  audio/tap.wav           ← generated tap click
  audio/narration.mp3     ← put your Khmer voice-over here (not included)
scripts/check-script.mjs
```

## Storyboard (narration ↔ scene)

| Time (s) | Segment | Narration | Scene / animation |
|---|---|---|---|
| 0.0–4.2 | s1 | វគ្គសិក្សាពេញមួយនេះ នឹងពន្យល់គ្រប់ចំណុចទាំងអស់៖ | **Intro**: portrait, Ken Burns zoom/pan + parallax glow; 4 topic chips pop in |
| 4.2–8.0 | s2 | ចាប់តាំងពីស្ថិតិពិពណ៌នា(Descriptive Stats) | **Descriptive**: bar chart grows, tap the tallest bar → value; histogram builds; mean/median lines; tap Mean |
| 8.0–11.8 | s3 | និង ស្តិតិអនុមាណ(Inferential Statistics) | **Inferential**: population dots, finger drags a lasso to draw a sample, p̂ computed, sampling curve + 95% CI; tap CI |
| 11.8–15.4 | s4 | រហូតដល់កម្រិតខ្ពស់ដូចជា Regression | **Regression**: scatter points, least-squares line draws, ŷ & R²; tap a point → residual, all residuals |
| 15.4–18.6 | s5 | និង Clustering។ | **Clustering**: real k-means (k=3) iterations, centroids move, points recolor into groups; tap a cluster |
| 18.6–29.2 | s6–s7b | មិនថាអ្នកជាសិស្ស … (Data Science) នោះទេ... | **Audience**: 4 persona cards tapped in sync; merge into a Data Science hub with the 4 topics orbiting |
| 29.2–38.8 | s8a–s9 | វីដេអូភាគបន្តបន្ទាប់ … ងាយយល់បំផុត។ | **Series**: episode playlist (drag-scroll) → "hard theory" card (real formulas) → tap → simple-knowledge card with ងាយៗ / ខ្លីខ្លឹម / ងាយយល់បំផុត |
| 38.8–44.2 | s10 | តោះ! ចាប់ផ្តើមស្វែងយល់ទាំងអស់គ្នា! | **Outro**: portrait, tap "តោះ! ចាប់ផ្តើម" CTA, burst + topic icons |

## Adding your voice-over

1. Save the recording as `public/audio/narration.mp3`.
2. In `src/config/timeline.ts` set `AUDIO.narration.enabled = true` (music ducks automatically).
3. Play it in Studio using the **StatsExplainerKH-TimingGuides** composition, and edit each segment's `start`/`end` seconds to match. Scenes, taps and captions retime themselves, since they're all keyed to segment starts.
4. `npm run check:script`, then `npm run render`.

## Accuracy notes

- Chart values are **illustrative sample data** (labelled on screen) from a seeded generator, so renders are identical every time. All statistics shown (mean, median, SD, p̂, 95% CI, regression coefficients, R², k-means clusters) are **computed** from that data, not typed in.
- The supplied photo is never filtered or regenerated: only transforms (scale/translate) are applied.
- The captions reproduce the original script character-for-character (`npm run check:script`). Lines are broken manually at phrase boundaries, so Khmer never wraps mid-word.

## Customising

- Colors and safe areas: `src/theme.ts`
- Add an image to a scene: put it in `public/images/` and set `image:` on that scene in `SCENES`.
- Turn off the music or tap SFX: `AUDIO.music.enabled` / `AUDIO.tapSfx.enabled`.
