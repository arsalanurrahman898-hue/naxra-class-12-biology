# Level 1, Level 2, and Level 3 Question System

Every NCERT page stores exactly 50 NAXRA practice items: 20 Level 1, 15 Level 2, and 15 Level 3. A study session displays exactly 15: five from each level. Authentic PYQs are additional and are never counted inside either number.

## Offline pool and session rotation

- Questions are generated, reviewed, and saved during chapter production; the learner app does not call an AI model at study time.
- The default session is always 5 L1 + 5 L2 + 5 L3.
- Within each level, deterministic batches of five rotate without repeats until that level's stored pool is exhausted.
- The next batch index is saved locally. An account API is optional later for cross-device sync, not required for scoring or rotation.
- Every derived retrieval form retains `derivedFrom` and the same source anchors as its expert-authored parent; it may reverse recall or diagnose an error, but may not add a new biological claim.

## Shared rules for all levels

- Four non-empty, meaningfully different options; exactly one correct option.
- Every question links to resolvable NCERT source-anchor IDs.
- Difficulty comes from biological reasoning, not obscure vocabulary, double negatives, or facts outside NCERT.
- Every solution explains the reasoning, why the answer is correct, why each distractor is wrong, the tested misconception, and the NCERT source anchor.
- Generated questions always carry `NAXRA practice`; only audited historical questions carry `PYQ`.
- Rewording the same fact at three levels is duplication, not progression.

## Level 1 - NEET baseline

Level 1 is real NEET baseline, not an elementary school quiz.

- Exactly one primary NCERT anchor.
- One declared reasoning step.
- Target solving time: 30-50 seconds.
- Distractors come from the same biological category and represent close NCERT confusions.

Required five-question pattern per page:

1. Direct NCERT fact with close distractors.
2. Term/definition or statement recognition.
3. Structure-function or location relationship.
4. Diagram label or direct sequence.
5. Comparison, exception, or common misconception.

## Level 2 - connected application

Level 2 is harder than standard NEET baseline.

- At least two explicit NCERT anchors.
- At least two declared reasoning steps.
- Target solving time: 60-90 seconds.
- It cannot be solved by spotting one memorised phrase.

Required five-question pattern per page:

1. Cause-effect connection.
2. Applied altered condition: what changes and why.
3. Two-fact comparison.
4. Sequence or diagram inference.
5. Misconception diagnosis using two connected facts.

## Level 3 - high-challenge NCERT reasoning

Level 3 is deliberately harder than Level 2 while remaining NCERT-grounded.

- At least three NCERT anchors, or two anchors plus one meaningful condition/exception constraint.
- At least three declared reasoning steps.
- Target solving time: 90-150 seconds.
- Options must remain plausible after the first reasoning step; elimination requires completing the chain.

Required five-question pattern per page:

1. Multi-statement evaluation with one correct combination.
2. Perturbation: if one event fails, what valid consequence follows next.
3. Integrated three-stage sequence.
4. Diagram, graph, table, or constrained data inference.
5. Cross-concept exception/elimination.

## Answer-position control

For every displayed five-question level batch:

- every answer position A/B/C/D appears at least once;
- no position appears more than twice;
- the same position cannot be correct more than twice consecutively.

Across each complete stored level pool, answer positions must differ by at most one. Answer order is shuffled only after content review; the answer ID remains stable.

## Required question record

```json
{
  "id": "C12B-01-P03-L2-Q04",
  "kind": "practice",
  "primaryPage": 3,
  "supportingPages": [2],
  "level": 2,
  "format": "sequence-inference",
  "conceptIds": ["concept-a", "concept-b"],
  "sourceAnchorIds": ["C12B-01-P03-S07", "C12B-01-P02-F01"],
  "difficultyEvidence": {"anchorCount": 2, "reasoningSteps": 2, "skill": "application"},
  "stem": "...",
  "options": [
    {"id":"A","text":"...","misconceptionTag":"..."},
    {"id":"B","text":"...","misconceptionTag":"..."},
    {"id":"C","text":"...","misconceptionTag":"..."},
    {"id":"D","text":"...","misconceptionTag":"..."}
  ],
  "correctOptionId": "C",
  "solution": {
    "reasoningSteps": ["...", "..."],
    "whyCorrect": "...",
    "whyOthersWrong": {"A":"...","B":"...","D":"..."},
    "nextNoteBlockId": "NB-03-04"
  }
}
```

## Automatic failure conditions

Missing fields, duplicate IDs, unjustified near-duplicate stems, repeated option text, multiple defensible answers, incorrect answer keys, cosmetic level upgrades, unsupported terminology, unresolved anchors, missing distractor explanations, answer-position leakage, an incorrect 20/15/15 stored composition, or a session other than 5/5/5 all fail release.
