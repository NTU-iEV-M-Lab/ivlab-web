// 手機版（700px 以下）：長清單收合、頁內目錄標示目前位置。
(() => {
  'use strict';
  const mobile = window.matchMedia('(max-width: 700px)');
  const en = document.documentElement.lang.startsWith('en');
  const text = {
    more: n => en ? `Show all (${n})` : `顯示全部（共 ${n} 項）`,
    less: en ? 'Show less' : '收合'
  };

  // 兩列頂部列（1100px 以下）：往下捲時收起、往上捲時出現；目前頁面的導覽連結捲進可見範圍
  const twoRow = window.matchMedia(document.documentElement.lang.startsWith('en') ? '(max-width: 1180px)' : '(max-width: 1100px)');
  const current = document.querySelector('.site-menu a[aria-current="page"]');
  if (current && twoRow.matches) {
    const nav = current.closest('.site-menu');
    nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
  }
  // 往下捲時只收起品牌那一列，導覽列一直留在畫面上；往上捲超過 24px 就整個出現
  const header = document.querySelector('.site-header');
  const navRow = document.querySelector('.primary-navigation');
  const measure = () => {
    if (header && navRow) document.documentElement.style.setProperty('--nav-offset', (twoRow.matches ? navRow.offsetTop : 0) + 'px');
  };
  measure();
  window.addEventListener('resize', measure);
  let lastY = window.scrollY, peak = lastY, trough = lastY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const root = document.documentElement;
    if (y > lastY) { peak = y; } else { trough = y; }
    if (!twoRow.matches || y <= 120 || y < peak - 24) { root.classList.remove('header-hidden'); trough = y; }
    else if (y > trough + 24) root.classList.add('header-hidden');
    if (y < lastY) peak = Math.max(peak, lastY);
    lastY = y;
  }, { passive: true });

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
