# [AI Voice and Smart Slides] Lesson 3.1 · How an AI Chatbot Makes Slides · sources

| Fact | Source |
|---|---|
| python-pptx creates/reads/updates .pptx; typical use: generate from a database query, analytics output or a JSON payload; runs without PowerPoint installed | https://python-pptx.readthedocs.io/en/latest/ (pptx-intro.png) |
| Feature Support: slides, placeholders, images, text boxes, tables, auto shapes, column/bar/line/pie charts | same (pptx-features.png) |
| Hello World example | https://python-pptx.readthedocs.io/en/latest/user/quickstart.html (pptx-hello.png) |
| python-pptx does not render slides to images | python-pptx docs (opened 2026-11-23, research.md) |
| Pipeline chat → LLM → JSON → python-pptx → renderer → images; template-driven; validation; SSRF risk points | key note §3.1, §3.4, §4.1 (DESIGN = our recommendation, labelled) |

The JSON slide and the slide drawing are our example (labelled on screen).

## Media credits
Crops of the python-pptx documentation (python-pptx.readthedocs.io), source-only credit.
