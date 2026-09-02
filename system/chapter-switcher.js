(() => {
  const chapters = [
    ['Unit VI · Reproduction', '01-sexual-reproduction-in-flowering-plants', '01 · Sexual Reproduction in Flowering Plants'],
    ['Unit VI · Reproduction', '02-human-reproduction', '02 · Human Reproduction'],
    ['Unit VI · Reproduction', '03-reproductive-health', '03 · Reproductive Health'],
    ['Unit VII · Genetics and Evolution', '04-principles-of-inheritance-and-variation', '04 · Principles of Inheritance and Variation'],
    ['Unit VII · Genetics and Evolution', '05-molecular-basis-of-inheritance', '05 · Molecular Basis of Inheritance'],
    ['Unit VII · Genetics and Evolution', '06-evolution', '06 · Evolution'],
    ['Unit VIII · Biology and Human Welfare', '07-human-health-and-disease', '07 · Human Health and Disease'],
    ['Unit VIII · Biology and Human Welfare', '08-microbes-in-human-welfare', '08 · Microbes in Human Welfare'],
    ['Unit IX · Biotechnology', '09-biotechnology-principles-and-processes', '09 · Biotechnology: Principles and Processes'],
    ['Unit IX · Biotechnology', '10-biotechnology-and-its-applications', '10 · Biotechnology and its Applications'],
    ['Unit X · Ecology', '11-organisms-and-populations', '11 · Organisms and Populations'],
    ['Unit X · Ecology', '12-ecosystem', '12 · Ecosystem'],
    ['Unit X · Ecology', '13-biodiversity-and-conservation', '13 · Biodiversity and Conservation']
  ];

  const current = chapters.find(([, slug]) => location.pathname.includes(`/chapters/${slug}/`))?.[1] || chapters[0][1];
  const header = document.querySelector('.app-header');
  if (!header || document.getElementById('chapterSwitcher')) return;

  const groups = new Map();
  chapters.forEach(([unit, slug, label]) => {
    if (!groups.has(unit)) groups.set(unit, []);
    groups.get(unit).push({ slug, label });
  });

  const wrap = document.createElement('label');
  wrap.className = 'chapter-switcher';
  wrap.innerHTML = '<span>CHANGE CHAPTER</span><select id="chapterSwitcher" aria-label="Change Class 12 Biology chapter"></select>';
  const select = wrap.querySelector('select');
  groups.forEach((items, unit) => {
    const group = document.createElement('optgroup');
    group.label = unit;
    items.forEach(({ slug, label }) => {
      const option = document.createElement('option');
      option.value = slug;
      option.textContent = label;
      option.selected = slug === current;
      group.append(option);
    });
    select.append(group);
  });
  select.addEventListener('change', () => {
    const next = new URL(`../../chapters/${select.value}/`, location.href);
    location.assign(next.href);
  });
  header.insertBefore(wrap, header.querySelector('.source-state') || null);
})();
