import fs from 'node:fs';
import path from 'node:path';

const chapterDir = path.resolve(process.argv[2] || '');
if (!process.argv[2] || !fs.existsSync(chapterDir)) {
  console.error('Usage: node scripts/validate-chapter.mjs <chapter-folder>');
  process.exit(2);
}

const errors = [];
const warnings = [];
const checks = {};
const requiredFiles = [
  'chapter-manifest.json',
  'data/pages.json',
  'data/coverage-ledger.json',
  'data/questions.json',
  'data/pyq-manifest.json'
];

const exists = rel => fs.existsSync(path.join(chapterDir, rel));
const readJson = rel => {
  try { return JSON.parse(fs.readFileSync(path.join(chapterDir, rel), 'utf8')); }
  catch (error) { errors.push(`${rel}: invalid or unreadable JSON - ${error.message}`); return null; }
};
const normalise = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const unique = values => new Set(values).size === values.length;

for (const rel of requiredFiles) if (!exists(rel)) errors.push(`Missing required file: ${rel}`);
if (errors.length) finish();

const manifest = readJson('chapter-manifest.json');
const pagesDoc = readJson('data/pages.json');
const coverageDoc = readJson('data/coverage-ledger.json');
const questionsDoc = readJson('data/questions.json');
const pyqDoc = readJson('data/pyq-manifest.json');
if ([manifest, pagesDoc, coverageDoc, questionsDoc, pyqDoc].some(value => !value)) finish();

const pageCount = Number(manifest?.ncert?.expectedPages);
const pages = Array.isArray(pagesDoc) ? pagesDoc : pagesDoc.pages;
const coveragePages = Array.isArray(coverageDoc) ? coverageDoc : coverageDoc.pages;
const questions = Array.isArray(questionsDoc) ? questionsDoc : questionsDoc.questions;
const pyqs = Array.isArray(pyqDoc) ? pyqDoc : pyqDoc.questions;

if (!Number.isInteger(pageCount) || pageCount < 1) errors.push('Manifest expectedPages must be a positive integer.');
if (!Array.isArray(pages)) errors.push('data/pages.json must contain a pages array.');
if (!Array.isArray(coveragePages)) errors.push('data/coverage-ledger.json must contain a pages array.');
if (!Array.isArray(questions)) errors.push('data/questions.json must contain a questions array.');
if (!Array.isArray(pyqs)) errors.push('data/pyq-manifest.json must contain a questions array.');
if (errors.length) finish();

const expectedNumbers = Array.from({length: pageCount}, (_, index) => index + 1);
const actualNumbers = pages.map(item => item.page).sort((a,b) => a-b);
if (JSON.stringify(actualNumbers) !== JSON.stringify(expectedNumbers)) errors.push(`Page records must be exactly 1..${pageCount}.`);
if (coveragePages.length !== pageCount) errors.push(`Coverage ledger has ${coveragePages.length} pages; expected ${pageCount}.`);

const anchorIds = new Set();
const noteBlockIds = new Set();
for (const page of pages) {
  if (!page.note?.id || !Array.isArray(page.note?.blocks) || !page.note.blocks.length) errors.push(`Page ${page.page}: missing structured note blocks.`);
  for (const block of page.note?.blocks || []) {
    if (!block.id) errors.push(`Page ${page.page}: note block missing id.`);
    else if (noteBlockIds.has(block.id)) errors.push(`Duplicate note block id: ${block.id}`);
    else noteBlockIds.add(block.id);
  }
  for (const anchor of page.anchors || []) {
    if (!anchor.id) errors.push(`Page ${page.page}: anchor missing id.`);
    else if (anchorIds.has(anchor.id)) errors.push(`Duplicate anchor id: ${anchor.id}`);
    else anchorIds.add(anchor.id);
    if (!['covered','repeated','not-in-learning-scope'].includes(anchor.status)) errors.push(`${anchor.id || `Page ${page.page} anchor`}: invalid/blank coverage status.`);
    if (anchor.status === 'covered' && (!Array.isArray(anchor.noteBlockIds) || !anchor.noteBlockIds.length)) errors.push(`${anchor.id}: covered anchor has no note block.`);
    if (anchor.bbox) {
      for (const key of ['x','y','width','height']) if (!(Number(anchor.bbox[key]) >= 0 && Number(anchor.bbox[key]) <= 1)) errors.push(`${anchor.id}: bbox ${key} must be normalised 0..1.`);
    }
  }
}
for (const page of pages) for (const anchor of page.anchors || []) for (const blockId of anchor.noteBlockIds || []) if (!noteBlockIds.has(blockId)) errors.push(`${anchor.id}: unresolved note block ${blockId}.`);

const qIds = new Set();
const stems = new Map();
const answerSequence = [];
const requiredFormats = {
  1: ['direct-fact','term-definition','structure-function-location','diagram-sequence','comparison-exception-misconception'],
  2: ['cause-effect','applied-condition','two-fact-comparison','sequence-diagram-inference','misconception-diagnosis'],
  3: ['multi-statement','perturbation','integrated-sequence','diagram-graph-data-inference','cross-concept-exception']
};

for (const q of questions) {
  if (!q.id || qIds.has(q.id)) errors.push(`Duplicate/missing question id: ${q.id || '(blank)'}`); else qIds.add(q.id);
  const stemKey = normalise(q.stem);
  if (!stemKey) errors.push(`${q.id}: empty stem.`);
  else if (stems.has(stemKey)) errors.push(`${q.id}: exact duplicate stem of ${stems.get(stemKey)}.`);
  else stems.set(stemKey, q.id);
  if (q.kind !== 'practice') errors.push(`${q.id}: generated bank may contain only kind=practice.`);
  if (![1,2,3].includes(q.level)) errors.push(`${q.id}: invalid level.`);
  if (!Number.isInteger(q.primaryPage) || q.primaryPage < 1 || q.primaryPage > pageCount) errors.push(`${q.id}: invalid primaryPage.`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`${q.id}: exactly four options required.`);
  const optionIds = (q.options || []).map(option => option.id);
  const optionTexts = (q.options || []).map(option => normalise(option.text));
  if (!unique(optionIds) || !unique(optionTexts) || optionTexts.some(text => !text)) errors.push(`${q.id}: option ids/text must be non-empty and unique.`);
  if (!optionIds.includes(q.correctOptionId)) errors.push(`${q.id}: correctOptionId does not resolve.`);
  answerSequence.push(q.correctOptionId);
  if (!Array.isArray(q.sourceAnchorIds) || !q.sourceAnchorIds.length) errors.push(`${q.id}: missing source anchors.`);
  for (const anchorId of q.sourceAnchorIds || []) if (!anchorIds.has(anchorId)) errors.push(`${q.id}: unresolved source anchor ${anchorId}.`);
  const minAnchors = q.level === 1 ? 1 : q.level === 2 ? 2 : 2;
  const minSteps = q.level === 1 ? 1 : q.level === 2 ? 2 : 3;
  if ((q.difficultyEvidence?.anchorCount ?? 0) < minAnchors) errors.push(`${q.id}: insufficient anchor count for L${q.level}.`);
  if ((q.difficultyEvidence?.reasoningSteps ?? 0) < minSteps) errors.push(`${q.id}: insufficient reasoning steps for L${q.level}.`);
  if (!q.solution?.whyCorrect || !Array.isArray(q.solution?.reasoningSteps) || q.solution.reasoningSteps.length < minSteps) errors.push(`${q.id}: incomplete level-appropriate solution.`);
  const wrongIds = optionIds.filter(id => id !== q.correctOptionId);
  for (const id of wrongIds) if (!q.solution?.whyOthersWrong?.[id]) errors.push(`${q.id}: missing explanation for wrong option ${id}.`);
}

for (let page = 1; page <= pageCount; page++) {
  for (let level = 1; level <= 3; level++) {
    const group = questions.filter(q => q.primaryPage === page && q.level === level);
    if (group.length !== 5) errors.push(`Page ${page} L${level}: expected 5 questions, found ${group.length}.`);
    const formats = new Set(group.map(q => q.format));
    for (const format of requiredFormats[level]) if (!formats.has(format)) errors.push(`Page ${page} L${level}: missing format ${format}.`);
    const counts = Object.fromEntries(['A','B','C','D'].map(id => [id, group.filter(q => q.correctOptionId === id).length]));
    if (Object.values(counts).some(count => count < 1 || count > 2)) errors.push(`Page ${page} L${level}: answer positions must each occur 1-2 times; got ${JSON.stringify(counts)}.`);
  }
}

for (let index = 2; index < answerSequence.length; index++) if (answerSequence[index] && answerSequence[index] === answerSequence[index-1] && answerSequence[index] === answerSequence[index-2]) errors.push(`Three consecutive correct answers use ${answerSequence[index]} near question index ${index + 1}.`);

const pyqIds = new Set();
for (const q of pyqs) {
  const id = q.canonicalQuestionId;
  if (!id || pyqIds.has(id)) errors.push(`Duplicate/missing canonical PYQ id: ${id || '(blank)'}`); else pyqIds.add(id);
  for (const field of ['printedQuestionNo','sourcePdfPage','answerKeyPage','transcriptionMode','auditStatus']) if (q[field] === undefined || q[field] === null || q[field] === '') errors.push(`${id || 'PYQ'}: missing ${field}.`);
  if (!['verified','unresolved','out-of-chapter','source-conflict'].includes(q.auditStatus)) errors.push(`${id}: invalid auditStatus.`);
  for (const anchorId of q.sourceAnchorIds || []) if (!anchorIds.has(anchorId)) errors.push(`${id}: unresolved source anchor ${anchorId}.`);
}
const unresolvedPyq = pyqs.filter(q => q.auditStatus !== 'verified' && q.auditStatus !== 'out-of-chapter');
if (unresolvedPyq.length) errors.push(`${unresolvedPyq.length} PYQ records remain unresolved or conflicted.`);

checks.pageCount = {expected: pageCount, records: pages.length, coverageRecords: coveragePages.length};
checks.practice = {expected: pageCount * 15, found: questions.length};
checks.pyq = {records: pyqs.length, unresolved: unresolvedPyq.length};
if (questions.length !== pageCount * 15) errors.push(`Practice bank has ${questions.length}; expected ${pageCount * 15}.`);

finish();

function finish() {
  const report = {
    ok: errors.length === 0,
    chapterDir,
    generatedAt: new Date().toISOString(),
    criticalErrors: errors,
    warnings,
    checks
  };
  const auditsDir = path.join(chapterDir, 'audits');
  fs.mkdirSync(auditsDir, {recursive: true});
  fs.writeFileSync(path.join(auditsDir, 'release-report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  process.exit(errors.length ? 1 : 0);
}

