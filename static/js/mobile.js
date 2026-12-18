// 手機版（700px 以下）：長清單收合、頁內目錄標示目前位置、選單展開時鎖住捲動。
(() => {
  'use strict';
  const mobile = window.matchMedia('(max-width: 700px)');
  const en = document.documentElement.lang.startsWith('en');
  const text = {
    more: n => en ? `Show all (${n})` : `顯示全部（共 ${n} 項）`,
    less: en ? 'Show less' : '收合'
  };

  // 選單展開時鎖住背景捲動
  const menu = document.getElementById('primary-menu');
  if (menu) {
    const sync = () => document.documentElement.classList.toggle('menu-open', menu.dataset.open === 'true' && mobile.matches);
    new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ['data-open'] });
    mobile.addEventListener('change', sync);
  }

  // 長清單收合
  const groups = [];
  const collapsible = (list, keep, items) => {
    if (!list || items.length <= keep) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'list-toggle';
    button.setAttribute('aria-expanded', 'false');
    const hidden = items.slice(keep);
    const group = { list, button, hidden, expanded: false };
    const render = () => {
      const collapse = mobile.matches && !group.expanded;
      hidden.forEach(item => item.classList.toggle('is-collapsed', collapse));
      button.setAttribute('aria-expanded', String(group.expanded));
      button.textContent = group.expanded ? text.less : text.more(items.length);
    };
    button.addEventListener('click', () => {
      group.expanded = !group.expanded;
      render();
      if (!group.expanded) list.scrollIntoView({ block: 'nearest' });
    });
    group.render = render;
    if (list.tagName === 'UL' && list.classList.contains('highlight-links')) {
      const li = document.createElement('li');
      li.appendChild(button);
      list.appendChild(li);
    } else {
      list.after(button);
    }
    groups.push(group);
    render();
  };

  document.querySelectorAll('.highlight-links').forEach(list => {
    collapsible(list, 3, Array.from(list.children).filter(li => !li.classList.contains('highlight-links-label')));
  });
  document.querySelectorAll('.research-papers').forEach(list => collapsible(list, 3, Array.from(list.children)));
  document.querySelectorAll('.page-publication .page-content > ol').forEach(list => collapsible(list, 5, Array.from(list.children)));
  mobile.addEventListener('change', () => groups.forEach(g => g.render()));

  // 頁內目錄：標示目前所在段落，並讓該標籤捲進可見範圍
  const tabs = document.querySelector('.page-shell.has-toc .page-toc, .research-directions-nav');
  if (tabs) {
    document.documentElement.classList.add('has-mobile-tabs');
    const links = Array.from(tabs.querySelectorAll('a[href^="#"]'));
    const idOf = a => decodeURIComponent(a.hash.slice(1));
    const targets = links.map(a => document.getElementById(idOf(a))).filter(Boolean);
    let currentId = null;
    const mark = id => {
      if (id === currentId) return;
      currentId = id;
      links.forEach(a => {
        const on = idOf(a) === id;
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        if (on && mobile.matches) {
          const left = a.offsetLeft - (tabs.clientWidth - a.offsetWidth) / 2;
          tabs.scrollTo({ left, behavior: 'smooth' });
        }
      });
    };
    const update = () => {
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 60;
      const line = header + tabs.offsetHeight + 40;
      let id = null;
      for (const t of targets) { if (t.getBoundingClientRect().top <= line) id = t.id; }
      mark(id || (targets[0] && targets[0].id));
    };
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });
    update();
  }
})();
