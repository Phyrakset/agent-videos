# Hypothesis Testing និង P-Value — sources and accuracy notes

Checked 2026-11-02 (pages opened and read for the specific claims below).

- **OpenStax, Introductory Statistics 2e, §9.1 Null and Alternative Hypotheses** — H0 is a statement of no difference/no effect; Ha contradicts H0 and is what we conclude when we reject H0; "do not reject H0" when sample information is insufficient. https://openstax.org/books/introductory-statistics-2e/pages/9-1-null-and-alternative-hypotheses — used in s03, s07, s09.
- **OpenStax §9.2 Outcomes and the Type I and Type II Errors** — Type I: reject H0 when H0 is true; Type II: do not reject H0 when H0 is false; α = P(Type I error), β = P(Type II error). https://openstax.org/books/introductory-statistics-2e/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors — used in s10, s11.
- **OpenStax §9.4 Rare Events, the Sample, and the Decision and Conclusion** — p-value: probability that, if H0 is true, another random sample gives results as extreme or more extreme than observed; preset α (significance level); "If α > p-value, reject H0. If α ≤ p-value, do not reject H0"; not rejecting H0 does not mean H0 is true. https://openstax.org/books/introductory-statistics-2e/pages/9-4-rare-events-the-sample-decision-and-conclusion — used in s05, s06, s07, s09.
- **OpenStax §9.5** — worked conclusions phrased as "sufficient evidence" / "not sufficient evidence". https://openstax.org/books/introductory-statistics-2e/pages/9-5-additional-information-and-full-hypothesis-test-examples — used in s08, s09.
- **American Statistical Association, Statement on Statistical Significance and P-Values (2016)** — p-values indicate incompatibility of data with a specified model; they do NOT measure the probability that the hypothesis is true or that the data were produced by random chance alone; decisions should not rest only on crossing a threshold; a p-value does not measure the size or importance of an effect. https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf — used in s06, s08, s12.
- **SciPy `binomtest`** (two-sided exact binomial test) used only as an independent cross-check of the hand calculation. https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.binomtest.html

## Corrections carried forward from the English draft

1. Draft: "P-Value — the probability of getting your result by pure chance." → Narration: the probability, *assuming H0 is true*, of a result at least as extreme as the one observed. The narration explicitly says it is not the chance the result is pure luck and not the probability that H0 is true (ASA principle 2).
2. Draft: "If P < 0.05, reject H0 — the effect is real!" → Narration: reject H0; the result is statistically significant evidence against "no effect", but not absolute proof and not a measure of effect size/importance (ASA principles 3 and 5).
3. Type I / Type II definitions kept as written (they are correct) and illustrated with the same drug example; α = 0.05 is the nominal Type I error bound under H0 and the test assumptions; the actual rate for this exact discrete test is lower.

## Example (illustrative, not a real study)

20 patients each try the new headache drug and a placebo on different days and report which helped more (crossover/sign-test design; one preference per patient, no ties). H0: P(better on drug) = 0.5. Two-sided exact binomial test, α = 0.05 fixed before looking at data. See calculations.json:
- 15 of 20 → p = 2 × 21,700 / 1,048,576 = 5425/131072 = 0.04139 ≈ 0.041 → reject H0.
- 13 of 20 → p = 34495/131072 = 0.26318 ≈ 0.26 → do not reject H0.
- Quiz: 0.03 < 0.05 (significant); 0.3 > 0.05 (not significant).

User-provided metadata: chapter "Basics of Statistics", timestamp 1:52, ~5 min section. That source video was not supplied, so it was not accessed or quoted.

## Local completion audit

The ASA statement, SciPy binomtest documentation and OpenStax §9.2 were re-opened for this completion. Exact probabilities independently recomputed with Python math.comb: 15/20 gives 0.04138946533203125; 13/20 gives 0.26317596435546875. For this discrete nonrandomized test at nominal alpha .05, the null rejection probability is .04138946533203125, below .05, not exactly .05. Narration/visuals now state the Type I error bound. H0/H1 are explicitly statements about the modeled preference probability; the illustrative drug example is not evidence of clinical efficacy. Independent responses, no ties and an unbiased comparison are stated assumptions.
