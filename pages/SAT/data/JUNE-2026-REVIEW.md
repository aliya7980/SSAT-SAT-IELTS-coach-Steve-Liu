# June 2026 imports — review in VS Code

All three suites are wired into the mock-test catalog, every test selector, the shared loader, and Class Prep. They reuse the existing styles, teacher access, temporary red pen, saved progress, results, and test-specific storage.

| Suite | Module 1 | Module 2 | Total | Scored keys | Source figures |
|---|---:|---:|---:|---:|---:|
| 1 | 27 | 27 | 54 | 53 | 4 |
| 2 | 27 | 27 | 54 | 54 | 3 |
| 3 | 23 | 14 | 37 | 37 | 3 |

Each module follows the site's existing 32-minute timing convention. Suite 3 is shortened in the source and has not been padded. Every one of the 145 questions has an authored worked explanation and a short teaching note in `../class-prep/worked-notes.js`, in addition to the existing teaching map, study tips, related questions, and skill-practice links.

## Items needing teacher review

| Suite / question | Source evidence | Current handling |
|---|---|---|
| 1 · M2 Q15 | Question PDF p39 reports considerable evidence of African–Eurasian animal exchange. D instead asserts an absence of any exchange evidence. The listing and written explanation both give D (answer PDF pp4, 14). A plausibly explains a fossil-record gap through preservation/recovery limits. | **Unscored pending review.** D is not silently replaced by A. Class Prep states the discrepancy and walks through A conditionally. |
| 2 · M2 Q15 | Question PDF p38, choice B, says “happiness associated with the author’s role.” The text concerns changing authorship norms, without establishing happiness. | Source wording and key B retained, with a visible Class Prep review note. |
| 3 · M1 Q11 | Question PDF p14 has three pairs of bars but omits the impact-category labels beneath them. | Direct crop and source key D retained. Class Prep explicitly flags that the category-to-bar mapping cannot be independently verified. No labels or data were invented. |
| 3 · M2 Q10 | Question PDF p30 describes the landscape as “notably susceptible,” leaving the contrast with unsuitable habitat unclear. | Source wording and key D retained; the worked explanation is conditional and the wording is flagged. |

Minor awkward source wording, including Suite 1 M1 Q13's stray “10” in choice C and Suite 2 M1 Q17's “Voyage 1 and Voyage 2,” is retained. These are not used to infer a different answer.

## Ad and figure audit

Removed 31 inline vendor promotions (11 + 12 + 8), including account-follow requests, contact instructions, and website solicitations. Excluded advertising-only question PDF pages: Suite 1 pp21, 36; Suite 2 p28; Suite 3 pp11, 25. Headers, footers, logos, QR codes, and Math content are excluded. All pages of all six PDFs were checked with PDFKit for external URL-action annotations; none were found. Internal PDF navigation is not imported.

Ten figures are direct crops rendered at 2.5× source size. Their titles, units, values, and legends are preserved; pale watermark colors were suppressed without redrawing data. Crops were inspected against the originals. Faint tint remains in a few areas where source watermark colors overlap meaningful chart marks. Suite 3 M1 Q11's missing labels are a source limitation. Per-figure pixel coordinates and source page numbers are recorded in each `visual-manifest.json`.

## Files to review

- `../index.html`: new catalog cards.
- `../june-2026-suite-1/`, `../june-2026-suite-2/`, `../june-2026-suite-3/`: test, results, and teacher entry pages.
- `june2026-practice1/`, `june2026-practice2/`, `june2026-practice3/`: editable JSON, full transcriptions, source hashes, audit notes, and crop manifests.
- `../class-prep/worked-notes.js`: 145 new question-specific explanations and teaching notes.
- `../class-prep/prep.js`: visible source-review notices and June Suite labels.

Open the SAT mock-test catalog with your normal local preview, then use **Teacher → Class Prep** and choose a June suite. Saved teacher notes remain separate for each test.

## Verification

Browser data rebuilt with `python3 tools/build-sat-data.py`. Automated checks pass:

- `node tools/check-sat-tests.cjs`: all ten sets, exact June keys and counts, partial-key scoring, submission, results, saved progress, selectors/routes, ad removal, and source-image mappings.
- `node tools/check-sat-class-prep.cjs`: 496 question cards, 205 authored notes including all 145 June questions, teacher gating, filtering, search, image links, and isolated prep-note storage.
- `node tools/check-sat-teacher-ink.cjs`: teacher gate and temporary mouse/pen/touch marking lifecycle.
- `git diff --check`: no whitespace errors.

Node is not on this Mac's command path. The checks ran successfully using GitHub Desktop's bundled Node runtime with `ELECTRON_RUN_AS_NODE=1`. Desktop/mobile browser preview could not run because the session cannot bind a local HTTP server. No commit, push, or deployment was performed. Existing `.DS_Store` files were left untouched.
