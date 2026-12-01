# Lesson 7.7 source checks

Primary source: [Raschka, ch07.ipynb §7.7](https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/ch07.ipynb); book §7.7, pp. 233–237 (PDF 255–259). Print PDF not independently reread in this session.

- First three test entries generated with `max_new_tokens=256`, `eos_id=50256`, seed 123; response isolated as in §7.5.
- Notebook outputs:
  1. "Rewrite the sentence using a simile." / input "The car is very fast." — correct: "The car is as fast as lightning." — model: "The car is as fast as a bullet."
  2. "What type of cloud is typically associated with thunderstorms?" — correct: "… cumulonimbus." — model: "The type of cloud associated with thunderstorms is a cumulus cloud."
  3. "Name the author of 'Pride and Prejudice'." — correct: "Jane Austen." — model: "The author of 'Pride and Prejudice' is Jane Austen."
- Notebook commentary: answers 1 and 3 are clearly correct; answer 2 is close (cumulus clouds can develop into cumulonimbus clouds); evaluation is not as straightforward as chapter 6's classification accuracy.
- Evaluation approaches listed: short-answer / multiple-choice benchmarks such as MMLU; human preference comparison such as LMSYS Chatbot Arena; automated conversational benchmarks where another LLM (e.g. GPT-4) evaluates responses, such as AlpacaEval. The next section uses an AlpacaEval-like approach on the chapter's own test set.
- All 110 test entries get a `model_response` key; saved as `instruction-data-with-response.json` (`json.dump(..., indent=4)`). Notebook's run took 01:08 for 110 entries (not narrated).
- Model saved with `torch.save(model.state_dict(), "gpt2-medium355M-sft.pth")`.

## Book re-read by Claude (2026-11-23, PDF 255–260 = book pp. 233–238)

- Confirmed against the print: Figure 7.18 (stage 3, steps 7–8 highlighted, p. 234); first three test entries with `max_new_tokens=256`, `eos_id=50256`, seed 123 (p. 234); the three dataset/model answer pairs exactly as narrated (pp. 235–236); "first and last clearly correct, second close but not entirely accurate … cumulus clouds can develop into cumulonimbus" (p. 236); the three evaluation approaches MMLU (arXiv 2009.03300), LMSYS Chatbot Arena, AlpacaEval with a GPT-4 judge (p. 236); AlpacaEval-like scoring on our own test set (p. 237); Listing 7.9 adds `model_response` to all 110 test entries and saves `instruction-data-with-response.json` (p. 237); about 1 minute on an A100, 6 minutes on an M3 MacBook Air (p. 238); model saved as `gpt2-medium355M-sft.pth` (p. 238).
- No narration change needed.
- Real images (image-plan.json, image_review PASS, 5 real): Figure 7.18 excerpt (l01, ≤ 8 s); cumulus photo (Glg, CC BY-SA 2.0 DE) and cumulonimbus photo (Kingshuk Mondal, CC BY 4.0) side by side in l05, replacing the illustrative "partly right" meter; MMLU arXiv abstract and AlpacaEval leaderboard captures in l06–l07 (credits: source URLs only).
- Sound cues still to add at production: `shutter` at Figure 7.18 start (l01, max(105, dur−240)), at each cloud photo (l05+16, l05+42), at the MMLU capture (l06 card 0) and AlpacaEval capture (l06 card 2).
