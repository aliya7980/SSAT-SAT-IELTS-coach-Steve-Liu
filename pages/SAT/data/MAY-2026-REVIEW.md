# May 2026 Suites 1–2 — local review

Both suites follow the existing SAT mock-test structure and visual style: two Reading and Writing modules, 27 questions and 32 minutes per module, separate saved progress/results, teacher access, temporary red pen, and the existing Class Prep workflow. No Math questions were imported.

| Suite | Questions | Scored answers | Source figures | Worked explanations | Short logic trims |
|---|---:|---:|---:|---:|---:|
| May 2026 Suite 1 | 54 | 54 | 3 | 54 | 54 |
| May 2026 Suite 2 | 54 | 54 | 4 | 54 | 54 |

May 1 and 2 precede June 1–3, August, September, October, November, and December 1–3 in the catalog and every student/teacher selector. Class Prep uses the same chronological registry. Test IDs are `may2026-practice1` and `may2026-practice2`.

## Source scope and cleanup

- Suite 1: question PDF pp6–24 for Module 1 and pp25–45 for Module 2; advertising-only pp23 and 39 excluded.
- Suite 2: question PDF pp6–23 for Module 1 and pp24–45 for Module 2; advertising-only pp13, 26, and 38 excluded.
- Six inline vendor inserts removed from Suite 2: M1 Q8, Q12, Q26 and M2 Q9, Q13, Q26. None were found inside Suite 1's imported Reading and Writing text.
- Logos, headers, footers, QR codes, and advertising pages are excluded. All pages of all four PDFs were inspected with PDFKit: no external URL-action annotations were found. Internal PDF navigation is not copied to the site.
- Original PDFs remain outside the repository. Source filenames, supplied attachment IDs, SHA-256 hashes, byte sizes, and import scope are recorded in each set's `source-metadata.json`.

## Source inconsistencies and handling

| Item | Evidence | Handling |
|---|---|---|
| Suite 1 M1 Q12 | Question PDF p15 stops after “inexpensive and abundant core,” leaving the inference grammatically incomplete. The same coral-restoration passage appears in full at M2 Q16, question PDF p37. | The missing continuation is copied from that matching question in the same supplied paper, preserving Alligator Reef as the location. This repair is explicitly recorded in Class Prep and the correction log; source key A is retained. |
| Suite 1 M2 Q11 | Question PDF p32 clips part of the third legend entry. The graph and question identify the series, including Lake Mendota. | Original bars and values are retained; an accessible caption identifies Lake Baikal as the middle light bar and Lake Mendota as the rightmost. The supplied key D is unchanged. The explanation's approximate numerical ice counts differ from the visible plotted heights, so the worked note uses only the clearly supported increase, without importing those counts. |
| Suite 1 M2 Q25 | The listing and explanation give C, while A makes a closely parallel criticism of the NPZ model. | C is retained as the source answer and the direct statement of the omitted category; the option overlap is flagged in Class Prep for teacher review. |
| Suite 2 M1 Q25 | The answer contents page skips Q25, but its numbered explanation on answer PDF p10 gives A and describes lights warning off predators. | A is imported from that explanation. This is a resolved omission, not an invented key. |

No supplied numbered answer letter has been changed. Minor OCR artifacts, word spacing, punctuation recognition, and lost answer blanks have been corrected against the source images. Awkward source wording unrelated to the documented repair is retained.

## Source figures

| Suite | Module / question | Question PDF page | Figure |
|---|---|---:|---|
| 1 | M1 Q8 | 11 | Azerbaijan tea volumes |
| 1 | M2 Q11 | 32 | Lake winter surface-ice durations |
| 1 | M2 Q12 | 33 | Mortar compressive strengths |
| 2 | M1 Q11 | 12 | Commercial airline routes |
| 2 | M1 Q12 | 14 | Bird-pecking damage by repeller treatment |
| 2 | M2 Q12 | 34 | Strawberry yields and weed biomass |
| 2 | M2 Q14 | 36 | Fungal growth in ISS dust |

The seven PNGs are direct crops at 2.5× source-page size, with pale watermark colors suppressed. No data were redrawn. Faint residual watermark marks remain where they overlap dark chart bars; removing those would risk altering the data. Crop coordinates, dimensions, and source-page mappings are in each `visual-manifest.json`. Titles, units, axes, and available legends are preserved; the source-clipped lake legend is handled explicitly above.

## Teacher preparation

All 108 questions have an individual worked explanation in `../class-prep/worked-notes.js` and a compact arrow/dash summary in `../class-prep/class-trims.js`. Each summary is specific to its passage, grammar rule, or data comparison. They appear above the shared teaching map, matching the requested layout. Existing personal prep notes and related-practice links are preserved.

Example: **Individual transplants hard to scale → cheap durable coating → broader restoration**.

## Verification and review

Run from the repository root:

```sh
python3 tools/build-sat-data.py
node tools/check-sat-tests.cjs
node tools/check-sat-class-prep.cjs
node tools/check-sat-teacher-ink.cjs
```

Checks cover all twelve sets: submission, scoring, saved-progress isolation, results, 108 May answer mappings, seven figure mappings, blanks, underlines, source repairs, and chronological selectors. Class Prep totals are now 604 question cards and individual trims, with 313 authored worked explanations. The checks use GitHub Desktop's bundled Node runtime on this Mac because `node` is not on the command path.

Desktop/mobile browser preview could not run because this session cannot bind a local HTTP server. Source crops were visually inspected; browser behavior was exercised through the existing simulated-DOM regression checks.

Changes are left uncommitted for VS Code review. No push or deployment is performed. Existing `.DS_Store` files are untouched.
