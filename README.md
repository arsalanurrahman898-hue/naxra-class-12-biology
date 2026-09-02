# NAXRA Class 12 Biology Study System

This is the isolated production workspace for the current NCERT Class 12 Biology book. Existing reproductive-system, menstrual-cycle, fertilisation, atlas, and Human Reproduction study code is outside this folder and must not be edited by chapter builders.

## Canonical learning flow

`Choose page -> read NCERT or matching handwritten note -> practise questions -> inspect NCERT source -> receive transparent insight`

The centre reader has a two-state switch: **NCERT | Handwritten Notes**. Both states always use the same page number. Notes never occupy the question panel. The right panel contains **Practice | PYQ | Insights**.

## Current source set

- NCERT: Biology Class XII, Reprint 2026-27, 13 chapters and 226 rendered chapter pages in this source pack.
- Canonical NCERT archive: [`lebo1dd.zip`](https://ncert.nic.in/textbook/pdf/lebo1dd.zip); local archive hash and per-chapter hashes are recorded in `system/NCERT_SOURCE_AUDIT.md`.
- PYQ: one canonical 166-page scanned PW 12-year Biology book copy.
- Duplicate downloads were not copied.

See `SOURCE_MANIFEST.json` for filenames, page counts, hashes, ownership, and status.

## Consistency contract

Every builder - Codex, Anti-Gravity, or a human - must use the same files under `system/`, the same schemas under `templates/`, and the same validator under `scripts/`. A chapter is not complete because it looks similar. It is complete only when the release validator passes and visual browser QA is recorded.

## Folder boundary

- Builders may write only inside their assigned `chapters/<chapter-id>/` folder.
- `system/`, `templates/`, `scripts/`, and `sources/` are shared read-only inputs during chapter production.
- Do not import Human Reproduction question/data files: they contain chapter-specific IDs and mappings.
- Human Reproduction is a visual reference only until it is migrated and re-audited against this system.

## Build ownership

The default ownership split is recorded in `CHAPTER_OWNERSHIP.md`. It can be reassigned by editing only that file and `SOURCE_MANIFEST.json` before chapter work begins.
