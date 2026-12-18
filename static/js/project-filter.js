(() => {
  'use strict';
  const bar = document.querySelector('.project-filter');
  if (!bar) return;
  const groups = document.querySelectorAll('.project-group');
  bar.hidden = false;
  bar.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const filter = button.dataset.filter;
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    groups.forEach(g => { g.hidden = filter !== 'all' && g.dataset.group !== filter; });
  });
})();
