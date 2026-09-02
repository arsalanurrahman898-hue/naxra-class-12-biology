const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'system', 'visual-notes-asset-manifest.json');
const outputPath = path.join(root, 'system', 'visual-notes-production-queue.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const approved = new Set(['ch01-p01', 'ch01-p02', 'ch01-p03']);

const pad = (value) => String(value).padStart(2, '0');
const jobs = manifest.chapters.flatMap((chapter, chapterIndex) =>
  chapter.pages.map((page) => {
    const jobId = `ch${pad(chapterIndex + 1)}-p${pad(page.page)}`;
    const isApproved = approved.has(jobId);
    return ({
    id: jobId,
    chapter: chapterIndex + 1,
    slug: chapter.slug,
    pdf: `sources/ncert/chapter-pdfs/lebo1${pad(chapterIndex + 1)}.pdf`,
    pdfPage: page.page,
    output: `assets/visual-notes/chapter-${pad(chapterIndex + 1)}/page-${pad(page.page)}.png`,
    layout: 'NAXRA_TWO_COLUMN_V1',
    status: isApproved ? 'COMPLETE' : 'SOURCE_LEDGER_PENDING',
    gates: {
      sourceLedger: isApproved,
      twoColumnBlueprint: isApproved,
      imageGenerated: isApproved,
      sourceAudit: isApproved,
      browserVerified: isApproved
    }
  });})
);

const productionQueue = {
  version: '2.0',
  generatedAt: new Date().toISOString(),
  designSpec: 'system/TWO_COLUMN_VISUAL_NOTES_SPEC.md',
  chapterCount: manifest.chapters.length,
  pageCount: jobs.length,
  completedCount: jobs.filter((job) => Object.values(job.gates).every(Boolean)).length,
  jobs
};

fs.writeFileSync(outputPath, `${JSON.stringify(productionQueue, null, 2)}\n`);
console.log(`Queued ${jobs.length} pages across ${manifest.chapters.length} chapters.`);
