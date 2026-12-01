Lesson A.7: forest-green "gym track" (rails motif).
1. Title. 2. Setup chips: NeuralNetwork(2, 2), SGD lr 0.5, 3 epochs. 3. Steps: five-step loop cycle lights in order.
4. Quiz: why zero_grad()? 5. Answer: two gradient bars stack when not reset (illustrative), then reset to zero.
6. Modes: switch model.train() ↔ model.eval(). 7. Log: notebook losses 0.75 → 0.65 → 0.44 → 0.13 → 0.03 → 0.00 as bars; predictions [0,0,0,1,1] ✓.
8. Accuracy: train 1.0, test 1.0. 9. Recap → A.8.

## Production review — Codex, 2026-11-23
Compared with A.6: forest-green training track, five-step loop, gradient reset and measured loss log replace the sorting-desk scatter and trays. Catalog treatments: title reveal, staggered step pops, frame/media reveals, simulated selection with snap zoom, countdown, focus/gradient-bar animation, comparison reveal, count-up accuracy, checklist. Exact cue frames are in effect-checks.json and sfx-cues.json. Reviewed all scenes and document windows at measured timing. Fixed the gradient-reset bar to shrink to zero and kept its cleared state visible for about two seconds before the Tensor.grad panel. Added a reset-start swipe cue. TypeScript check passed using build/typecheck-lesson-10-7.json. Nine measured phrases have no fast-phrase flags; human listening pending.
