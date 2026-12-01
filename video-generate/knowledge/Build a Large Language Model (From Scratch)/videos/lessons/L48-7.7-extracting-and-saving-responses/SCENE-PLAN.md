Lesson 7.7 uses a warm cream-on-teal "exam desk" look (paper motif with paperInk off), distinct from 7.6's indigo observatory.

1. Title.
2. Generate: three test prompts feed a model box; settings max_new_tokens=256, eos_id=50256.
3. Samples: answer-pair cards for test 1 (simile) and test 3 (Jane Austen): dataset answer vs model answer, green ticks.
4. Quiz: is "cumulus cloud" correct or only close?
5. Answer: card for test 2 with a partial-credit meter (close, not exact); note cumulus can develop into cumulonimbus; contrast with chapter 6's right/wrong accuracy.
6. Approaches: three method cards (MMLU benchmark · human preference / Chatbot Arena · LLM-judged / AlpacaEval); then the third card is focused with "our approach, own test set".
7. Save: JSON entry gains a new key `model_response` (typed in), 110/110 progress bar.
8. Model: a file chip `gpt2-medium355M-sft.pth` drops into a folder via torch.save(model.state_dict()).
9. Recap → 7.8.
