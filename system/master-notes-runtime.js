(()=>{
  const masters=window.NAXRA_MASTER_NOTES;
  const html=window.NAXRA_NOTEBOOK_HTML;
  const host=document.querySelector('[data-view="notes"]');
  const switcher=document.querySelector('.mode-switch');
  const masterHost=host?.querySelector('.nx-master-note');
  if(!masters||!html||!host||!switcher||!masterHost)return;
  const buttons=Object.keys(masters).map(key=>{
    const button=document.createElement('button');
    button.type='button';button.className='mode nx-master-button';button.dataset.master=key;button.textContent=`Master ${key}`;
    switcher.appendChild(button);return button;
  });
  function openMaster(key){
    const record=masters[key];if(!record)return;
    document.querySelectorAll('.reader-view').forEach(view=>{view.hidden=view!==host;view.classList.toggle('active',view===host);});
    switcher.querySelectorAll('button').forEach(button=>{const active=button.dataset.master===String(key);button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});
    host.querySelectorAll(':scope > div').forEach(node=>node.hidden=node!==masterHost);
    masterHost.innerHTML=html(record,`END-OF-CHAPTER · MASTER NOTES ${key}/2`);
  }
  buttons.forEach(button=>button.addEventListener('click',()=>openMaster(button.dataset.master)));
  switcher.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{masterHost.hidden=true;}));
})();
