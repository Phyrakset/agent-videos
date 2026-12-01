Lesson 7.5 uses a graphite-and-lime "model garage" look (hex motif), distinct from 7.4's copper conveyor.

1. Title.
2. Reuse: four pipeline chips (download_and_load_gpt2 → GPTModel(BASE_CONFIG) → load_weights_into_gpt → model.eval()) light up in turn, tagged "from 5.5 / 6.4".
3. Quiz: why switch from 124M to 355M? (book reason vs a plausible distractor).
4. Answer: two size bars 124M vs 355M grow; the 355M bar gets the "chosen" badge.
5. Config: side-by-side table; shared rows (vocab 50,257, context 1,024) dim, changed rows (emb 768→1,024, layers 12→24, heads 12→16) glow.
6. Test: the val_data[0] prompt and generate settings max_new_tokens=35, eos_id=50256.
7. Isolate: a generated-text bar; the input-length prefix slides away, "### Response:" is struck, and .strip() trims.
8. Result: the notebook's response text with echoes highlighted.
9. Recap → 7.6.


Production additions2026-11-22: five-second download-budget reading card after model-size explanation; approximately1.42GB storage distinguished from training RAM, dropout0/QKVbiasTrue. Three real notebook source inserts during the last four seconds of config, generation and result scenes. Graphite/lime and hex background contrast7.4 copper rails; model-size bars, config diff and text slicing are the central teaching visuals.

Sound: tech music bed ducked under all speech; loading/config/recap row pops, growing-bar whooshes, quiz ticks/click, prefix-removal swipe, cleanup key, source-entry shutters. prepare-lesson75-delivery.py derives exact cues and 14 three-frame effect checks from measured narration. No forced speech speed. Final posting cut at l06 preserves configuration as Part1 and the complete baseline test as Part2.
