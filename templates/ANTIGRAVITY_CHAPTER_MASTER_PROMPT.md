# Anti-Gravity Master Chapter Prompt

Copy this entire prompt into Anti-Gravity and replace every bracketed value.

---

You are building one chapter inside the existing NAXRA Class 12 Biology Study System.

CHAPTER_ID: [C12B-XX]
CHAPTER_SLUG: [xx-chapter-slug]
CHAPTER_TITLE: [EXACT NCERT TITLE]
EXPECTED_NCERT_PAGES: [N]
NCERT_PDF: [ABSOLUTE PATH TO lebo1XX.pdf]
PYQ_PDF: [ABSOLUTE PATH TO pw-12-year-biology-pyq.pdf]
ALLOWED_WRITE_FOLDER: [ABSOLUTE PATH TO naxra-class-12-biology/chapters/xx-chapter-slug]
SHARED_SYSTEM_FOLDER: [ABSOLUTE PATH TO naxra-class-12-biology/system]
SHARED_TEMPLATE_FOLDER: [ABSOLUTE PATH TO naxra-class-12-biology/templates]
VALIDATOR: [ABSOLUTE PATH TO naxra-class-12-biology/scripts/validate-chapter.mjs]

## Hard boundary

Write only inside ALLOWED_WRITE_FOLDER. Treat every other project folder, shared source file, system file, and template as read-only. Do not edit, merge, move, delete, or import code from Human Reproduction, male/female reproductive systems, menstrual cycle, fertilisation/implantation, atlas-v2, male-atlas, output, evidence, revert, or tmp.

Before writing code, read in full:

1. system/DESIGN_SYSTEM.md
2. system/design-tokens.css
3. system/CONTENT_AND_NOTES_SYSTEM.md
4. system/QUESTION_SYSTEM.md
5. system/PYQ_AUDIT_SYSTEM.md
6. system/INSIGHTS_SYSTEM.md
7. system/QUALITY_GATES.md
8. templates/chapter-manifest.template.json
9. templates/page-record.template.json
10. templates/question-record.template.json

Do not reinterpret or replace these standards. Import the shared CSS tokens. Keep data compatible with the templates and validator.

## Required product layout

Build a three-region study workspace:

- Left: collapsible chapter/page rail with a visible expand/collapse control and persisted state.
- Centre: the main reader with exactly two modes, NCERT and Handwritten Notes.
- Right: Practice, PYQ, and Insights tabs.

Notes never appear inside or beside question cards. NCERT page P and Note page P are a locked pair. Switching NCERT/Notes preserves page P, current answers, question scroll, and selected learning tab.

## Phase 1 - source and coverage ledger

1. Verify NCERT PDF page count equals EXPECTED_NCERT_PAGES.
2. Render and visually inspect every NCERT page, including figures, labels, captions, tables, and boxes.
3. Create stable source anchors for every instructional line/group, heading, figure, label, caption, table meaning, activity, number, sequence, exception, and comparison.
4. Create `data/coverage-ledger.json`. Every anchor status must be covered, repeated, or explicitly out of learning scope with a reason. No blank/unmapped anchor is allowed.

## Phase 2 - page-matched handwritten notes

Create exactly EXPECTED_NCERT_PAGES structured notes and rendered note pages. Every note page must match the same NCERT page number.

Required blocks on every page:

1. Page focus.
2. Clear line-by-line NCERT coverage.
3. Why/mechanism explanation where the book compresses a causal step.
4. Scientifically correct hand-drawn diagram when useful.
5. NCERT wording/common trap.
6. Recall in 30 seconds - maximum three bullets.
7. Optional, visibly labelled Concept Builder for deeper content.

Do not put important explanatory text inside an AI-generated illustration. Keep text selectable and accessible in the note component. Generate illustration assets separately; verify every visible structure, arrow, and label. No AI blobs, meaningless decoration, malformed anatomy, unreadable text, or unsupported claims.

## Phase 3 - questions

For each NCERT page, write exactly 15 NAXRA practice questions:

### Level 1 - five authentic NEET-baseline questions

- One NCERT anchor and one reasoning step.
- 30-50 second target.
- Required pattern: direct fact; definition/statement; structure-function/location; diagram/direct sequence; comparison/exception/misconception.

### Level 2 - five advanced application questions

- At least two NCERT anchors and two reasoning steps.
- 60-90 second target.
- Required pattern: cause-effect; altered condition; two-fact comparison; sequence/diagram inference; misconception diagnosis.

### Level 3 - five high-challenge NCERT reasoning questions

- At least three NCERT anchors, or two anchors plus a meaningful constraint, and at least three reasoning steps.
- 90-150 second target.
- Required pattern: multi-statement; perturbation/what fails next; integrated three-stage sequence; diagram/graph/table/data inference; cross-concept exception/elimination.

All levels require four plausible unique options, exactly one correct option, misconception tags, stepwise solution, why the correct answer is correct, why every other option is wrong, and exact NCERT source anchors. Generated questions are always labelled NAXRA practice, never PYQ.

Balance correct answer positions. Within five questions at one page/level, every A/B/C/D position appears at least once and none more than twice. Across the level bank, position totals differ by at most one. Never allow more than two consecutive identical positions.

## Phase 4 - complete PYQ audit

The PYQ PDF is scanned. Visually locate this chapter's first question, last question, and answer key. Build one manifest row for every printed question. Record exam/year when printed, printed question number, source PDF page, answer-key page, exact transcription, answer, and audit status.

Map each PYQ only to NCERT pages with genuine source anchors. Do not enforce an artificial minimum per page. If a historical question appears in multiple sources, show one canonical card with multiple provenance entries. Do not claim complete until the equation below passes with unresolved=0:

all printed chapter IDs = verified imports + unresolved IDs + documented out-of-chapter IDs

## Phase 5 - source highlights

Every question solution includes Show NCERT source. It switches the centre reader to NCERT, stays on the correct page, scrolls to the exact anchor, and draws a translucent highlight around the relevant line or diagram. The highlight data belongs in the page/source map, not hardcoded in UI components.

## Phase 6 - progress and insights

Implement local-first attempt storage; no API is required. Record correctness, marks (+4/-1/0), elapsed time, attempt number, hint use, page, level, question kind, and misconception. Build after-question, after-page, after-session, and after-chapter insights. Show accuracy, coverage, level split, PYQ performance, weak anchors, revision queue, and next action. With fewer than five attempts, display Not enough evidence yet. Do not invent a mastery score.

## Phase 7 - design and interaction acceptance

Use the shared tokens and component names. Do not introduce a new palette, tab structure, typography scale, card style, spacing system, or interaction pattern. Avoid pure white glare and black surfaces. Verify desktop and mobile, sidebar collapse persistence, NCERT/Notes page lock, all question modes, solutions, source highlights, and insights. Zero console errors/warnings.

## Required outputs

- chapter-manifest.json
- index/app source files
- data/pages.json
- data/coverage-ledger.json
- data/questions.json
- data/pyq-manifest.json
- data/attempt-schema.json
- assets/ncert-pages/
- assets/note-diagrams/
- audits/source-audit.json
- audits/question-audit.json
- audits/pyq-audit.json
- audits/release-report.json
- audits/RELEASE_REPORT.md

Run the shared validator. Do not say complete unless every critical gate passes. If a source question or diagram cannot be verified, keep it unresolved and report the exact blocker rather than fabricating content.

---

