# Knowledge, numerical correctness and teaching alignment

## Evidence before narration

Research the video's actual topic before drafting factual claims. Prefer original research/papers and official university, statistical agency, scientific organization, government, textbook publisher or product documentation relevant to the claim. Use primary documentation for technical topics. Browse to verify current, uncertain, niche or high-stakes information. Do not rely on an AI-generated paragraph, search snippet, unverified blog or the user's supplied script as the sole evidence.

Read the cited material and confirm that it supports the precise claim and its scope. A website's reputation does not make every inference true. Check dates, definitions, assumptions, denominators and limitations. Distinguish fact, interpretation, estimate, example and promotional claim. Retain uncertainty rather than adding false certainty. Medical/legal/financial claims require current appropriate authoritative verification; an illustrative educational example is not personalized advice.

For every new video, save a concise `sources.json` or `sources.md` beside its source. Record title, publisher/author, direct URL or exact local reference, publication/access date when relevant, and the narration/slide claims supported. Save original factual notes, not unauthorized full copies of copyrighted resources. Include a readable source list with delivery notes; on-screen attribution may be brief when needed for readability. Never invent a citation or claim a source was read when it was not.

If a material claim is wrong, correct it before synthesis. When the user requires an exact script, surface the needed correction and resolve that requirement instead of silently rewriting. Routine optional wording improvements can follow the user's stated editing scope.

## Arithmetic and charts

Independently calculate all displayed/spoken numerical results using Python or another deterministic calculation tool. Check addition, subtraction, multiplication, division, operation order, units, denominators and percentages. Use Decimal or rational arithmetic when exact decimal/financial arithmetic matters; handle division by zero, rounding and recurring decimals explicitly. Do not round intermediate values unless justified. Show enough working for a learner to follow.

Save `calculations.json` or a short checked calculation script with inputs, formula/expression, exact/computed value, displayed rounding, units, relevant source and scene/segment ID. For example: `40 + 35 + 25 = 100 people`; `40 / 100 * 100 = 40%`. Recompute any result when inputs change. A unit test that merely repeats an incorrect expected answer is not independent verification.

For charts, verify plotted values against the dataset, sensible axes/scales, units, totals and legends. Label fabricated data as illustrative. Do not present a sample proportion as a population fact; show assumptions and uncertainty when making inferences. Do not equate association with causation or an anomaly flag with proven fraud. Explain a method only within its actual assumptions.

## Four-way alignment

For each calculation or factual visual, compare:
1. narration script and actually generated speech;
2. displayed equation/value and chart data;
3. subtitle wording and timing;
4. presenter pose, pointing target and the moment the relevant content is revealed.

English and Khmer digits may differ visually, but must represent the same number. Keep signs (+, −, ×, ÷), percent symbols and decimal places readable. Reveal operation steps in the same order as speech. Use measured phrase boundaries; use word alignment only if actually verified. Re-render affected previews after a correction. Do not change speech speed to repair a visual timing error.

Final QA must record actual checks and their scope. Do not mark every new phrase pronunciation-reviewed merely because the user approved an earlier sample. Reuse the approved voice profile, inspect new speech as needed, and keep a manual phrase replacement path available.
