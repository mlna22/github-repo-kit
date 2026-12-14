(()=>{'use strict';
const DATA=window.PORTFOLIO_DATA;
if(!DATA){console.error('Portfolio content unavailable');return;}
const {ui,skills,cases}=DATA;
const storageKey='mujtaba-portfolio-language-v4';
let lang='ar',activeGroup='all',query='',allCases=false;
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const get=(key)=>ui[key]?.[lang]||key;
const safe=(value)=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const icons={
network:'<path d="M12 3v6m0 6v6M5 9h14M5 15h14"/><rect x="2" y="9" width="6" height="6" rx="1.5"/><rect x="16" y="9" width="6" height="6" rx="1.5"/>',
wifi:'<path d="M2 9c6-5 14-5 20 0M5 12.5c4-3.5 10-3.5 14 0M9 16c2-1.5 4-1.5 6 0"/><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none"/>',
shield:'<path d="M12 2 21 6v5c0 5-3.2 8.6-9 11-5.8-2.4-9-6-9-11V6l9-4Z"/><path d="m8 12 2.5 2.5 5-5"/>',
server:'<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
headset:'<path d="M3 15v-3a9 9 0 1 1 18 0v3M5 13H3v6h4v-6H5Zm14 0h2v6h-4v-6h2ZM17 20c-1 2-3 2-5 2"/>',
activity:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',
lock:'<rect x="5" y="10" width="14" height="12" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v3"/>',
database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>',
camera:'<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
fingerprint:'<path d="M5 15V11a7 7 0 0 1 14 0v3M8 17v-6a4 4 0 0 1 8 0v6M11 21v-9a1 1 0 0 1 2 0v9M4 18c1 1 2 3 2 4M20 18c-1 2-2 3-2 4"/>',
thermometer:'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 8v10"/>',
file:'<path d="M6 2h8l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M14 2v5h5M8 12h8M8 16h8"/>',
flask:'<path d="M9 2h6M10 2v7L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 9V2M8 16h8"/>'};
const svg=(key)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]||icons.network}</svg>`;
const titleFor=(item)=>item[lang].title;
const groupLinks={
 net:{case:'unifi-mesh',guide:'cisco'},systems:{case:'dfs-path',guide:'windows'},ops:{case:'prtg-recovery',guide:'monitoring'},devices:{case:'cctv-uplink',guide:'cctv'},lab:{case:null,guide:'radius'}
};
const skillCases={network:'cctv-uplink',wifi:'unifi-mesh',ad:'domain-groups',files:'dfs-path',support:'photos-paint',prtg:'prtg-recovery',endpoint:'domain-groups',cctv:'cctv-uplink'};
const skillGuides={network:'cisco',wifi:'controllers',firewall:'fortigate',ad:'windows',files:'windows',prtg:'monitoring',cctv:'cctv',lab:'radius'};
const caseGuides={'prtg-recovery':'monitoring','ricoh-smb':'protocols','dfs-path':'windows','cctv-uplink':'cctv','unifi-mesh':'controllers','prtg-naming':'monitoring','domain-groups':'windows'};
function renderSkills(){
 const grid=$('#skills-grid');if(!grid)return;
 const visible=skills.filter(s=>{if(activeGroup!=='all'&&s.group!==activeGroup)return false;const hay=[s.ar.title,s.en.title,s.ar.short,s.en.short,s.ar.do,s.en.do,s.ar.example,s.en.example,...s.tags].join(' ').toLocaleLowerCase();return hay.includes(query.toLocaleLowerCase());});
 grid.innerHTML=visible.map(s=>{const v=s[lang],isLab=s.group==='lab';return `<article class="skill-card" data-skill="${safe(s.id)}" data-group="${safe(s.group)}"><div class="skill-card-top"><span class="skill-symbol">${svg(s.icon)}</span><span class="skill-type ${isLab?'lab-type':''}">${safe(get(isLab?'skill.lab':'skill.work'))}</span></div><h3>${safe(v.title)}</h3><p class="skill-short">${safe(v.short)}</p><details class="skill-expand"><summary><span>${safe(get('skill.expand'))}</span><span class="chevron" aria-hidden="true">‹</span></summary><div class="skill-more"><div class="detail-row"><strong>${safe(get('skill.do'))}</strong><p>${safe(v.do)}</p></div><div class="detail-row"><strong>${safe(get('skill.example'))}</strong><p>${safe(v.example)}</p></div><div class="skill-action-row">${skillCases[s.id]?`<button data-open-case="${safe(skillCases[s.id])}" type="button">${safe(get('link.case'))}</button>`:''}${skillGuides[s.id]?`<button data-open-guide="${safe(skillGuides[s.id])}" type="button">${safe(get('link.guide'))}</button>`:''}</div></div></details></article>`;}).join('');
 $('#skill-count').textContent=`${lang==='ar'?'تظهر':'Showing'} ${visible.length} ${get('skills.count')}`;
 $('#no-results').hidden=visible.length>0;
 $$('.filter-chip').forEach(btn=>{const on=btn.dataset.filter===activeGroup;btn.classList.toggle('is-active',on);btn.setAttribute('aria-pressed',String(on));});
 const ctx=$('#domain-context');ctx.hidden=activeGroup==='all';if(!ctx.hidden){let matched=skills.find(s=>s.group===activeGroup);$('#domain-name').textContent=get('skills.'+activeGroup);$('#domain-what').textContent=matched?.[lang]?.short||'';$('#context-case').hidden=!groupLinks[activeGroup]?.case;$('#context-guide').hidden=!groupLinks[activeGroup]?.guide;}
}
function renderCases(){
 if(window.MUJTABA_DIAGNOSTIC_LENS){window.MUJTABA_DIAGNOSTIC_LENS.render(lang);return;}
 const grid=$('#cases-grid');if(!grid)return;const chosen=allCases?cases:cases.slice(0,3);
 grid.innerHTML=chosen.map((c,i)=>{const v=c[lang];return `<article class="case-card" id="case-${safe(c.id)}"><div class="case-top"><span class="case-code">${safe(get('work.note'))} / ${String(i+1).padStart(2,'0')}</span><span class="case-category">${safe(get('skills.'+c.category))}</span></div><h3>${safe(v.title)}</h3><p class="case-lead">${safe(v.lead)}</p><details class="case-expand"><summary><span>${safe(get('work.expand'))}</span><span class="chevron" aria-hidden="true">‹</span></summary><div class="case-story">${[['challenge','work.challenge'],['role','work.role'],['action','work.action'],['outcome','work.outcome']].map(([k,label])=>`<div><strong>${safe(get(label))}</strong><p>${safe(v[k])}</p></div>`).join('')}</div><div class="case-actions">${caseGuides[c.id]?`<button type="button" data-open-guide="${safe(caseGuides[c.id])}">${safe(get('link.guide'))}</button>`:''}</div></details></article>`;}).join('');
 $('#cases-more').setAttribute('aria-expanded',String(allCases));$('#cases-more').textContent=get(allCases?'cases.less':'cases.more');
}
function openCase(id){if(window.MUJTABA_DIAGNOSTIC_LENS){window.MUJTABA_DIAGNOSTIC_LENS.open(id,lang);return;}if(!allCases){allCases=true;renderCases();}const el=document.getElementById('case-'+id);if(!el)return;const d=el.querySelector('details');if(d)d.open=true;el.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});}
function openGuide(id){if(typeof window.mujtabaOpenGuide==='function'){window.mujtabaOpenGuide(id);}else{location.hash='#library';const p=document.querySelector('#pdf-grid button[data-pdf="'+id+'"]');if(p)p.click();}}
function setupServer(){const b=document.querySelector("[data-server-skills]");if(b)b.addEventListener("click",()=>setFilter("systems",true));}
function applyTranslations(){
 $$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;el.textContent=get(key);});
 $$('[data-i18n-placeholder]').forEach(el=>el.setAttribute('placeholder',get(el.dataset.i18nPlaceholder)));
 const en=lang==='en';document.documentElement.lang=lang;document.documentElement.dir=en?'ltr':'rtl';
 document.title=en?"Mujtaba Laith | IT Specialist & Computer Engineer in Basra":"مجتبى ليث (Mujtaba Laith) | مهندس حاسبات وأخصائي IT";
 $('meta[name=description]').setAttribute('content',en?"Mujtaba Laith is an IT Specialist and Computer Engineer based in Basra, Iraq. Explore hands-on work with Windows Server, FortiGate, PRTG and networks.":"مجتبى ليث (Mujtaba Laith)، مهندس حاسبات وأخصائي تقنية المعلومات في البصرة، العراق. خبرة في الشبكات وWindows Server وFortiGate وPRTG والدعم التقني.");
 $('meta[property="og:locale"]').setAttribute('content',en?'en_US':'ar_IQ');
 $('meta[property="og:title"]').setAttribute('content',document.title);
 const toggle=$('#lang-toggle');$('.lang-label',toggle).textContent=en?'عربي':'EN';toggle.setAttribute('aria-label',en?'Switch to Arabic':'التبديل إلى الإنجليزية');toggle.title=en?'Switch to Arabic':'Switch to English';
 $('#menu-toggle').setAttribute('aria-label',get($('#menu-toggle').getAttribute('aria-expanded')==='true'?'menu.close':'menu.open'));
 const skillSearch=$('#skill-search'); if(skillSearch) skillSearch.setAttribute('aria-label',en?'Search skills':'البحث في المهارات');
 const filterBar=$('.filter-bar'); if(filterBar) filterBar.setAttribute('aria-label',en?'Filter skills by category':'تصفية المهارات حسب المجال');
 $('.main-nav').setAttribute('aria-label',en?'Main navigation':'القائمة الرئيسية');
 $('#network-showcase')?.setAttribute('aria-label',en?'Interactive infrastructure and hardware showcase':'مشهد تفاعلي للبنية التحتية وأجهزة الشبكات');
}
function updateLanguage(value){
 const next=value==='en'?'en':'ar';
 try{localStorage.setItem(storageKey,next);}catch(e){}
 if(window.MUJTABA_STANDALONE){lang=next;applyTranslations();renderSkills();renderCases();window.dispatchEvent(new CustomEvent('mujtaba:lang-changed',{detail:{lang:next}}));return;}
 const hash=location.hash||'';
 location.assign(next==='en'?'/en/'+hash:'/'+hash);
}
function setFilter(filter,shouldScroll=false){activeGroup=DATA.categories.includes(filter)?filter:'all';renderSkills();if(shouldScroll){$('#skills').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}}
function closeMenu(){const menu=$('#main-nav'),btn=$('#menu-toggle');menu.classList.remove('is-open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label',get('menu.open'));}
function setupMenu(){const menu=$('#main-nav'),btn=$('#menu-toggle');btn.addEventListener('click',()=>{const open=!menu.classList.contains('is-open');menu.classList.toggle('is-open',open);btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',get(open?'menu.close':'menu.open'));});
 $$('a[href^="#"]',document).forEach(a=>a.addEventListener('click',()=>closeMenu()));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!btn.contains(e.target))closeMenu();});
}
function setupActiveNav(){
 const sections=$$('main > section[id]');
 let scheduled=false;
 const update=()=>{
  scheduled=false;
  const marker=window.scrollY+Math.min(window.innerHeight*.38,340)+80;
  let current=sections[0]?.id||'home';
  for(const section of sections){if(section.offsetTop<=marker)current=section.id;}
  $$('.main-nav [data-nav]').forEach(a=>{
   const on=a.dataset.nav===current;
   a.classList.toggle('is-current',on);
   if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  });
 };
 const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule,{passive:true});
 schedule();
}
function setupReveal(){const els=$$('[data-reveal]');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('is-visible'));return;}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.06});els.forEach(e=>observer.observe(e));
}
function init(){lang=location.pathname.startsWith('/en')?'en':'ar';
 document.documentElement.classList.add('enhanced');
 setupMenu();applyTranslations();renderSkills();renderCases();setupServer();
 $$('.filter-chip').forEach(btn=>btn.addEventListener('click',()=>setFilter(btn.dataset.filter)));
 $$('.diagram-node').forEach(btn=>btn.addEventListener('click',()=>setFilter(btn.dataset.node,true)));
 $('#cases-more').addEventListener('click',()=>{if(window.MUJTABA_DIAGNOSTIC_LENS){window.MUJTABA_DIAGNOSTIC_LENS.toggle(lang);return;}allCases=!allCases;renderCases();});
 document.addEventListener('click',e=>{const caseBtn=e.target.closest('[data-open-case]'),guideBtn=e.target.closest('[data-open-guide], [data-guide]');if(caseBtn)openCase(caseBtn.dataset.openCase);if(guideBtn)openGuide(guideBtn.dataset.openGuide||guideBtn.dataset.guide);});
 const ctxCase=$('#context-case'); if(ctxCase) ctxCase.addEventListener('click',()=>openCase(groupLinks[activeGroup]?.case||'prtg-recovery'));
 const ctxGuide=$('#context-guide'); if(ctxGuide) ctxGuide.addEventListener('click',()=>openGuide(groupLinks[activeGroup]?.guide||'windows'));
 const skillSearch=$('#skill-search'); if(skillSearch) skillSearch.addEventListener('input',e=>{query=e.target.value.trim();renderSkills();});
 $('#lang-toggle').addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();updateLanguage(lang==='ar'?'en':'ar');});
 $('#year').textContent=String(new Date().getFullYear());
 setupActiveNav();setupReveal();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
