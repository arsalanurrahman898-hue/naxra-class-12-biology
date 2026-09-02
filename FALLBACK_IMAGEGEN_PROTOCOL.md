# Built-in image-generation protocol

This is the fallback for pages that cannot be generated in the single GPT Web chat because the image quota or browser control is unavailable.

## Per-page contract

- Attach exactly one local NCERT raster for the page being generated.
- Produce one new PNG teaching note, not an NCERT screenshot, crop, or transcription.
- Preserve every page-specific fact, number, named example, section heading, caption, label and exception.
- Convert prose into concise handwritten bullets, comparison tables, concept ladders, flowcharts and short callout boxes.
- Add one or more simple hand-drawn explanatory visuals when the page’s content supports them. These visuals must teach the mechanism or relationship; they must not be decorative or borrowed from another page.
- Keep the established NAXRA system: warm ruled ivory paper, dark navy handwriting, restrained pastel accents, readable margins, exactly two columns and no SVG substitution.
- Use one fixed portrait canvas for every released raster: 1024×1536 pixels (2:3 aspect ratio). The reader also renders a 2:3 frame so legacy sheets cannot change page geometry.

## Reject conditions

Reject and regenerate if the sheet is a raw page clone, contains long copied paragraphs, has an unrelated decorative mark, adds unsupported facts or diagrams, has a wrong label/pointer/ratio, clips content, uses a third column, has an illegible/tiny text area, or is not exactly 2:3 portrait.

## Release gate

Only a page with a local project PNG, a page-level PASS audit record, and a successful `validate-label-audit-evidence.cjs` run may be referenced from `handwritten-notes.js`. PENDING/REJECTED drafts remain outside the active asset set.
