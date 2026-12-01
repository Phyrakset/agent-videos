# Build a Large Language Model (From Scratch) · D.1 · Learning Rate Warmup
Source: printed pp.314–316 / PDF336–338; context on printed313–314. New video, existing approved eight-phrase Khmer script. Audience: Cambodian students aged15–18. Saved transparent presenter, original English technical terms, authorized VoxCPM2 voice. Natural narration controls duration; no speed changes.

Hook: Start small, then climb to the peak. Show the topic-specific title and a ramp visual identity in the first five seconds.
Three teaching steps: explain smaller early updates; calculate the warmup count; draw/apply/record the linear schedule. Closing visual question: What Comes After Warmup? The final recap identifies D.2 Cosine Decay.

English master narration (matches approved Khmer lines):
1. Lesson D.1: Learning Rate Warmup. Appendix D adds three techniques to the Chapter5 training loop. Warmup is the first.
2. Large initial updates can destabilize training for complex models like LLMs. Warmup begins with a very low learning rate and raises it gradually to a user-chosen peak.
3. Reuse the Chapter5 GPT model and data loaders. The example uses initial_lr0.0001, peak_lr0.01 and15epochs.
4. The book describes warmup counts between0.1% and20% of total steps. This example chooses20%.
5. Predict: a loader has9batches per epoch and training lasts15epochs. How many warmup steps are20% of the total?
6. The answer is27. Nine times15 is135 total steps;20% is27, matching the notebook output.
7. Increase LR by a constant increment: peak minus initial, divided by warmup steps. After the warmup interval, hold LR at the peak in this section's demonstration.
8. Remember: start small and climb linearly to the peak to reduce large early updates. Next: Cosine Decay.

Scene map (actual time comes from measured audio):
- l01: topic title / open hand / headline reveal.
- l02: full LR versus warmup comparison / open explanation / selected right panel.
- r01: HF official definition / source-only credit / six-second read; API zero-start explicitly separated from book's0.0001.
- l03,r02: setting chips, reused model/data context / pointing / staggered rows.
- l04,r03: warmup share slider and PyTorch linear scheduling definition / thoughtful and explaining / slider and media reveal.
- l05,h01,h02,l06: predict27 versus30, think3.4seconds, simulated selection1.4seconds, arithmetic reveal / curious, thoughtful, pointing, confirming.
- r04: cited print Fig.D.1 six seconds / thoughtful / printed20-step caption marked leftover; current calculation27.
- l07,r05,r06: computed135-step chart, parameter-group application and index boundary / pointing, explaining, thinking / line draw and staggered rows.
- l08: recap and next-topic question / friendly closing / checklist.

Illustrations: comparison panels, percentage slider, arithmetic cards and local chart are redrawn teaching visuals, not screenshots or measured new training. Sources and exact arithmetic: FACT-CHECK.md and calculations.json. Source figures and docs images retain provenance. Sound cues: visible actions plus ducked bed-calm; timed after synthesis. All effects checked before/peak/settled in encoded output.
