# Approved bank-wide teaching-quality upgrade

The user approved expanding the five-example standard to the entire bank on December 29, 2026. The goal remains active until every question has been individually reviewed; no further approval is required to continue authoring. Commit, push and deployment remain unauthorized.

## Current verified checkpoint

`quality-coverage.json` is the generated, authoritative coverage ledger. Current coverage is **236 / 731 questions**, with five complete sets:

| Set | Reviewed / total | Status |
|---|---:|---|
| March 2026 Suite 1 | 54 / 54 | Complete |
| March 2026 Suite 2 | 54 / 54 | Complete |
| March 2026 Suite 3 | 19 / 19 | Complete |
| May 2026 Suite 1 | 54 / 54 | Complete |
| May 2026 Suite 2 | 54 / 54 | Complete |
| August 2026 | 1 / 54 | Original Jupiter pilot only |
| Other nine sets | 0 / 442 | Pending individual authoring |

Next: June Suites 1–3, August's remaining questions, September, October, November, and December Suites 1–3. Preserve the chronological catalog order.

Fallback notes remain readable for pending questions, but are never counted as upgraded explanations. The Class Prep header displays the exact set and bank counts. No statement should call the entire upgrade complete at this checkpoint.

## Source and accuracy findings

- All reviewed independent letters agree with the supplied scoring keys. No key has been edited.
- May Suite 1 M2 Q25 has a substantive A/C option overlap. C is the supplied answer; A also makes a defensible criticism of the NPZ model. The lesson labels A **also defensible**, not as an invented logical error. This is recorded separately under `answerChoiceAmbiguities` in the ledger.
- May Suite 2 M1 Q18: supplied Both are is the clearest reference to the named pair. All are is flagged as less precise but not categorically ungrammatical; a false universal rule about all requiring three is not taught.
- May Suite 2 M1 Q16 and M2 Q14 carry explicit scope/denominator cautions, avoiding unsupported physiological or fungal-to-bacterial percentage claims.
- Stored spacing artifacts `C isneros` (March Suite 1 M1 Q2), `D iscovery` (March Suite 1 M2 Q15), and `D istinguishing` (March Suite 2 M2 Q18) are flagged in lesson review notes. Original question data are unchanged.
- May Suite 1 M1 Q7's stored prompt repeats several verse lines before the actual stem. The lesson flags the duplication without rewriting the question.
- March Suite 2 M2 Q25's explanation now accurately attaches **however** to the restriction on the previous sentence's broad ungulate description; it does not pretend that “not all” and “exclusively elk” contradict one another.
- The displayed source charts/tables were inspected for the three March Suite 1 figures, three March Suite 2 figures, and three May Suite 1 figures, and four May Suite 2 figures. No scientific or numerical data have been redrawn or guessed.

## Authoring and packaging

- Canonical full lesson records: `lesson-source/<test-id>.json`. These contain the individually authored reasoning, each non-keyed option's attraction and failure, prediction, passage roles, class trim and teacher prompt. Do not create them by copying a key into generic filler.
- `tools/sat_lesson_author.py` is a formatting helper. The author supplies the independent letter, precise pattern, logical units, prediction, three individual choice analyses and a guiding question. It can reuse an already authored correct-answer explanation/trim when explicitly reviewed against the current question. Older sets without a worked note require a new `reason` argument. Shared transferable strategies describe actual operations; question-specific claims and option errors must always be authored.
- `tools/build-sat-quality.py` packages canonical records into `lessons/<test-id>.js`, synchronizes the reviewed legacy note/trim entries, checks question fingerprints and compiles `quality-coverage.json` / `.js`. It never generates reasoning or infers an independent answer from the supplied key.
- `quality-lessons.js` keeps the original five pilot records, which remain comparison examples. Full per-test records supersede those entries in normal Class Prep. When a set contains a pilot, retain that pilot's complete authored lesson rather than replacing it with a shorter fallback.
- `shared/load-test.js` loads only the current set's detailed bundle in prep mode, before `prep.js`. A failed detailed-bundle request shows an alert and preserves earlier notes; test/results modes are unchanged.
- `quality.js` supports optional related practice and optional extra distractor fields. An entry with `status: "disputed"` gets an explicit amber source-ambiguity treatment, not a red incorrect-answer label. Independent/key conflicts still require a visible explanation and do not alter grading.

Current authored legacy-note count is still 441 because the newly reviewed March/May questions already had short notes; the quality upgrade expands those into fully structured lessons. Do not confuse that note count with the reviewed detailed-lesson count.

## Validation

Run:

```sh
python3 tools/build-sat-quality.py
node tools/check-sat-quality-bank.cjs
node tools/check-sat-quality.cjs
node tools/check-sat-class-prep.cjs
node tools/check-sat-tests.cjs
node tools/check-sat-teacher-ink.cjs
```

Node is available on this Mac through:

```sh
ELECTRON_RUN_AS_NODE=1 '/Applications/GitHub Desktop 2.app/Contents/MacOS/GitHub Desktop' tools/check-sat-quality-bank.cjs
```

Quality-bank checks validate only explicitly reviewed records and report exact incomplete coverage. To establish the final completion condition, run:

```sh
node tools/check-sat-quality-bank.cjs --require-complete
```

It must fail while any question/set is pending. Only mark the goal complete when that strict check and the regression checks pass for 731 questions and 15 complete sets.

The earlier session could not bind a local preview server, and browser policy blocked file URLs. Do not work around the browser block. Browser visual QA remains unverified; the user can inspect with VS Code Live Server. Existing session storage, personal notes, student attempts, timers, grading and red pen must stay intact.
