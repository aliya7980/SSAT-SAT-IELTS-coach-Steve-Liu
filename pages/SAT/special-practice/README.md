# SAT Special Section Practice — Details and Evidence

34 untimed questions from the user-supplied Details.pdf (2025 collection), in PDF order. Each question has its own question.html?q=N address. Passages and choices reflow as readable text, with full-text clickable radio choices. Original PDF formatting remains available in an expandable source section; select a crop to enlarge it. The source images are authoritative. Source crops use lossless WebP compression. The source PDFs are unchanged and are not published.

## Student flow
Enter name, answer questions, optionally mark for review, then open My response sheet. Choices persist in this browser under a separate Details storage key. Download the response JSON and give it to the teacher. Restore a response file on the Details home page when changing browsers. The student grade page opens the teacher-returned report and displays score, percentage, answered/unanswered totals, submission time, and grading time. No timer or official SAT scaled score.

## Private teacher grading
The local tool lives at .sat-private/details-teacher-grader.html. Open it directly in a browser, load a student response JSON, review the private key and choices, and download the student grade report. Return that report to the student. The supplied detailskeys.pdf was transcribed and visually checked for questions 1–34.

The entire .sat-private directory is excluded by .gitignore. Never copy the teacher grader, key JSON, or source key PDF into public pages or assets. Per the user’s explicit choice, both practice modules now publish their answer keys in `answer-key.js` for instant student feedback. These keys are publicly accessible. The optional full-set teacher-return workflow still exports totals only; GitHub Pages has no private grading server. Grade report files are ordinary local feedback documents, not cryptographically authenticated records.

## Source verification
source-manifest.json records the source PDF SHA-256 and 68 source-image crops, with original PDF page index/number and coordinates measured on 3840 × 2160 source images. No charts or tables were redrawn. All passage and four-choice crops were inspected in contact sheets. No answer analyses were published.

## Evidence module

`evidence/` adds 51 untimed strengthening/weakening questions from the supplied `SAT_evidence_enh_uderm.pdf`, in PDF page order, using the same shared styles, navigation, response sheet, marking tools, and manual grading workflow as Details. Student progress and grade reports have separate Evidence identifiers and browser storage keys. Underlined claims are preserved in readable text. Original passage/choice crops are lossless WebP; the module manifest records source hash and crop coordinates. See its transcription notes for source irregularities.

Open `.sat-private/evidence-teacher-grader.html` locally to grade Evidence response files with the supplied `SAT evidencekeys.pdf` key. All 51 letters were visually checked. It rejects Details submissions; the student Evidence report loader rejects Details reports. Private grading tools and source key documents remain excluded from git. The 51 answer letters are also intentionally published in Evidence’s `answer-key.js` for instant practice feedback. No backend or hosting configuration is needed. Keep a private backup of this local grader when moving computers.

## Submit and check results

Both sets place Submit & Check Answers at the bottom left below the options, with Previous/Next at the bottom right. Submission saves current responses and opens `results.html`, which checks the full set and shows accuracy among answered questions, full-set raw correct counts, incorrect and unanswered counts, an accessible question grid, and an answer review table. Each question links back to practice. Unanswered questions count as incorrect in the full-set total. Responses remain editable and can be resubmitted at any time. Empty, partial, and completed attempts are supported. The results use the module’s existing progress; no separate attempt is created. Public keys are intentional for this practice mode; no backend is required. The optional teacher export remains available on the response sheet.

## Evidence Versus Quotation

`evidence-versus-quotation/` adds 34 questions from the supplied Evidence Quotes Practice.pdf and EQ keys.pdf. The module uses the same shared styles, Previous/Next positioning, drawing tools, response export/restore, and submit-anytime results as the other two sets. Progress, ink, and teacher report identifiers are independent. Submission checks every saved response and opens the correct/incorrect/unanswered question grid. The key is intentionally public for instant feedback, consistent with the other practice sets. An optional local teacher grader is `.sat-private/evidence-quotation-teacher-grader.html`.

The source manifest records the PDF hash and coordinates of 68 lossless WebP crops rendered from 3840 × 2160 images. Readable text preserves underlined claims and restores answer blanks lost during OCR. The source PDFs are not published.

## Inference

`inference/` adds all 63 questions from SAT_inference63qs.pdf, in PDF order, with the supplied SAT_inference_keys.pdf answer letters visually verified across six key pages. This section uses the same shared question layout, bottom-right Previous/Next navigation, bottom-left Submit & Check Answers control, review flags, and temporary drawing tools. Browser progress, ink, export/import identities, and report identifiers are isolated from the other modules. Submission grades all saved choices and opens the results grid with correct, incorrect, and unanswered statuses. Unanswered questions are incorrect in the full-set total; the summary also shows accuracy among answered questions. Public answer letters support the previously selected instant-feedback workflow.

The source manifest records the source PDF SHA-256 and all 126 lossless WebP passage/option crops from 3840 × 2160 renders. Readable text restores completion blanks and normalizes obvious scan-to-text errors. Source focus borders can be seen in optional original crops; they are not used for grading. No charts were present. The source PDFs stay outside the public site. Optional local teacher grading is available in `.sat-private/inference-teacher-grader.html`.
