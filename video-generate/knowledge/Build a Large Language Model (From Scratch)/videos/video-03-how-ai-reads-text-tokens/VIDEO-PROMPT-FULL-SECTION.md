# Lesson 2.2 — Tokenizing Text: Where Does the Comma Go?

Full §2.2, print pp. 21–23 / PDF pp. 43–45 per tracker. Expand planned Video 03. The amber-and-black typesetting press replaces the lavender scatterplot studio. Follow one sample through progressively more precise rules, then toggle whitespace handling. Final timing follows measured Khmer narration.

| Focus | English master | On-screen text | Effect |
|---|---|---|---|
| Raw text to Tokens | Where does the comma go when an LLM reads a sentence? Tokenization breaks raw text into pieces. In this simple Tokenizer, words and punctuation can become separate Tokens. Later, those Tokens will become IDs and Embeddings. | Raw Text → Tokens → Token IDs → Embeddings | Studio Reveal at an amber-and-black typesetting press |
| A first split | The book uses Edith Wharton’s public-domain story The Verdict as its training-text sample. To see the rule clearly, start with “Hello, Dara.” A split at the space leaves the comma attached to Hello and the period attached to Dara. | Hello, Dara. → [Hello,] [Dara.] | Paper Cutout lifts the two pieces from the line |
| Punctuation | Now refine the rule. Separate the comma and period. The book uses a Regular Expression to handle punctuation such as question marks, quotes, and a double dash. Our example now reads Hello, comma, Dara, period as separate pieces. | [Hello] [,] [Dara] [.] · ? · “ ” · -- | Frame Escape moves punctuation into separate slots |
| Capitalization | The book preserves Capitalization. Uppercase letters can mark names or the beginning of a sentence. If we lowercase everything, the Tokenizer loses that visible distinction. | Dara ≠ dara · Capitalization | Snap Zoom highlights the capital D |
| Whitespace | The simple example drops Whitespace Tokens. This shortens the sequence. When spacing matters, such as indentation in Python, a Tokenizer can keep that information. Later in the chapter, the book switches to a Tokenizer that can preserve spaces. | Keep spaces / Drop spaces · Whitespace policy | Simulated toggle shows the space marker disappear and return |
| Quick check | Quick check. When our simple Tokenizer handles punctuation, does the comma stay attached to Hello, or become its own Token? | [Hello,] or [Hello] [,]? → separate | Checklist reveals the separate comma after a think pause |

Show a schematic with no code. The classroom text is invented and labeled. Teach text splitting, preserving capitalization, and deciding when to keep whitespace. ID mapping and subword tokenization are later lessons.
