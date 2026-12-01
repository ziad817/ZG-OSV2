'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const t = key => translations[language][key] || key;
  const form = $('#edition-form');
  function updateEdition() {
    const purpose = form.elements.purpose.value, ready = form.elements.ready.value;
    $('#edition-followup').hidden = !purpose;
    $('#edition-question').textContent = t(purpose === 'install' ? 'backupReady' : 'hasVmware');
    $('#edition-no').textContent = t(purpose === 'install' ? 'backupNo' : 'answerNo');
    $('#edition-result').hidden = !purpose || !ready;
    if (!purpose || !ready) return;
    const useVm = purpose === 'try' && ready === 'yes';
    const backup = purpose === 'install' && ready === 'no';
    $('#edition-result-title').textContent = t(backup ? 'resultBackup' : useVm ? 'resultVm' : 'resultIso');
    $('#edition-result-body').textContent = t(backup ? 'resultBackupBody' : useVm ? 'resultVmBody' : purpose === 'try' ? 'resultIsoVmBody' : 'resultIsoBody');
    $('#edition-guide-link').href = '#guide-' + (useVm ? 'vm' : 'iso');
  }
  form.addEventListener('change', event => {
    if (event.target.name === 'purpose') form.querySelectorAll('[name="ready"]').forEach(input => input.checked = false);
    updateEdition();
  });
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', () => setTimeout(updateEdition, 0));

  function revealDestination() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    if (id === 'miri-demo') $('#miri-demo-trigger').click();
    const guide = id === 'guide-iso' ? 'iso' : id === 'guide-vm' ? 'vm' : null;
    if (guide) $(`[data-guide="${guide}"]`).click();
    if (target.tagName === 'DETAILS') target.open = true;
    if (id === 'search-site') { target.open = true; $('#site-search').focus({preventScroll:true}); return; }
    if (id === 'mode-preview') {
      const mode = new URL(location.href).searchParams.get('mode');
      if (['Study','Work','Focus','Quiet'].includes(mode)) $(`button[data-mode="${mode}"]`).click();
    }
    requestAnimationFrame(() => target.scrollIntoView({block:'start', behavior:'auto'}));
  }
  window.addEventListener('hashchange', revealDestination);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.getAttribute('href') === location.hash) revealDestination();
  });

  const normalize = value => value.toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
  let searchIndex = [];
  function buildIndex() {
    searchIndex = [];
    for (const section of document.querySelectorAll('main section[id], #help-center details[id], #guide-vm, #guide-iso')) {
      if (['home','search-site','report','report-review','miri-demo-panel','share-features'].includes(section.id)) continue;
      const heading = section.querySelector('h1,h2,h3,summary,legend');
      if (!heading) continue;
      const text = section.textContent.replace(/\s+/g,' ').trim();
      const title = heading.textContent.trim();
      const aliases = section.id === 'intelligence' ? ' miri ميري مساعد assistant ai local محلي صوت voice files ملفات' : section.id === 'help-mic' ? ' mic microphone ميكروفون مايك نداء صوت' : section.id === 'downloads' ? ' iso vmware تحميل تنزيل download' : section.id === 'privacy' ? ' privacy خصوصية خصوصيه بيانات' : '';
      searchIndex.push({title,text,href:'#'+section.id,normalized:normalize(title+' '+text+aliases)});
    }
    searchIndex.push({title:t('updatesTitle'),text:t('updatesIntro')+' '+t('issueWakeB')+' '+t('issueInstallB'),href:'updates.html',normalized:normalize(t('updatesTitle')+' '+t('updatesIntro')+' '+t('issueWakeB')+' '+t('issueInstallB'))});
  }
  function runSearch() {
    const query = normalize($('#site-search').value.trim());
    const list = $('#site-results'); list.replaceChildren();
    if (!query) { $('#site-search-status').textContent = t('searchEmpty'); return; }
    const words = query.split(/\s+/);
    const matches = searchIndex.filter(entry => words.every(word => entry.normalized.includes(word))).sort((a,b) => Number(normalize(b.title).includes(query))-Number(normalize(a.title).includes(query))).slice(0,12);
    $('#site-search-status').textContent = matches.length ? `${t('searchMatches')}: ${matches.length}` : t('searchNone');
    for (const entry of matches) {
      const li = document.createElement('li'), link = document.createElement('a'), snippet = document.createElement('p');
      link.href = entry.href; link.textContent = entry.title;
      snippet.textContent = entry.text.slice(0,190)+(entry.text.length>190?'…':'');
      li.append(link,snippet); list.append(li);
    }
  }
  $('#site-search').addEventListener('input', runSearch);
  const searchMenu = $('#search-site');
  const searchToggle = searchMenu.querySelector('summary');
  function closeSearch(restoreFocus = false) {
    searchMenu.open = false;
    if (restoreFocus) searchToggle.focus({preventScroll:true});
  }
  searchMenu.addEventListener('toggle', () => {
    if (searchMenu.open) $('#site-search').focus({preventScroll:true});
  });
  $('#close-site-search').addEventListener('click', () => closeSearch(true));
  searchMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); closeSearch(true); }
  });
  document.addEventListener('pointerdown', event => {
    if (searchMenu.open && !searchMenu.contains(event.target)) closeSearch();
  });
  $('#site-results').addEventListener('click', event => {
    if (event.target.closest('a')) closeSearch();
  });


  const report = $('#report-form');
  let imageURL = null, imageName = '', imageGeneration = 0;
  let prepared = null;
  function invalidateReport() { prepared = null; $('#report-review').hidden = true; }
  function clearImage() {
    imageGeneration++;
    if (imageURL) URL.revokeObjectURL(imageURL);
    imageURL = null; imageName = '';
    $('#report-image').value = ''; $('#report-preview-image').removeAttribute('src');
    $('#report-image-preview').hidden = true; $('#report-image-status').textContent = '';
    invalidateReport();
  }
  $('#report-remove-image').addEventListener('click', clearImage);
  $('#report-image').addEventListener('change', () => {
    const file = $('#report-image').files[0];
    if (imageURL) URL.revokeObjectURL(imageURL);
    imageURL = null; imageName = ''; $('#report-image-preview').hidden = true; invalidateReport();
    const generation = ++imageGeneration;
    if (!file) return;
    if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 5*1024*1024) {
      $('#report-image').value = ''; $('#report-image-status').textContent = t('reportImageError'); return;
    }
    const url = URL.createObjectURL(file), image = $('#report-preview-image');
    imageURL = url;
    image.onload = () => {
      if (generation !== imageGeneration) return;
      imageURL = url; imageName = file.name;
      $('#report-image-preview').hidden = false;
      $('#report-image-status').textContent = file.name;
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      if (generation !== imageGeneration) return;
      $('#report-image').value = ''; $('#report-image-status').textContent = t('reportImageError');
    };
    image.src = url;
  });
  report.addEventListener('input', invalidateReport);
  report.addEventListener('reset', () => {clearImage(); $('#report-status').textContent = t('reportNothingSent');});
  function prepareReport() {
    const kind = t(report.elements.type.value === 'bug' ? 'reportBug' : 'reportIdea');
    const body = [`ZG OS — ${kind}`,`${t('reportVersion')}: ${report.elements.version.value.trim()}`,`${t('reportDevice')}: ${report.elements.device.value.trim()}`,'',report.elements.details.value.trim()];
    if (imageName) body.push('',`${t('reportAttachment')}: ${imageName}`);
    return {subject:`ZG OS — ${kind}`,body:body.join('\n')};
  }
  report.addEventListener('submit', event => {
    event.preventDefault();
    if (!report.reportValidity()) return;
    for (const [name,key,minimum] of [['version','reportVersion',1],['device','reportDevice',1],['details','reportDetails',10]]) {
      if (report.elements[name].value.trim().length < minimum) {
        report.elements[name].setCustomValidity(t(key)); report.elements[name].reportValidity(); return;
      }
    }
    prepared = prepareReport();
    $('#report-preview-text').textContent = prepared.body;
    $('#report-email').href = 'mailto:zgzezoapps@gmail.com?subject='+encodeURIComponent(prepared.subject)+'&body='+encodeURIComponent(prepared.body);
    $('#report-review').hidden = false; $('#report-status').textContent = t('reportNothingSent');
    $('#report-review').scrollIntoView({behavior:'auto',block:'center'});
  });
  for (const name of ['version','device','details']) report.elements[name].addEventListener('input', () => report.elements[name].setCustomValidity(''));
  $('#report-email').addEventListener('click', event => {
    if (!prepared) {event.preventDefault();return;}
    $('#report-status').textContent = t('reportOpened');
  });
  $('#report-save').addEventListener('click', () => {
    if (!prepared) return;
    const blob = new Blob(['\uFEFF'+prepared.body], {type:'text/plain;charset=utf-8'}), url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = 'ZG-OS-report.txt'; link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000); $('#report-status').textContent = t('reportSaved');
  });

  function featureURL(id) {
    const url = new URL(location.href); url.hash = id; url.search = '';
    if (id === 'mode-preview') url.searchParams.set('mode','Study');
    return url.href;
  }
  const local = location.protocol === 'file:' || ['localhost','127.0.0.1','::1'].includes(location.hostname);
  $('#share-local-note').hidden = !local;
  document.querySelectorAll('[data-share]').forEach(button => button.addEventListener('click', async () => {
    const value = featureURL(button.dataset.share);
    $('#share-link').value = value; $('#share-link').hidden = false;
    try {await navigator.clipboard.writeText(value); $('#share-status').textContent = t('shareDone');}
    catch {$('#share-link').focus();$('#share-link').select();$('#share-status').textContent = t('shareManual');}
  }));
  new MutationObserver(() => {updateEdition();buildIndex();runSearch();invalidateReport();$('#share-status').textContent='';}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  updateEdition(); buildIndex(); runSearch(); revealDestination();
})();
