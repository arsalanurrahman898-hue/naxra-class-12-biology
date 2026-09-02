# Luna Content Release Guardrails

Status: mandatory for every Class 12 Biology chapter. Luna may author content, but Luna may not certify or release its own output.

## 1. Non-negotiable student-facing language

Every practice question must read like a real NEET question. The following authoring language is forbidden inside a student-facing stem or option:

- `NCERT point`, `source point`, `source wording`, `source line`, `source fact`
- `Which wording matches NCERT?`, `copied accurately`, `exact NCERT statement`
- `Which page-N question...`, `retrieval variation`, `reviewed pattern`
- distractors prefixed with `the page states the opposite relationship`, `unrelated case`, or `unsupported condition`
- duplicated placeholders such as `source point NCERT point 4`
- authoring chips such as `NCERT-GROUNDED` and `RETRIEVAL VARIATION` inside a question card

`NCERT` may appear in provenance, the source button, or an explanation citation. It must not be used as a substitute for writing the biology question.

## 2. Required NEET shapes

Before choosing a question shape, verify that the tested concept is explicitly inside the current official NEET syllabus. A sentence appearing in the NCERT PDF is not automatically an examinable concept. Unit introductions, chapter-order lists, scientist biographies, publisher text, and navigation prose must not produce practice questions.

Use a deliberate mix. Repeating one template fifty times is a release failure.

### Level 1 - NEET baseline

- direct biological fact, definition, structure-function, location, sequence, diagram label, or one-step calculation
- one NCERT concept, one reasoning step
- plausible same-domain distractors; no joke, wrapper, or obviously malformed option
- target solving time: 30-50 seconds

### Level 2 - linked reasoning

- two linked facts, cause-effect, exception, misconception diagnosis, application, or two-statement analysis
- usually two reasoning steps
- distractors must correspond to real confusions from the same topic
- target solving time: 50-90 seconds

### Level 3 - hard but syllabus-grounded

- multi-statement, assertion-reason, match-list, data/diagram inference, perturbation, or cross-concept integration
- at least two source anchors unless the item is a genuine numerical/diagram inference
- difficulty comes from integration, not from obscure wording or authoring jargon
- target solving time: 90-150 seconds

## 3. Per-page bank rules

- The released bank may store 50 questions per NCERT page: 20 Level 1, 15 Level 2, 15 Level 3.
- The study session displays 15: five from each level.
- Every stored item must independently pass. Hidden or later-rotation items are not exempt.
- Paraphrases that ask the same fact with the same answer and distractors count as duplicates.
- No single source anchor may dominate a page merely to reach a numerical quota.
- If a page does not support 50 defensible items, mark the shortfall. Never manufacture filler.

## 4. Question evidence record

Each item must have:

- stable unique ID, page, level, format, four unique options, valid key, and a complete explanation
- one or more source anchor IDs tied to the local NCERT page text
- an explicit `neetSyllabusUnit` mapping to the current official NMC/NTA syllabus; generic labels such as `Biology` or `Class 12` are insufficient
- a reviewer status: `DRAFT`, `SOURCE_VERIFIED`, `NEET_REVIEWED`, or `RELEASED`
- no `RELEASED` status until source grounding, answer correctness, distractor quality, difficulty, and student wording have all passed

Automated checks can reject an item. They cannot by themselves promote an item to `RELEASED`.

## 5. PYQ rules

- Transcribe the printed question and options; do not rewrite a PYQ into a cleaner invented version.
- Store printed question number, exam/year, local book name, photographed question page, key page, and mapped NCERT page.
- Verify the answer against the photographed key, not general knowledge or an earlier script.
- Preserve source-book typos or duplicated options in transcription and flag them in provenance instead of silently repairing the historic question.
- A missing question scan or key scan is a hard release failure.
- A count of PYQs is never proof that no PYQ was missed; maintain an item-by-item ledger in printed order.
- Read the photographed answer key and record its highest contiguous printed question number. The stored PYQ numbers must then cover every integer from `1` through that number exactly once.
- If the key proves that a question exists but the corresponding question page is absent, list the missing printed numbers and quarantine the chapter. Never reconstruct stems or options from an explanation.

## 6. Highlight rules

- Highlight a meaningful claim, number-plus-unit, relationship, exception, or complete definition - never an isolated unit or random word.
- Coordinates must be derived from the rendered page and visually inspected. Do not guess percentages.
- Each color represents one coherent claim. A color must not spill into another paragraph, figure, margin, or unrelated line.
- Reject zero-width, ultra-thin, out-of-bounds, duplicated, or overlapping fragments.
- Every highlighted page needs a current screenshot at the release viewport and a reviewer verdict.
- Static coordinate validation is necessary but not visual proof.

## 7. Release statuses

- `READY`: all content and browser gates pass.
- `QUARANTINED`: content exists but one or more student-safety or correctness gates fail; do not rotate it into practice.
- `NOT_BUILT`: the feature or evidence does not exist.
- `VISUAL_REVIEW_PENDING`: static checks pass but screenshot/browser review is incomplete.

The UI must never label a quarantined bank as complete.
The correct option and explanation must remain hidden until the learner submits an option.

## 8. Required release command

From the repository root:

```powershell
node tools/fresh_luna_audit.cjs
node tools/luna_release_gate.cjs
```

Both commands must exit 0. The reviewer then completes the browser screenshot checklist. HTTP 200, a question count, or a clean console alone is not release proof.

## 9. Luna working contract

1. Read the exact local NCERT page and its diagrams.
2. Extract source claims before authoring questions.
3. Write the first 15 questions by hand-quality reasoning before expanding the bank.
4. Run the independent audit.
5. Repair every failed item; never weaken the gate to make a bad item pass.
6. Verify PYQs against photographed pages and answer keys.
7. Inspect highlights in the browser.
8. Submit the ledger and evidence to a different reviewer.
9. Release only after that reviewer changes the registry to `READY`.

If Luna cannot prove a claim, key, coordinate, or difficulty level, it must mark the item `DRAFT` or the chapter `QUARANTINED`.
