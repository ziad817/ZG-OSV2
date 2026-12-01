'use strict';
(() => {
  const body = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const toggle = document.querySelector('#motion-toggle');
  const hero = document.querySelector('.hero');
  const header = document.querySelector('.topbar');
  let paused = false;
  try { paused = localStorage.getItem('zg-motion') === 'paused'; } catch {}
  let active = false;
  let frame = 0;
  let pointerFrame = 0;
  let hovered = null;
  let point = null;
  const revealTargets = [...document.querySelectorAll('.hero > .eyebrow, .hero h1, .hero > .lede, .hero > .actions, .hero-stage, .hero-foot, .section-intro, .feature-primary, .feature-card, .ai-copy, .ai-window, .theme-tile, .platforms article, .app-link, .story-copy, .story-media, .download-card, .faq > h3, .faq details, .remote-strip, .assistant-features article, .closing > img, .closing > h2, .closing > p, .closing > .actions, .film-intro, .film-stage, .comparison-grid figure, .mode-desktop, .release-meta, .release-grid article, .download-details article, .guide-steps li, .privacy-grid article, .help-list details, .share-card, .report-form, .edition-finder, footer')];
  const hoverTargets = [...document.querySelectorAll('.theme-tile, .download-card, .app-link, .share-card')];
  let observer;

  function labelToggle() {
    const lang = document.documentElement.lang;
    const labels = lang.startsWith('ar') ? ['تشغيل الحركة', 'إيقاف الحركة', 'الحركة متوقفة حسب إعداد الجهاز']
      : lang.startsWith('zh') ? ['开启动画', '暂停动画', '已按设备设置减少动态效果']
      : ['Enable animation', 'Pause animation', 'Motion reduced by device settings'];
    const label = reduced.matches ? labels[2] : active ? labels[1] : labels[0];
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.setAttribute('aria-pressed', String(active));
    toggle.disabled = reduced.matches;
    toggle.querySelector('span').textContent = active ? 'Ⅱ' : '▷';
  }
  function clearPointer() {
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    pointerFrame = 0;
    if (hovered) {
      hovered.classList.remove('motion-hovered');
      ['--tilt-x', '--tilt-y', '--glow-x', '--glow-y'].forEach(key => hovered.style.removeProperty(key));
    }
    hovered = null;
  }
  function updateScroll() {
    frame = 0;
    const range = document.documentElement.scrollHeight - innerHeight;
    header.style.setProperty('--page-progress', String(range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0));
    header.classList.toggle('header-scrolled', scrollY > 24);
  }
  function queueScroll() {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  }
  function configure() {
    active = !paused && !reduced.matches;
    body.classList.toggle('live-motion', active);
    document.documentElement.classList.toggle('motion-off', !active);
    if (!active) {
      clearPointer();
      observer?.disconnect();
      revealTargets.forEach(el => el.classList.add('motion-visible'));
    } else if ('IntersectionObserver' in window) {
      observer ??= new IntersectionObserver(entries => {
        if (!active) return;
        entries.forEach(entry => {
          // Reveal once so scrolling back never hides text or active controls.
          if (entry.isIntersecting) {
            entry.target.classList.add('motion-visible');
            observer.unobserve(entry.target);
          }
        });
      }, {threshold: 0, rootMargin: '-24px 0px -24px 0px'});
      revealTargets.filter(el => !el.classList.contains('motion-visible')).forEach(el => observer.observe(el));
    }
    labelToggle();
    queueScroll();
    document.dispatchEvent(new CustomEvent("zg-motion-updated", {detail:{paused, reduced:reduced.matches}}));
  }

  // Content remains visible if observers or JavaScript are unavailable.
  if ('IntersectionObserver' in window) {
    revealTargets.forEach(el => {
      // Replace the previous one-time reveal to avoid competing transforms.
      el.classList.remove('reveal');
      el.classList.add('motion-enter');
      el.style.setProperty('--reveal-direction', el.getBoundingClientRect().bottom <= 24 ? '-1' : '1');
      const siblings = [...el.parentElement.children];
      el.style.setProperty('--motion-delay', Math.min(siblings.indexOf(el) % 4, 3) * 85 + 'ms');
    });
    const ambient = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('ambient-visible', entry.isIntersecting));
    });
    document.querySelectorAll('.hero, .intelligence, .film-section').forEach(el => ambient.observe(el));
  } else {
    hero.classList.add('ambient-visible');
  }
  hoverTargets.forEach(el => {
    el.classList.add('motion-card');
    el.addEventListener('pointermove', event => {
      if (!active || !fine.matches || event.pointerType === 'touch') return;
      if (hovered !== el) { clearPointer(); hovered = el; }
      point = {x: event.clientX, y: event.clientY};
      if (!pointerFrame) pointerFrame = requestAnimationFrame(() => {
        pointerFrame = 0;
        if (!hovered) return;
        const rect = hovered.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (point.x - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (point.y - rect.top) / rect.height));
        hovered.style.setProperty('--tilt-x', (0.5 - y) * 5 + 'deg');
        hovered.style.setProperty('--tilt-y', (x - 0.5) * 5 + 'deg');
        hovered.style.setProperty('--glow-x', x * 100 + '%');
        hovered.style.setProperty('--glow-y', y * 100 + '%');
        hovered.classList.add('motion-hovered');
      });
    }, {passive: true});
    el.addEventListener('pointerleave', clearPointer);
    el.addEventListener('blur', clearPointer, true);
  });
  toggle.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('zg-motion', paused ? 'paused' : 'active'); } catch {}
    configure();
  });
  document.addEventListener('zg-motion-request', event => {
    if (typeof event.detail?.paused !== 'boolean') return;
    paused = event.detail.paused;
    try { localStorage.setItem('zg-motion', paused ? 'paused' : 'active'); } catch {}
    configure();
  });
  reduced.addEventListener('change', configure);
  fine.addEventListener('change', () => { clearPointer(); queueScroll(); });
  new MutationObserver(labelToggle).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  addEventListener('scroll', queueScroll, {passive: true});
  addEventListener('resize', queueScroll, {passive: true});
  document.addEventListener('visibilitychange', () => {
    body.classList.toggle('motion-background', document.hidden);
    if (document.hidden) clearPointer();
  });
  configure();
})();
