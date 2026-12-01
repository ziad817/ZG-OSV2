'use strict';
(() => {
  const copy = window.ZG_UPGRADE_COPY;
  const locale = document.querySelector('#updates-language');
  let language = /^ar/i.test(navigator.language) ? 'ar' : /^zh/i.test(navigator.language) ? 'zh' : 'en';
  let filter = location.hash === '#known-issues' ? 'known' : 'all';
  try {
    const saved = localStorage.getItem('zg-language'); if (copy[saved]) language = saved;
    if (localStorage.getItem('zg-theme') === 'dark') document.body.dataset.theme = 'dark';
  } catch {}
  function localize() {
    const text = copy[language];
    locale.value = language;
    document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(node => { if(text[node.dataset.t]) node.textContent = text[node.dataset.t]; });
    document.title = 'ZG OS — '+text.navChanges;
    document.querySelector('meta[name="description"]').content = text.updatesIntro;
    document.querySelector('#updates-theme').setAttribute('aria-label', ({ar:'تغيير المظهر',en:'Change appearance',zh:'切换外观'})[language]);
    document.querySelector('.skip').textContent = ({ar:'انتقل إلى المحتوى',en:'Skip to content',zh:'跳转到内容'})[language];
    try {localStorage.setItem('zg-language',language);} catch {}
  }
  function filterEntries() {
    document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    document.querySelectorAll('[data-category]').forEach(entry => entry.hidden = filter !== 'all' && entry.dataset.category !== filter);
    document.querySelector('#known-issues').hidden = filter === 'release';
  }
  locale.addEventListener('change', () => {language = locale.value;localize();});
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {filter = button.dataset.filter;filterEntries();}));
  document.querySelector('#updates-theme').addEventListener('click', () => {
    const theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark'; document.body.dataset.theme = theme;
    try{localStorage.setItem('zg-theme',theme);}catch{}
  });
  localize(); filterEntries();
})();
