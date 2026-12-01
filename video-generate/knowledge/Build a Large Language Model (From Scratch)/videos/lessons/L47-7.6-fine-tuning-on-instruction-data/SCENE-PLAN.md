Lesson 7.6 uses a deep indigo "training observatory" look (waves motif) with coral and sky accents, distinct from 7.5's graphite garage.

1. Title.
2. Reuse: two function cards from chapter 5 slide in (calc_loss_loader, train_model_simple) with "target = next token" tag.
3. Initial: two gauges at 3.83 (train) and 3.76 (validation), 5 batches.
4. Setup: chips AdamW · lr 0.00005 · weight_decay 0.1 · 2 epochs · eval every 5 steps.
5. Cost: runtime bars from the notebook table for gpt2-medium (CPU M3 15.78 min, GPU M3 10.77, L4 1.83, A100 0.86).
6. Log: the real epoch-1 log points (steps 0–115, every 5 steps) draw as two curves; endpoints labelled 2.637/2.626 and 0.519/0.665.
7. Response: the passive-voice answer appears in a mint bubble, the echo from 7.5 shown faded.
8. Quiz: what happens around epoch 1? → slight overfitting.
9. Answer: the gap between curves after the steep start is shaded (concept illustration; the full two-epoch curve is a notebook figure, not reproduced numerically).
10. Recap → 7.7.


Production: reuse Claude’s four source images and corrected scenes. Sound cues: title whoosh; roadmap shutter; function swipes; gauge whoosh; setting and runtime pops; two photo shutters; curve swipe and endpoint notification; response chime; quiz ticks/click; book figure swipe; gap transition swipe; recap pops. Tech bed ducked under speech. prepare-lesson76-delivery.py sets all cues from measured narration and checks13effects/39frames. Split at l06: setup/runtime first, then complete log/response/overfitting explanation.
