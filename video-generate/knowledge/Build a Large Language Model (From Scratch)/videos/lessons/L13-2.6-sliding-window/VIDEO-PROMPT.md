# Lesson 2.6 — How a Sliding Window Makes Training Examples

Full §2.6, print pp. 35–40 / PDF pp. 57–62 per tracker. Use a slate-and-gold railway strip with physical window brackets. The preceding blue tile puzzle showed pair merging. This video uses a window that moves without changing its width. Give viewers time to compare input and target positions. Measure runtime from Khmer narration.

| Focus | English master | Visual | Effect |
|---|---|---|---|
| Hook | How do we turn one long Token sequence into examples for next-token training? Slide a fixed-size window across the sequence. | Token IDs → Sliding Window | Studio Reveal · railway-style strip with a movable frame |
| Input and Target | With Context Length four, our first Input is eleven, twelve, thirteen, fourteen. Its Target is twelve, thirteen, fourteen, fifteen. Each target is the next token at its position. | Input 11, 12, 13, 14 / Target 12, 13, 14, 15 | Frame Escape moves the target bracket one slot to the right |
| Stride | Stride tells us how far to move before making the next example. With Stride two, the next Input is thirteen, fourteen, fifteen, sixteen. It shares two IDs with the first Input. With Stride four, the Input windows do not overlap. | Stride 2 → shared 13,14 / Stride 4 → no shared Input IDs | Zoom Portal switches the stride selector and highlights overlap |
| Data Loader | A Dataset holds Input and Target pairs. A Data Loader groups pairs into a Batch. If we group two pairs of length four, both the Input and Target Tensors have shape two by four. | 2 pairs × 4 IDs → Input and Target shapes (2, 4) | Checklist Pop stacks two aligned pairs |
| Training choices | Batch Size affects memory and how noisy updates can be. Small batches can use less memory but give noisier estimates. Shuffle changes example order. Dropping the final incomplete batch keeps batch shapes uniform when needed. | Batch Size · Shuffle · Drop Last | Show batches reordering and the incomplete group moving aside |
| Quick check | Quick check. If the input starts with eleven and ends with fourteen, what is the last Target? | Last Target → 15 | Checklist holds, then reveals the next token |
