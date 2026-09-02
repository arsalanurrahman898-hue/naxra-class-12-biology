# Student Marks and Insights System

## API decision

Version 1 does not need an API. Save attempts in browser storage so one learner can use the app privately on one device. An API becomes necessary for accounts, cloud backup, cross-device sync, parent/teacher dashboards, classroom analytics, or server-side AI recommendations.

Keep the event schema API-ready from day one.

## Attempt event

```json
{
  "studentId": "local-anonymous",
  "chapterId": "C12B-01",
  "page": 3,
  "questionId": "C12B-01-P03-L2-Q04",
  "questionKind": "practice",
  "level": 2,
  "selectedOptionId": "B",
  "correct": false,
  "marks": -1,
  "elapsedMs": 74200,
  "attemptNumber": 1,
  "usedHint": false,
  "timestamp": "ISO-8601"
}
```

Default marking is +4 correct, -1 incorrect, 0 skipped. The app must show that rule.

## Student-visible insights

- Marks earned, maximum marks, correct, wrong, skipped, attempted.
- Accuracy and average time, separately for Practice and PYQ.
- Page/topic breakdown.
- Level 1, Level 2, Level 3 performance.
- Misconception tags accumulated from chosen wrong options.
- Weak NCERT anchors linked to the matching note block and `Show NCERT source`.
- Recommended next action, not a generic motivational sentence.
- Chapter completion and revision history.

## Transparent diagnostic rules

- Fewer than 5 attempts in a slice: `Not enough evidence yet`.
- L1 accuracy below 60% after >=10 attempts: `Foundation gap`; revisit mapped note blocks.
- L1 >=70% and L2 below 60% after >=10 attempts each: `Application gap`.
- L2 >=65% and L3 below 50% after >=10 attempts each: `Reasoning gap`.
- Ready for mixed chapter test only when each level has sufficient evidence and every NCERT page has been opened or intentionally skipped.

Do not hide coverage inside one fake mastery percentage. Show accuracy, coverage, difficulty, and time as separate evidence. If a composite score is later added, disclose its formula.

## Required views

- `After question`: immediate correctness, explanation, misconception, source link.
- `After page`: page marks, level split, weak anchors, next page/retry action.
- `After session`: attempted range, score, time, revised concepts.
- `After chapter`: full marks report, page heatmap, level breakdown, PYQ accuracy, weak concepts, and prescribed revision queue.

## Privacy and migration

Local storage records remain on the device. Add export/reset controls before public release. When an API is introduced, upload only after account/privacy design is approved; do not silently transmit local attempt history.

