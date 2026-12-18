// 消息與活動頁：依來源（全部／實驗室／無人載具中心）篩選活動。沒有 JavaScript 時全部顯示、按鈕隱藏。
(() => {
  'use strict';
  const bar = document.querySelector('.event-filter');
  if (!bar) return;
  const buttons = [...bar.querySelectorAll('button[data-filter]')];
  const rows = [...document.querySelectorAll('.event-row[data-source]')];
  const groups = [...document.querySelectorAll('.event-group')];
  const tocLinks = [...document.querySelectorAll('.page-toc a[data-group]')];
  const valid = buttons.map((b) => b.dataset.filter);

  const apply = (filter, push) => {
    if (!valid.includes(filter)) filter = 'all';
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    rows.forEach((row) => { row.hidden = filter !== 'all' && row.dataset.source !== filter; });
    groups.forEach((group) => { group.hidden = !group.querySelector('.event-row:not([hidden])'); });
    tocLinks.forEach((link) => {
      const group = document.getElementById(link.dataset.group);
      link.hidden = Boolean(group && group.hidden);
    });
    if (push) {
      const url = new URL(location.href);
      if (filter === 'all') url.searchParams.delete('source'); else url.searchParams.set('source', filter);
      history.replaceState(null, '', url);
    }
  };

  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter, true)));
  bar.hidden = false;
  apply(new URLSearchParams(location.search).get('source') || 'all', false);
})();
