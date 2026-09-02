# Page Content and Handwritten Notes System

## One-to-one page rule

If a chapter PDF contains `N` NCERT pages, the chapter must contain exactly `N` note records and exactly `N` rendered note pages. Page `P` in Notes is always the companion of page `P` in NCERT.

## What "no NCERT line missed" means

Before writing notes, split every source page into auditable anchors:

- heading/subheading
- instructional sentence or tightly connected sentence group
- figure and every printed label
- figure caption
- table row/column meaning
- activity/example/boxed content
- explicit sequence, number, exception, or comparison

Running headers, page numbers, publisher/legal text, and decorative marks are not learning anchors. Everything else must be classified as `covered`, `repeated`, or `not-in-learning-scope` with a reason. Blank status is a release failure.

Anchor IDs use `C12B-CC-PNN-SNN`, for example `C12B-01-P03-S07`. Figure anchors use `F`, labels use `L`, and tables use `T`.

## Coverage ledger

Each page stores:

```json
{
  "page": 3,
  "anchors": [
    {
      "id": "C12B-01-P03-S07",
      "type": "sentence",
      "sourceSummary": "short private audit paraphrase",
      "noteBlockIds": ["NB-03-04"],
      "questionIds": ["C12B-01-P03-L1-Q02"],
      "status": "covered"
    }
  ]
}
```

The source audit may store a short paraphrase or local extraction pointer. The student interface shows the licensed/local NCERT page rather than reproducing the whole book as hidden HTML.

## Note construction order

1. Inspect the rendered NCERT page, including diagrams and captions.
2. Create all source anchors.
3. Draft accurate structured note blocks that collectively cover every anchor.
4. Add mechanism/why explanations only after coverage is complete.
5. Add one or more useful hand-drawn diagrams.
6. Add NCERT traps, memory cues, and a three-line recap.
7. Render the note page in the shared NotePage component.
8. Run coverage and visual validators.

## Required note blocks

- `Page focus`: what the page teaches.
- `NCERT line-by-line`: clear paraphrase of every learning anchor.
- `Why / mechanism`: causal connection where NCERT compresses a step.
- `Hand-drawn visual`: only if it improves understanding.
- `NCERT wording / common trap`: exact distinction students confuse.
- `Recall in 30 seconds`: maximum three bullets.
- Optional `Concept Builder`: deeper information, visibly labelled as beyond NCERT.

## Hand-drawn visual rules

- Generate the illustration separately from the body text.
- No meaningless AI blobs, malformed anatomy, invented arrows, or decorative diagrams.
- Use a clean off-white paper background, dark slate pencil/ink, muted biology colours, and consistent line weight.
- Keep labels as editable overlays where possible; inspect every label against the visible structure.
- A diagram cannot be marked ready until its scientific claim, label placement, readability, and browser rendering are verified.

## Notes quality gate

The page fails if an anchor is uncovered, a note adds unsupported NCERT claims without an enrichment label, the note image contains unreadable text, the diagram conflicts with the source, the note page number differs from the NCERT page number, or switching modes changes the active page.

