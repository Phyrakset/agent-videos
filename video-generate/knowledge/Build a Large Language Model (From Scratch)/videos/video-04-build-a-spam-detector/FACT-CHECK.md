# Fact-check: Teaching AI to Catch Spam Messages

Compared every teaching claim in `VIDEO-PROMPT.md` with the PDF text of *Build a Large Language Model (From Scratch) — Sebastian Raschka (Manning, 2024)*.
Method: each claim is matched to the exact text on the cited page (± 1 page) of the PDF, and every number in the narration is checked against those pages.

## Claims vs. book
| # | Claim in the video | Book p. (PDF p.) | Status | Book text found |
|---|---|---|---|---|
| 1 | Example spam: 'You are a winner you have been specially selected to receive $1000 cash or a $2000 award.' | 171 (193) | ✅ Supported | “…t Answer with 'yes' or 'no'. Is the following text ‘spam’? “You are a winner you have been specially selected to receive $1000 cash or a…” |
| 2 | Labels are 'ham' (not spam) and 'spam'; 747 spam messages | 174 (196) | ✅ Supported | “…t spam) far more frequently than “spam”: Label ham     4825 spam     747 Name: count, dtype: int64 For simplicity, and because we pr…” |
| 3 | Balanced dataset: ham 747, spam 747 | 174 (196) | ✅ Supported | “…now have equal amounts of spam and non-spam messages: Label ham     747 spam    747 Name: count, dtype: int64 Next, we convert the “string” cla…” |
| 4 | Output layer replaced with 2 classes; model frozen except last parts | 186 (208) | ✅ Supported | “…rs nontrainable: for param in model.parameters():     param.requires_grad = False Then, we replace the output layer (model.out_head), which o…” |
| 5 | Before fine-tuning test accuracy 48.75% (near random 50%) | 193 (215) | ✅ Supported | “…ut is Training accuracy: 46.25% Validation accuracy: 45.00% Test accuracy: 48.75% As we can see, the prediction accuracies are near a random…” |
| 6 | After fine-tuning test accuracy 95.67% | 200 (222) | ✅ Supported | “…s are Training accuracy: 97.21% Validation accuracy: 97.32% Test accuracy: 95.67% The training and test set performances are almost identical…” |

## Unsupported statements found and fixed
| First draft (not supported) | Fixed version |
|---|---|
| — | No unsupported statements found in the first draft. |

## Marked as illustration (not from the book, allowed only with a label)
- Book's spam example is in English with US dollars; if you localize to a Khmer/riel example, label it as illustrative.

**Result:** 6/6 claims supported · 0 fix(es) applied · numbers in narration all found on cited pages.
