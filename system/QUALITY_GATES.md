# Release Quality Gates

A chapter is released only when every critical gate passes.

## Gate 0 - Boundary

- All changed files are inside the assigned chapter folder.
- Shared system/source/template files are unmodified during chapter production.
- Existing Human Reproduction and anatomy modules are untouched.

## Gate 1 - Source

- Chapter NCERT PDF exists and page count equals the manifest.
- Every NCERT page is rendered and visually inspected.
- PYQ source hash matches the shared manifest.

## Gate 2 - Notes

- Exactly one note record and one rendered note page per NCERT page.
- Every learning anchor has a valid status and a note block mapping.
- No uncovered anchor.
- Diagrams and labels pass visual/scientific review.
- NCERT/Notes switch keeps the same page and question context.

## Gate 3 - Practice questions

- Exactly 5 L1 + 5 L2 + 5 L3 per page.
- Level anchor/reasoning-step minimums pass.
- Five required formats per level are present on every page.
- Four unique options and one defensible answer per question.
- Every distractor has a misconception tag and explanation.
- Answer positions are balanced and non-predictable.
- No exact or semantic duplicates and no cosmetic level upgrades.

## Gate 4 - PYQs

- Every printed chapter question is verified, unresolved, or explicitly out-of-chapter.
- Unresolved count is zero before claiming completeness.
- Provenance, source page, printed number, answer-key page, and source anchors exist.
- No forced unrelated page mapping and no duplicate historical cards.

## Gate 5 - Insights

- Answers persist after page/mode switches.
- Marks use the displayed scoring rule.
- Page/session/chapter reports agree with raw attempt events.
- Low-data states say `Not enough evidence yet`.
- Weak-concept links open the correct note and NCERT anchor.

## Gate 6 - Browser acceptance

- Desktop and mobile layouts verified.
- Sidebar expand/collapse works and persists.
- All NCERT pages, note pages, levels, PYQs, solutions, source highlights, and insights are reachable.
- No clipping, white-on-white text, pure-white glare, broken images, missing labels, console errors, or warnings.
- Screenshots captured for NCERT, Notes, Practice, PYQ source highlight, Insights, and mobile layout.

## Gate 7 - Release report

The validator writes `audits/release-report.json`. Release requires zero critical errors and zero unresolved PYQ records. A human-readable `audits/RELEASE_REPORT.md` must list evidence and any non-critical warnings.

