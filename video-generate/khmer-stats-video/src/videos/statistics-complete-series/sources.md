# What is Statistics? — Descriptive vs Inferential

Sources opened and checked 2026-10-31:

- OpenStax, Introductory Statistics 2e §1.1: collecting/analyzing/interpreting/presenting data; descriptive summaries and inference. https://openstax.org/books/introductory-statistics-2e/pages/1-1-definitions-of-statistics-probability-and-key-terms
- OpenStax §1.2: population/sample, data quality and sampling bias. https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling
- OpenStax §2.5: arithmetic mean, ordered-data median and mode. https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data
- OpenStax §2.7: spread and sample standard deviation. https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data
- NIST/SEMATECH Handbook §7.2.4.1: Wilson score proportion confidence interval. https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm
- ASA, 2016 statement release: p-values concern compatibility with a model, not the probability a hypothesis is true. https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf

Narration follows the user's English draft, translated and expanded into Khmer for clarity. Descriptive statistics summarize observed data (not only samples); the survey summary, rather than the act of collecting responses alone, is descriptive. Inference concerns a defined target population, does not reveal every individual's preference, and requires assumptions plus uncertainty. P-value narration conditions on the null hypothesis; it does not assign a probability to the hypothesis. The 95% Wilson interval is an illustrative interval estimate, not a probability that a fixed parameter lies inside the realized interval. Counts/data are synthetic and labeled. No real medical study result is claimed.

User-provided source metadata: chapter “Basics of Statistics”, timestamp 1:52, source duration 20:04. The chapter/video itself was not supplied, so it was not independently accessed or quoted. The source duration is not used as the short's target duration.

See calculations.json for independent Python statistics/math calculations. Numeric labels are cross-checked against script and diagrams; approximate sample SD is 2.35 and the illustrative 45/100 proportion has Wilson limits 35.6%–54.8%.

Additional complete-lesson claims checked 2026-10-31:
- OpenStax §8.1: repeated-sampling meaning of confidence, not a probability on a fixed parameter in a realized interval. https://openstax.org/books/introductory-statistics-2e/pages/8-1-a-single-population-mean-using-the-normal-distribution
- SciPy official binomtest documentation: exact binomial null model and two-sided test semantics. https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.binomtest.html
- Two-sided p=.50 binomial tails calculated independently with Python math.comb, no statistical package dependency. Tail symmetry only applies to this stated symmetric null example.
- Sample SD uses n-1; population SD uses N. These are two distinct scopes, not interchangeable formulas. Coverage picture is schematic, not simulated data.
