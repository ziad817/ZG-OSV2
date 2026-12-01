'use strict';
(() => {
  document.documentElement.classList.add('enhanced');
  const $ = selector => document.querySelector(selector);
  const t = key => translations[language][key];
  const shell = $('#miri-demo'), panel = $('#miri-demo-panel'), trigger = $('#miri-demo-trigger');
  const history = [];
  function openDemo(open, restoreFocus = false) {
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (!open && restoreFocus) trigger.focus();
  }
  trigger.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch' && matchMedia('(hover:hover)').matches) openDemo(true);
  });
  trigger.addEventListener('click', () => openDemo(true));
  $('#demo-close').addEventListener('click', () => openDemo(false, true));
  document.addEventListener('click', event => { if (!shell.contains(event.target)) openDemo(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); openDemo(false, true); }
  });
  function message(key, role) {
    const p = document.createElement('p');
    p.className = 'demo-message ' + role;
    p.textContent = t(key);
    return p;
  }
  function renderMessages() {
    const log = $('#demo-messages');
    log.replaceChildren(message('demoWelcome', 'assistant'));
    for (const choice of history) log.append(message('demo'+choice+'Q', 'user'), message('demo'+choice+'A', 'assistant'));
    log.scrollTop = log.scrollHeight;
  }
  document.querySelectorAll('[data-demo-prompt]').forEach(button => button.addEventListener('click', () => {
    history.push(button.dataset.demoPrompt);
    if (history.length > 8) history.shift();
    renderMessages();
  }));
  $('#demo-reset').addEventListener('click', () => { history.length = 0; renderMessages(); });

  let mode = 'Study';
  const modeApps = {
    Study: [['notesApp', null], ['ZG PDF', 4], ['ZG Slide', 3], ['ZG Word', 1], ['browserApp', null]],
    Work: [['ZG Word', 1], ['ZG Excel', 2], ['ZG Code', 16]],
    Focus: [['ZG Word', 1]],
    Quiet: [['ZG Word', 1], ['ZG Code', 16], ['browserApp', null]]
  };
  function renderMode() {
    document.querySelectorAll('[data-mode][type="button"]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    $('.mode-desktop').dataset.mode = mode;
    $('#mode-window-title').textContent = t(({Study:'study', Work:'work', Focus:'focus', Quiet:'quiet'})[mode]+'Session');
    $('#mode-window-detail').textContent = mode === 'Study' ? t('timerNote') : t('mode'+mode+'Desc');
    $('#mode-time').hidden = mode !== 'Study';
    $('#mode-notifications').textContent = t(mode === 'Quiet' || mode === 'Focus' ? 'notificationsOff' : 'notificationsOn');
    $('#mode-description').textContent = t('mode'+mode+'Desc');
    const dock = $('#preview-dock');
    dock.replaceChildren();
    for (const [name, index] of modeApps[mode]) {
      const item = document.createElement('div'); item.className = 'preview-app';
      if (index) {
        const img = document.createElement('img'); img.src = `assets/icon-${index}.webp`; img.alt = ''; img.width = 40; img.height = 40; img.loading = 'lazy'; img.decoding = 'async'; item.append(img);
      } else {
        const glyph = document.createElement('span'); glyph.className = 'preview-app-glyph'; glyph.textContent = name === 'notesApp' ? '▤' : '◉'; glyph.setAttribute('aria-hidden', 'true'); item.append(glyph);
      }
      const label = document.createElement('span'); label.textContent = index ? name : t(name); item.append(label); dock.append(item);
    }
  }
  document.querySelectorAll('button[data-mode]').forEach(button => button.addEventListener('click', () => { mode = button.dataset.mode; renderMode(); }));
  document.querySelectorAll('[data-guide]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-guide]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    $('#guide-vm').hidden = button.dataset.guide !== 'vm';
    $('#guide-iso').hidden = button.dataset.guide !== 'iso';
  }));
  $('#copy-checksum').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('#release-checksum').value);
      $('#copy-status').textContent = t('hashCopied');
    } catch {
      $('#release-checksum').focus(); $('#release-checksum').select();
      $('#copy-status').textContent = t('copyManual');
    }
  });
  new MutationObserver(() => { renderMessages(); renderMode(); $('#copy-status').textContent = ''; }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  renderMessages(); renderMode();
})();
