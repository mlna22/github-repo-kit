(()=>{'use strict';
const baseBuild=window.MUJTABA_BUILD_LIVE_SCENES;
const depth=window.MUJTABA_EXPERTISE_DEPTH;
if(typeof baseBuild!=='function' || !depth)return;
const groups=['network','servers','operations','workstations','devices','lab'];
const stageLabels={
 ar:{network:'EDGE / NETWORK PATH',servers:'EDGE / IDENTITY PATH',operations:'EDGE / LIVE MONITORING',workstations:'EDGE / USER SUPPORT',devices:'EDGE / SIGNAL JOURNEY',lab:'EDGE / LAB JOURNEY'},
 en:{network:'EDGE / NETWORK PATH',servers:'EDGE / IDENTITY PATH',operations:'EDGE / LIVE MONITORING',workstations:'EDGE / USER SUPPORT',devices:'EDGE / SIGNAL JOURNEY',lab:'EDGE / LAB JOURNEY'}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const truncate=(s,max)=>{s=String(s||'').trim().replace(/\s+/g,' ');return s.length>max?s.slice(0,max-1)+'…':s};
const summary=(cap,lang)=>{
 const txt=cap[(lang==='ar'?'do_ar':'do_en')]||cap[(lang==='ar'?'proof_ar':'proof_en')]||'';
 return truncate(txt,lang==='ar'?74:88);
};
const buttonLabel=(cap,lang)=>truncate(cap[lang],lang==='ar'?18:21);
function wrapScene(scene,key,lang){
 const caps=(depth[key]?.caps||[]).slice(0,4);
 if(!caps.length)return scene;
 if(key==='devices')return scene;
 return `<div class="edge-control-stage edge-unified-stage" data-edge-domain="${key}" data-edge-focus="0" data-edge-lang="${lang}">
  <div class="edge-header" aria-hidden="true"><span class="edge-live-pulse"></span><span>${esc(stageLabels[lang][key]||stageLabels[lang].network)}</span></div>
  <div class="edge-canvases edge-unified-canvases">${scene}</div>
  <div class="edge-journey-note" role="status" aria-live="polite"><strong data-edge-title>${esc(caps[0][lang])}</strong><span data-edge-sub>${esc(summary(caps[0],lang))}</span></div>
  <div class="edge-mode-switch" aria-label="${esc(lang==='ar'?'اختر جانباً من هذا المجال':'Choose a focus within this domain')}">
   ${caps.map((cap,i)=>`<button type="button" class="edge-mode" data-edge-focus-select="${i}" aria-pressed="${i===0?'true':'false'}">${esc(buttonLabel(cap,lang))}</button>`).join('')}
  </div>
 </div>`;
}
window.MUJTABA_BUILD_LIVE_SCENES=(lang)=>{
 const normalized=lang==='en'?'en':'ar';
 const base=baseBuild(normalized);
 const out={};
 groups.forEach(key=>{out[key]=wrapScene(base[key]||'',key,normalized);});
 return out;
};
window.MUJTABA_LIVE_SCENES=window.MUJTABA_BUILD_LIVE_SCENES(document.documentElement.lang==='en'?'en':'ar');

const sceneContainer=document.querySelector('#xp-scenes');
if(!sceneContainer)return;
const domainIndex=Object.fromEntries(groups.map((k,i)=>[k,i]));
const state=Object.fromEntries(groups.map(k=>[k,0]));
const lastManual=Object.fromEntries(groups.map(k=>[k,0]));
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let stageVisible=true;
function getCurrentLang(){return document.documentElement.lang==='en'?'en':'ar';}
function activeDomain(){const activeScene=sceneContainer.querySelector('.xp-scene.is-active'); return activeScene?groups[Number(activeScene.dataset.xpScene)||0]:groups[0];}
function syncDepth(domain,idx){
 const active=activeDomain();
 if(active!==domain)return;
 const btn=document.querySelector(`#xp-depth-tabs [data-xp-depth="${idx}"]`);
 if(btn && btn.getAttribute('aria-pressed')!=='true')btn.click();
}
function applyFocus(domain,idx,manual){
 const holder=sceneContainer.querySelector(`.edge-unified-stage[data-edge-domain="${domain}"]`);
 if(!holder)return;
 const caps=(depth[domain]?.caps||[]).slice(0,4);
 if(!caps.length)return;
 idx=((idx%caps.length)+caps.length)%caps.length;
 state[domain]=idx;
 if(manual)lastManual[domain]=Date.now();
 const lang=holder.dataset.edgeLang==='en'?'en':'ar';
 holder.dataset.edgeFocus=String(idx);
 const title=holder.querySelector('[data-edge-title]'); if(title && title.textContent!==caps[idx][lang])title.textContent=caps[idx][lang];
 const sub=holder.querySelector('[data-edge-sub]'); if(sub){const newText=summary(caps[idx],lang);if(sub.textContent!==newText)sub.textContent=newText;}
 holder.querySelectorAll('[data-edge-focus-select]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.edgeFocusSelect)===idx)));
 holder.querySelectorAll('.xp-live-part').forEach(part=>{
   const on=Number(part.dataset.xpCap)===idx;
   part.classList.toggle('edge-focus',on);
   part.setAttribute('tabindex',part.closest('.xp-scene.is-active')?'0':'-1');
 });
 syncDepth(domain,idx);
}
function rehydrate(){
 groups.forEach(domain=>applyFocus(domain,state[domain]||0,false));
}
sceneContainer.addEventListener('click',e=>{
 const btn=e.target.closest('[data-edge-focus-select]');
 if(btn){
   const holder=btn.closest('.edge-unified-stage');
   if(holder){e.stopPropagation();applyFocus(holder.dataset.edgeDomain,Number(btn.dataset.edgeFocusSelect),true);}
   return;
 }
 const part=e.target.closest('.edge-unified-stage .xp-live-part');
 if(part){
   const holder=part.closest('.edge-unified-stage');
   if(holder)applyFocus(holder.dataset.edgeDomain,Number(part.dataset.xpCap)||0,true);
 }
});
sceneContainer.addEventListener('keydown',e=>{
 const btn=e.target.closest('[data-edge-focus-select]');
 if(btn && (e.key==='Enter'||e.key===' ')){e.preventDefault();const holder=btn.closest('.edge-unified-stage');if(holder)applyFocus(holder.dataset.edgeDomain,Number(btn.dataset.edgeFocusSelect),true);return;}
 const part=e.target.closest('.edge-unified-stage .xp-live-part');
 if(part && (e.key==='Enter'||e.key===' ')){const holder=part.closest('.edge-unified-stage');if(holder)applyFocus(holder.dataset.edgeDomain,Number(part.dataset.xpCap)||0,true);}
});
const observer=new MutationObserver(()=>rehydrate());
// Watch only top-level scene replacement. Watching every descendant caused
// rehydrate() to mutate text nodes, which retriggered the observer indefinitely.
observer.observe(sceneContainer,{childList:true,subtree:false});
window.addEventListener('mujtaba:lang-changed',()=>setTimeout(rehydrate,80));
if('IntersectionObserver' in window){
 const art=document.querySelector('#xp-art');
 if(art)new IntersectionObserver(entries=>{stageVisible=!!entries[0]?.isIntersecting;},{threshold:.08}).observe(art);
}
window.setInterval(()=>{
 if(document.hidden||reduceMotion.matches||!stageVisible)return;
 const domain=activeDomain();
 if(domain==='devices')return; // handled by its own V22 controller
 const caps=(depth[domain]?.caps||[]).slice(0,4);
 if(caps.length<2)return;
 if(Date.now()-lastManual[domain]<14000)return;
 applyFocus(domain,(state[domain]+1)%caps.length,false);
},6200);
rehydrate();
})();
