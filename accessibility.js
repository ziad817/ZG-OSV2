'use strict';
(() => {
  const root = document.documentElement;
  const key = 'zg-accessibility-v1';
  const defaults = {contrast:0,links:0,size:0,spacing:0,images:0,font:0,cursor:0,tooltips:0,line:0,align:0,saturation:0,side:0};
  const limits = {...defaults,contrast:2,links:1,size:3,spacing:2,images:1,font:1,cursor:1,tooltips:1,line:2,align:3,saturation:2,side:1};
  const copy = {
    ar:{title:'تسهيل الاستخدام',intro:'اضبط الموقع بالطريقة المريحة لك. اختياراتك محفوظة على هذا الجهاز.',close:'إغلاق',reset:'إعادة الإعدادات الأصلية',resetDone:'تمت إعادة إعدادات تسهيل الاستخدام.',local:'الإعدادات محفوظة محليًا؛ لا تُرسل لأي خدمة.',side:'نقل الزر للجانب الآخر',normal:'افتراضي',on:'مفعّل',off:'متوقف',level:'المستوى',system:'متوقف حسب إعداد الجهاز',contrast:'تباين الألوان',links:'إبراز الروابط',size:'تكبير النص',spacing:'تباعد النص',motion:'إيقاف الحركة',images:'إخفاء الصور',font:'خط واضح',cursor:'مؤشر كبير',tooltips:'تلميحات العناصر',line:'ارتفاع السطور',align:'محاذاة النص',saturation:'تشبع الألوان',dark:'تباين داكن',light:'تباين فاتح',low:'ألوان هادئة',gray:'أبيض وأسود',start:'بداية السطر',center:'توسيط',end:'نهاية السطر'},
    en:{title:'Accessibility',intro:'Make the website comfortable for you. Your choices are saved on this device.',close:'Close',reset:'Reset accessibility settings',resetDone:'Accessibility settings reset.',local:'Settings stay on your device; they are not sent to a service.',side:'Move button to the other side',normal:'Default',on:'On',off:'Off',level:'Level',system:'Paused by device preference',contrast:'Color contrast',links:'Highlight links',size:'Bigger text',spacing:'Text spacing',motion:'Pause motion',images:'Hide images',font:'Readable font',cursor:'Large cursor',tooltips:'Element tooltips',line:'Line height',align:'Text alignment',saturation:'Saturation',dark:'Dark contrast',light:'Light contrast',low:'Muted colors',gray:'Grayscale',start:'Start',center:'Center',end:'End'},
    zh:{title:'无障碍设置',intro:'调整网站以便舒适使用。设置保存在此设备上。',close:'关闭',reset:'重置无障碍设置',resetDone:'已重置无障碍设置。',local:'设置仅保存在设备上，不会发送到其他服务。',side:'将按钮移到另一侧',normal:'默认',on:'开启',off:'关闭',level:'级别',system:'已按设备偏好暂停',contrast:'颜色对比度',links:'突出显示链接',size:'放大文字',spacing:'文字间距',motion:'暂停动画',images:'隐藏图片',font:'清晰字体',cursor:'大光标',tooltips:'元素提示',line:'行高',align:'文字对齐',saturation:'饱和度',dark:'深色对比度',light:'浅色对比度',low:'柔和色彩',gray:'灰度',start:'起始',center:'居中',end:'末尾'}
  };
  let state = {...defaults};
  try { const saved=JSON.parse(localStorage.getItem(key)||'{}'); for(const k of Object.keys(defaults)) if(Number.isInteger(saved?.[k])&&saved[k]>=0&&saved[k]<=limits[k])state[k]=saved[k]; } catch {}
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=false;
  try{paused=localStorage.getItem('zg-motion')==='paused';}catch{}
  const icon = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M4 9l8 2 8-2M12 11v5m0 0-4 6m4-6 4 6"/></svg>';
  const host=document.createElement('div');host.id='zg-accessibility';host.setAttribute('data-no-preview','');
  host.innerHTML=`<button type="button" id="a11y-launcher" aria-haspopup="dialog" aria-controls="a11y-panel" aria-expanded="false">${icon}<span class="a11y-launcher-label"></span></button><dialog id="a11y-panel" aria-labelledby="a11y-title" aria-describedby="a11y-intro"><div class="a11y-heading"><div><span class="a11y-brand">ZG OS</span><h2 id="a11y-title"></h2></div><button type="button" id="a11y-close"></button></div><p id="a11y-intro"></p><div class="a11y-options"></div><div class="a11y-bottom"><button type="button" id="a11y-reset"></button><button type="button" id="a11y-side"></button><p id="a11y-local"></p><p id="a11y-status" role="status" aria-live="polite"></p></div></dialog><div id="a11y-tooltip" role="tooltip" hidden></div>`;
  document.body.append(host);
  const $=s=>host.querySelector(s), panel=$('#a11y-panel'),launcher=$('#a11y-launcher');
  const keys=['contrast','links','size','spacing','motion','images','font','cursor','tooltips','line','align','saturation'];
  const marks={contrast:'◐',links:'↗',size:'A+',spacing:'A ↔ A',motion:'Ⅱ',images:'▧',font:'Aa',cursor:'➚',tooltips:'ⓘ',line:'↕',align:'☰',saturation:'◒'};
  for(const k of keys){const b=document.createElement('button');b.type='button';b.dataset.a11y=k;b.innerHTML=`<span class="a11y-symbol" aria-hidden="true">${marks[k]}</span><span class="a11y-name"></span><span class="a11y-value"></span>`;$('.a11y-options').append(b);}
  const language=()=>root.lang.startsWith('ar')?'ar':root.lang.startsWith('zh')?'zh':'en';
  const t=k=>copy[language()][k];
  function valueLabel(k){const n=state[k];if(k==='motion')return reduced.matches?t('system'):t(paused?'on':'off');if(!n)return t(limits[k]===1?'off':'normal');if(k==='contrast')return t(n===1?'dark':'light');if(k==='saturation')return t(n===1?'low':'gray');if(k==='align')return t(['normal','start','center','end'][n]);return limits[k]===1?t('on'):`${t('level')} ${n}`;}
  function render(){
    $('#a11y-title').textContent=t('title');$('#a11y-intro').textContent=t('intro');$('#a11y-close').textContent=t('close');$('#a11y-reset').textContent=t('reset');$('#a11y-side').textContent=t('side');$('#a11y-local').textContent=t('local');
    launcher.setAttribute('aria-label',t('title'));launcher.title=t('title');$('.a11y-launcher-label').textContent=t('title');
    for(const b of host.querySelectorAll('[data-a11y]')){const k=b.dataset.a11y;const enabled=k==='motion'?paused||reduced.matches:!!state[k];b.querySelector('.a11y-name').textContent=t(k);b.querySelector('.a11y-value').textContent=valueLabel(k);b.setAttribute('aria-pressed',String(enabled));b.setAttribute('aria-label',`${t(k)}: ${valueLabel(k)}`);b.disabled=k==='motion'&&reduced.matches;}
  }
  const fontOriginals=new Map();
  function restoreSizes(){for(const [el,old] of fontOriginals){if(old.value)el.style.setProperty('font-size',old.value,old.priority);else el.style.removeProperty('font-size');}fontOriginals.clear();}
  function applySizes(){
    restoreSizes();if(!state.size)return;
    const nodes=[...document.querySelectorAll('h1,h2,h3,h4,p,a,button,input,textarea,select,label,legend,summary,li,dt,dd,small,span')].filter(el=>!host.contains(el)&&!el.closest('svg'));
    const measured=nodes.map(el=>[el,parseFloat(getComputedStyle(el).fontSize)]);
    for(const [el,px] of measured){if(!Number.isFinite(px))continue;fontOriginals.set(el,{value:el.style.getPropertyValue('font-size'),priority:el.style.getPropertyPriority('font-size')});el.style.setProperty('font-size',`${px*[1,1.15,1.3,1.45][state.size]}px`,'important');}
  }
  function apply(){for(const k of Object.keys(defaults))root.setAttribute('data-a11y-'+k,String(state[k]));root.classList.toggle('a11y-paused',paused||reduced.matches);applySizes();render();}
  function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{}}
  function setMotion(value){paused=value;try{localStorage.setItem('zg-motion',value?'paused':'active');}catch{}document.dispatchEvent(new CustomEvent('zg-motion-request',{detail:{paused:value}}));root.classList.toggle('a11y-paused',value||reduced.matches);render();}
  function open(){if(panel.open)return;panel.showModal();launcher.setAttribute('aria-expanded','true');$('#a11y-close').focus();}
  launcher.addEventListener('click',open);
  $('#a11y-close').addEventListener('click',()=>panel.close());
  panel.addEventListener('close',()=>{launcher.setAttribute('aria-expanded','false');launcher.focus({preventScroll:true});});
  panel.addEventListener('click',event=>{if(event.target!==panel)return;const r=panel.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)panel.close();});
  $('.a11y-options').addEventListener('click',event=>{const b=event.target.closest('[data-a11y]');if(!b)return;const k=b.dataset.a11y;if(k==='motion')setMotion(!paused);else{state[k]=(state[k]+1)%(limits[k]+1);apply();save();}$('#a11y-status').textContent=`${t(k)}: ${valueLabel(k)}`;hideTip();});
  $('#a11y-reset').addEventListener('click',()=>{state={...defaults};save();setMotion(false);apply();hideTip();$('#a11y-status').textContent=t('resetDone');});
  $('#a11y-side').addEventListener('click',()=>{state.side=1-state.side;apply();save();});
  document.addEventListener('zg-motion-updated',event=>{paused=event.detail.paused;root.classList.toggle('a11y-paused',paused||reduced.matches);render();});
  reduced.addEventListener('change',()=>{root.classList.toggle('a11y-paused',paused||reduced.matches);render();});
  new MutationObserver(()=>{render();$('#a11y-status').textContent='';}).observe(root,{attributes:true,attributeFilter:['lang']});
  let sizeFrame=0;
  new MutationObserver(records=>{if(!state.size||!records.some(r=>!host.contains(r.target)&&[...r.addedNodes].some(n=>n.nodeType===1)))return;if(!sizeFrame)sizeFrame=requestAnimationFrame(()=>{sizeFrame=0;applySizes();});}).observe(document.body,{childList:true,subtree:true});
  const tip=$('#a11y-tooltip');
  function hideTip(){tip.hidden=true;}
  function showTip(event){if(!state.tooltips)return;const el=event.target.closest('a,button,input,select,textarea,[title],img');if(!el||host.contains(el))return;const text=el.getAttribute('aria-label')||el.getAttribute('title')||el.getAttribute('alt')||el.labels?.[0]?.textContent||el.textContent.trim();if(!text)return;tip.textContent=text.slice(0,160);tip.hidden=false;const r=el.getBoundingClientRect(),tr=tip.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(innerWidth-tr.width-8,r.left))+'px';tip.style.top=Math.max(8,Math.min(innerHeight-tr.height-8,r.bottom+8))+'px';}
  document.addEventListener('pointerover',showTip);document.addEventListener('focusin',showTip);document.addEventListener('pointerout',hideTip);document.addEventListener('focusout',hideTip);addEventListener('scroll',hideTip,{passive:true});
  apply();
})();
