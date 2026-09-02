# NAXRA Visual Label Audit Protocol

Every generated handwritten-note raster must pass a fresh visual audit before it is marked active.

## Checks

1. Compare the active PNG with the matching current NCERT page raster and `source-notes.js`.
2. Verify every visible label: spelling, terminology, leader-line target, and figure caption.
3. Verify that each diagram shows the source structure or process in the correct order and location.
4. Check for omissions, invented claims, ambiguous arrows, unreadable text, clipping, overlap, and random diagrams.
5. Check that the NAXRA layout remains exactly two columns with restrained pastel emphasis; no third column or decorative filler.

## Release states

- `PASS`: label, claim, source-coverage, and visibility checks all pass.
- `REJECTED`: the raster is retained with a reason suffix and is never wired as active.
- `PENDING`: the asset exists but the fresh visual audit is incomplete.

## Correction rule

If a label or claim is wrong, preserve the rejected PNG, regenerate from the current NCERT source image with a narrowly scoped correction, inspect the replacement at original resolution, and update the page ledger with both the active asset and the rejected asset. Do not silently repair a raster by changing metadata.

## Current audit ownership

The dedicated `reproductive_health_label_audit` agent performs the fresh image review and writes chapter-level JSON evidence under each chapter's `audits/notes/` directory. A page is not complete until that evidence exists.
