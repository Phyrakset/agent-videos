# Lesson 2.3 — How Tokens Get Their IDs

Print pp. 24–28 / PDF pp. 46–50. This covers Vocabulary construction, Encode, Decode, and the unknown-token limitation. See Video 03, Lesson 2.2, for splitting the raw sentence into Tokens. Design: mint-and-ink library checkout counter, with a reversible scan-and-return interaction. It replaces the amber typesetting press. Measure narration before locking timings. Label the sample Vocabulary illustrative.

| Focus | English master | Visual | Effect |
|---|---|---|---|
| Hook | Tokens are already separated. How does a model get numbers from them? | [Hello] [,] [Dara] [.] → Token IDs | Studio Reveal on a library checkout counter |
| Build Vocabulary | Collect the unique Tokens in the training text, sort them in a fixed order, then assign each one a unique integer. Repeated tokens get the same ID. The result is the Vocabulary. | Comma → 0 · Period → 1 · Dara → 2 · Hello → 3 | Paper Cutout drops duplicates and files sorted cards |
| Encode | Encode looks up each Token in the Vocabulary and keeps the sentence order. For “Hello, Dara.”, the IDs are three, zero, two, one. | Hello , Dara . → [3, 0, 2, 1] | Snap Zoom shows the matching number on each scan |
| Decode | Decode uses the inverse lookup. Start from each ID and recover its Token. Join the tokens and format spacing around punctuation to get readable text. | [3, 0, 2, 1] → Hello, Dara. | Reverse the checkout animation with a shared card |
| Unknown Token | A small Vocabulary has limits. If we try to Encode “Mira,” this Vocabulary has no entry for it. The simple Tokenizer cannot return an ID. The next lesson will show how to handle an Unknown Token. | Mira → no matching ID | Simulated scan pauses on the missing entry |
| Quick check | If the ID is two, which Token should Decode return? | ID 2 → Dara | Checklist reveals the matching card after the pause |
