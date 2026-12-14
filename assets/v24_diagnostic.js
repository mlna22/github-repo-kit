/** V24 Diagnostic Lens / Incident Timeline. Scope: work/cases section only. */
(()=>{'use strict';
const data=window.PORTFOLIO_DATA;
if(!data?.cases?.length)return;
const cases=data.cases;
const q=(sel,root=document)=>root.querySelector(sel);
const qa=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
const l=(ar,en)=>state.lang==='ar'?ar:en;
const complete=new Set(['prtg-recovery','ricoh-smb','prtg-naming','dropbox-shell']);
const guides={'prtg-recovery':'monitoring','ricoh-smb':'protocols','dfs-path':'windows','cctv-uplink':'cctv','unifi-mesh':'controllers','prtg-naming':'monitoring','domain-groups':'windows'};
const labels={
 ar:{
  listTitle:'حالات مختارة من عملي',listCopy:'ثلاثة مواقف تكشف كيف أتتبع البنية التحتية والخدمات وأتحقق من النتائج.',kicker:'DIAGNOSTIC LENS / سجل التشخيص',stepNames:['العَرَض','الدليل الفارق','الإجراء','ما أثبته الاختبار'],
  lensWords:['OBSERVE','ISOLATE','ACT','VERIFY'],readout:['الملاحظة','ما غيّر فرضية العطل','ماذا نفّذت','النتيجة التي ثبتت'],
  verified:'حل تم التحقق منه',diagnostic:'دليل تشخيصي',guide:'اقرأ الدليل المرتبط',more:'عرض جميع الحالات العشر',less:'عرض الحالات المختارة',
  scene:'اختَر إحدى المحطات لاستكشاف الأدلة',previous:'المرحلة السابقة',next:'المرحلة التالية',proven:'النتيجة المسجّلة',
  focus:'ركّز على الاختبار لتكتشف الفرق بين الاحتمالات',selected:'حالة محددة',caseWord:'الحالة'
 },
 en:{
  listTitle:'Selected cases from my work',listCopy:'Three cases showing how I trace infrastructure, service access and operational issues.',kicker:'DIAGNOSTIC LENS / INVESTIGATIONS',
  stepNames:['Symptom','Decisive clue','Action','Evidence-based result'],lensWords:['OBSERVE','ISOLATE','ACT','VERIFY'],
  readout:['What was noticed','What changed the hypothesis','What I did','What the evidence established'],verified:'Verified resolution',diagnostic:'Diagnostic finding',
  guide:'Read the related guide',more:'Explore all ten cases',less:'Show featured cases',scene:'Choose a station to inspect the evidence',
  previous:'Previous stage',next:'Next stage',proven:'Recorded result',focus:'Follow the decisive test to separate possible causes',selected:'Selected case',caseWord:'Case'
 }
};
const headline={
 'prtg-recovery':{ar:['اللوحة لا تستجيب','الخدمة متوقفة بالسجل','استعادة خدمة PRTG','الواجهة عادت'],en:['Dashboard unavailable','Core service stopped','Restore PRTG service','Console restored']},
 'ricoh-smb':{ar:['المسح إلى المجلد يفشل','فحص SMB والمصادقة','ضبط منفذ 445 والتوافق','Scan-to-Folder عاد'],en:['Scan-to-folder fails','SMB and auth inspected','Port 445 and compatibility','Scanning restored']},
 'photos-paint':{ar:['Photos لا يطبع','Paint وTest Page ينجحان','تجربة Repair للتطبيق','المسار المختلف عُزل'],en:['Photos fails to print','Paint and test page work','Photos repair tested','App path isolated']},
 'dfs-path':{ar:['DFS يرفض الوصول','المشاركة عبر IP تعمل','مقارنة المسارات والاتصالات','اختلاف وصول محدّد'],en:['DFS access denied','Direct IP share works','Compare paths and sessions','Access difference isolated']},
 'cctv-uplink':{ar:['توصيل الكاميرات غير واضح','عناوين MAC عديدة بمنفذ','فحص الجدول والـUplink','قرينة على ربط تابع'],en:['Camera topology unclear','Many MACs on one port','Review table and uplinks','Downstream path clue']},
 'unifi-mesh':{ar:['نقطة الوصول Offline','علاقة Mesh بالأصل','فحص المتحكم والارتباط','مسار تتبّع ميداني'],en:['AP offline','Mesh parent relationship','Inspect controller links','On-site trace direction']},
 'prtg-naming':{ar:['أسماء لا تطابق الجرد','الـIP مرجع أدق','تحديث أسماء الأجهزة','تطابق الأسماء'],en:['Names mismatch inventory','IP is the reference','Update display labels','Inventory aligned']},
 'domain-groups':{ar:['التباس صلاحيات الحساب','فحص whoami /groups','تمييز عضوية الدومين والمحلي','عضويات الجلسة واضحة'],en:['Elevation question','Inspect whoami /groups','Separate domain and local','Token groups established']},
 'canon-scanner':{ar:['الطباعة تعمل والمسح يفشل','اختباران مختلفان','فصل Print عن Scan','المسح يحتاج فحصاً مستقلاً'],en:['Printing works, scan fails','Two separate paths','Test Print vs Scan','Scanner path isolated']},
 'dropbox-shell':{ar:['أيقونة بعد تسجيل الخروج','Explorer Namespace','تنظيف تسجيل العرض','الأيقونة اختفت'],en:['Icon after sign-out','Explorer namespace clue','Clean visibility registration','Stale icon removed']}
};
const state={lang:document.documentElement.lang==='en'?'en':'ar',activeId:cases[0].id,step:0,expanded:false,initialized:false};
const langHandoffKey='mujtaba-diagnostic-language-switch-v24';
function restoreLanguageSwitch(){
 try{
  const raw=sessionStorage.getItem(langHandoffKey);
  if(!raw)return;
  sessionStorage.removeItem(langHandoffKey); // one-shot; ordinary reload still starts at case 01
  const saved=JSON.parse(raw);
  const currentLang=document.documentElement.lang==='en'?'en':'ar';
  if(saved.targetLang!==currentLang||!byId.has(saved.activeId))return;
  state.activeId=saved.activeId;
  state.step=Number.isInteger(saved.step)?Math.max(0,Math.min(3,saved.step)):0;
  state.expanded=Boolean(saved.expanded)||cases.indexOf(byId.get(state.activeId))>=3;
 }catch(e){}
}
function stashLanguageSwitch(e){
 if(window.MUJTABA_STANDALONE||!e.target.closest('#lang-toggle'))return;
 try{
  sessionStorage.setItem(langHandoffKey,JSON.stringify({
   targetLang:state.lang==='ar'?'en':'ar',
   activeId:state.activeId,step:state.step,expanded:state.expanded
  }));
 }catch(e){}
}
const featuredCategories={
 'cctv-uplink':{ar:'الشبكات والبنية التحتية',en:'Network infrastructure'},
 'dfs-path':{ar:'الخوادم وخدمات المؤسسة',en:'Enterprise systems'},
 'prtg-recovery':{ar:'المراقبة واستمرارية الخدمات',en:'Service continuity'}
};
const byId=new Map(cases.map(c=>[c.id,c]));
function current(){return byId.get(state.activeId)||cases[0];}
function shortSteps(item){return headline[item.id]?.[state.lang]||Array(4).fill('');}
function category(item){const featured=featuredCategories[item.id];if(featured)return featured[state.lang];const val=data.ui['skills.'+item.category];return val?.[state.lang]||item.category;}
function updateAll(){
 const item=current(),m=labels[state.lang],v=item[state.lang],short=shortSteps(item);
 if(!q('#diag-case-title'))return;
 q('#diag-kicker').textContent=m.kicker;
 q('#diag-case-title').textContent=v.title;
 q('#diag-case-intro').textContent=v.lead;
 q('#diag-category').textContent=category(item);
 q('#diag-case-index').textContent=`${String(cases.indexOf(item)+1).padStart(2,'0')} / ${String(cases.length).padStart(2,'0')}`;
 q('#diag-scene').setAttribute('aria-label',m.scene);
 q('#diag-list-title').textContent=state.expanded?(state.lang==='ar'?'جميع الحالات العملية':'All case studies'):m.listTitle;
 q('#diag-list-copy').textContent=state.expanded?(state.lang==='ar'?'اختر حالة لعرض تسلسل التشخيص والأدلة المرتبطة بها.':'Choose a case to examine its evidence and diagnostic sequence.'):m.listCopy;
 const more=q('#cases-more');
 more.setAttribute('aria-expanded',String(state.expanded));
 more.textContent=state.expanded?m.less:m.more;
 const guide=q('#diag-guide');
 const guideId=guides[item.id];guide.hidden=!guideId;
 if(guideId){guide.dataset.openGuide=guideId;guide.textContent=m.guide;}
 qa('.diag-node').forEach((node,i)=>{
  const selected=i===state.step;
  node.classList.toggle('is-current',selected);
  node.setAttribute('aria-pressed',String(selected));
  node.setAttribute('aria-label',`${m.stepNames[i]}: ${short[i]}`);
  q(`[data-diag-node-head="${i}"]`,node).textContent=m.stepNames[i];
  q(`[data-diag-node-value="${i}"]`,node).textContent=short[i];
 });
 const scene=q('#diag-scene');
 scene.dataset.step=String(state.step);
 q('#diag-lens-number').textContent=String(state.step+1).padStart(2,'0');
 q('#diag-lens-word').textContent=m.lensWords[state.step];
 q('#diag-scene-fineprint').textContent=`TRACE / ${String(state.step+1).padStart(2,'0')} — 04`;
 q('#diag-step-caption').textContent=m.readout[state.step];
 const body=[v.challenge,v.role,v.action,v.outcome][state.step];
 q('#diag-step-text').textContent=body;
 q('#diag-evidence-type').textContent=state.step===3?(complete.has(item.id)?m.verified:m.diagnostic):`${String(state.step+1).padStart(2,'0')} / 04`;
 q('#diag-step-prev').disabled=state.step===0;
 q('#diag-step-next').disabled=state.step===3;
 q('#diag-step-prev').setAttribute('aria-label',m.previous);
 q('#diag-step-next').setAttribute('aria-label',m.next);
 qa('#diag-progress span').forEach((seg,i)=>seg.classList.toggle('is-active',i<=state.step));
 qa('.diag-case-choice').forEach(btn=>{const selected=btn.dataset.diagCase===item.id;btn.classList.toggle('is-active',selected);btn.setAttribute('aria-pressed',String(selected));});
}
function renderList(){
 const visible=state.expanded?cases:cases.slice(0,3);
 const grid=q('#cases-grid');if(!grid)return;
 const m=labels[state.lang];
 grid.innerHTML=visible.map((item,i)=>{
  const v=item[state.lang];
  const resolved=complete.has(item.id);
  return `<button type="button" class="diag-case-choice${item.id===state.activeId?' is-active':''}" data-diag-case="${safe(item.id)}" aria-pressed="${item.id===state.activeId?'true':'false'}" id="case-${safe(item.id)}">
  <span class="diag-choice-no" dir="ltr">${String(cases.indexOf(item)+1).padStart(2,'0')}</span><span class="diag-choice-body"><span class="diag-choice-cat">${safe(category(item))}</span><strong>${safe(v.title)}</strong><span class="diag-choice-lead">${safe(v.lead)}</span></span><span class="diag-choice-arrow" aria-hidden="true">↗</span></button>`;
 }).join('');
 updateAll();
}
function setCase(id,opts={}){
 if(!byId.has(id))return;
 if(!state.expanded && cases.indexOf(byId.get(id))>=3){state.expanded=true;renderList();}
 state.activeId=id;state.step=0;
 updateAll();
 if(opts.scroll){const target=q('#work');if(target)target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}
}
function setStep(i){state.step=Math.max(0,Math.min(3,Number(i)||0));updateAll();}
function render(lang){state.lang=lang==='en'?'en':'ar';if(!byId.has(state.activeId))state.activeId=cases[0].id;renderList();}
function toggle(lang){state.lang=lang==='en'?'en':'ar';state.expanded=!state.expanded;if(!state.expanded && cases.indexOf(current())>=3){state.activeId=cases[0].id;state.step=0;}renderList();}
function open(id,lang){state.lang=lang==='en'?'en':'ar';state.expanded=true;renderList();setCase(id,{scroll:true});}
function setup(){
 if(state.initialized)return;
 const section=q('#work');if(!section)return;
 state.initialized=true;
 restoreLanguageSwitch();
 document.addEventListener('click',stashLanguageSwitch,true);
 section.addEventListener('click',e=>{
  const choose=e.target.closest('[data-diag-case]');if(choose){setCase(choose.dataset.diagCase);return;}
  const node=e.target.closest('[data-diag-step]');if(node){setStep(node.dataset.diagStep);return;}
  if(e.target.closest('#diag-step-prev')){setStep(state.step-1);return;}
  if(e.target.closest('#diag-step-next')){setStep(state.step+1);return;}
 });
 section.addEventListener('keydown',e=>{
  if(!e.target.closest('.diag-scene'))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setStep(state.step+(e.key==='ArrowRight'?1:-1));q(`[data-diag-step="${state.step}"]`)?.focus();}
 });
 // Deferred scripts can execute after app.js has already rendered the legacy list.
 // Initialize the diagnostic state explicitly on startup, without a synthetic click.
 // The first record and first step become the single source of truth for all labels,
 // nodes, the active card, counter, and evidence readout.
 render(document.documentElement.lang);
}
window.MUJTABA_DIAGNOSTIC_LENS={render,toggle,open};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
