# Lesson 1.4 — Inside the Transformer

Full section §1.4, starting at print p. 7 / PDF p. 29. Consult the §1.5 heading for the section boundary. A violet-and-lime transit map replaces the preceding industrial training line. Route a sentence through the original Transformer, compare the BERT and GPT routes, then show how prompt examples change the request format. Natural narration sets the runtime.

| Time | English master | Visual | Effect |
|---|---|---|---|
| 0–7 s | How does a Transformer turn one sentence into another? Follow the message through its two original parts. | Lesson 1.4 · Inside the Transformer | Studio Reveal on a violet-and-lime transit map |
| 7–25 s | The original Transformer was introduced in 2017 for Machine Translation. Its Encoder reads the input and turns it into Vectors, groups of numbers that represent words in context. The Decoder uses those Vectors and the output so far to generate the translation step by step. | Input → Encoder → Vectors → Decoder → Translation | Frame Escape sends a packet between the stations |
| 25–42 s | Self-Attention helps each part of a sequence use information from other relevant parts. In “She deposited cash at the bank,” “deposited” and “cash” help clarify what “bank” means, even though the words are apart. | deposited + cash → bank · ឧទាហរណ៍បង្ហាញ | Zoom Portal into the sentence and draw the context links |
| 42–64 s | BERT uses Encoder blocks. During training it predicts hidden words, which helps it learn representations useful for tasks such as Text Classification. GPT uses Decoder blocks. It predicts the next token and can keep going to generate text. | BERT · Masked Word Prediction / GPT · Next-Token Prediction | Split the transit map into Encoder and Decoder routes |
| 64–85 s | GPT-style models can also respond to tasks from examples in the prompt. Ask for a translation with no example and that is Zero-Shot. Show a few translation pairs before the request and that is Few-Shot. Here the examples are part of the Prompt. | Zero-Shot · request / Few-Shot · example pairs + request | Chat Takeover shows two prompts with the same request |
| 85–104 s | Transformer and LLM name different things. Transformer is a design that can also be used in computer vision. Some LLMs use other designs, such as recurrent or convolutional networks. Quick check: in the original translation Transformer, which part produces the output text? | Transformer ≠ LLM · Quick Check → Decoder | Checklist reveals Decoder after a think pause |

Hook: follow the original translation message. Close by revealing Decoder after a think pause. Classroom prompts and context links are illustrations and must be labeled. Keep technical terms in English.
