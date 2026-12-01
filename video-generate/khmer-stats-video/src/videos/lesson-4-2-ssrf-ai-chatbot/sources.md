# [AI Voice and Smart Slides] Lesson 4.2 · SSRF in an AI Slide Chatbot · sources

| Fact | Source |
|---|---|
| "context flattening": untrusted external content placed alongside user instructions and system prompts in the same context window | https://arxiv.org/html/2602.22450 §2.2 (se-flattening-crop.png) — Silent Egress, Lan, Kaul, Jones, Westrum (eBay), CC BY 4.0 |
| Silent egress formalised as "a confused deputy and LLM-mediated SSRF vulnerability" | same, §1 contributions (se-mediated-crop.png) |
| Table 3: 480 runs, egress events 423 (88.1 %), silent attack rate 95.0 %; 16 configurations × 30 trials; qwen2.5:7b via Ollama | same (se-table3.png); calculations.json |
| "Our experiments also focus on a single model (qwen2.5:7b) and HTTP-based egress" | same (se-single-crop.png) |
| LLM apps "commonly vulnerable to data exfiltration via rendering images from untrusted domains" (data appended to the image URL); vendors in the list were "discovered and reported to vendors" (Bing Chat, ChatGPT, Claude, Azure AI, Bard, Vertex AI, NotebookLM, AI Studio, Colab, Discord, GitHub Copilot Chat) | https://arxiv.org/pdf/2412.06090 p. 2 §III.B (tnai-images.png) — Trust No AI, Rehberger, CC BY 4.0 |
| Elements that make a renderer fetch a URL: img, iframe, link, CSS url, svg … | Intigriti 2025 + Black Hills 2024 guides (research.md rows 33–34); names only |

Ours (labelled): "LLM output is untrusted input" rule; poisoned-article example (illustrative); pipeline risk points.
Not said: that every listed vendor issue is fixed (not checked per vendor); real-world frequency; rates for GPT/Claude/Gemini.

## Media credits
Paper excerpts from arXiv 2602.22450 (Silent Egress, CC BY 4.0) and arXiv 2412.06090 (Trust No AI, CC BY 4.0), with source credits on screen.
