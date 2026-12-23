# June 2026 imports — review in VS Code

All three suites are wired into the mock-test catalog, every test selector, the shared loader, and Class Prep. They reuse the existing styles, teacher access, temporary red pen, saved progress, results, and test-specific storage.

| Suite | Module 1 | Module 2 | Total | Scored keys | Source figures |
|---|---:|---:|---:|---:|---:|
| 1 | 27 | 27 | 54 | 54 | 4 |
| 2 | 27 | 27 | 54 | 54 | 3 |
| 3 | 23 | 14 | 37 | 37 | 3 |

Each module follows the site's existing 32-minute timing convention. Suite 3 is shortened in the source and has not been padded. Every one of the 145 questions has an authored worked explanation and a short teaching note in `../class-prep/worked-notes.js`, in addition to the existing teaching map, study tips, related questions, and skill-practice links.

## Resolved source inconsistencies

All 145 questions are now scored. These repairs are editorial changes to the web practice, not claims that the publisher has corrected its papers. The original text/key and the reason for each change remain in each set's `source-metadata.json` and `transcription.md`, and Class Prep displays the correction notes.

| Suite / question | Evidence and repair | Web key |
|---|---|---|
| 1 · M2 Q15 | Question PDF p39 explicitly reports evidence of animal exchange and identifies the Peninsula as the viable grassland route. The missing fossil interval can reflect preservation or recovery limits (A). D incorrectly asserts no exchange evidence. Corrected the web key based on the passage; the publisher's listing and explanation (answer PDF pp4, 14) still say D. | **A**, editorial correction from publisher D |
| 2 · M2 Q15 | Removed “and the happiness associated with the author’s role” from B and changed “are” to “is.” B now states that the concept of authorship depends on publication context, matching the passage and answer PDF p13's reasoning. This is a minimal practice adaptation, not a recovered original sentence. | B, unchanged |
| 3 · M1 Q11 | Answer PDF p7 identifies direct as the tallest pair, indirect as the middle-height pair, and induced as the shortest pair. Restored the missing left-to-right labels in a caption in the test, results, and Class Prep. Bars and values remain untouched; exact numbers are not added because the plotted heights and explanatory rounding differ slightly. | D, confirmed |
| 3 · M2 Q10 | Replaced “but much of the landscape in this area is noticeably susceptible” with “but much of the landscape in this area appears suitable for these cacti.” Answer PDF p12 explicitly interprets the landscape as potentially suitable. The repair supplies that intended premise clearly and is documented as an adaptation. | D, unchanged |

Also removed Suite 1 M1 Q13's stray “10” from choice C and corrected Suite 2 M1 Q17's spacecraft names from “Voyage” to “Voyager.” Their keys remain C and A respectively.

Older completed reviews now use documented corrected question text and the current key, retaining each student's recorded response and stored attempt unchanged. A notice identifies reviews where an older question snapshot has been replaced. Teacher-entered answer-key overrides continue to take precedence.

## Ad and figure audit

Removed 31 inline vendor promotions (11 + 12 + 8), including account-follow requests, contact instructions, and website solicitations. Excluded advertising-only question PDF pages: Suite 1 pp21, 36; Suite 2 p28; Suite 3 pp11, 25. Headers, footers, logos, QR codes, and Math content are excluded. All pages of all six PDFs were checked with PDFKit for external URL-action annotations; none were found. Internal PDF navigation is not imported.

Ten figures are direct crops rendered at 2.5× source size. Their titles, units, values, and legends are preserved; pale watermark colors were suppressed without redrawing data. Crops were inspected against the originals. Faint tint remains in a few areas where source watermark colors overlap meaningful chart marks. Suite 3 M1 Q11's source image is unchanged; its category labels are restored in an accessible HTML caption from the supplied answer explanation. Per-figure pixel coordinates and source page numbers are recorded in each `visual-manifest.json`.

## Files to review

- `../index.html`: new catalog cards.
- `../june-2026-suite-1/`, `../june-2026-suite-2/`, `../june-2026-suite-3/`: test, results, and teacher entry pages.
- `june2026-practice1/`, `june2026-practice2/`, `june2026-practice3/`: editable JSON, full transcriptions, source hashes, audit notes, and crop manifests.
- `../class-prep/worked-notes.js`: 145 new question-specific explanations and teaching notes.
- `../class-prep/prep.js`: visible source-review notices and June Suite labels.

Open the SAT mock-test catalog with your normal local preview, then use **Teacher → Class Prep** and choose a June suite. Saved teacher notes remain separate for each test.

## Verification

Browser data rebuilt with `python3 tools/build-sat-data.py`. Automated checks pass:

- `node tools/check-sat-tests.cjs`: all ten sets, exact June keys and counts, corrected-key scoring, old-snapshot repairs, caption rendering, submission, results, saved progress, selectors/routes, ad removal, and source-image mappings.
- `node tools/check-sat-class-prep.cjs`: 496 question cards, 205 authored notes including all 145 June questions, teacher gating, filtering, search, image links, and isolated prep-note storage.
- `node tools/check-sat-teacher-ink.cjs`: teacher gate and temporary mouse/pen/touch marking lifecycle.
- `git diff --check`: no whitespace errors.

Node is not on this Mac's command path. The checks ran successfully using GitHub Desktop's bundled Node runtime with `ELECTRON_RUN_AS_NODE=1`. Desktop/mobile browser preview could not run because the session cannot bind a local HTTP server. No commit, push, or deployment was performed. Existing `.DS_Store` files were left untouched.
