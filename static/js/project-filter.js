(() => {
  'use strict';
  // Open a collapsed (completed) project when the URL points to it.
  const openTarget = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS') {
      el.open = true;
      el.scrollIntoView({ block: 'start' });
    }
  };
  window.addEventListener('hashchange', openTarget);
  openTarget();
})();
