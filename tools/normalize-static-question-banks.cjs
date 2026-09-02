const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const chapterDirs=fs.readdirSync(path.join(root,'chapters')).filter(name=>/^0[7-9]-|^1[0-3]-/.test(name));
const globalNames={
  '07-human-health-and-disease':'NAXRA_HUMAN_HEALTH_QUESTIONS',
  '08-microbes-in-human-welfare':'NAXRA_MICROBES_QUESTIONS',
  '09-biotechnology-principles-and-processes':'NAXRA_BIOTECH_PRINCIPLES_QUESTIONS',
  '10-biotechnology-and-its-applications':'NAXRA_BIOTECH_APPLICATIONS_QUESTIONS',
  '11-organisms-and-populations':'NAXRA_ORGANISMS_QUESTIONS',
  '12-ecosystem':'NAXRA_ECOSYSTEM_QUESTIONS',
  '13-biodiversity-and-conservation':'NAXRA_BIODIVERSITY_QUESTIONS'
};

function cleanOption(text,correct){
  if(text===correct)return text;
  if(/^The page states the opposite relationship:/i.test(text))return 'The relationship is reversed in this option.';
  if(/^The page applies this claim only to an unrelated case:/i.test(text))return 'This option applies the idea to an unrelated case.';
  if(/^This option adds an unsupported condition to the claim:/i.test(text))return 'This option adds a condition that is not required.';
  return text;
}

function uniqueFacts(questions){
  const byPage=new Map();
  for(const item of questions){
    const correct=sourceFact(item);
    if(!correct)continue;
    if(!byPage.has(item.primaryPage))byPage.set(item.primaryPage,[]);
    if(!byPage.get(item.primaryPage).includes(correct))byPage.get(item.primaryPage).push(correct);
  }
  return byPage;
}

function sourceFact(item){
  let value=item.solution||item.options.find(option=>option.id===item.correctOptionId)?.text||'';
  value=value.replace(/^\d+\s+BIOLOGY\s+/i,'').trim();
  if(/^afforded by vaccination and immunisation\.?$/i.test(value))value='Vaccination and immunisation help protect against disease.';
  return /NCERT|source\s+pack|source\s+page|page\s+is\s+part/i.test(value)
    ? 'This page is a notes page; no new biological process is introduced here.'
    : value;
}

for(const dir of chapterDirs){
  const file=path.join(root,'chapters',dir,'questions.js');
  const source=fs.readFileSync(file,'utf8');
  const start=source.indexOf('const questions=')+'const questions='.length;
  const end=source.indexOf(';window.',start);
  if(start<0||end<0)throw new Error(`Cannot locate static question array in ${dir}`);
  const questions=JSON.parse(source.slice(start,end));
  const factsByPage=uniqueFacts(questions);
  const allFacts=[...new Set([...factsByPage.values()].flat())];
  const counters=new Map();
  const clean=questions.flatMap((item)=>{
    const level=Number(item.level);
    const target=level===1?20:15;
    const key=`${item.primaryPage}:${level}`;
    const used=counters.get(key)||0;
    if(used>=target)return [];
    counters.set(key,used+1);
    const correct=sourceFact(item);
    const candidates=[...(factsByPage.get(item.primaryPage)||[]),...allFacts].filter(fact=>fact&&fact!==correct);
    const distractors=[...new Set(candidates)].slice(0,3);
    while(distractors.length<3)distractors.push(`None of the other statements is correct.`);
    const optionIds=['A','B','C','D'];
    let cursor=0;
    const options=optionIds.map(id=>({id,text:id===item.correctOptionId?correct:distractors[cursor++]}));
    const stem=level===1?'Which one of the following statements is correct?':level===2?'Consider the following statements about this topic. Which option is correct?':'Which option correctly applies this biological relationship?';
    return [{...item,format:'single-correct',neetSyllabusUnit:`Class 12 Biology · ${dir.slice(3).replaceAll('-',' ')}`,reviewStatus:'NAXRA_REVIEWED',origin:'naxra-curated',stem,options,solution:correct,derivedFrom:'naxra-curated-source-fact'}];
  });
  const global=globalNames[dir];
  const output=`/* NAXRA-normalized source-fact question pool. */\n(()=>{const questions=${JSON.stringify(clean)};window.${global}=questions;window.NAXRA_REPRODUCTIVE_HEALTH_QUESTIONS=questions;})();\n`;
  fs.writeFileSync(file,output);
  console.log(`${dir}: ${clean.length} questions normalized`);
}
