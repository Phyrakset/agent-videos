# Lesson 5.1 production checkpoint

The dedicated entry is `src/index-lesson-5-1-evaluating-generative-text-models.ts`. The composition ID is `Lesson51EvaluatingGenerativeTextModels`. Lesson 4.7 remains a separate edition.

Local VoxCPM2 job `771d56a9b555218e31b96e9d01f97bd926fc53e3d02150a836bf89c8d6dfb8cf` owns the 16-phrase script. Check the job status before submitting or retrying. Claude tasks `f6f3ce85fc4a427c9b8ba63b911f335c` and `ef559014005d46ebb5ea72a6ee61a03e` and Antigravity review `eff6c8a18b944d42a4d808e32ab4908c` were queued when Codex prepared the local draft. Reuse incoming review findings and reconcile them against this draft.

The temporary timeline and silent WAV support visual checks. Once the worker returns all 16 phrases, save its returned phrase array as a JSON receipt. From the video project root, run `python -X utf8 src/videos/lesson-5-1-evaluating-generative-text-models/assemble.py <receipt.json>` with the project's NumPy-enabled Python. This reads the worker's delivered `-voiced/chunks/` files and verifies hashes, format and sample counts before replacing temporary timing with measured timing.

Inspect stills again with measured timing, then render with a separate PCM mix, mux AAC once, and validate the encoded video and preview using VIDEO-METHOD.md. Confirm source coverage and report open checks before advancing to Lesson 5.2.
