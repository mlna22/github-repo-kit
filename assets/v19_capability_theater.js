(()=>{'use strict';
const root=document.querySelector('.experience-stage');
const stageData=window.MUJTABA_IV_DATA;
const depthData=window.MUJTABA_EXPERTISE_DEPTH;
if(!root||!stageData||!depthData)return;
let lang=document.documentElement.lang==='en'?'en':'ar';
let active=0,activeDepth=0;
const groups=['network','servers','operations','workstations','devices','lab'];
const terms={
 ar:{
 kicker:'خبرتي ومهاراتي',heading:'التقنية ليست أداة واحدة. هذه مجالات عملي.',
 intro:'استكشف مجالات خبرتي، ثم اختر جانباً داخل كل مجال لتعرف ما أستطيع تنفيذه فعلاً، والتقنيات التي تعاملت معها، وأمثلة من عملي.',
 roleLabel:'طبيعة عملي في هذا المجال',case:'حالة عملية مرتبطة',tip:'اختر المجال، ثم استكشف تخصصاته التفصيلية.',
 prev:'المجال السابق',next:'المجال التالي',art:'مشهد تقني توضيحي',
 depthKicker:'BEYOND THE TOOL',depthTitle:'تفاصيل المجال',depthHint:'اختر التخصص الذي تريد معرفته',
 depthLabel:'ما أعمل عليه',proofLabel:'من أعمالي وتجربتي',
 toolsLabel:'تقنيات تعاملت معها',kindWork:'خبرة عملية',kindLab:'تجربة مختبرية',
 caseDepth:'اقرأ الحالة العملية',types:{network:['الشبكات والبنية التحتية','NETWORK INFRASTRUCTURE'],servers:['الخوادم والهوية وخدمات المؤسسة','ENTERPRISE SYSTEMS'],operations:['المراقبة والأمن واستمرارية العمل','MONITORING & CONTINUITY'],workstations:['الدعم الفني وتطبيقات العمل','IT SUPPORT & M365'],devices:['الأنظمة المتصلة بالمواقع','CONNECTED SYSTEMS'],lab:['المختبر والتوثيق التقني','LAB & DOCUMENTATION']}
 },
 en:{
 kicker:'My experience',heading:'Technology is not one tool. These are my capabilities.',
 intro:'Explore a field, then choose a capability within it to see what I can actually do, the tools I have worked with, and examples grounded in my experience.',
 roleLabel:'My role in this field',case:'Related work case',tip:'Choose a domain, then explore the capabilities within it.',
 prev:'Previous domain',next:'Next domain',art:'Illustrative technical scene',
 depthKicker:'BEYOND THE TOOL',depthTitle:'Explore this domain',depthHint:'Select a capability to see the detail',
 depthLabel:'What I work on',proofLabel:'Evidence from my work',
 toolsLabel:'Tools and technologies',kindWork:'Practical experience',kindLab:'Lab exploration',
 caseDepth:'Explore the work case',types:{network:['Networks & Infrastructure','NETWORK INFRASTRUCTURE'],servers:['Servers, Identity & Enterprise Services','ENTERPRISE SYSTEMS'],operations:['Monitoring, Security & Continuity','MONITORING & CONTINUITY'],workstations:['Technical Support & Work Apps','IT SUPPORT & M365'],devices:['Site Systems & Connected Devices','CONNECTED SYSTEMS'],lab:['Technical Labs & Documentation','LAB & DOCUMENTATION']}
 }
};

const conciseDescriptions={
 ar:{
  network:'أوضح مسار الاتصال من طبقة الربط حتى بوابة الشبكة والخدمات.',
  servers:'أربط الهوية والخدمات والصلاحيات حتى يصل المستخدم لما يحتاجه بثقة.',
  operations:'أراقب الحالة، أقرأ التنبيهات، وأربطها بالاستمرارية والحماية والنسخ الاحتياطي.',
  workstations:'أفصل بين الجهاز والتطبيق والاتصال لأصل إلى السبب الحقيقي للمشكلة.',
  devices:'أربط أنظمة المواقع بالشبكة، أتحقق من اكتشافها ووصولها، وأتتبع مسارات التسجيل والبيانات.',
  lab:'أختبر الفرضيات في المختبر، وأحوّل النتائج إلى توثيق وخطوات عمل واضحة.'
 },
 en:{
  network:'I trace connectivity from the access layer to the gateway and services.',
  servers:'I connect identity, services and permissions so users can reach what they need.',
  operations:'I read health, alerts and continuity signals together instead of in isolation.',
  workstations:'I separate device, application and connectivity to isolate the real issue.',
  devices:'I connect site systems to the network, verify discovery and reachability, and trace recording and data paths.',
  lab:'I test ideas in a lab, then turn the findings into clear documentation and procedures.'
 }
};

const icons={
 network:'<path d="M4 12h4m8 0h4M12 4v4m0 8v4"/><rect x="8" y="8" width="8" height="8" rx="1.4"/>',
 servers:'<rect x="4" y="3" width="16" height="8" rx="2"/><rect x="4" y="13" width="16" height="8" rx="2"/><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5"/>',
 operations:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',
 workstations:'<rect x="2" y="4" width="17" height="12" rx="2"/><path d="M11 16v4m-5 0h10"/>',
 devices:'<rect x="2" y="6" width="13" height="12" rx="2"/><path d="m15 10 7-4v12l-7-4"/>',
 lab:'<path d="M9 2h6M10 2v7L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3L14 9V2M7.5 16h9"/>'
};
const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
let i18n=terms[lang];
const tabs=$('#xp-tabs');
const scenes=$('#xp-scenes');
const depthTabs=$('#xp-depth-tabs');
const motionArt=$('#xp-art');
const motionBtn=$('#xp-motion-toggle');
const motionState=$('#xp-motion-state');
const motionReduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const motionRequested=!motionReduced.matches; // automatic; respects operating-system reduced-motion setting
let motionInView=true;
function applyLiveMotion(){
  const running=motionRequested && motionInView;
  motionArt.classList.toggle('xp-motion-paused',!running);
  motionArt.classList.toggle('xp-motion-override',motionRequested && motionReduced.matches);
  $$('.xp-scene').forEach((scene,i)=>{
    const svg=scene.querySelector('svg');if(!svg)return;
    try{if(running && i===active)svg.unpauseAnimations();else svg.pauseAnimations();}catch(e){}
  });
  // No user-controlled motion toggle: the stage starts automatically whenever visible.
  if(motionState) motionState.textContent=lang==='ar'?(motionRequested?'حركة فعّالة':'الحركة متوقفة'):(motionRequested?'MOTION ON':'MOTION OFF');
}

function t(cap,key){return cap[key+(lang==='ar'?'_ar':'_en')]||'';}
function renderTabStrip(){
 tabs.setAttribute('aria-label',lang==='ar'?'اختر مجال الخبرة':'Choose an experience domain');
 tabs.innerHTML=groups.map((key,idx)=>`<button type="button" class="xp-tab" data-xp-index="${idx}" aria-pressed="${idx===active}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[key]}</svg><span>${i18n.types[key][0]}</span></button>`).join('');
}
function renderStageScenes(){
 const drawings=window.MUJTABA_LIVE_SCENES||{};
 scenes.innerHTML=groups.map((key,i)=>`<div class="xp-scene xp-live-scene${i===active?' is-active':''}" data-xp-scene="${i}" aria-hidden="${i!==active}">${drawings[key]||''}</div>`).join('');
 $('#xp-segments').innerHTML=groups.map((_,i)=>`<span class="${i===active?'on':''}"></span>`).join('');
}
function updateLiveHighlight(){
  const activeScene=$('.xp-scene.is-active');
  if(!activeScene)return;
  activeScene.querySelectorAll('.xp-live-part').forEach(part=>{
    const on=Number(part.dataset.xpCap)===activeDepth;
    part.classList.toggle('is-focused',on);
    part.setAttribute('aria-pressed',String(on));
  });
}

function renderLabels(){
 $('#xp-kicker').textContent=i18n.kicker;
 $('#skills-heading').textContent=i18n.heading;
 $('#xp-intro').textContent=i18n.intro;
 $('#xp-work-label').textContent=i18n.roleLabel;
 $('#xp-tip').textContent=i18n.tip;
 $('#xp-prev').setAttribute('aria-label',i18n.prev);
 $('#xp-next').setAttribute('aria-label',i18n.next);
 $('#xp-art').setAttribute('aria-label',i18n.art);
 $('#xp-depth-kicker').textContent=i18n.depthKicker;
 $('#xp-depth-heading').textContent=i18n.depthTitle;
 $('#xp-depth-hint').textContent=i18n.depthHint;
 $('#xp-detail-scope').textContent=i18n.depthLabel;
 $('#xp-detail-proof-label').textContent=i18n.proofLabel;
}
function setDepth(index){
 const key=groups[active];
 const caps=depthData[key].caps;
 activeDepth=(index+caps.length)%caps.length;
 const c=caps[activeDepth];
 $('#xp-detail-type').textContent=(c.mode==='lab'?i18n.kindLab:i18n.kindWork);
 $('#xp-detail-type').classList.toggle('xp-lab-mode',c.mode==='lab');
 $('#xp-detail-title').textContent=c[lang];
 $('#xp-detail-description').textContent=t(c,'do');
 $('#xp-detail-proof').textContent=t(c,'proof');
 $('#xp-detail-tools').replaceChildren();
 c.tools.forEach(tool=>{const el=document.createElement('span');el.textContent=tool;$('#xp-detail-tools').appendChild(el);});
 const caseBtn=$('#xp-detail-case');
 caseBtn.hidden=!c.case;
 caseBtn.dataset.openCase=c.case||'';
 caseBtn.textContent=i18n.caseDepth+' ↗';
 $$('.xp-depth-tab').forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(i===activeDepth));
  b.classList.toggle('is-current',i===activeDepth);
 });
 updateLiveHighlight();
}
function renderDepth(){
 const key=groups[active];
 const caps=depthData[key].caps;
 depthTabs.setAttribute('aria-label',lang==='ar'?'اختيار تخصص داخل المجال':'Choose a capability within this domain');
 depthTabs.innerHTML=caps.map((c,i)=>`<button type="button" class="xp-depth-tab" data-xp-depth="${i}" aria-pressed="${i===activeDepth}"><span class="xp-depth-count">${String(i+1).padStart(2,'0')}</span><span>${c[lang]}</span></button>`).join('');
 setDepth(activeDepth);
}
function select(index){
 active=(index+groups.length)%groups.length;
 activeDepth=0;
 root.classList.add('xp-edge-mode');
 const edgeDetails=$('#xp-depth'); if(edgeDetails)edgeDetails.classList.remove('edge-details-open');
 const edgeButton=$('#xp-edge-more'); if(edgeButton){edgeButton.hidden=false;edgeButton.setAttribute('aria-expanded','false');edgeButton.textContent=lang==='ar'?'اكتشف المزيد عن خبرتي':'Discover more about my expertise';}
 const key=groups[active],details=depthData[key];
 $('#xp-index').textContent=`${String(active+1).padStart(2,'0')} / ${String(groups.length).padStart(2,'0')}`;
 $('#xp-eyebrow').textContent=i18n.types[key][1];
 $('#xp-title').textContent=i18n.types[key][0];
 $('#xp-desc').textContent=(conciseDescriptions[lang]&&conciseDescriptions[lang][key])||details['intro_'+lang];
 $('#xp-work').textContent=details['role_'+lang];
 $('#xp-art-foot').textContent='M L / '+i18n.types[key][1];
 $('#xp-art').setAttribute('aria-label',i18n.art+' — '+i18n.types[key][0]);
 const caseBtn=$('#xp-case');
 const record=stageData[key];
 caseBtn.hidden=!record.case;
 caseBtn.dataset.openCase=record.case||'';
 caseBtn.textContent=i18n.case+' ↗';
 $('#xp-scope-line').textContent=details.caps.map(c=>c[lang]).join(' · ');
 $$('.xp-tab').forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===active)));
 $$('.xp-scene').forEach((scene,i)=>{
  const on=i===active;
  scene.classList.toggle('is-active',on);
  scene.setAttribute('aria-hidden',String(!on));
  scene.querySelectorAll('[data-xp-cap],[data-edge-device]').forEach(part=>part.setAttribute('tabindex',on?'0':'-1'));
 });
 $$('#xp-segments span').forEach((segment,i)=>segment.classList.toggle('on',i===active));
 renderDepth();
 applyLiveMotion();
}
function setup(){
 const edgeMore=document.createElement('button');
 edgeMore.type='button';edgeMore.id='xp-edge-more';edgeMore.className='xp-edge-more';edgeMore.hidden=true;edgeMore.setAttribute('aria-controls','xp-depth');edgeMore.setAttribute('aria-expanded','false');
 $('#xp-case').insertAdjacentElement('afterend',edgeMore);
 edgeMore.addEventListener('click',()=>{const panel=$('#xp-depth');const open=panel.classList.toggle('edge-details-open');edgeMore.setAttribute('aria-expanded',String(open));edgeMore.textContent=lang==='ar'?(open?'إخفاء التفاصيل':'اكتشف المزيد عن خبرتي'):(open?'Hide details':'Discover more about my expertise');});
 root.classList.add('xp-edge-mode');
 renderLabels();
 renderTabStrip();
 renderStageScenes();

 if('IntersectionObserver'in window){
   new IntersectionObserver(entries=>{motionInView=entries[0].isIntersecting;applyLiveMotion();},{threshold:.08}).observe(motionArt);
 }
 tabs.addEventListener('click',e=>{const b=e.target.closest('[data-xp-index]');if(b)select(Number(b.dataset.xpIndex));});
 tabs.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  const b=e.target.closest('[data-xp-index]');if(!b)return;
  let n=Number(b.dataset.xpIndex);
  if(e.key==='Home')n=0;
  else if(e.key==='End')n=groups.length-1;
  else {const forward=e.key==='ArrowDown'||(lang==='ar'?e.key==='ArrowLeft':e.key==='ArrowRight');n=(n+(forward?1:-1)+groups.length)%groups.length;}
  e.preventDefault();select(n);tabs.querySelector(`[data-xp-index="${n}"]`)?.focus();
 });
 depthTabs.addEventListener('click',e=>{const b=e.target.closest('[data-xp-depth]');if(b)setDepth(Number(b.dataset.xpDepth));});
 depthTabs.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const b=e.target.closest('[data-xp-depth]');if(!b)return;
  let n=Number(b.dataset.xpDepth);
  const count=depthData[groups[active]].caps.length;
  if(e.key==='Home')n=0;else if(e.key==='End')n=count-1;
  else {const forward=lang==='ar'?e.key==='ArrowLeft':e.key==='ArrowRight';n=(n+(forward?1:-1)+count)%count;}
  e.preventDefault();setDepth(n);depthTabs.querySelector(`[data-xp-depth="${n}"]`)?.focus();
 });
 // Touch, mouse and keyboard inspect the object in place: no scrolling or opening details.
 const partMessages={
  network:{ar:[['منافذ السويتش','كل منفذ نقطة دخول أو خروج داخل مسار الشبكة.'],['نقطة الوصول','اللاسلكي يصل الأجهزة بطبقة التحويل.'],['الشبكة الداخلية','الاتصال ينتقل من الأجهزة إلى الخدمات الداخلية.'],['المسار','يمكن تتبع الارتباط من منفذ إلى منفذ.']],en:[['Switch ports','Ports carry traffic into and out of the switching layer.'],['Access point','Wireless clients connect into the switching layer.'],['LAN','Traffic continues from clients to internal services.'],['Path','Connectivity can be traced port by port.']]},
  servers:{ar:[['خادم Windows','الخدمات تتكامل داخل البنية نفسها.'],['DNS','يساعد الجهاز في العثور على اسم الخدمة.'],['Active Directory','إدارة هوية المستخدم وسياق المصادقة.'],['DFS','يسهّل الوصول إلى مسارات الملفات المشتركة.']],en:[['Windows Server','Services work together across the same infrastructure.'],['DNS','Helps clients locate named services.'],['Active Directory','User identity and authentication context.'],['DFS','Helps organize shared file paths.']]},
  operations:{ar:[['المراقبة','الحساسات تتابع حالة الأجهزة والخدمات.'],['التنبيهات','تلفت الانتباه عندما تتغير الحالة.'],['حالة الخدمة','نفحص الخدمة نفسها، لا Ping وحده.'],['المخطط','نقارن المؤشرات للوصول إلى تفسير أدق.']],en:[['Monitoring','Sensors observe device and service health.'],['Alerts','Surface relevant changes in status.'],['Service health','Check the actual service, not only ping.'],['Trend','Compare signals for a better diagnosis.']]},
  workstations:{ar:[['حاسوب الموظف','نبدأ من وظيفة المستخدم المتأثرة.'],['الطابعة','اختلاف سلوك التطبيقات قد يحدد السبب.'],['البريد والتطبيقات','اختبار مسار آخر يساعد على عزل المشكلة.'],['الربط','افصل التطبيق عن الجهاز وعن الاتصال.']],en:[['Workstation','Start from the user-facing function.'],['Printer','Different app behavior helps narrow the cause.'],['Apps and mail','A second path can isolate the issue.'],['Connectivity','Separate the application, device and connection.']]},
  devices:{ar:[['NVR','يجمع تدفقات الكاميرات المرتبطة بالنظام.'],['الكاميرا','تأكد من الاكتشاف والطاقة والربط.'],['BioTime','تحتاج أنظمة الحضور إلى وصول مستقر.'],['المتحسسات','القراءات تعتمد على اتصال الجهاز بالخدمة.']],en:[['NVR','Aggregates camera streams in the system.'],['Camera','Check discovery, power and connectivity.'],['BioTime','Attendance systems depend on reliable access.'],['Sensors','Readings depend on device-to-service connectivity.']]},
  lab:{ar:[['البيئة الافتراضية','التجربة تتم بعيداً عن أنظمة الإنتاج.'],['خدمات الدومين','اختبر السيناريو قبل اعتماده.'],['RADIUS','تتبّع طلب المصادقة ومسار القرار.'],['PacketFence','مكوّن يستحق التجربة ضمن بيئة معزولة.']],en:[['Virtual environment','Test away from production services.'],['Domain services','Verify the scenario before adoption.'],['RADIUS','Follow authentication requests and decisions.'],['PacketFence','Explore the component in an isolated lab.']]}
 };
 let inspectTimer=null;
 const inspectPanel=$('#xp-component-response');
 const labelSceneParts=()=>{
  $$('.xp-scene').forEach((scene,i)=>{
    const key=groups[i];
    scene.querySelectorAll('[data-xp-cap]').forEach(part=>{
      const ix=Math.min(3,Math.max(0,Number(part.dataset.xpCap)||0));
      const label=partMessages[key]?.[lang]?.[ix]?.[0];
      if(label)part.setAttribute('aria-label',label);
    });
  });
 };
 labelSceneParts();
 const inspect=(part)=>{
   const currentKey=groups[active];
   const ix=Math.max(0, Math.min(3, Number(part.dataset.xpCap)||0));
   const entry=(partMessages[currentKey]?.[lang]||[])[ix];
   if(!entry||!inspectPanel)return;
   $$('.xp-scene.is-active .xp-live-part').forEach(el=>el.classList.toggle('xp-inspected',el===part));
   inspectPanel.replaceChildren();
   const b=document.createElement('strong');b.textContent=entry[0];
   const t=document.createElement('span');t.textContent=entry[1];
   inspectPanel.append(b,t);
   inspectPanel.classList.add('is-visible');
   clearTimeout(inspectTimer);
   inspectTimer=setTimeout(()=>{
     inspectPanel.classList.remove('is-visible');
     $$('.xp-live-part').forEach(el=>el.classList.remove('xp-inspected'));
   },4200);
   const svg=part.ownerSVGElement;
   if(svg && !motionReduced.matches){
     try{
       const b=part.getBBox();
       const ring=document.createElementNS('http://www.w3.org/2000/svg','circle');
       ring.setAttribute('cx',(b.x+b.width/2).toFixed(1));
       ring.setAttribute('cy',(b.y+b.height/2).toFixed(1));
       ring.setAttribute('r',String(Math.min(42,Math.max(16,Math.min(b.width,b.height)*.16))));
       // Native SVG defaults to a BLACK fill. Set safe paint attributes
       // directly so a missing stylesheet can never cover the hardware.
       ring.setAttribute('class','xp-click-echo');
       ring.setAttribute('fill','none');
       ring.setAttribute('stroke','#cafbe2');
       ring.setAttribute('stroke-width','2');
       ring.setAttribute('pointer-events','none');
       ring.setAttribute('aria-hidden','true');
       svg.appendChild(ring);
       // CSS animation removes the ring normally; this is a safety fallback
       // when animationend is unavailable or an animation is interrupted.
       const cleanup=setTimeout(()=>ring.remove(),1300);
       ring.addEventListener('animationend',()=>{clearTimeout(cleanup);ring.remove();},{once:true});
     }catch(e){}
   }
 };
 scenes.addEventListener('click',e=>{
   const part=e.target.closest('[data-xp-cap]');
   if(part&&part.closest('.xp-scene.is-active'))inspect(part);
 });
 scenes.addEventListener('keydown',e=>{
   if(e.key!=='Enter'&&e.key!==' ')return;
   const part=e.target.closest('[data-xp-cap]');
   if(part&&part.closest('.xp-scene.is-active')){e.preventDefault();inspect(part);}
 });
 $('#xp-prev').addEventListener('click',()=>select(active-1));
 $('#xp-next').addEventListener('click',()=>select(active+1));
 window.addEventListener('mujtaba:lang-changed',e=>{
  lang=e.detail?.lang==='en'?'en':'ar';i18n=terms[lang];
  const savedGroup=active,savedDepth=activeDepth;
  if(typeof window.MUJTABA_BUILD_LIVE_SCENES==='function')window.MUJTABA_LIVE_SCENES=window.MUJTABA_BUILD_LIVE_SCENES(lang);
  renderStageScenes();labelSceneParts();renderLabels();renderTabStrip();select(savedGroup);setDepth(savedDepth);applyLiveMotion();
 });
 select(active);
}
setup();
})();
