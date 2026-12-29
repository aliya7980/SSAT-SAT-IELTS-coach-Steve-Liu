# Class Prep explanation-quality pilot

**Update, December 29:** The user approved bank-wide expansion. See [the active rollout ledger](QUALITY-ROLLOUT.md) and `quality-coverage.json` for current completed/pending work. The five-example account below records the original pilot.

This change implements five complete examples for review. It does not roll out the new framework to the other 726 questions, change any original question wording or answer key, or commit/push/deploy the site.

## Open the results

In VS Code, open `pages/SAT/class-prep/quality-pilot.html` with Live Server. Use the existing Teacher Dashboard code flow if prompted, select Class Prep, and choose **Review all five examples together**. The same five explanations appear in their regular sets, and each review example links back to its normal Class Prep card for personal notes.

| Example | Location | Reasoning operation | Independent answer / supplied key |
|---|---|---|---|
| Jupiter heat oval | August 2026, M1 Q13 | Derive a directional prediction and distinguish direct evidence from a proxy | D / D |
| Fossil ages | March 2026 Suite 1, M2 Q10 | Map ratios to age bounds; test interval membership and relative order separately | D / D |
| Drone photography | March 2026 Suite 2, M2 Q17 | Identify the main finite verb and attach a participial modifier | C / C |
| Comic-strip purpose | March 2026 Suite 2, M1 Q24 | Separate a shared observation from the assumption the author corrects | D / D |
| Vernacular art | March 2026 Suite 3, M1 Q2 | Attribute positions to authors and identify the precise point being qualified | B / B |

No discrepancy was found in these five. If a supplied key later differs from the independent solution or reviewed key, the renderer displays a review warning and retains the independent analysis. It does not silently rewrite the explanation or change grading.

## Findings in the existing implementation

- `prep.js` classifies most questions using broad stem/skill matches. This is useful navigation but insufficient as a precise reasoning diagnosis.
- Its `readingCue` function selects a sentence by shared words with the keyed answer. Shared vocabulary is not a reliable test of evidence, sentence function or causal support. The five pilot walkthroughs do not use that cue to construct their explanations.
- The repeated “Spot the pattern / Read and discuss / Verify the choice” map is general advice rather than a model of the actual question's reasoning.
- Worked notes used two strings: a short correct-answer explanation and a trim. They could not represent sentence roles, predictions, each distractor, teacher misconceptions or competing interpretations.
- Older sets still have incomplete authored-note coverage: the existing bank had 440 worked notes for 731 questions. A populated fallback card should not be treated as a fully authored explanation.
- The page displayed keyed choices immediately, discouraging prediction before looking at options. Pilot source choices now have a separate reveal control; the teaching column is intentionally available to the teacher.
- Related practice previously selected the first two questions with the same broad category. Each pilot now links to a specific question with an explanation of the operation to transfer or contrast.
- Several nested notices and repeated map blocks competed visually. Pilot details use plain heading hierarchy and disclosure sections, with a small trim, one reasoning visual, and a restrained answer emphasis.

Existing fallback content remains for nonpilot questions pending review; it has not been relabeled as upgraded material.

## Teaching standard demonstrated

Each pilot includes a precise SAT domain/skill/pattern/task; logical passage roles; a question-specific reasoning map; an answer prediction; independent correct-answer reasoning; three individual distractor analyses; a justified tempting distractor; an actionable transfer strategy; a maximum-22-word classroom trim; and teacher prompts, misconceptions, efficient method and understanding check.

The five maps intentionally differ:

- Jupiter: observed anomaly → hypothesis → predicted motion → matching finding. It does not invent a physical mechanism or draw a measured trajectory.
- Fossils: a compact HTML comparison table distinguishes measured ratios, a direct table row, a bounded age and the resulting ordering. No unsupported exact interpolation is presented.
- Drone: a sentence skeleton links subject to predicate and labels what each interrupting phrase modifies.
- Comics: shared observation → tempting assumption → correction, preserving the humor rather than falsely denying it.
- Art: parallel author-position columns distinguish mutual influence from institutional suitability.

All map captions distinguish conceptual illustrations from read-offs of source data. The original fossil figure remains with the original question. No source figure has been replaced by a teaching map.

The main reasoning stays visible. Passage breakdown, all-choice comparison and teacher delivery can be expanded independently. Text labels and structural distinctions accompany green correct reasoning and red distractor errors, so color is not the sole signal. The cream/navy/Georgia styling follows the existing site.

### Example of the intended reasoning depth

For Jupiter, do not stop at “D supports the hypothesis.” The hypothesis concerns the same oval moving away from an auroral source. D reports that object moving in the predicted direction. B instead reports a smaller overall polar–equatorial temperature gap, which could occur through polar cooling or unrelated equatorial warming without the oval moving at all. B is relevant to heat redistribution but less diagnostic of this specific hypothesis. D supports, rather than proves, the proposed origin.

For the fossil question, A is tempting because its first clause about precision sounds plausible. Its second clause reverses which site is nearer the 6 Ma boundary. Students must test both clauses of a compound answer; recognizing one plausible statement is insufficient.

## Implementation and preservation

- `quality-lessons.js`: five authored, structured lessons and source-content fingerprints.
- `quality.js`: shared, escaped-prose lesson renderer and original-question display; used by both Class Prep and the combined review page.
- `quality.css`: scoped pilot hierarchy, responsive maps/tables and print rules.
- `quality-pilot.html` / `quality-pilot.js`: teacher-gated combined review, question jump links, expansion and print controls.
- `prep.js` / `index.html`: route only those five cards to the new renderer and surface the review link.
- Existing `worked-notes.js` / `class-trims.js`: synchronize only the five pilot entries with the new concise reasons/trims. The new August entry increases authored-note coverage to 441; all 731 existing trims remain available.

Test timers, grading, answer keys, original questions, saved student attempts, test IDs, test selectors, dashboard gate and temporary red pen are untouched. Personal prep notes retain the same per-test storage keys. Expansion targets outer question cards; printing opens nested explanation sections and then restores their state.

## Validation and limitations

Passed:

```sh
node tools/check-sat-quality.cjs
node tools/check-sat-class-prep.cjs
node tools/check-sat-tests.cjs
node tools/check-sat-teacher-ink.cjs
```

The checks use GitHub Desktop's bundled Node runtime on this Mac. They cover all fifteen sets and 731 Class Prep cards; the five independent/key comparisons; 15 individual distractors; source fingerprints; map types; transfer targets; key-conflict warnings; escaped authored prose; pilot access gating; expansion; printing/restoration; personal notes; and existing scoring, navigation, results and temporary ink behavior.

These tests catch structural and behavioral regressions. They are not a substitute for the question-specific pedagogical review above or for browser visual inspection.

A local HTTP server could not bind in this session, and the connected browser disallowed local-file navigation. Desktop/mobile visual preview therefore remains unverified. The CSS uses the existing single-column breakpoint, flexible comparison layouts, and a keyboard-focusable scroll region for the data table. Please inspect the review page in VS Code Live Server before approving a rollout.

## Approval boundary

The user has approved applying the standard to the remaining bank. That approval does not authorize committing, pushing or deploying; none of those actions has been performed.
