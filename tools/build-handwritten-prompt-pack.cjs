const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const chaptersDir = path.join(root, 'chapters');
const outputRoot = path.join(root, 'system', 'handwritten-image-prompts');

function clean(text) {
  return String(text || '')
    .replace(/\u00ad/g, '')
    .replace(/￾/g, '-')
    .replace(/\r/g, '')
    .replace(/^\s*(BIOLOGY|Reprint 2026-27)\s*$/gmi, '')
    .replace(/^\s*\d+\s*$/gm, '')
    .replace(/[ \t]*\n[ \t]*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function titles(chapterDir, pageCount) {
  const file = path.join(chapterDir, 'data.js');
  if (!fs.existsSync(file)) return [];
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  return Object.values(sandbox.window).find(value => Array.isArray(value) && value.length === pageCount && value.every(item => item && Number.isInteger(item.page))) || [];
}

function prompt(slug, page, meta) {
  const title = meta.title || `NCERT page ${page.page}`;
  return `# Real handwritten note prompt · ${slug} · page ${page.page}

Use case: scientific-educational
Asset type: portrait handwritten study-note sheet for the NAXRA Class 12 Biology app
Primary request: Generate a real raster image of a handwritten, hand-drawn two-column note sheet for the exact NCERT source page below. Do not generate an HTML/CSS imitation, SVG, poster, or generic summary.
Source identity: NCERT Biology Reprint 2026-27 · chapter ${slug} · source page ${page.page} · title: ${title}

Design system: warm ivory ruled paper; dark navy handwritten ink; selective pastel yellow, mint, coral and lavender highlights; exactly two columns with a clear gutter; text-led page with diagrams only when the source needs a functional visual; natural human handwriting; readable at phone zoom; no rainbow overload.

Fidelity contract: preserve every meaningful source statement, number, named example, condition, figure caption and activity prompt. Keep source order. Mark questions as unanswered prompts unless the source supplies an answer. Any added explanation must be labelled CONCEPT LINK and must not contradict or replace the source. Do not import material from later pages.

Exact source text (use as the sole factual source):
${clean(page.text)}

Required output constraints: no unsupported claims, no random diagrams, no decorative anatomy, no 3D render, no logos, no watermark, no crossed leader lines, no unreadable microtext. If this page contains a figure, recreate only the functionally relevant parts and label them with exact source terminology. If a sentence continues to the next page, visibly mark “continues on next NCERT page” rather than inventing the continuation.
`;
}

const summary = [];
for (const entry of fs.readdirSync(chaptersDir, { withFileTypes: true }).filter(item => item.isDirectory() && /^\d{2}-/.test(item.name)).sort((a, b) => a.name.localeCompare(b.name))) {
  const chapterDir = path.join(chaptersDir, entry.name);
  const sourcePath = path.join(chapterDir, 'source', 'ncert-pages.json');
  if (!fs.existsSync(sourcePath)) continue;
  const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
  const meta = titles(chapterDir, source.pages.length);
  const target = path.join(outputRoot, entry.name);
  fs.mkdirSync(target, { recursive: true });
  for (const page of source.pages) {
    const record = meta.find(item => item.page === page.page) || {};
    fs.writeFileSync(path.join(target, `page-${String(page.page).padStart(2, '0')}.md`), prompt(entry.name, page, record));
  }
  summary.push({ chapter: entry.name, pages: source.pages.length });
}
fs.writeFileSync(path.join(outputRoot, 'manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), purpose: 'queued prompts for real raster handwritten-note generation; prompts are not image completion', chapters: summary }, null, 2));
console.log(JSON.stringify({ chapters: summary.length, pages: summary.reduce((sum, row) => sum + row.pages, 0), output: path.relative(root, outputRoot) }, null, 2));
