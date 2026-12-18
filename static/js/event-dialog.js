// 消息與活動頁：點活動卡片時在視窗中顯示詳細內容；按 Ctrl/⌘ 或中鍵時照常開連結。
(() => {
  const dialog = document.querySelector('.event-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const content = dialog.querySelector('.event-dialog-content');
  let opener = null;
  document.querySelectorAll('[data-event-dialog]').forEach((card) => {
    const link = card.querySelector('.event-card-link');
    const tpl = card.querySelector('template.event-dialog-tpl');
    if (!link || !tpl) return;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      opener = link;
      content.replaceChildren(tpl.content.cloneNode(true));
      const title = content.querySelector('.event-dialog-title');
      if (title) title.id = 'event-dialog-title';
      dialog.showModal();
      document.documentElement.classList.add('dialog-open');
    });
  });
  dialog.querySelector('.event-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('dialog-open');
    if (opener) opener.focus();
  });
})();
