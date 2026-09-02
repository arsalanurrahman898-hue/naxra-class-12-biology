const fs=require('fs');
const path=require('path');
const vm=require('vm');

const root=path.resolve(__dirname,'..');
const chaptersDir=path.join(root,'chapters');

function loadPageMeta(chapterDir,count){
  const dataPath=path.join(chapterDir,'data.js');
  if(!fs.existsSync(dataPath))return[];
  const sandbox={window:{}};
  vm.runInNewContext(fs.readFileSync(dataPath,'utf8'),sandbox,{filename:dataPath});
  return Object.values(sandbox.window).find(value=>Array.isArray(value)&&value.length===count&&value.every(item=>item&&Number.isInteger(item.page)&&typeof item.title==='string'))||[];
}

function cleanSource(text){
  return String(text||'')
    .replace(/\u00ad/g,'')
    .replace(/￾/g,'-')
    // Some extracted PDF pages end with a hyphenated word immediately
    // followed by the repeating footer. Remove only the footer; preserve
    // the source word and its continuation marker.
    .replace(/Reprint\s+2026-27/gi,'')
    .replace(/\r/g,'')
    .replace(/^\s*\d+\s*$/gm,' ')
    .replace(/^\s*(BIOLOGY|Reprint 2026-27)\s*$/gmi,' ')
    .replace(/[ \t]*\n[ \t]*/g,' ')
    .replace(/\s+/g,' ')
    .trim();
}

function sentences(text){
  const segmenter=new Intl.Segmenter('en',{granularity:'sentence'});
  return [...segmenter.segment(text)].map(x=>x.segment.trim()).filter(Boolean);
}

function groupSentences(items,max=360){
  const blocks=[];
  let current='';
  for(const sentence of items){
    if(current&&current.length+sentence.length+1>max){blocks.push(current);current=sentence;}
    else current=current?`${current} ${sentence}`:sentence;
  }
  if(current)blocks.push(current);
  return blocks;
}

function shortStep(block){
  const words=block.replace(/Figure\s+\d+(?:\.\d+)?[^.]*\.?/gi,'').split(/\s+/).filter(Boolean);
  return words.slice(0,18).join(' ')+(words.length>18?'…':'');
}

function buildRecord(page,meta){
  const clean=cleanSource(page.text);
  const blocks=groupSentences(sentences(clean));
  const sequence=blocks.filter(x=>/\b(first|then|follow|after|before|during|result|lead|convert|transform|develop|divide|release|transport|form)\w*\b/i.test(x)).slice(0,6);
  const figures=[...clean.matchAll(/Figure\s+\d+(?:\.\d+)?[^.]*\.?/gi)].map(m=>m[0].trim()).slice(0,4);
  const title=(meta?.title||`NCERT page ${page.page}`).replace(/\s*·\s*NCERT page\s*\d+/i,'');
  return {
    page:page.page,
    title:title.toUpperCase(),
    promise:`Complete handwritten study conversion of NCERT page ${page.page}: ${title}.`,
    sourceFacts:blocks,
    labels:[],
    flow:(sequence.length?sequence:blocks.slice(0,Math.min(4,blocks.length))).map(shortStep),
    mechanism:[],
    insight:figures.length?`Figures on this source page are part of the coverage: ${figures.join(' · ')}`:'Read the coloured blocks in source order; together they preserve the complete concept progression of this NCERT page.',
    trap:'Do not skip numerical values, named examples, conditions, exceptions, figure captions or boxed NCERT statements; they remain part of this page record.',
    recall:blocks.slice(0,4).map(shortStep),
    status:'SOURCE-COMPLETE DRAFT',
    sourceCharacters:clean.length
  };
}

function chapterLabel(slug){
  return slug.replace(/^\d+-/,'').split('-').map(word=>word[0].toUpperCase()+word.slice(1)).join(' ');
}

function shortChapterLabel(slug){
  const number=slug.slice(0,2);
  return ({'01':'FLOWERING PLANTS','02':'HUMAN REPRODUCTION','03':'REPRODUCTIVE HEALTH','04':'INHERITANCE','05':'MOLECULAR INHERITANCE','06':'EVOLUTION','07':'HUMAN HEALTH + DISEASE','08':'MICROBES + WELFARE','09':'BIOTECHNOLOGY PRINCIPLES','10':'BIOTECHNOLOGY APPLICATIONS','11':'ORGANISMS + POPULATIONS','12':'ECOSYSTEM','13':'BIODIVERSITY'})[number]||chapterLabel(slug).toUpperCase();
}

function buildMasters(slug,source,meta,records){
  const label=chapterLabel(slug);
  const shortLabel=shortChapterLabel(slug);
  const pageMap=source.pages.map((page,index)=>`Page ${page.page} · ${meta[index]?.title||`NCERT page ${page.page}`}: ${shortStep(records[page.page].sourceFacts[0]||'')}`);
  const mapBlocks=[];
  for(let i=0;i<pageMap.length;i+=4)mapBlocks.push(pageMap.slice(i,i+4).join(' | '));
  const sectionFlow=[...new Set(meta.map(x=>x.section).filter(Boolean))].slice(0,10);
  const allSentences=source.pages.flatMap(page=>sentences(cleanSource(page.text)));
  const highYield=allSentences.filter(x=>/\b(called|defined|known as|consists|contains|composed|results|causes|function|\d+(?:\.\d+)?|per cent|percent)\b/i.test(x)).slice(0,24);
  const highBlocks=[];
  for(let i=0;i<highYield.length;i+=2)highBlocks.push(highYield.slice(i,i+2).join(' '));
  return {
    1:{page:1,title:`${shortLabel} — MASTER 1`,promise:'Whole-chapter architecture organised from the first NCERT page to the last.',sourceFacts:mapBlocks,labels:[],flow:sectionFlow.length?sectionFlow:['Chapter opening','Core mechanisms','Applications and examples','Summary and exercises'],mechanism:[],insight:'Use this page to locate a concept in the chapter before revising its detailed source-page note.',trap:'This master map is a revision index. It does not replace the individual page notes or their examples, figures and exceptions.',recall:pageMap.slice(0,4),status:'MASTER DRAFT'},
    2:{page:2,title:`${shortLabel} — MASTER 2`,promise:'High-yield definitions, numerical values, named relationships and NCERT conditions consolidated for final revision.',sourceFacts:highBlocks.length?highBlocks:mapBlocks.slice(0,8),labels:[],flow:['Definitions and named terms','Numbers and conditions','Mechanisms and cause–effect','Figures and examples','NCERT traps and exceptions'],mechanism:[],insight:'Revisit the original page note whenever a compressed master statement is not immediately clear.',trap:'A two-page master is for recall after learning. Do not use it as a substitute for complete first-pass NCERT study.',recall:(highYield.length?highYield:pageMap).slice(0,5).map(shortStep),status:'MASTER DRAFT'}
  };
}

const summary=[];
for(const entry of fs.readdirSync(chaptersDir,{withFileTypes:true}).filter(x=>x.isDirectory()).sort((a,b)=>a.name.localeCompare(b.name))){
  const chapterDir=path.join(chaptersDir,entry.name);
  const sourcePath=path.join(chapterDir,'source','ncert-pages.json');
  if(!fs.existsSync(sourcePath))continue;
  const source=JSON.parse(fs.readFileSync(sourcePath,'utf8'));
  const meta=loadPageMeta(chapterDir,source.pages.length);
  const records=Object.fromEntries(source.pages.map((page,index)=>[page.page,buildRecord(page,meta[index])]));
  const output=`/* Generated from the local NCERT page extraction. Manual rich notes override matching pages. */\nwindow.NAXRA_SOURCE_NOTES = ${JSON.stringify(records,null,2)};\n`;
  fs.writeFileSync(path.join(chapterDir,'source-notes.js'),output);
  const masters=buildMasters(entry.name,source,meta,records);
  fs.writeFileSync(path.join(chapterDir,'master-notes.js'),`/* Two end-of-chapter master revision pages generated from all NCERT source pages. */\nwindow.NAXRA_MASTER_NOTES = ${JSON.stringify(masters,null,2)};\n`);
  summary.push({chapter:entry.name,pages:source.pages.length,characters:source.pages.reduce((sum,p)=>sum+cleanSource(p.text).length,0)});
}
console.log(JSON.stringify({chapters:summary.length,pages:summary.reduce((n,x)=>n+x.pages,0),summary},null,2));
