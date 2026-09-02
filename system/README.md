# Shared System - Read Only During Chapter Builds

These are the canonical production rules:

1. `DESIGN_SYSTEM.md` and `design-tokens.css` - identical layout and visual language.
2. `CONTENT_AND_NOTES_SYSTEM.md` - one note page per NCERT page and zero-line-omission ledger.
3. `QUESTION_SYSTEM.md` - exact L1/L2/L3 construction, solution, balance, and anti-duplication rules.
4. `PYQ_AUDIT_SYSTEM.md` - visual source audit and completeness proof.
5. `INSIGHTS_SYSTEM.md` - local-first marks and diagnostic insights.
6. `QUALITY_GATES.md` - release requirements.
7. `MODEL_ROUTING.md` - model/effort selection.

The runnable reference shell is `../templates/app-shell/`. The Anti-Gravity prompt is `../templates/ANTIGRAVITY_CHAPTER_MASTER_PROMPT.md`.

Consistency is guaranteed only when a builder starts from the shared shell, imports the shared tokens, follows these data contracts, and passes the validator plus browser visual QA. A visually similar screenshot without those checks is not an accepted chapter.

