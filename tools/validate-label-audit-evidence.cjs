/* Release gate: every active raster note must have page-level visual evidence. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const chaptersRoot = path.join(root, 'chapters');
const failures = [];
const checked = [];

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function reportPages(report) {
  const pages = Array.isArray(report.pages) ? report.pages : [];
  const sheets = Array.isArray(report.sheets) ? report.sheets : [];
  return [...pages, ...sheets];
}

function validatePngRaster(file) {
  const data = fs.readFileSync(file);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (data.length < 24 || !data.subarray(0, 8).equals(signature)) {
    return 'invalid PNG signature or truncated header';
  }
  if (data.toString('ascii', 12, 16) !== 'IHDR') {
    return 'missing PNG IHDR header';
  }
  const width = data.readUInt32BE(16);
  const height = data.readUInt32BE(20);
  if (!width || !height) return 'PNG has zero width or height';
  return null;
}

for (const entry of fs.readdirSync(chaptersRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const chapterDir = path.join(chaptersRoot, entry.name);
  const notesFile = path.join(chapterDir, 'handwritten-notes.js');
  if (!fs.existsSync(notesFile)) continue;

  const context = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(notesFile, 'utf8'), context, { filename: notesFile });
  const notes = context.window.NAXRA_HANDWRITTEN_NOTES || {};
  const active = Object.entries(notes).filter(([, record]) => record && record.image);
  if (!active.length) continue;

  const evidenceFiles = fs.readdirSync(path.join(chapterDir, 'audits', 'notes'), { withFileTypes: true })
    .filter(file => file.isFile() && /audit-agent-.*\.json$/i.test(file.name))
    .map(file => path.join(chapterDir, 'audits', 'notes', file.name));
  const evidence = evidenceFiles.flatMap(file => {
    try { return reportPages(readJson(file)).map(page => ({ ...page, evidenceFile: path.relative(chapterDir, file).replaceAll(path.sep, '/') })); }
    catch (error) { failures.push(`${entry.name}: invalid audit JSON ${path.basename(file)} (${error.message})`); return []; }
  });

  for (const [pageKey, record] of active) {
    const page = Number(pageKey);
    const asset = String(record.image).replace(/^\.\//, '').replaceAll('\\', '/');
    const assetPath = path.join(chapterDir, asset);
    const matching = evidence.filter(item => Number(item.page) === page && (!item.asset || item.asset === asset));
    checked.push({ chapter: entry.name, page, asset, evidence: matching.length });
    if (!fs.existsSync(assetPath) || fs.statSync(assetPath).size === 0) {
      failures.push(`${entry.name} page ${page}: active raster missing or empty (${asset})`);
    } else if (/\.png$/i.test(asset)) {
      const rasterError = validatePngRaster(assetPath);
      if (rasterError) failures.push(`${entry.name} page ${page}: ${rasterError} (${asset})`);
    }
    if (matching.length === 0) {
      failures.push(`${entry.name} page ${page}: no label-audit evidence for ${asset}`);
      continue;
    }
    if (!matching.some(item => item.status === 'PASS' && item.labelStatus !== 'FAIL' && item.claimStatus !== 'FAIL')) {
      failures.push(`${entry.name} page ${page}: label-audit evidence is not PASS (${asset})`);
    }
  }
}

const result = { ok: failures.length === 0, activeAssetsChecked: checked.length, failures };
console.log(JSON.stringify(result, null, 2));
if (failures.length) process.exit(1);
