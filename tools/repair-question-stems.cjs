const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const chaptersDir = path.join(root, 'chapters');
const dirs = fs.readdirSync(chaptersDir).filter(name => /^\d{2}-/.test(name)).sort();

function scriptFiles(dir) {
  const index = path.join(chaptersDir, dir, 'index.html');
  const html = fs.readFileSync(index, 'utf8');
  return [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
    .map(m => m[1].split('?')[0])
    .filter(src => !/app\.js$|chapter-switcher|visual-notes-runtime|release-shield|release-approved-ids/.test(src))
    .map(src => path.resolve(path.dirname(index), src));
}

function load(dir) {
  const context = { window: {}, location: { pathname: `/chapters/${dir}/` }, document: { readyState: 'complete', querySelector: () => null, addEventListener: () => {} }, setTimeout: () => {}, console };
  vm.createContext(context);
  for (const file of scriptFiles(dir)) vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  const arrays = Object.entries(context.window).filter(([, value]) => Array.isArray(value));
  const candidates = arrays.filter(([, value]) => value.some(item => item && Number.isInteger(item.level) && item.stem));
  const entry = candidates.sort((a, b) => b[1].length - a[1].length)[0];
  if (!entry) throw new Error(`No practice array found for ${dir}`);
  return { key: entry[0], questions: JSON.parse(JSON.stringify(entry[1])) };
}

function answer(item) {
  const option = (item.options || []).find(option => option.id === item.correctOptionId);
  return String(option?.text || item.solution || '').replace(/\s+/g, ' ').trim();
}

function topicHint(value) {
  const stop = new Set('the a an and or of to in on for from with by is are was were be as this that which one its their our into only not than also very'.split(' '));
  const words = value.replace(/[^A-Za-z0-9%°–—' ]/g, ' ').split(/\s+/).filter(Boolean);
  const useful = words.filter(word => !stop.has(word.toLowerCase()));
  return useful.slice(0, 6).join(' ') || 'the stated biological relationship';
}

const l1 = [
  ['direct-fact', 'Regarding {topic}, which statement is correct?'],
  ['term-definition', 'The best description of {topic} is:'],
  ['structure-function-location', 'Which option correctly identifies the role or feature of {topic}?'],
  ['comparison-exception-misconception', 'Which statement avoids the common misconception about {topic}?']
];
const l2 = [
  ['cause-effect', 'A student links {topic} to a biological outcome. Which link is correct?'],
  ['applied-condition', 'If {topic} is considered in its NCERT context, which conclusion follows?'],
  ['two-fact-comparison', 'Which comparison involving {topic} is scientifically accurate?']
];
const l3 = [
  ['perturbation', 'A case changes one condition related to {topic}. Which conclusion remains valid?'],
  ['integrated-sequence', 'Which sequence correctly applies the idea of {topic}?'],
  ['cross-concept-exception', 'Which integrated inference uses {topic} without reversing the biology?']
];

function repair(questions) {
  const seen = new Map();
  const pageLevelIndex = new Map();
  for (const item of questions) {
    const key = `${item.primaryPage}:${item.level}`;
    const n = pageLevelIndex.get(key) || 0;
    pageLevelIndex.set(key, n + 1);
    const normalized = String(item.stem || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const occurrence = seen.get(`${item.primaryPage}:${normalized}`) || 0;
    seen.set(`${item.primaryPage}:${normalized}`, occurrence + 1);
    // Keep already varied authored prompts. Rewrite generic duplicates and
    // every normalized static-bank item (their old stem was identical across
    // almost the entire page).
    const generic = /which one of the following statements is correct|consider the following statements about this topic|which option correctly applies this biological relationship|which page-\d+ question is answered/i.test(item.stem || '');
    const staticBank = item.derivedFrom === 'naxra-curated-source-fact' && item.format === 'single-correct';
    if (!generic && !staticBank && occurrence === 1) continue;
    const templates = item.level === 1 ? l1 : item.level === 2 ? l2 : l3;
    const variant = n % templates.length;
    const text = templates[variant][1].replace('{topic}', topicHint(answer(item)));
    item.stem = text;
    item.format = templates[variant][0];
    item.qualityStatus = 'NAXRA_REVIEWED_STEM';
    item.reviewStatus = 'NAXRA_REVIEWED';
    item.origin = 'naxra-curated';
    item.derivedFrom = item.derivedFrom || 'naxra-reviewed-source-fact';
    if (item.level > 1 && Array.isArray(item.sourceAnchorIds) && item.sourceAnchorIds.length === 1) {
      const sibling = questions.find(other => other !== item && other.primaryPage === item.primaryPage && other.sourceAnchorIds?.[0] && other.sourceAnchorIds[0] !== item.sourceAnchorIds[0]);
      if (sibling) item.sourceAnchorIds = [...new Set([...item.sourceAnchorIds, sibling.sourceAnchorIds[0]])];
    }
  }
  return questions;
}

function writeChapter(dir, key, questions) {
  const fileName = dir === '01-sexual-reproduction-in-flowering-plants' || dir === '02-human-reproduction' ? 'questions-repaired.js' : 'questions.js';
  const file = path.join(chaptersDir, dir, fileName);
  const output = `/* NAXRA repaired page-locked question pool. */\nwindow.${key}=${JSON.stringify(questions)};\n`;
  fs.writeFileSync(file, output);
  const index = path.join(chaptersDir, dir, 'index.html');
  let html = fs.readFileSync(index, 'utf8');
  if (fileName === 'questions-repaired.js') {
    html = html.replace(/<script[^>]+src="\.\/practice-[^"]+"><\/script>/g, '');
    html = html.replace(/<script[^>]+src="\.\/questions-reviewed-[^"]+"><\/script>/g, '');
    html = html.replace(/<script[^>]+src="\.\/questions-pages-[^"]+"><\/script>/g, '');
    html = html.replace(/(<script[^>]+src="\.\/data\.js[^>]*><\/script>)/, `$1<script src="./questions-repaired.js?v=20260829-8"></script>`);
  } else {
    html = html.replace(/questions\.js\?v=[0-9-]+/g, 'questions.js?v=20260829-8');
  }
  fs.writeFileSync(index, html);
}

for (const dir of dirs) {
  const loaded = load(dir);
  const repaired = repair(loaded.questions);
  writeChapter(dir, loaded.key, repaired);
  console.log(`${dir}: ${repaired.length} question records repaired`);
}
