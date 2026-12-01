Lesson 7.4 uses a copper-and-terracotta "conveyor" look (rails motif), distinct from 7.3's navy batch workbench.

1. Title.
2. Device: batches ride a conveyor from the data loader into a GPU chip; a "background" label shows the move happens inside collate, not in the training loop.
3. Partial: the `partial(custom_collate_fn, device=device, allowed_max_length=1024)` line; the pre-filled arguments glow and slide into a new function tag `customized_collate_fn`.
4. Loaders: three cards (train / val / test) with batch_size 8, shuffle, drop_last values.
5. Quiz: 935 examples, batch size 8, drop_last → 116 or 117 batches? (calculated).
6. Answer: 117 slots; the 117th slot with only 7 examples fades out with an ✗; equation 8 × 116 = 928, 935 − 928 = 7.
7. Shapes: real notebook shapes 8×61, 8×76, 8×73, 8×68, 8×65, 8×72, 8×80, 8×67 as bars of varying length.
8. Check: tail of inputs[0] vs targets[0] from the notebook output.
9. Recap → Lesson 7.5.

## Local production clarification, 2026-11-22
Warm copper/rail motif contrasts with 7.3 navy token-grid design. Device conveyor is a conceptual transfer diagram, not a performance promise. num_workers=0 is explicitly main-process loading; CUDA/CPU/MPS choices explained in added l10 phrase. The author partial-function screenshot gets a5-second source hold before recap. Sound cues and measured effects are rebuilt after voice completion.

## Three-source-image revision
Updated standing standard requires three real source images. Preserve the first export; revised version shows notebook settings during the final4seconds ofl04 and actual shape output during final4seconds ofl07, alongside the existing partial source card. No narration or frame-count changes. Both entries get shutter cues and start/peak/settled reviews. Source-only on-screen credits; capture dates remain in provenance.
