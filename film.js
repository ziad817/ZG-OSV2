'use strict';
(() => {
  const video = document.querySelector('#film-video');
  const source = video.querySelector('source');
  const cover = document.querySelector('#film-play');
  const status = document.querySelector('#film-status');
  const errors = document.querySelector('#film-error-actions');
  let message = '';
  let loading = false;
  const label = key => translations[language][key];
  function say(key) { message = key; status.textContent = key ? label(key) : ''; }
  function failure() {
    loading = false; video.controls = true; cover.hidden = false;
    cover.disabled = false; errors.hidden = false;
    video.removeAttribute('aria-busy'); say('filmError');
  }
  async function play() {
    if (loading) return;
    loading = true; errors.hidden = true; cover.hidden = true;
    video.setAttribute('aria-busy','true'); say('filmLoading');
    if (!source.getAttribute('src')) { source.src = source.dataset.src; video.load(); }
    else if (video.error) video.load();
    try { await video.play(); }
    catch(error) { if (error.name !== 'AbortError') failure(); else { loading=false; say(''); } }
  }
  cover.addEventListener('click', play);
  document.querySelector('#film-retry').addEventListener('click', play);
  video.addEventListener('playing', () => { loading=false;cover.hidden=true;errors.hidden=true;video.removeAttribute('aria-busy');say(''); });
  video.addEventListener('error',failure);
  source.addEventListener('error',failure);
  video.addEventListener('ended', () => { loading=false;cover.hidden=false;say(''); });
  video.addEventListener('pause', () => { loading=false; });
  video.addEventListener('loadedmetadata', renderDuration);
  function renderDuration() {
    const duration = document.querySelector('#film-duration');
    if (!Number.isFinite(video.duration)) return;
    const seconds = Math.floor(video.duration);
    duration.textContent = `${label('filmDuration')} · ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
    duration.hidden = false;
  }
  new MutationObserver(() => { if(message) say(message); renderDuration(); }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.addEventListener('visibilitychange', () => {if(document.hidden)video.pause();});
})();
