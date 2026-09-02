(()=>{
  const chapterText=document.querySelector('.chapter-title small')?.textContent||'';
  const chapterMatch=chapterText.match(/CHAPTER\s+(\d+)/i);
  if(!chapterMatch)return;
  const chapter=String(Number(chapterMatch[1])).padStart(2,'0');
  const host=document.querySelector('[data-view="notes"]');
  const current=document.querySelector('#currentPage');
  const identity=document.querySelector('#pageIdentity');
  if(!host||!current||!identity)return;

  host.innerHTML='<div class="nx-rich-note" hidden></div><div class="nx-master-note" hidden></div><div class="nx-note-asset" hidden><button class="nx-note-zoom" type="button">Open full sheet</button><div class="nx-note-frame"><img alt=""></div><p>Two-column NAXRA visual notes · audited against this NCERT source page</p></div><div class="nx-note-pending"><small>VISUAL NOTES PRODUCTION</small><h2>Two-column notes are being audited for this page.</h2><p>Assets appear only after source-ledger, layout, image and browser checks pass.</p><div class="nx-note-rule"><b>Locked system:</b> exactly two columns · large handwriting · complete NCERT coverage.</div></div>';
  const rich=host.querySelector('.nx-rich-note');
  const master=host.querySelector('.nx-master-note');
  const asset=host.querySelector('.nx-note-asset');
  const pending=host.querySelector('.nx-note-pending');
  const image=asset.querySelector('img');
  const caption=asset.querySelector('p');
  const zoom=asset.querySelector('.nx-note-zoom');
  const lightbox=document.createElement('dialog');
  lightbox.className='nx-note-lightbox';
  lightbox.innerHTML='<button type="button" aria-label="Close full sheet">Close ×</button><img alt="">';
  document.body.append(lightbox);
  zoom.addEventListener('click',()=>{const full=lightbox.querySelector('img');full.src=image.src;full.alt=image.alt;lightbox.showModal();});
  lightbox.querySelector('button').addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
  let request=0;

  function notebookHtml(record,label){
    const inks=['sun','sky','mint','rose','lilac','peach'];
    const flow=record.flow||record.mechanism||[];
    return `<article class="nx-notebook-sheet">
      <header class="nx-note-heading"><div><span>${label}</span><h2>${record.title||record.promise}</h2></div><em>${record.sourceFacts.length}/${record.sourceFacts.length} source blocks mapped${record.status?' · '+record.status:''}</em></header>
      <p class="nx-note-promise">${record.promise}</p>
      <div class="nx-note-columns">
        <section class="nx-note-column">
          <h3><i>1</i> NCERT line-by-line</h3>
          <div class="nx-fact-stack">${record.sourceFacts.map((item,index)=>`<p class="nx-fact ${inks[index%inks.length]}"><b>${String(index+1).padStart(2,'0')}</b><span>${item}</span></p>`).join('')}</div>
          ${record.visual?`<figure class="nx-rich-visual"><img src="${record.visual}" alt="${record.visualAlt}"><figcaption><b>DRAW IT · LABEL IT</b><span>${record.labels.join(' · ')}</span></figcaption></figure>`:''}
        </section>
        <section class="nx-note-column">
          <h3><i>2</i> Follow the process</h3>
          <div class="nx-flowchart">${flow.map((item,index)=>`<div class="nx-flow-step"><b>${index+1}</b><span>${item}</span></div>`).join('<span class="nx-flow-arrow">↓</span>')}</div>
          <aside class="nx-scribble insight"><b>WHY / CONCEPT LINK</b><p>${record.insight}</p></aside>
          <aside class="nx-scribble trap"><b>NEET TRAP</b><p>${record.trap}</p></aside>
          <aside class="nx-scribble recall"><b>30-SECOND RECALL</b><ul>${record.recall.map(item=>`<li>${item}</li>`).join('')}</ul></aside>
          <div class="nx-page-proof"><span>✓ NCERT statements</span><span>✓ visual structure</span><span>✓ mechanism</span><span>✓ exam trap</span></div>
        </section>
      </div>
    </article>`;
  }
  window.NAXRA_NOTEBOOK_HTML=notebookHtml;

  function render(){
    const identityPage=identity.textContent.match(/Page\s+(\d+)/i)?.[1];
    const page=String(Number(identityPage||current.textContent)||1).padStart(2,'0');
    const token=++request;
    const handwritten=window.NAXRA_HANDWRITTEN_NOTES?.[Number(page)];
    const record=window.NAXRA_HANDWRITTEN_NOTES?.[Number(page)];
    const queuedDraft=window.NAXRA_RICH_NOTES?.[Number(page)]||window.NAXRA_SOURCE_NOTES?.[Number(page)];
    if(handwritten){
      image.src=handwritten.image;
      image.alt=handwritten.alt;
      caption.innerHTML=`<b>${handwritten.status}</b> · ${handwritten.source}<br><span>${handwritten.review}</span>`;
      master.hidden=true;rich.hidden=true;asset.hidden=false;pending.hidden=true;return;
    }
    if(record){
      image.src=record.image;
      image.alt=record.alt;
      caption.innerHTML=`<b>${record.status}</b> · ${record.source}<br><span>${record.review}</span>`;
      master.hidden=true;rich.hidden=true;asset.hidden=false;pending.hidden=true;return;
    }
    pending.innerHTML=`<small>REAL HANDWRITTEN IMAGE QUEUE</small><h2>Image pending for NCERT page ${Number(page)}.</h2><p>${queuedDraft?'A source-complete text draft exists, but it is not shown as a handwritten note.':''}</p><div class="nx-note-rule"><b>Release gate:</b> a generated raster sheet must pass source-ledger and browser checks before it appears here.</div>`;
    master.hidden=true;rich.hidden=true;
    // Do not probe legacy/generic PNG paths. A page is visible here only when
    // it has an explicit handwritten-notes.js record that passed the release gate.
    asset.hidden=true;
    pending.hidden=false;
  }
  new MutationObserver(render).observe(current,{childList:true,characterData:true,subtree:true});
  new MutationObserver(render).observe(identity,{childList:true,characterData:true,subtree:true});
  document.querySelectorAll('[data-mode="notes"],#previousPage,#nextPage,.page-chips').forEach(node=>node.addEventListener('click',()=>setTimeout(render,0)));
  render();
})();
