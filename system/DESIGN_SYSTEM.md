# NAXRA Study Workspace Design System

## Immutable information architecture

Desktop has three regions:

1. **Chapter rail** - 264 px expanded, 72 px collapsed. Contains chapter/page navigation and a visible collapse button.
2. **Study reader** - the largest region. Its segmented switch is `NCERT | Handwritten Notes`. Both states show the same active page.
3. **Learning panel** - contains `Practice | PYQ | Insights`. Notes never appear here.

Changing the active NCERT page updates the note, question, PYQ, highlight, and insight context to that same page. Switching NCERT to Notes must not reset answers or scroll the question panel.

## Required components

- `AppHeader`: brand, chapter title, progress, source-status indicator.
- `ChapterRail`: collapsible; expanded state shows topics and page labels; collapsed state shows numbered page icons with accessible labels.
- `StudyModeSwitch`: exactly two options - NCERT and Handwritten Notes.
- `PageStepper`: previous, `Page x of N`, next, and horizontal page chips.
- `NcertPage`: rendered page image plus optional source-highlight overlay.
- `NotePage`: one-to-one note page rendered from structured text and hand-drawn diagram assets.
- `LearningTabs`: Practice, PYQ, Insights.
- `QuestionCard`: source badge, level/format, stem, four options, submit/reveal, solution, Show NCERT source.
- `InsightCard`: transparent metric, evidence threshold, weak concept, and next action.

## Visual tokens

The actual tokens are in `design-tokens.css`. Builders must import that file; do not recreate colors in chapter CSS.

- Avoid pure white page-filling surfaces and pure black backgrounds.
- Body is soft blue-grey; panels are mist, mint, and warm paper.
- Main text is dark slate-blue. Secondary text must still meet accessible contrast.
- One colour has one meaning: mint=progress/correct, blue=source/navigation, amber=attention, rose=incorrect.
- Notes use warm paper with subtle ruled lines. Decorative textures must never reduce text contrast.

## Typography

- UI: `Inter`, `DM Sans`, or system sans fallback.
- Notes: a readable handwritten font only for headings/emphasis; body text must remain highly legible and selectable.
- Minimum desktop body 14 px, question body 15 px, solution 14 px, control label 12 px.
- Do not place essential text inside AI-generated images. Diagram labels are HTML/SVG overlays or carefully verified raster labels.

## Handwritten note page

- One structured note page for every NCERT PDF page.
- A4 portrait visual ratio; the reader scales without cropping.
- Header: chapter, NCERT page, note page.
- Sections: line-complete explanation, mechanism/why block, hand-drawn diagram, NCERT wording/trap, three-line recall.
- Diagrams support the written material; they do not replace missing NCERT lines.
- Enrichment must be in a visibly separate `Concept Builder` box and must not be tested as NCERT content.

## Source highlighting

`Show NCERT source` changes the study mode to NCERT, keeps the same page, scrolls to the mapped anchor, and draws a translucent highlight around the exact line/diagram region. It never highlights an unrelated page merely to meet a PYQ quota.

## Responsive behaviour

- >= 1200 px: full three-region layout.
- 900-1199 px: collapsed rail by default; reader and learning panel remain side by side.
- < 900 px: reader first, learning panel below; sticky Study/Questions switch; page identity remains visible.
- Touch targets are at least 44 x 44 px. Keyboard focus is always visible.

## Consistency acceptance

A chapter fails visual consistency when it changes tokens, component dimensions, tab names, page-switch behaviour, note structure, badges, or question interaction. A screenshot comparison is required at desktop and mobile widths.

