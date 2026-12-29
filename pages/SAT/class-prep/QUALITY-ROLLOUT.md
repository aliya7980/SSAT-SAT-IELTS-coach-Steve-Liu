# SAT teaching-quality upgrade — revised scope completed

The user approved the original bank-wide expansion, then narrowed the remaining work on December 29, 2026 to harder questions, especially evidence-based reasoning. Completed walkthroughs were retained. The revised pass is finished; commit, push and deployment remain unauthorized.

## Verified coverage

`quality-coverage.json` is authoritative: **656 / 731 questions have individually reviewed detailed walkthroughs**. This includes one reviewed question whose stored source has no valid option; it is explicitly marked unresolved rather than represented as independently solved. Twelve sets have detailed walkthroughs for every question. The last three sets follow the user's revised selection:

| Set | Detailed walkthroughs / questions | Review scope |
|---|---:|---|
| March Suite 1 | 54 / 54 | All questions |
| March Suite 2 | 54 / 54 | All questions |
| March Suite 3 | 19 / 19 | All questions |
| May Suite 1 | 54 / 54 | All questions |
| May Suite 2 | 54 / 54 | All questions |
| June Suite 1 | 54 / 54 | All questions |
| June Suite 2 | 54 / 54 | All questions |
| June Suite 3 | 37 / 37 | All questions |
| August | 54 / 54 | All reviewed; M1 Q20 requires source repair |
| September | 54 / 54 | All questions |
| October | 54 / 54 | All questions |
| November | 54 / 54 | All questions; M2 Q12 key discrepancy |
| December Suite 1 | 34 / 54 | M1 retained; seven selected M2 questions |
| December Suite 2 | 20 / 54 | Twenty selected harder questions |
| December Suite 3 | 6 / 27 | Six selected harder questions |

The revised scope is stored in `quality-scope.json`: 623 already completed walkthroughs plus **33 / 33 selected remaining questions**. The other **75 simpler questions retain their earlier notes by design**, rather than being counted as upgraded. All 731 question cards retain concise logic trims; 677 have authored legacy worked notes. The five approved pilot records remain intact.

Selection emphasizes evidence selection/evaluation, inferences, cross-text arguments, quantitative reasoning and demanding synthesis involving mechanisms, comparative efficiency, hypothesis tests or historical context. It omits routine vocabulary, grammar, direct-detail and straightforward synthesis from the remaining pass. The teacher header reports both bank coverage and completion of this targeted pass.

## Accuracy findings requiring editorial attention

No original question wording or scoring key was changed by this upgrade.

- **November M2 Q12:** independent answer C versus supplied A. C compares model resolution within the same season; A compares summer with winter under both resolutions. The detailed lesson explains C, visibly flags A, and preserves existing grading. Recorded in `answerKeyConflicts`.
- **August M1 Q20:** no stored choice produces a grammatical completion. All options insert `race` after `others`; A–C also leave problematic `while` structures. The lesson uses `independentAnswer: null`, analyzes all four options and says **Source repair required**. It never marks the stored A as independently correct. Recorded in `unresolvedSourceIssues`.
- **May Suite 1 M2 Q25:** A and keyed C both make a defensible criticism of the NPZ model's omission of mixotrophs.
- **May Suite 2 M1 Q18:** keyed Both are clearly identifies the pair, but All are is not categorically ungrammatical. No invented rule that all always requires three is taught.
- **June Suite 2 M2 Q27:** C explicitly contrasts ability; B also accurately contrasts ear morphology under the broad stem.
- **August M2 Q19:** D also forms grammatical sentences using a nominative absolute before a finite main clause; keyed A is retained.
- **August M2 Q20:** simple past B is defensible alongside keyed future-in-the-past A. The stored context does not require A uniquely.

These five option overlaps appear under `answerChoiceAmbiguities` and receive an amber **also defensible** treatment rather than fabricated rejection. Source-formatting cautions are also visible in affected lessons, including November M1 Q27's truncated option and December Suite 1 M1 Q26's Sato/Soto inconsistency. June Suite 1 M2 Q15 retains and explains the existing editorial correction of the publisher's D to the site's A.

All source charts/tables used in the new detailed lessons were inspected directly. Maps are conceptual reasoning aids or labeled read-off tables; no original scientific/numerical data were redrawn. Statistical lessons distinguish correlation from rating level, t-statistics from seconds, percentage shares from absolute counts and average amounts, observed field results from experimental treatments, and associations from proven causes.

## Implementation

- Canonical authored records: `lesson-source/<test-id>.json`.
- Generated per-set bundles: `lessons/<test-id>.js`, loaded only in Class Prep before `prep.js`.
- `quality.js` renders classification, prediction, passage roles, optional maps, all choices, transfer strategy, short class trim and progressive teacher notes.
- `tools/sat_lesson_author.py` formats editorial input. It does not infer correct letters or manufacture distractors from the key.
- `tools/build-sat-quality.py` packages records, validates immutable source fingerprints, synchronizes reviewed note/trim entries and builds the coverage ledger and scope summary.
- Current-set bundle failures alert the teacher and retain the earlier notes. Student tests/results, timers, attempts, personal notes, grading, selection and annotation storage retain their existing behavior.

## Validation

Passed after the targeted scope was complete:

```sh
python3 tools/build-sat-quality.py
node tools/check-sat-quality-bank.cjs --require-scope
node tools/check-sat-quality.cjs
node tools/check-sat-class-prep.cjs
node tools/check-sat-tests.cjs
node tools/check-sat-teacher-ink.cjs
```

The scope check verifies all 33 selections, retention of all 623 prior walkthroughs, source fingerprints, four-choice rendering, current-set bundle order/fallback, the key discrepancy and unresolved-source warning. Class Prep checks all 731 cards, concise trims, search/filter, teacher routes and personal-note storage. Test checks cover all fifteen sets, scoring, resume, old snapshots and cross-test isolation; annotation checks cover mouse/pen/touch and per-question lifecycle.

On this Mac, Node runs through:

```sh
ELECTRON_RUN_AS_NODE=1 '/Applications/GitHub Desktop 2.app/Contents/MacOS/GitHub Desktop' tools/check-sat-quality-bank.cjs --require-scope
```

`--require-complete` remains the separate stricter full-bank check and is intentionally not the completion criterion after the user's scope reduction. It should still fail while fewer than 731 detailed walkthroughs exist.

Browser visual QA remains unverified: the environment could not bind a preview server, and browser policy blocked file URLs. No bypass was attempted. Review the unchanged local site workflow in VS Code/Live Server before approving publication.
