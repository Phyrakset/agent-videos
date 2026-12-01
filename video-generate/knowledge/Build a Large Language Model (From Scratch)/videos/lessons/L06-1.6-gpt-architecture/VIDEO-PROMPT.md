# Lesson 1.6 — Inside GPT: The Decoder-Only Loop

Section 1.6, print pp. 12–14 / PDF pp. 34–36 per local reference notes. The layout is an ivory and ink model workbench with red index markings and a moving output tape. Lesson 1.5 used a teal archive and quantitative bars. Here the signature interaction appends a generated token and loops the longer tape through the decoder. Timing follows measured Khmer narration.

| Focus | English master | On-screen text | Effect |
|---|---|---|---|
| Name and history | What is inside GPT? The name means Generative Pretrained Transformer. The first GPT work appeared in 2018. GPT-3 scaled up the approach in 2020, and the first ChatGPT used fine-tuning and human feedback on a model in the GPT-3.5 series. | 2018 · GPT → 2020 · GPT-3 → ChatGPT · GPT-3.5 | Studio Reveal and stepped chronology |
| Training target | GPT learns to predict the next Token. In the example “We drink water,” the input “We drink” already has a target in the original text: “water.” This is Self-Supervised Learning. | We drink → water · Self-Supervised Learning | Frame Escape lifts water from the sample |
| Decoder-Only | The original translation Transformer has an Encoder and a Decoder. GPT uses a Decoder-Only architecture. A position uses tokens that are already available on its left to predict what comes next. | Original: Encoder + Decoder / GPT: Decoder-Only | Zoom Portal into the decoder strip |
| Generation loop | During generation, GPT appends its chosen token and feeds the longer sequence back into the model. For example, “We drink” becomes “We drink water,” then “We drink water daily.” This is Autoregressive Generation. | Predict → Append → Predict Again | Snap Zoom on each new token, animated return path |
| Model scale | The original Transformer stacks six Encoder layers and six Decoder layers. The largest GPT-3 model has 96 layers and 175 billion Parameters. Layers count parts of the architecture. Parameters count the adjustable values inside the model. | 6 Encoder + 6 Decoder layers / GPT-3 175B · 96 layers | Layer-stack build and separate spec counters |
| From completion to other tasks | GPT-style models can also correct spelling, classify text, or translate. The book calls translation an example of Emergent Behavior, because the model was pretrained to predict the next token. Quick check: after GPT generates a token, what does it use to make the next prediction? | Emergent Behavior · Quick Check → input + generated token | Checklist holds and reveals the longer input |

Three moves: show how GPT learns from text, show how a Decoder-Only model feeds its own output back, then distinguish architecture scale and downstream behavior. The sentence, output tape and token boundaries are illustrative.
