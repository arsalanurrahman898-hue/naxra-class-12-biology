# Real handwritten-note production status

Updated: 2026-08-30

## Source lock

- Authoritative Biology chapter PDFs: `sources/ncert/chapter-pdfs/lebo101.pdf` through `lebo113.pdf`.
- Chapter 1 PDF is marked **Reprint 2026-27**.
- The downloaded `lebo102.pdf` and project `lebo102.pdf` have the same SHA-256 hash.
- Chapter 1 PDF pages 1-2 are Unit VI front matter (unit overview and Panchanan Maheshwari profile). Actual Chapter 1 content begins on PDF / printed page 3.

## Raster-note gate

A real handwritten note is counted as accepted only when:

1. it is a generated PNG rather than HTML/CSS handwriting simulation;
2. every source statement and numerical value on the matching NCERT page is checked;
3. the functional drawing is anatomically/botanically correct;
4. the app loads the PNG at the correct page and suppresses the CSS fallback;
5. the full-sheet zoom loads the 1024-pixel source;
6. a source ledger and SHA-256 proof exist.

## Chapter 1 current raster sheets

| Printed page | Asset | State | Review result |
| ---: | --- | --- | --- |
| 3 | `printed-page-03-reviewed-draft-v1.png` | REVIEWED IMAGE DRAFT | Core source present; specific bee and one inference require final decision. |
| 4 | `printed-page-04-reviewed-draft-v1.png` | REVIEWED IMAGE DRAFT | Source sequence complete; anther/ovule wording should be explicit. |
| 5 | `printed-page-05-reviewed-draft-v1.png` | REVIEWED IMAGE DRAFT | Structure complete; previews one later-page male-gametophyte term. |
| 6 | `printed-page-06-accepted-v1.png` | SOURCE-LEDGER ACCEPTED | PMC-to-pollen sequence, ploidy and continuing activity verified. |
| 7 | `printed-page-07-accepted-v1.png` | SOURCE-LEDGER ACCEPTED | 25-50 micrometre range, wall/cells, >60%, and allergy example verified. |
| 8 | `printed-page-08-reviewed-draft-v1.png` | REVIEWED IMAGE DRAFT | Source complete; cryostorage box contains extra handling details. |
| 9 | `printed-page-09-accepted-v2.png` | SOURCE-LEDGER ACCEPTED | Corrected hilum, ovule anatomy, examples and continuing sentence verified. |
| 10 | `printed-page-10-accepted-v2.png` | SOURCE-LEDGER ACCEPTED | Corrected meiosis I/dyad versus meiosis II/tetrad sequence; MMC, monosporic development and ploidy checked. |

Current real-image count: **8 generated and integrated** = **4 accepted + 4 reviewed drafts**.

Legacy visual assets under `assets/note-diagrams/` are not release evidence and are no longer used as a fallback by the renderer. Ungenerated pages show an explicit image-pending state instead of displaying those files.

The remaining source pages and both chapter master sheets still require real handwritten image generation and the same acceptance gate. Existing HTML/CSS notebook drafts are scaffolding only and are not counted as final handwritten notes.

## Queued generation work

Page-specific prompts for all **226** source pages across **13** chapters are prepared in `system/handwritten-image-prompts/`. They are source-locked prompt inputs only; they do not count as generated images. Page 11 was queued when the built-in Plus image-generation limit returned HTTP 429.

Chapter 1 printed page 11 is now source-locked with a pending ledger at `chapters/01-sexual-reproduction-in-flowering-plants/audits/notes/page-11-handwritten-ledger.json`; it has no placeholder image.

The built-in image generator returned HTTP 429 (`usage_limit_reached`) while page 11 was being generated on 2026-08-30. The corrected prompt remains queued; no SVG/CSS substitute was inserted.
