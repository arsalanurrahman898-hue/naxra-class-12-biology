(function(){
  const slug=(location.pathname.match(/\/chapters\/([^/]+)\//)||[])[1]||'';
  const quarantined=new Set([
    '01-sexual-reproduction-in-flowering-plants','02-human-reproduction','03-reproductive-health',
    '04-principles-of-inheritance-and-variation','05-molecular-basis-of-inheritance','06-evolution',
    '07-human-health-and-disease','08-microbes-in-human-welfare','09-biotechnology-principles-and-processes',
    '10-biotechnology-and-its-applications','11-organisms-and-populations','12-ecosystem',
    '13-biodiversity-and-conservation'
  ]);
  const forbidden=[
    /\bNCERT\b/i,/\bsource\s+(?:point|wording|line|text|fact)\b/i,/\bpage[- ]?\d+\s+question\b/i,
    /\bcopied\s+accurately\b/i,/\bexact\s+(?:statement|wording)\b/i,/\bretrieval\s+variation\b/i,
    /\bsource[- ]page\b/i,/\bopening[- ]page\b/i,/\bprinted\s+(?:page|order|unit)\b/i,
    /^which option is the exact/i,/^a student checks the source/i,/^which wording is explicitly supported/i,
    /^select the statement that matches/i,/^a learner paraphrases source/i,/^which inference follows from source/i,
    /^which claim is defensible from source/i
  ];
  const wrappers=[
    /^the page states the opposite relationship:/i,
    /^the page applies this claim only to an unrelated case:/i,
    /^this option adds an unsupported condition to the claim:/i
  ];
  const approved=new Set((window.NAXRA_APPROVED_PRACTICE_IDS||{})[slug]||[]);
  const isNaxraReviewed=item=>item&&item.reviewStatus==='NAXRA_REVIEWED'&&item.origin==='naxra-curated';
  const fails=item=>{
    if(!item||!Number.isInteger(item.level)||!item.stem||!item.format||!item.neetSyllabusUnit||!['NEET_REVIEWED','NAXRA_REVIEWED','RELEASED'].includes(item.reviewStatus))return true;
    if(isNaxraReviewed(item))return false;
    const learnerFacingText=[item.stem,...(item.options||[]).map(option=>String(option.text||''))].join(' ');
    if(forbidden.some(pattern=>pattern.test(learnerFacingText)))return true;
    if((item.options||[]).some(option=>wrappers.some(pattern=>pattern.test(String(option.text||'')))))return true;
    if(/NCERT-page-text-reviewed-pattern|retrieval-variation/i.test(String(item.derivedFrom||'')))return true;
    return false;
  };
  const removedIds=new Set(),keptIds=new Set();
  for(const key of Object.keys(window)){
    const value=window[key];
    if(!Array.isArray(value)||!value.some(item=>item&&Number.isInteger(item.level)&&item.stem))continue;
    const reviewed=value.filter(item=>(approved.has(item.id)||isNaxraReviewed(item))&&!fails(item));
    value.forEach(item=>((approved.has(item.id)||isNaxraReviewed(item))&&!fails(item)?keptIds:removedIds).add(item.id||`${item.primaryPage}:${item.level}:${item.stem}`));
    window[key]=reviewed;
  }
  const removed=removedIds.size,kept=keptIds.size;
  window.NAXRA_RELEASE_SHIELD={slug,status:kept?'RELEASED':(quarantined.has(slug)?'QUARANTINED':'UNKNOWN'),removed,kept};
  const announce=()=>{
    const header=document.querySelector('.app-header');
    if(!header||header.querySelector('.release-guard-state'))return;
    const badge=document.createElement('span');
    badge.className='release-guard-state';
    badge.textContent=removed?`${removed} unreviewed practice items blocked`:'Reviewed practice only';
    badge.title='Independent release gate: only item-level audited practice questions can enter student rotation.';
    Object.assign(badge.style,{marginLeft:'auto',padding:'6px 9px',border:'1px solid #d7aa72',borderRadius:'8px',background:'#fff2df',color:'#7a4b17',fontSize:'10px',fontWeight:'800',whiteSpace:'nowrap'});
    const old=header.querySelector('.source-state');if(old)old.style.marginLeft='0';
    header.appendChild(badge);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',announce,{once:true});else setTimeout(announce,0);
})();
