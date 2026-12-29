# SAT mock tests

Open `index.html` to choose a mock test. August and September use the existing August stylesheet, typography, two-column question layout, navigation, mark-for-review, cross-outs, 32-minute module timers, results review and teacher access code. Original August URLs remain usable.

## Editing tests

Each test has its own directory in `data/`:

- `metadata.json`: stable ID, display name and timing.
- `questions.json`: source modules keyed as `1` and, when supplied, `2`, preserving each source’s actual question count. `n`, `skill`, `passage`, `prompt` and `choices` follow the existing format. Optional `images` supports multiple visuals in source order.
- `answer-key.json`: `answers` maps `m1q1` through `m2q27` to `A`, `B`, `C` or `D`. Missing keys are pending, never guessed.

After changing JSON, run:

```sh
python3 tools/build-sat-data.py
node tools/check-sat-tests.cjs
```

The first command regenerates the browser-ready data bundle for every set with a `metadata.json`. There is no package manager or separate application build. Serve the repository with VS Code Live Server or another local HTTP server to preview it.

## September extraction documents

`data/september2026-practice1/transcription.md` contains all 54 Reading and Writing questions. `source-metadata.json` records the original PDF hash and scope. The 67-page source contains Math as well; only the two Reading and Writing modules (PDF pages 5–45) were imported into this Reading and Writing application. Original PDFs were not changed or committed.

`visual-manifest.json` and `.csv` identify every visual by test ID, module and question. PDF page indices are zero-based; PDF page numbers and printed page numbers are recorded separately. Crop coordinates are `[left, top, right, bottom]` in pixels on a 1190 × 1683 render at 144 dpi, with a top-left origin. Visuals were cropped from the actual rendered source, with no data reconstruction or redrawing.

## Saved progress and attempts

Storage keys are `hd_sat_<test ID>_progress`, `_attempts` and `_key`. August imports the former `hd_sat_attempts` and `hd_sat_key` values once, without deleting legacy entries. Progress includes responses, marks, cross-outs, module, question and remaining time. Reloading presents a Resume button. Time is paused while the page is closed, matching a resumable practice session.

Results and teacher URLs carry `?test=<test ID>`. Each completed attempt records its test ID. Results submitted before a key exists remain ungraded; adding the key later grades those saved responses. Teacher key edits remain local to that browser and test, as in the existing site. To supply a key to all students, update the corresponding JSON and regenerate its bundle.

## Validation performed

- Two modules of 27 unique questions in source order for each test; all four choices present.
- All 54 August answer mappings retained; all 54 September mappings match the teacher-supplied key.
- Five visual mappings checked against printed question numbers, question subjects and original source page renders; all referenced PNGs exist.
- Every final crop inspected; every associated rendered question inspected in Chrome's 365-pixel responsive view. Desktop two-column layout also inspected.
- Browser flow checked through both module submissions, pending-key results and teacher login showing the September attempt.
- Automated behavior checks cover August scoring, unanswered questions, review filters, September pending keys, later-key grading, cross-test storage isolation, August legacy migration and progress resume.
- JavaScript syntax and `git diff --check` checked. No deployment or push performed.

## Unresolved / source limitations

1. September’s 54-answer key was supplied by the teacher on 2026-10-19 and is active. Previously ungraded saved attempts are scored when their review is opened.
2. The original Module 2 Q10 chart clips the beginning of its axis-description text. The crop preserves all visible source content.
3. The original PDF includes promotional sentences. The published transcription excludes those sentences.

## Visual mapping

All image filenames below are relative to `august-2026/images/september2026-practice1/`.

| Module | Question | PDF page (1-based) | PDF index (0-based) | Printed page | Image filename |
|---|---|---|---|---|---|
| 1 | 11 | 13 | 12 | 12 | m1-q11-table.png |
| 1 | 13 | 15 | 14 | 14 | m1-q13-chart.png |
| 2 | 9 | 31 | 30 | 30 | m2-q09-table.png |
| 2 | 10 | 32 | 31 | 31 | m2-q10-chart.png |
| 2 | 11 | 33 | 32 | 32 | m2-q11-table.png |

## Standing preference for future mock tests

Steve plans to add SAT mock tests continuously. For future requests to add a mock test, use this project’s established workflow by default:

1. Reuse the shared layout, typography, navigation, timers, results review and teacher functionality. Preserve all existing tests and links.
2. Give each test a unique stable ID and separate question data, key, progress, teacher edits and saved attempts. Add it to the selector and loader registry.
3. Transcribe both Reading and Writing modules in printed order, identifying every question by module plus question number. Preserve original text, paragraph breaks, italics, underlining, symbols and choices.
4. Crop required charts, graphs, tables and diagrams directly from the supplied PDF. Do not redraw or invent visual data. Keep complete labels and small margins, use module/question filenames, explicitly attach each image to its question, and support multiple images.
5. Record source PDF page index, PDF page number, printed page number, crop coordinates/units, asset path and verified question match in a visual manifest. Inspect each crop against the source and its rendered question; check desktop and narrow layouts. State any verification limitation honestly.
6. If the answer key will arrive later, finish the question import and documents first. Keep the key empty and show pending status without guessing. When Steve supplies it, enter all numbered mappings, rebuild the data, activate scoring and ensure previously saved attempts can be graded.
7. After both modules, show total and module scores, each student answer, correct answer, correct/incorrect/unanswered status and expandable original question content. Retain the missed-question filter and teacher analysis.
8. Update the transcription, source metadata and notes when the key arrives. Run data/order/key/asset checks, storage-isolation and resume checks, scoring/results regression checks, and August compatibility checks.
9. Finish with concise changed-file and validation information plus a table of imported visuals. Flag unresolved source issues. Do not push, deploy, delete existing tests or overwrite source PDFs unless Steve explicitly requests the relevant action.

Reference implementation: `september2026-practice1`, with the teacher-supplied key completed on 2026-10-19. Existing August test ID: `august2026`.

## November 2026 Practice 1

`november2026-practice1` adds both Reading and Writing modules (54 questions), using the November question PDF on PDF pages 7–44. Advertising insert pages 20 and 38 and all Math pages were excluded. The second PDF was used only for the 54 letter answers listed on PDF pages 3–4; no answer analyses or explanations were imported.

The new `november-2026/` entry points reuse the shared engine. November is available from the mock-test list and all test selectors. Source hashes, page mappings, transcription, and visual crop coordinates are in `data/november2026-practice1/`. Source PDFs remain outside the repository.

| Module | Question | PDF page | Printed page | Visual |
|---|---|---|---|---|
| 1 | 10 | 12 | 10 | Coral depth table |
| 1 | 12 | 14 | 12 | Grapevine leaf-orientation chart |
| 2 | 11 | 32 | 29 | Honey bee lineage/haplotype table |

All three PNGs are direct crops of source pages rendered at twice the PDF page size, in `august-2026/images/november2026-practice1/`. Titles, labels, legends, and table columns are retained. The chart was re-rendered to suppress the pale source watermark. No visual data were redrawn. Crops were visually inspected. Data, answer mappings, blanks, underlining, scoring, results, existing-test regressions, and storage isolation passed automated checks. Browser preview was unavailable, so desktop/mobile browser layout was not visually verified for this import.

The supplied answer listing gives **A for Module 2 Question 12**. This is retained as supplied, although the question's resolution-comparison wording appears to support C; confirm with the paper provider before changing the key.

## Temporary teacher red pen (all SAT sets)

On the current mock test page, open **Teacher**, enter the existing teacher access code, then select **Return to test**. The small **Mark** toggle appears next to the existing question controls. When enabled, draw in red over the passage, prompt, or answer choices with a mouse, pen, or touch. **Undo** removes the latest stroke on the current question; **Clear** removes that question's strokes. Turning Mark off leaves the ink visible and restores normal answer selection, text selection, image links, and touch scrolling.

`shared/teacher-ink.js` keeps drawings in a private in-memory map keyed by test ID, module, and question. They survive question navigation on that page, but are never included in saved progress, attempts, browser storage, or server requests. Page exit clears all drawings, including before a back/forward-cache restore; refresh and close discard the instance. Teacher unlocking also lasts only for the current page. This follows the existing client-side teacher access-code gate.

SVG layers are inside the content's scrolling flow, with separate passage, prompt, and answer regions. They do not cover navigation or the inline controls. Normalized region coordinates adapt to region-size changes; after a responsive text reflow, marks scale with their region rather than following individual words.

Validation: `node tools/check-sat-teacher-ink.cjs` exercises the actual pointer handlers for mouse, stylus, and touch, the teacher gate, pen on/off, Undo/Clear, scrolling coordinates, question/module/test isolation, navigation, page exit, and a fresh-page instance. `node tools/check-sat-tests.cjs` covers teacher unlocking/return and existing scoring, saved progress, results, and resume across all four sets. Browser visual QA could not run because this session cannot bind a local preview server.

## December 2026 Practice 1

The December set uses question PDF pages 8–44, skipping the advertising inserts on pages 15 and 27. The 54 answer letters come from pages 3–5 of the answer PDF. The set includes both Reading and Writing modules, with the same 32-minute timers, saved progress, results, and teacher tools as the other mocks. The test files, transcription, and source metadata are in `data/december2026-practice1/`.

| Module | Question | PDF page | Printed page | Visual |
|---|---|---|---|---|
| 1 | 9 | 12 | 10 | Home video game systems and worldwide unit sales |
| 1 | 11 | 14 | 12 | Commodity prices under two agricultural trade reforms |
| 2 | 10 | 33 | 29 | Form 4720 filings and penalties |

The three visuals were cropped directly from the question PDF and later re-rendered to suppress the pale watermark. Their crop coordinates are in the visual manifest. The question text was transcribed using OCR with manual corrections. Module 1 Question 26 uses both “Sato” and “Soto” in the original, and those spellings and the supplied answer C are preserved.

The December web test omits promotional text from Module 1 questions 3, 7, 13, 21, and 26 and Module 2 questions 4, 8, 15, 22, and 26. The source question PDF includes external link annotations on PDF pages 39 and 62. PDF annotations do not carry over to the web test's PNG crops.

## December Suites 2 and 3

Suite 2 imports 54 Reading and Writing questions from question PDF pages 7–48. PDF page 17 is an advertisement and is excluded. Suite 3 imports the 27 questions in the supplied deduplicated Reading and Writing PDF, using a single 32-minute module. Both suites have their own progress, results, and teacher tools.

| Suite | Module | Question | PDF page | Visual |
|---|---|---|---|---|
| 2 | 1 | 9 | 13 | Orangutan diet overlap chart |
| 2 | 1 | 11 | 15 | Migrating animal travel distance table |
| 2 | 2 | 11 | 36 | Painting enjoyment correlations table |
| 2 | 2 | 13 | 38 | Cooling and energy efficiency chart |

The two charts use direct source crops with pale watermark colors suppressed. The two tables needed only cropping. All four visuals were compared with the original pages for completeness and legibility. Suite 3 has no source figures.

Seven embedded promotions were excluded from Suite 2 and four from Suite 3. Suite 2's question PDF has an external link on PDF page 72, outside the imported Reading and Writing section. Its answer PDF and the two Suite 3 PDFs contain internal navigation links, with no external link annotations found. Source page headers, footers, QR codes, and PDF link annotations are excluded from the web tests.

Suite 3 Question 3 is labeled A in the answer PDF, but the written explanation specifies “collaboration with,” which is choice C in the question PDF. The web test uses C. Question 26 is absent from the answer contents page, but its explanation on PDF page 10 gives B.

## December 22 mock-test ad audit

Reviewed the seven mock-test sets and their 24 chart and table images. Removed nine vendor inserts each from the September, October, and November question sources and three from the standalone August legacy bundle. The shared results page also filters these inserts from older saved question snapshots.

Re-rendered ten source crops in place using pale-color suppression, so existing question and results links still work. The four August visuals, two September charts, one November chart, and three December Suite 1 visuals retain their original dimensions and geometry. Faint marks remain where the watermark overlaps chart bars or table shading.

## June 2026 Suites 1–3

Imported 145 Reading and Writing questions: Suite 1 has 27 + 27, Suite 2 has 27 + 27, and the shortened Suite 3 has 23 + 14. All 145 have worked explanations and short teaching notes in Class Prep. The ten source figures are cropped directly, with pale watermark suppression and recorded coordinates. Removed 31 inline vendor promotions and five advertising pages. No external URL-action annotations were found in the six supplied PDFs.

See [the June review notes](data/JUNE-2026-REVIEW.md) for source provenance and documented repairs. All 145 questions now have scored keys. Suite 1 M2 Q15 uses editorially corrected A because publisher D contradicts the passage. Suite 2 M2 Q15 removes an unsupported happiness claim; Suite 3 M2 Q10 clarifies the suitable-habitat premise. Suite 3 M1 Q11 restores category labels in a caption using the supplied explanation. Original text and keys are retained in the correction logs, and Class Prep distinguishes these repairs from publisher wording. Older completed reviews apply the corrections without rewriting saved responses.

`node tools/check-sat-class-prep.cjs` now checks all Class Prep cards, authored-note coverage, access gating, filtering, and saved prep notes alongside the existing SAT test and teacher-ink checks.


## Class Prep logic trims

Every one of the 731 questions across the fifteen mock sets now has a short, question-specific logic chain in `class-prep/class-trims.js`. The chains use arrows, dashes, contrasts, and compact phrases, with at most 22 space-separated words in the current set. Reading questions show the argument or paragraph progression; grammar questions show the sentence structure or decisive rule; tables and charts show the relevant comparison. Source-key cautions remain visible where applicable.

Each card displays **Trim it for class.** above the shared teaching map. Existing worked explanations, skill practice, teacher access, and personal notes are preserved. When editing questions, update the matching trim by test ID and module/question ID. `node tools/check-sat-class-prep.cjs` verifies complete coverage, concise formatting, rendering, script order, and saved-note behavior.


## May 2026 Suites 1–2

Added 108 Reading and Writing questions, each with a worked explanation and short arrow/dash logic trim. Both suites have two 27-question, 32-minute modules, the existing shared styles, per-test saved responses, teacher tools, and Class Prep. May precedes June in the catalog and selectors.

See [the May review notes](data/MAY-2026-REVIEW.md) for source scope, seven direct source figures, six removed inline promotions, a resolved missing key-list entry, a passage completion copied from its full duplicate in the same paper, a source-clipped legend, and one flagged option overlap. The supplied answer letters are retained.

## March 2026 Suites 1–3

Added 127 Reading and Writing questions: Suites 1 and 2 have 27 + 27 each, while the supplied shortened Suite 3 has a single 19-question module. Every March question includes a scored answer, worked explanation and concise arrow/dash logic trim in Class Prep. The existing shared styles, teacher workflow, saved responses and results are reused. March precedes May throughout the catalog and selectors.

See [the March review notes](data/MARCH-2026-REVIEW.md) for the six source figures, excluded advertisements and URL-action audit, source caveats, and validation. All 127 supplied answer letters agree with the numbered explanations and remain unchanged. Class Prep now covers 731 questions with individual trims and 440 authored worked explanations across fifteen sets.

## Five-question explanation-quality pilot

Class Prep now includes five structured teaching walkthroughs, accessible from **Review all five examples together** or in their original sets. They cover August M1 Q13 and March Suite 1 M2 Q10, Suite 2 M2 Q17 / M1 Q24, and Suite 3 M1 Q2. Each includes prediction, passage roles, a specific reasoning map, every distractor, transfer practice, an ultra-short trim and teacher prompts. All five independent answers match the supplied keys. The user approved expansion and later narrowed the remaining work to harder reasoning questions; simpler unselected questions retain their earlier notes. The live coverage ledger is `class-prep/quality-coverage.json`.

See [the pilot review](class-prep/QUALITY-PILOT-REVIEW.md) and run `node tools/check-sat-quality.cjs` alongside the existing SAT checks. Personal notes and all test functionality are preserved. Current totals: 731 Class Prep cards/trims, 677 authored worked notes, and 656 reviewed detailed walkthroughs.


## Approved teaching-quality rollout

The user narrowed the remaining pass to harder evidence, inference, cross-text, data and demanding synthesis questions. That revised scope is complete: 33/33 selected questions, retaining 623 prior walkthroughs, for 656/731 detailed lessons overall. The 75 simpler unselected questions retain their earlier notes. See [the review report](class-prep/QUALITY-ROLLOUT.md) for the key discrepancy, source defect and five option overlaps. `quality-scope.json` records the selection; `node tools/check-sat-quality-bank.cjs --require-scope` verifies its completion. The separate `--require-complete` option still requires all 731 detailed lessons and is not claimed to pass. Original questions, scoring keys, saved data and test functionality remain unchanged. Changes await review in VS Code and have not been committed, pushed or deployed.
