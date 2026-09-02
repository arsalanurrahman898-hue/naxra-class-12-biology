# PYQ Import and Completeness System

The canonical downloaded PYQ book is a 166-page scanned PDF. It has no dependable searchable text or bookmarks, so completeness requires a visual page-by-page source audit.

## Non-negotiable rule

A generated question is never a PYQ. Do not create an artificial minimum PYQ count per NCERT page. If a page has one authentic mapped PYQ, show one. Question volume comes from the 15 authored questions, not unrelated historical questions.

## Chapter import workflow

1. Visually find the chapter start page, final question, and answer-key pages in the source PDF.
2. Create one source-manifest row for every printed question number, including image and multi-statement questions.
3. Transcribe stem and options without silently correcting scientific or printing defects.
4. Record the printed answer and its answer-key page.
5. Verify the answer biologically against NCERT. Conflicts become `source-conflict`; do not silently override.
6. Map the question only to pages containing real source anchors.
7. Canonicalise the same historical question found in multiple books as one question with multiple provenance entries.
8. Run the ID, semantic-duplicate, answer, and page-map validators.

## Required PYQ provenance

```json
{
  "kind": "pyq",
  "canonicalQuestionId": "NEET-2023-BIO-QNN",
  "exam": "NEET",
  "year": 2023,
  "paperCode": null,
  "printedQuestionNo": 17,
  "sourcePdfSha256": "...",
  "sourcePdfPage": 98,
  "answerKeyPage": 101,
  "transcriptionMode": "visual-manual-verified",
  "primaryPage": 7,
  "sourceAnchorIds": ["C12B-02-P07-S03"],
  "auditStatus": "verified"
}
```

## Completeness equation

`all printed chapter question IDs = verified imports + explicitly unresolved IDs + documented out-of-chapter IDs`

The UI may say `complete` only when unresolved is zero and the validator passes. A record count alone is not proof of transcription, answer, provenance, or mapping accuracy.

## Existing Human Reproduction warning

The old module contains 39 PW IDs, but its current audit proves ID presence only. A fresh audit found duplicate records, answer-position leakage, at least one contradictory imported item, one duplicated option pair, and forced cross-page mappings. Do not reuse that bank as the canonical template until it is re-audited inside this system.

