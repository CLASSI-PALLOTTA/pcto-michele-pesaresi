// Menu mobile. Senza JS i link restano visibili.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menuButton && navigation) {
  menuButton.hidden = false;
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  };
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    navigation.classList.toggle('is-open', opening);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
}

const filters = document.querySelector('.filters');
if (filters) {
  document.querySelector('.project-toolbar').hidden = false;
  const projects = [...document.querySelectorAll('[data-project]')];
  const sections = [...document.querySelectorAll('[data-project-section]')];
  const tagButton = document.querySelector('[data-tag-filter]');
  const tagControls = document.querySelector('.tag-controls');
  const personalButton = document.querySelector('[data-filter="non-scolastici"]');
  const status = document.querySelector('#filter-status');
  let category = 'tutti';
  let illegalTag = false;
  const update = () => {
    const personal = category === 'non-scolastici';
    tagControls.hidden = !personal;
    personalButton.setAttribute('aria-expanded', String(personal));
    if (!personal) illegalTag = false;
    tagButton.setAttribute('aria-pressed', String(illegalTag));
    projects.forEach((project) => {
      const matchesCategory = category === 'tutti' || project.dataset.category === category;
      const matchesTag =
        !illegalTag || (project.dataset.tags || '').split(/\s+/).includes('illegali');
      project.hidden = !matchesCategory || !matchesTag;
    });
    sections.forEach((section) => {
      const type = section.dataset.projectSection;
      section.hidden = category !== 'tutti' && category !== type;
      const empty = section.querySelector('[data-empty]');
      empty.hidden = projects.some(
        (project) => !project.hidden && project.dataset.category === type,
      );
      empty.textContent = illegalTag
        ? 'Nessun progetto con il tag “Illegali”.'
        : empty.dataset.default;
    });
    const count = projects.filter((project) => !project.hidden).length;
    status.textContent = `${count} ${count === 1 ? 'progetto' : 'progetti'}${illegalTag ? ' con il tag “Illegali”' : ' caricati'}`;
  };
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    category = button.dataset.filter;
    filters.querySelectorAll('[data-filter]').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    update();
  });
  tagButton.addEventListener('click', () => {
    if (category !== 'non-scolastici') return;
    illegalTag = !illegalTag;
    update();
  });
  update();
}
