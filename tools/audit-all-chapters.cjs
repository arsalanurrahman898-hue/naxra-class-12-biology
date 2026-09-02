const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const chaptersDir = path.join(root, 'chapters');
const chapterDirs = fs.readdirSync(chaptersDir).filter(name => /^\d{2}-/.test(name)).sort();

function scriptSources(indexPath) {
  const html = fs.readFileSync(indexPath, 'utf8');
  return [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
    .map(match => match[1].split('?')[0])
    .filter(src => !/app\.js$|chapter-switcher|visual-notes-runtime|release-shield|release-approved-ids/.test(src))
    .map(src => path.resolve(path.dirname(indexPath), src));
}

function loadChapter(dir) {
  const indexPath = path.join(chaptersDir, dir, 'index.html');
  const context = {
    window: {},
    location: { pathname: `/chapters/${dir}/` },
    document: { readyState: 'complete', querySelector: () => null, addEventListener: () => {} },
    setTimeout: () => {},
    console
  };
  vm.createContext(context);
  const errors = [];
  for (const file of scriptSources(indexPath)) {
    try { vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file }); }
    catch (error) { errors.push(`${path.relative(root, file)}: ${error.message}`); }
  }
  const arrays = Object.entries(context.window).filter(([, value]) => Array.isArray(value));
  const pages = arrays.find(([key, value]) => /PAGES$/.test(key) && value.every(item => item && Number.isInteger(item.page)))?.[1] || [];
  // Some chapters expose a base bank and a final expanded bank. Audit the
  // longest practice array so the report reflects what the page actually
  // rotates through, not an intermediate authoring array.
  const questions = arrays.filter(([key, value]) => /QUESTIONS$/.test(key) && value.some(item => item && Number.isInteger(item.level) && item.stem)).sort((a, b) => b[1].length - a[1].length)[0]?.[1] || [];
  const pyqArrays = arrays.filter(([, value]) => value.some(item => item && (item.kind === 'pyq' || item.canonicalQuestionId || item.printedNumber)));
  const pyqs = pyqArrays.flatMap(([, value]) => value).filter((item, index, list) => item && list.findIndex(other => other === item) === index);
  const sourceNotes = context.window.NAXRA_SOURCE_NOTES || {};
  const masterNotes = context.window.NAXRA_MASTER_NOTES || {};
  return { pages, questions, pyqs, sourceNotes, masterNotes, errors, globals: Object.keys(context.window) };
}

function norm(value) { return String(value ?? '').toLowerCase().replace(/\s+/g, ' ').trim(); }
function countBy(items, key) { return items.reduce((out, item) => { const k = String(item[key] ?? 'missing'); out[k] = (out[k] || 0) + 1; return out; }, {}); }

function handwrittenVisual(dir, pageCount) {
  const file = path.join(chaptersDir, dir, 'handwritten-notes.js');
  const result = { total: pageCount, complete: 0, reviewed: 0, pending: pageCount, gateFailures: pageCount, missingAssets: pageCount, unexpectedRecords: 0 };
  if (!fs.existsSync(file)) return result;
  const context = { window: {} };
  vm.createContext(context);
  try { vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file }); } catch { return result; }
  const records = context.window.NAXRA_HANDWRITTEN_NOTES || {};
  const validRecords = Object.entries(records).filter(([page]) => /^\d+$/.test(page) && Number(page) >= 1 && Number(page) <= pageCount);
  result.unexpectedRecords = Object.keys(records).filter(page => !/^\d+$/.test(page) || Number(page) < 1 || Number(page) > pageCount).length;
  for (const [, record] of validRecords) {
    const asset = record && typeof record.image === 'string' ? path.resolve(path.join(chaptersDir, dir), record.image) : null;
    if (!asset || !fs.existsSync(asset)) continue;
    result.missingAssets--;
    if (record.status === 'SOURCE-LEDGER ACCEPTED') result.complete++;
    else result.reviewed++;
  }
  result.pending = pageCount - result.complete - result.reviewed;
  result.gateFailures = result.pending + result.reviewed;
  return result;
}

const report = { generatedAt: new Date().toISOString(), questionContract: { perPage: 50, levels: { '1': 20, '2': 15, '3': 15 }, session: '5+5+5' }, chapters: [], totals: { pages: 0, practice: 0, pyqs: 0, sourceDraftPages: 0, masterDraftPages: 0, visualPages: 0, visualComplete: 0 }, criticalErrors: [], warnings: [] };

for (const dir of chapterDirs) {
  const loaded = loadChapter(dir);
  const pages = loaded.pages;
  const questions = loaded.questions;
  const pyqs = loaded.pyqs;
  const sourceNotes = loaded.sourceNotes;
  const masterNotes = loaded.masterNotes;
  const pageCount = pages.length;
  const pageRows = [];
  const chapterErrors = [...loaded.errors];
  const chapterWarnings = [];
  for (let page = 1; page <= pageCount; page++) {
    const pageQuestions = questions.filter(item => item.primaryPage === page);
    const levels = countBy(pageQuestions, 'level');
    const duplicateStems = pageQuestions.length - new Set(pageQuestions.map(item => norm(item.stem))).size;
    const formats = countBy(pageQuestions, 'format');
    const pagePyqs = pyqs.filter(item => Number(item.primaryPage) === page);
    const row = { page, practice: pageQuestions.length, levels, formats, duplicateStems, pyqs: pagePyqs.length };
    pageRows.push(row);
    const sourceNote = sourceNotes[page];
    if (!sourceNote) chapterErrors.push(`Page ${page}: source-complete notebook draft is missing`);
    else {
      if (sourceNote.page !== page) chapterErrors.push(`Page ${page}: notebook draft page lock resolves to ${sourceNote.page}`);
      if (!Array.isArray(sourceNote.sourceFacts) || !sourceNote.sourceFacts.length) chapterErrors.push(`Page ${page}: notebook draft has no source blocks`);
      if (!Number.isInteger(sourceNote.sourceCharacters) || sourceNote.sourceCharacters < 1) chapterErrors.push(`Page ${page}: notebook draft has no source-character proof`);
      if (sourceNote.status !== 'SOURCE-COMPLETE DRAFT') chapterErrors.push(`Page ${page}: notebook draft status is not SOURCE-COMPLETE DRAFT`);
      const figureBearing = /figure|table|diagram/i.test(`${sourceNote.insight || ''} ${(sourceNote.sourceFacts || []).join(' ')}`);
      if (figureBearing && sourceNote.sourceFacts.length <= 2 && (!Array.isArray(sourceNote.labels) || !sourceNote.labels.length)) {
        chapterErrors.push(`Page ${page}: figure-bearing source record has caption-level coverage but no label inventory`);
      }
    }
    if (pageQuestions.length !== 50 || levels['1'] !== 20 || levels['2'] !== 15 || levels['3'] !== 15) chapterErrors.push(`Page ${page}: expected 50 practice items with 20/15/15 levels; found ${JSON.stringify({ total: pageQuestions.length, levels })}`);
    if (duplicateStems > 0) chapterWarnings.push(`Page ${page}: ${duplicateStems} duplicate stem(s) detected; inspect for mechanical variants.`);
    for (const item of pageQuestions) {
      if (!Array.isArray(item.options) || item.options.length !== 4) chapterErrors.push(`${item.id || 'question'}: option count is not 4`);
      if (!item.correctOptionId || !(item.options || []).some(option => option.id === item.correctOptionId)) chapterErrors.push(`${item.id || 'question'}: answer key does not resolve`);
      if (!Array.isArray(item.sourceAnchorIds) || !item.sourceAnchorIds.length) chapterErrors.push(`${item.id || 'question'}: missing source anchor`);
      if (!item.solution) chapterErrors.push(`${item.id || 'question'}: missing solution`);
    }
    for (const item of pagePyqs) {
      if (!item.id && !item.canonicalQuestionId) chapterErrors.push(`Page ${page}: PYQ missing stable id`);
      const options = item.options || [];
      if (options.length !== 4) chapterErrors.push(`${item.id || item.canonicalQuestionId || 'PYQ'}: PYQ option count is not 4`);
      const correct = item.correctOptionId || (Array.isArray(item.correctOptionIds) ? item.correctOptionIds[0] : null);
      if (!correct || !options.some(option => option.id === correct)) chapterErrors.push(`${item.id || item.canonicalQuestionId || 'PYQ'}: PYQ answer key does not resolve`);
      if (!item.provenance && !item.sourcePdfPage) chapterErrors.push(`${item.id || item.canonicalQuestionId || 'PYQ'}: missing provenance`);
    }
  }
  const masterKeys = Object.keys(masterNotes).sort();
  if (masterKeys.length !== 2 || !masterNotes[1] || !masterNotes[2]) chapterErrors.push(`Expected two master draft pages; found ${masterKeys.join(', ') || 'none'}`);
  for (const masterPage of [1, 2]) {
    const master = masterNotes[masterPage];
    if (master && (!Array.isArray(master.sourceFacts) || !master.sourceFacts.length || master.status !== 'MASTER DRAFT')) chapterErrors.push(`Master ${masterPage}: incomplete master draft contract`);
  }
  // Legacy visual-notes-production-queue entries are not release evidence.
  // Count only explicit raster records wired by handwritten-notes.js.
  const visual = handwrittenVisual(dir, pageCount);
  const row = { slug: dir, pages: pageCount, practice: questions.length, levelTotals: countBy(questions, 'level'), pyqs: pyqs.length, pyqMappedPages: new Set(pyqs.map(item => item.primaryPage)).size, sourceDraftPages: Object.keys(sourceNotes).length, masterDraftPages: Object.keys(masterNotes).length, visual, pageRows, errors: chapterErrors, warnings: chapterWarnings };
  report.chapters.push(row);
  report.totals.pages += pageCount;
  report.totals.practice += questions.length;
  report.totals.pyqs += pyqs.length;
  report.totals.sourceDraftPages += Object.keys(sourceNotes).length;
  report.totals.masterDraftPages += Object.keys(masterNotes).length;
  report.totals.visualPages += visual.total;
  report.totals.visualComplete += visual.complete;
  if (chapterErrors.length) report.criticalErrors.push(`${dir}: ${chapterErrors.length} critical error(s)`);
  if (chapterWarnings.length) report.warnings.push(`${dir}: ${chapterWarnings.length} warning(s)`);
}

fs.mkdirSync(path.join(root, 'audits'), { recursive: true });
fs.writeFileSync(path.join(root, 'audits', 'fresh-content-audit.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ generatedAt: report.generatedAt, totals: report.totals, criticalErrors: report.criticalErrors, warnings: report.warnings, chapters: report.chapters.map(row => ({ slug: row.slug, pages: row.pages, practice: row.practice, levels: row.levelTotals, pyqs: row.pyqs, pyqMappedPages: row.pyqMappedPages, sourceDraftPages: row.sourceDraftPages, masterDraftPages: row.masterDraftPages, visual: row.visual, errors: row.errors.length, warnings: row.warnings.length })) }, null, 2));
process.exit(report.criticalErrors.length ? 1 : 0);
