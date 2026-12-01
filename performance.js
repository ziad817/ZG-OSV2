'use strict';
(() => {
  const host = document.querySelector('#mira-companion');
  if (!host) return;
  let started = false;
  function script(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src; el.onload = resolve; el.onerror = reject;
      document.body.append(el);
    });
  }
  async function loadModel() {
    if (started) return;
    started = true;
    try {
      await script('mira-geometry.js');
      await script('mira-3d.js');
    } catch {
      const fallback = host.querySelector('.mira-fallback');
      fallback.hidden = false;
      fallback.dataset.t = 'modelUnavailable';
      fallback.textContent = translations[language].modelUnavailable;
    }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); loadModel(); }
    }, {rootMargin:'150px'});
    observer.observe(host);
  } else loadModel();
})();
