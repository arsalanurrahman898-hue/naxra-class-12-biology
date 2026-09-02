# ChatGPT Visual Notes Batch Protocol

## Goal

Create one handwritten visual-notes sheet for every NCERT page while preserving every source statement, keeping added teaching explanations separate, and maintaining one NAXRA design system across all chapters.

## Model and workflow

Use ChatGPT High for source decomposition and prompt construction. A full notes sheet is never accepted from a one-shot image prompt.

1. Extract one NCERT PDF page and preserve its printed page number.
2. Split the page into atomic source facts (`F01`, `F02`, ...).
3. Build a coverage blueprint containing page copy, diagrams, flows, insights and an omission map.
4. Require the blueprint to map every atomic fact to a visible notes zone.
5. Generate the tall portrait notes sheet from the verified blueprint.
6. Audit the rendered image against the source page, not against the model's self-reported score.
7. Reject misspellings, altered numbers, invented relationships, missing facts and misleading arrows.
8. Apply only localised corrections with high input fidelity. Do not regenerate a correct page wholesale to fix one label.

## Fixed NAXRA design system

- Tall portrait handwritten sheet: approximately `934 x 1683` or `935 x 1683`.
- Warm ivory paper and dark charcoal handwriting.
- Dusty violet for headings.
- Muted teal for biology structures and causal processes.
- Pale yellow for definitions, quantities and qualifiers.
- Soft coral for warnings, exceptions and NEET traps.
- Thin hand-drawn borders and arrows.
- No neon, gradients, glossy 3D blobs, fake stickers or decorative clutter.
- The title and page identity span the full width at the top.
- Below the title there are exactly **two vertical columns**: left and right. Never create a third column or a mosaic of small cards.
- Left column (about 54%): NCERT facts in reading order with purposeful hand-drawn diagrams, labelled boxes or comparisons.
- Right column (about 46%): why/how flowcharts, visual representation, clearly labelled Concept Insight, PYQ/NEET Insight and 20-second revision.
- Boxes and flowcharts are encouraged inside the two columns. They must support learning and may not form an extra column or decorative card mosaic.
- Each column may contain at most three large stacked sections. A section may use short bullets, but it must not become a grid of mini-panels.
- When a source page is dense, increase the canvas height or continue on a clearly linked second sheet. Never solve density by shrinking handwriting or adding columns.
- Keep generous whitespace and use one dominant visual hierarchy: page title, section heading, body copy.

## Source and insight separation

`Concept Insight` may explain a missing why/how link, but it must be labelled as added clarification. It cannot silently replace an NCERT sentence.

`PYQ / NEET Insight` may contain source-backed testable patterns and traps. Never invent a PYQ year, exam session, frequency claim or question source. Verified PYQs remain linked from the local PYQ bank.

When a sentence continues on the next NCERT page, the sheet must show a next-page bookmark and must not invent the continuation.

## Acceptance gate

A page passes only when all conditions are true:

- Every atomic source fact has a visible destination.
- Every number and qualifier is exact, including words such as `generally`, `more than`, `may` and `most`.
- Biological labels, arrows and causal direction are correct.
- Added explanation is visibly separated from source content.
- PYQ insights contain no fabricated provenance.
- Handwriting is readable at the image's native resolution.
- The sheet has exactly two columns below its full-width title; multi-panel mosaics and tiny-card layouts are rejected.
- No column has more than three large stacked sections, and the text remains comfortable rather than overwhelming.
- The NAXRA palette and two-column structure match the production design system. Earlier multi-panel samples are reference evidence only, not approved layout templates.
- The app presents the tall sheet with zoom and scroll; it must not shrink the page into unreadable text.

## Sample-test evidence

### Chapter 1, source PDF page 7

- One-shot image request: failed after 3 minutes 24 seconds and produced no usable image.
- Ledger-first run: 46 atomic source facts mapped and rendered.
- Accepted sample: `assets/visual-notes/samples/ch01-page07-chatgpt-ledger-sample.png`.

### Chapter 7, source PDF page 4 / printed page 130

- Ledger-first run: 69 atomic source facts mapped.
- Initial image exposed a malformed vector-control label, incomplete food/water wording and a misleading severe-typhoid arrow.
- Whole-image regeneration introduced new PYQ-box wording errors and was rejected.
- Localised high-fidelity correction preserved the correct sheet and fixed the three defects.
- Accepted sample: `assets/visual-notes/samples/ch07-page04-chatgpt-ledger-sample-final.png`.

## Batch prompt skeleton

```text
Act as a senior NCERT Biology editor, NEET teacher, information architect and handwritten-notes art director.

Create a coverage blueprint for ONE visual-notes sheet from:
[CHAPTER]
[SOURCE PDF PAGE]
[PRINTED NCERT PAGE]

Do not generate the image yet.

Return:
1. Atomic source ledger.
2. Exact concise handwritten page copy.
3. Visual map assigning every fact to text, diagram, comparison or flowchart.
4. Clearly separated Concept Insights.
5. Clearly separated PYQ / NEET Insights with no invented provenance.
6. Omission map showing the visible destination of every fact.
7. One self-contained final image prompt using the fixed NAXRA design system.

SOURCE FACTS:
[ATOMIC SOURCE CONTENT]

ADDED EXPLANATIONS:
[SOURCE-BOUNDED WHY/HOW LINKS]

REQUIRED VISUALS:
[DIAGRAMS, COMPARISONS AND FLOWS]

Prove zero omissions before preparing the final image prompt.
```

After the blueprint passes, send:

```text
Use the verified coverage blueprint and the final image prompt you just produced. Generate the actual high-resolution tall portrait handwritten visual-notes image now. Render the image only. Do not repeat the blueprint.
```
