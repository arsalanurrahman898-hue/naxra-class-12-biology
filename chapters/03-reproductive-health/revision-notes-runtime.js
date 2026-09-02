(()=>{
  const assets=window.NAXRA_REVISION_ASSETS;
  const host=document.querySelector('[data-view="notes"]');
  const switcher=document.querySelector('.mode-switch');
  if(!assets||!host||!switcher)return;
  const pane=document.createElement('div');
  pane.className='nx-revision-note';
  pane.hidden=true;
  pane.innerHTML='<div class="nx-revision-inner"><button class="nx-note-zoom" type="button">Open full sheet</button><img alt=""><h2></h2><p></p><small></small></div>';
  host.append(pane);
  const image=pane.querySelector('img'),title=pane.querySelector('h2'),meta=pane.querySelector('p'),review=pane.querySelector('small');
  const lightbox=document.createElement('dialog');
  lightbox.className='nx-note-lightbox';
  lightbox.innerHTML='<button type="button" aria-label="Close full sheet">Close ×</button><img alt="">';
  document.body.append(lightbox);
  pane.querySelector('button').addEventListener('click',()=>{const full=lightbox.querySelector('img');full.src=image.src;full.alt=image.alt;lightbox.showModal();});
  lightbox.querySelector('button').addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
  const buttons=Object.keys(assets).map(key=>{
    const button=document.createElement('button');
    button.type='button';button.className='mode nx-revision-button';button.dataset.revision=key;button.textContent=`Revision ${key}`;
    switcher.append(button);return button;
  });
  function closeRevision(){pane.hidden=true;buttons.forEach(button=>{button.classList.remove('active');button.setAttribute('aria-selected','false');});}
  function openRevision(key){
    const record=assets[key];if(!record)return;
    document.querySelectorAll('.reader-view').forEach(view=>{view.hidden=view!==host;view.classList.toggle('active',view===host);});
    host.querySelectorAll(':scope > div').forEach(node=>{node.hidden=node!==pane;});
    image.src=record.image;image.alt=record.alt;title.textContent=record.title;meta.textContent=record.source;review.textContent=record.review;
    pane.hidden=false;buttons.forEach(button=>{const active=button.dataset.revision===String(key);button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});
  }
  buttons.forEach(button=>button.addEventListener('click',()=>openRevision(button.dataset.revision)));
  switcher.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',closeRevision));
  // App navigation re-renders individual page buttons. Delegate from the
  // stable containers so a page change always exits revision mode.
  document.querySelectorAll('#pageNav,#pageChips').forEach(node=>node.addEventListener('click',closeRevision));
  document.querySelectorAll('#previousPage,#nextPage,.page-chips,[data-page]').forEach(node=>node.addEventListener('click',closeRevision));
})();
