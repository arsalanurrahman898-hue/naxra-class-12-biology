const shell = document.querySelector('.study-shell');
const railToggle = document.querySelector('#railToggle');
const modeButtons = [...document.querySelectorAll('.mode-button')];
const readerViews = [...document.querySelectorAll('.reader-view')];
const learningTabs = [...document.querySelectorAll('.learning-tab')];
const learningViews = [...document.querySelectorAll('.learning-view')];

const savedRail = localStorage.getItem('naxra:rail') || 'expanded';
shell.dataset.rail = savedRail;
railToggle.setAttribute('aria-expanded', String(savedRail === 'expanded'));

railToggle.addEventListener('click', () => {
  const next = shell.dataset.rail === 'expanded' ? 'collapsed' : 'expanded';
  shell.dataset.rail = next;
  railToggle.setAttribute('aria-expanded', String(next === 'expanded'));
  railToggle.setAttribute('aria-label', next === 'expanded' ? 'Collapse chapter navigation' : 'Expand chapter navigation');
  localStorage.setItem('naxra:rail', next);
});

for (const button of modeButtons) button.addEventListener('click', () => {
  const mode = button.dataset.mode;
  for (const item of modeButtons) {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  }
  for (const view of readerViews) {
    const active = view.dataset.view === mode;
    view.classList.toggle('active', active);
    view.hidden = !active;
  }
});

for (const button of learningTabs) button.addEventListener('click', () => {
  const tab = button.dataset.tab;
  for (const item of learningTabs) {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', String(active));
  }
  for (const view of learningViews) {
    const active = view.dataset.panel === tab;
    view.classList.toggle('active', active);
    view.hidden = !active;
  }
});

