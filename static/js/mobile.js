// 手機版（700px 以下）：長清單收合、亮點影片收合、短片離開畫面暫停、頁內目錄標示目前位置。
(() => {
  'use strict';
  const mobile = window.matchMedia('(max-width: 700px)');
  const en = document.documentElement.lang.startsWith('en');
  const text = {
    more: n => en ? `Show all (${n})` : `顯示全部（共 ${n} 項）`,
    less: en ? 'Show less' : '收合'
  };

  // 兩列頂部列（701–1100px；手機是單列加選單按鈕）：往下捲時收起、往上捲時出現；目前頁面的導覽連結捲進可見範圍
  const twoRow = window.matchMedia(document.documentElement.lang.startsWith('en') ? '(min-width: 701px) and (max-width: 1180px)' : '(min-width: 701px) and (max-width: 1100px)');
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

  // 首頁亮點：手機只先放第一支影片，其餘用「再看一支」按鈕展開
  document.querySelectorAll('.highlight-media').forEach(media => {
    const figures = Array.from(media.querySelectorAll(':scope > .highlight-figure'));
    if (figures.length < 2) return;
    const rest = figures.slice(1);
    const caption = rest[0].querySelector('figcaption');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'media-more';
    button.setAttribute('aria-expanded', 'false');
    const label = document.createElement('span');
    label.textContent = (en ? 'Watch another: ' : '再看一支：') + (caption ? caption.textContent.trim() : '');
    button.appendChild(label);
    rest.forEach(f => f.classList.add('is-collapsed'));
    figures[0].after(button);
    button.addEventListener('click', () => {
      rest.forEach(f => f.classList.remove('is-collapsed'));
      button.remove();
      rest[0].setAttribute('tabindex', '-1');
      rest[0].focus({ preventScroll: true });
    });
  });

  // 自動播放的短片只在畫面內播放；訪客自己按暫停後不再自動播放
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const videos = Array.from(document.querySelectorAll('video[autoplay]'));
    const byScript = new WeakSet();
    const userPaused = new WeakSet();
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        if (!userPaused.has(video) && video.paused) video.play().catch(() => {});
      } else if (!video.paused) {
        byScript.add(video);
        video.pause();
      }
    }), { threshold: 0.25 });
    videos.forEach(video => {
      video.addEventListener('pause', () => {
        if (byScript.has(video)) byScript.delete(video);
        else if (!document.hidden) userPaused.add(video);
      });
      video.addEventListener('play', () => userPaused.delete(video));
      io.observe(video);
    });
  }

  // 成員頁照片輪播：手機把左右按鈕移到照片下方，和「01 / 05」放在一起
  const lab = document.querySelector('.member-visual .lab-carousel');
  const meta = document.querySelector('.member-visual .gallery-meta');
  if (lab && meta) {
    const prev = lab.querySelector('.prev-btn');
    const next = lab.querySelector('.next-btn');
    const index = meta.querySelector('.gallery-index');
    const dots = lab.querySelector('.carousel-dots');
    if (prev && next && index) {
      const controls = document.createElement('div');
      controls.className = 'gallery-controls';
      const place = () => {
        if (mobile.matches) {
          controls.append(prev, index, next);
          meta.append(controls);
        } else if (controls.isConnected) {
          lab.insertBefore(prev, dots);
          lab.insertBefore(next, dots);
          meta.append(index);
          controls.remove();
        }
      };
      place();
      mobile.addEventListener('change', place);
    }
  }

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
    // 右側淡出提示還有更多標籤；捲到最右邊時取消
    const edge = () => tabs.classList.toggle('is-scrolled-end', tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 4);
    tabs.addEventListener('scroll', edge, { passive: true });
    window.addEventListener('resize', edge);
    edge();
  }
})();
