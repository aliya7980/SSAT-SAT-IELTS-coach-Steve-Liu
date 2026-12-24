# March 2026 Suites 1–3 — local review

The March tests reuse the existing SAT layout, typography, question navigation, timers, results, teacher access and temporary red pen. Class Prep uses the same styling, worked-answer section, teaching map, study tips, related-practice links and personal notes. Every new question has a worked explanation and a short, question-specific arrow/dash trim.

| Suite | Reading & Writing modules | Questions / keys | Worked explanations | Logic trims | Source figures |
|---|---|---:|---:|---:|---:|
| March 2026 Suite 1 | 27 + 27 | 54 | 54 | 54 | 3 |
| March 2026 Suite 2 | 27 + 27 | 54 | 54 | 54 | 3 |
| March 2026 Suite 3 | 19 | 19 | 19 | 19 | 0 |

Suite 3's supplied paper explicitly contains only 19 Reading & Writing questions. It remains a single 32-minute module, following the existing timing convention; no questions or extra module were invented. Math is excluded from all three suites.

The catalog, shared loader and student/teacher selectors order the tests as March Suites 1–3, May Suites 1–2, June Suites 1–3, August, September, October, November and December Suites 1–3. Class Prep uses that shared registry and labels March as **Suite**. The image-only Teacher Portal on the main SAT page is unchanged.

## Source scope and advertisements

| Suite | Question PDF pages imported | Standalone question advertisement excluded | Answer explanation pages checked |
|---|---|---|---|
| 1 | M1 pp6–24; M2 pp25–44, skipping p28 | p28 | pp6–9, 11–16; p10 advertisement excluded |
| 2 | M1 pp6–22, skipping p19; M2 pp23–42 | p19 | pp6–9, 11–15; p10 advertisement excluded |
| 3 | M1 pp5–16 | p17, after Reading & Writing | pp5, 7–8; p6 advertisement excluded |

No inline vendor message was found in the imported Reading & Writing passages or choices. Publisher logos, headers, footers, QR codes, standalone advertising pages and PDF annotations are excluded. All pages of all six PDFs were audited with PDFKit without opening link targets:

| Suite | Question PDF external URL-action pages | Answer PDF external URL-action pages |
|---|---|---|
| 1 | 48 | 18 |
| 2 | None | None |
| 3 | 18, 21, 24 | 10 |

These six actions point to the same vendor email address. Exact targets are recorded as metadata strings in the source audit; they are never imported as website links. All occur outside the imported question/explanation scope. Internal PDF navigation is also omitted.

Original PDFs remain outside the repository. Each set records exact filenames, verified Library attachment IDs, SHA-256 hashes, byte sizes, module counts and page ranges in `source-metadata.json`. `transcription.md` contains reviewable question text, choices, source pages, figure references and keys.

## Source caveats and answer-key checks

All 127 answer letters were compared with the answer contents listings and numbered explanations. No conflicting numbered answer letter or unresolved missing key was found. The web keys retain the supplied letters.

| Item | Source issue | Handling |
|---|---|---|
| Suite 1 M1 Q11 | The question describes Joe Gargery as the narrator's uncle. | Retained as supplied and flagged in Class Prep; the quoted strength/gentleness contrast still determines D. |
| Suite 2 M1 Q27 | The notes use the historical name Nur-Sultan for Kazakhstan's capital. | Retained as source wording and flagged; the capital-versus-largest-city inference is unchanged. |
| Suite 2 M2 Q13 | The source clips the bottom of the three-year chart legend. | Bars, values and all available labels are preserved; a neutral caption identifies gray/light/dark as 2003/2004/2005. No missing data are reconstructed. |

OCR corrections were checked against source images, including the distinct period and comma alternatives in Suite 2 M2 Q16, lost blanks, complete underlined claims, superscript strontium isotope notation, scientific names, and the line breaks of Blake's poem. These are transcription fixes, not answer-key changes.

## Source figures

| Suite | Question | Question PDF page | Printed page | Figure |
|---|---|---:|---:|---|
| 1 | M1 Q12 | 13 | 11 | Taiwanese tide-pool fish populations |
| 1 | M2 Q10 | 33 | 30 | Strontium isotope ratios and numerical ages |
| 1 | M2 Q11 | 34 | 31 | Measured and modeled mobility patterns |
| 2 | M1 Q11 | 12 | 10 | Katmai brown bear characteristics |
| 2 | M1 Q13 | 13 | 11 | Neighboring plant species and pollinator effects |
| 2 | M2 Q13 | 33 | 30 | Form 4720 filings by taxable activity |

All six PNGs are direct crops from 2.5× source renders, with pale watermark colors suppressed. Titles, labels, values, axes, units and the available legends are preserved. No data were redrawn. Faint residual marks may remain where watermark colors overlap meaningful marks; preserving data takes priority over further cleanup. Exact crop coordinates, dimensions and source mappings are in each `visual-manifest.json`. Each crop was visually compared with its source page.

## Validation and review

The build and these checks passed using GitHub Desktop's bundled Node runtime:

```sh
python3 tools/build-sat-data.py
node tools/check-sat-tests.cjs
node tools/check-sat-class-prep.cjs
node tools/check-sat-teacher-ink.cjs
```

Coverage includes all fifteen sets, 127 March key mappings, six figure mappings, question/choice counts, single-module submission, scoring, results, saved-progress isolation, teacher unlocking/red pen, blanks, underlines, poem formatting, ad exclusion and chronological links/selectors. Class Prep now has 731 question cards and unique short trims, including 440 authored worked explanations; all 127 March questions have authored explanations. Existing personal-note storage is preserved.

Desktop/mobile browser preview was unavailable because this session cannot bind a local preview server. The existing simulated-DOM checks exercise behavior and rendering; source figures were inspected directly. Preview the new routes with VS Code Live Server for final visual review.

Changes are left uncommitted and unpushed. Open `pages/SAT/index.html` with VS Code Live Server, choose a March suite, and use the existing Teacher/Class Prep access flow to review its analyses.
