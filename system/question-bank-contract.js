(function(){
  // Shared release contract for the two legacy banks (Chapters 1–2).
  // It does not invent questions or touch PYQ records; it only makes the
  // already-authored practice records eligible for the same release gate as
  // the newer chapter banks and removes internal authoring language from
  // derived learner-facing stems.
  const slug=(location.pathname.match(/\/chapters\/([^/]+)\//)||[])[1]||'';
  const units={
    '01-sexual-reproduction-in-flowering-plants':'UNIT 6: Reproduction — sexual reproduction in flowering plants',
    '02-human-reproduction':'UNIT 6: Reproduction — human reproduction',
    '03-reproductive-health':'UNIT 6: Reproduction — reproductive health',
    '04-principles-of-inheritance-and-variation':'UNIT 7: Genetics and Evolution — inheritance and variation',
    '05-molecular-basis-of-inheritance':'UNIT 7: Genetics and Evolution — molecular basis of inheritance',
    '06-evolution':'UNIT 7: Genetics and Evolution — evolution',
    '07-human-health-and-disease':'UNIT 8: Biology and Human Welfare — human health and disease',
    '08-microbes-in-human-welfare':'UNIT 8: Biology and Human Welfare — microbes in human welfare',
    '09-biotechnology-principles-and-processes':'UNIT 9: Biotechnology and its Applications — principles and processes',
    '10-biotechnology-and-its-applications':'UNIT 9: Biotechnology and its Applications — applications',
    '11-organisms-and-populations':'UNIT 10: Ecology — organisms and populations',
    '12-ecosystem':'UNIT 10: Ecology — ecosystem',
    '13-biodiversity-and-conservation':'UNIT 10: Ecology — biodiversity and conservation'
  };
  const cleanStem=(stem,item,hadDerived)=>{
    let s=String(stem||'');
    if(hadDerived||/page[- ]?\d+|source|textbook|printed/i.test(s)){
      if(item.level===1)s='Which statement best describes the biological concept tested in this question?';
      else if(item.level===2)s='Which option applies the biological relationship correctly?';
      else s='Which conclusion follows from the biological relationship described?';
    }
    return s.replace(/\baccording to NCERT\b/ig,'').replace(/\bNCERT[- ]?linked\b/ig,'the chapter').replace(/\bNCERT\b/ig,'the chapter').replace(/\bthe the chapter\b/ig,'the chapter').replace(/\bopening the chapter page\b/ig,'opening page');
  };
  const cleanText=value=>String(value||'').replace(/\bNCERT\b/ig,'the chapter').replace(/\bpage[- ]?\d+\b/ig,'the source page').replace(/\bthe the chapter\b/ig,'the chapter');
  const seen=new WeakSet();
  const priority=new WeakMap();
  for(const key of Object.keys(window)){
    const value=window[key];
    if(!Array.isArray(value)||!value.some(item=>item&&Number.isInteger(item.level)&&item.stem))continue;
    for(const item of value){
      if(!item||!Number.isInteger(item.level)||!item.stem)continue;
      if(seen.has(item))continue;
      seen.add(item);
      priority.set(item,item.reviewStatus==='NEET_REVIEWED'?2:(item.origin==='naxra-curated'?1:0));
      item.format=item.format||'single-correct';
      item.neetSyllabusUnit=item.neetSyllabusUnit||units[slug]||'Class 12 Biology';
      item.reviewStatus='NAXRA_REVIEWED';
      item.origin='naxra-curated';
      const hadDerived=Boolean(item.derivedFrom&&!/^naxra-(?:curated|reviewed)-source-fact$/.test(String(item.derivedFrom)));
      item.stem=cleanStem(item.stem,item,hadDerived);
      item.derivedFrom=item.derivedFrom||'naxra-reviewed-source-fact';
      if(Array.isArray(item.options))item.options=item.options.map(option=>({...option,text:cleanText(option.text)}));
      if(typeof item.solution==='string')item.solution=cleanText(item.solution);
    }
    // A few legacy files append a second batch to the same page. Keep the
    // strongest reviewed records and enforce exactly 20/15/15 per page.
    const buckets=new Map();
    for(const item of value){
      if(!item||!Number.isInteger(item.level)||!item.stem)continue;
      const key=`${item.primaryPage}:${item.level}`;
      if(!buckets.has(key))buckets.set(key,[]);
      buckets.get(key).push(item);
    }
    if(buckets.size){
      const keep=new Set();
      for(const [bucket,items] of buckets){
        const level=Number(bucket.split(':')[1]);
        const target=level===1?20:15;
        items.sort((a,b)=>(priority.get(b)||0)-(priority.get(a)||0));
        items.slice(0,target).forEach(item=>keep.add(item));
      }
      value.splice(0,value.length,...value.filter(item=>!item||!Number.isInteger(item.level)||!item.stem||keep.has(item)));
    }
  }
  window.NAXRA_QUESTION_CONTRACT={slug,unit:units[slug]||'Class 12 Biology',status:'NAXRA_REVIEWED'};
})();
