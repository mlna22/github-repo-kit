(()=>{'use strict';
const docs=window.MUJTABA_PDFS||[];
const $=(sel)=>document.querySelector(sel);
const vault=$('#kv-shelves');
if(!vault||!docs.length)return;
const shortNames={
 fortigate:['FortiGate','FortiGate'],monitoring:['المراقبة','Monitoring'],radius:['RADIUS / NAC','RADIUS / NAC'],windows:['Windows Server','Windows Server'],protocols:['بروتوكولات الشبكة','Network Protocols'],cisco:['Cisco Switching','Cisco Switching'],controllers:['Wi-Fi Controller','Wi-Fi Controller'],corestack:['Core & Stack','Core & Stack'],cctv:['CCTV / NVR','CCTV / NVR']
};
const L={
 ar:{kicker:'مكتبة المعرفة',title:'الأرشيف الذي يتحول إلى كتاب.',lead:'تسعة أدلة تقنية؛ اختر دليلاً من الخزنة، وتصفح صفحاته الحقيقية داخل الكتاب.',vault:'خزنة المعرفة',search:'ابحث عن دليل أو تقنية…',no:'لا توجد أدلة مطابقة.',vaultNote:'تسعة أدلة · صفحات قابلة للقراءة',about:'حول هذا الدليل',native:'عرض ملف PDF الأصلي',newtab:'فتح في تبويب',previous:'الصفحة السابقة',next:'الصفحة التالية',zoomIn:'تكبير الصفحة',zoomOut:'تصغير الصفحة',pageJump:'الانتقال إلى صفحة',hint:'اسحب الصفحة أو استخدم الأسهم للتنقل',loading:'جاري فتح الصفحة…',note:'أدلة للمراجعة والتعلّم. قد تختلف بعض الأوامر والإعدادات بحسب الإصدار.',reader:'قارئ دليل تقني',index:'فهرس الأدلة',start:'اضغط لاختيار الدليل',pages:'صفحات',dialogClose:'إغلاق القارئ'},
 en:{kicker:'Knowledge Library',title:'An archive that becomes a book.',lead:'Nine technical guides. Choose one from the vault and read its actual pages right here.',vault:'Knowledge Vault',search:'Search topics or guides…',no:'No matching guides.',vaultNote:'Nine guides · real readable pages',about:'About this guide',native:'Read original PDF',newtab:'Open in new tab',previous:'Previous page',next:'Next page',zoomIn:'Zoom in',zoomOut:'Zoom out',pageJump:'Jump to page',hint:'Swipe the page or use the arrows',loading:'Loading page…',note:'Study and review notes. Commands and settings may vary by software version.',reader:'Technical guide reader',index:'Guide index',start:'Choose a guide',pages:'pages',dialogClose:'Close reader'}
};
let current=docs[0],page=1,scale=1,query='',lastFocus=null;
let language=location.pathname.startsWith('/en/')?'en':'ar';
const lang=()=>document.documentElement.lang==='en'?'en':'ar';
const tr=key=>L[lang()][key]||key;
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
const getTitle=d=>lang()==='ar'?d.title:d.en;
const getDesc=d=>lang()==='ar'?d.summary:d.en_summary;
const docPath=d=>window.MUJTABA_CODEX_PDF_DATA?.[d.id]||(location.pathname.startsWith('/en/')?'../pdf/':'pdf/')+encodeURIComponent(d.id)+'.pdf';
const imagePath=(d,n)=>window.MUJTABA_CODEX_PAGE_DATA?.[d.id+'-'+n]||(location.pathname.startsWith('/en/')?'../assets/':'assets/')+'codex_pages/'+d.id+'-'+String(n).padStart(2,'0')+'.webp';
const $title=$('#kv-cover-title'),$meta=$('#kv-cover-serial'),$desc=$('#kv-cover-summary'),$reader=$('#kv-reader'),$page=$('#kv-page-image');
const pageNum=$('#kv-page-input'),pageTotal=$('#kv-page-total');
const $codex=$('#kv-codex');
function eventPing(type){ if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){$codex.classList.remove('kv-volume-swap','kv-turn'); void $codex.offsetWidth;$codex.classList.add(type==='document'?'kv-volume-swap':'kv-turn');} }
function renderVault(){
 const filtered=docs.filter(d=>([d.title,d.en,d.summary,d.en_summary,shortNames[d.id]?.[0],shortNames[d.id]?.[1]]).join(' ').toLocaleLowerCase().includes(query.toLocaleLowerCase()));
 vault.innerHTML=filtered.map(d=>{
 const idx=docs.indexOf(d)+1,active=d.id===current.id,short=shortNames[d.id]?.[lang()==='ar'?0:1]||getTitle(d);
 return `<button type="button" class="kv-unit${active?' is-active':''}" data-kv-doc="${safe(d.id)}" aria-pressed="${active?'true':'false'}" aria-label="${safe(getTitle(d))}"><span class="kv-unit-head"><span>VOL. ${String(idx).padStart(2,'0')}</span><span aria-hidden="true">◈</span></span><span class="kv-unit-title">${safe(short)}</span><span class="kv-unit-foot">${Number(d.pages)} ${safe(tr('pages'))}</span></button>`;
 }).join('');
 $('#kv-no-results').hidden=filtered.length>0;
 $('#kv-results').textContent=`${String(filtered.length).padStart(2,'0')} / ${String(docs.length).padStart(2,'0')}`;
}
function updateControls(){
 $('#kv-prev').disabled=page<=1;
 $('#kv-next').disabled=page>=current.pages;
 pageNum.value=String(page);pageNum.max=String(current.pages);
 pageTotal.textContent='/ '+String(current.pages).padStart(2,'0');
 $('#kv-zoom-text').textContent=Math.round(scale*100)+'%';
 $('#kv-zoom-out').disabled=scale<=1;
 $('#kv-zoom-in').disabled=scale>=2;
 $('#kv-sheet-label').textContent='PAGE '+String(page).padStart(2,'0');
}
function loadPage(){
 const imgUrl=imagePath(current,page);
 const viewport=$('#kv-sheet-viewport'),sheet=$('#kv-sheet-wrap'),loading=$('#kv-sheet-loading');
 loading.hidden=false;
 $page.alt=`${getTitle(current)} — ${tr('pages')} ${page} / ${current.pages}`;
 const requestImg=new Image();
 requestImg.onload=()=>{if(current.id===requestImg.dataset.doc&&page===Number(requestImg.dataset.page)){
  $page.src=requestImg.src;loading.hidden=true;
 }};
 requestImg.onerror=()=>{loading.hidden=true; if(current.id===requestImg.dataset.doc && page===Number(requestImg.dataset.page)){$page.removeAttribute('src');$page.alt=tr('native');}};
 requestImg.dataset.doc=current.id;requestImg.dataset.page=String(page);
 requestImg.src=imgUrl;
 sheet.style.width=(scale*100)+'%';sheet.style.maxWidth='none';
 viewport.scrollTop=0;viewport.scrollLeft=0;
 updateControls();
}
function renderBook(options={}){
 const idx=docs.indexOf(current)+1;
 $title.textContent=getTitle(current);$desc.textContent=getDesc(current);
 $meta.textContent='FIELD GUIDE / '+String(idx).padStart(2,'0');
 $('#kv-cover-pages').textContent=String(current.pages).padStart(2,'0')+' PAGES';
 $('#kv-selected-summary').textContent=getDesc(current);
 $('#kv-volume-count').textContent=String(idx).padStart(2,'0')+' / '+String(docs.length).padStart(2,'0');
 $('#kv-open-new-tab').href=docPath(current);
 renderVault();
 if(options.animate)eventPing(options.animate);
 loadPage();
}
function select(id,{scroll=false,animate=true}={}){
 const selected=docs.find(d=>d.id===id);
 if(!selected)return;
 const changed=current.id!==id;
 current=selected;page=1;scale=1;
 renderBook({animate:animate&&changed?'document':''});
 if(scroll){ $('#library').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); }
}
function go(n){const next=Math.max(1,Math.min(current.pages,Number(n)||1));if(next===page)return;page=next;eventPing('page');loadPage();}
function zoom(delta){const next=Math.max(1,Math.min(2,Math.round((scale+delta)*100)/100));if(next===scale)return;scale=next;$('#kv-sheet-wrap').style.width=(scale*100)+'%';$('#kv-sheet-viewport').scrollTop=0;updateControls();}
function fillDialog(){
 const dia=$('#pdf-dialog');if(!dia)return;
 lastFocus=document.activeElement;
 $('#pdf-dialog-title').textContent=getTitle(current);
 $('#pdf-dialog-meta').textContent=current.pages+' '+tr('pages');
 $('#pdf-frame').src=docPath(current)+'#toolbar=1&view=FitH';
 $('#pdf-frame').title=getTitle(current);
 $('#pdf-external').href=docPath(current);
 $('#pdf-external').textContent=tr('newtab');
 $('#pdf-close-bottom').textContent=tr('dialogClose');
 $('#pdf-close').setAttribute('aria-label',tr('dialogClose'));
 if(typeof dia.showModal==='function')dia.showModal();else{dia.setAttribute('open','');dia.classList.add('pdf-fallback');}
 $('#pdf-close').focus();
}
function closeDialog(){const dia=$('#pdf-dialog');if(!dia)return;
 if(typeof dia.close==='function'&&dia.open)dia.close();else{dia.removeAttribute('open');dia.classList.remove('pdf-fallback');}
 $('#pdf-frame').removeAttribute('src'); if(lastFocus?.isConnected)lastFocus.focus();
}
function translate(){
 language=lang();
 const fields={'kv-kicker':'kicker','library-heading':'title','kv-lead':'lead','kv-vault-title':'vault','kv-no-results':'no','kv-vault-footer-label':'vaultNote','kv-takeaway-label':'about','kv-open-reader-label':'native','kv-newtab-label':'newtab','kv-page-hint':'hint','kv-loading-label':'loading','kv-note':'note'};
 Object.entries(fields).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.textContent=tr(key);});
 $('#kv-search').placeholder=tr('search');$('#kv-search').setAttribute('aria-label',tr('search'));
 $('#kv-reader').setAttribute('aria-label',tr('reader'));
 vault.setAttribute('aria-label',tr('index'));
 for(const [id,key] of [['kv-prev','previous'],['kv-next','next'],['kv-zoom-in','zoomIn'],['kv-zoom-out','zoomOut'],['kv-page-input','pageJump']]){
 const el=document.getElementById(id);if(el){el.setAttribute('aria-label',tr(key));el.title=tr(key);}
 }
 renderBook();
}
function init(){
 vault.addEventListener('click',e=>{const button=e.target.closest('[data-kv-doc]');if(!button)return;select(button.dataset.kvDoc);});
 $('#kv-search').addEventListener('input',e=>{query=e.target.value.trim();renderVault();});
 $('#kv-prev').addEventListener('click',()=>go(page-1));
 $('#kv-next').addEventListener('click',()=>go(page+1));
 $('#kv-zoom-in').addEventListener('click',()=>zoom(.25));
 $('#kv-zoom-out').addEventListener('click',()=>zoom(-.25));
 pageNum.addEventListener('change',()=>go(pageNum.value));
 $('#kv-open-reader').addEventListener('click',fillDialog);
 $('#pdf-close').addEventListener('click',closeDialog);
 $('#pdf-close-bottom').addEventListener('click',closeDialog);
 $('#pdf-dialog').addEventListener('close',()=>{$('#pdf-frame').removeAttribute('src');});
 $('#pdf-dialog').addEventListener('click',e=>{if(e.target===$('#pdf-dialog'))closeDialog();});
 const sheet=$('#kv-sheet-viewport');let touchX=null,touchY=null;
 sheet.addEventListener('touchstart',e=>{if(e.touches.length===1){touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;}},{passive:true});
 sheet.addEventListener('touchend',e=>{if(touchX==null||e.changedTouches.length!==1)return;
 const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;touchX=null;touchY=null;
 if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.25){go(page+(dx<0?1:-1));}
 },{passive:true});
 sheet.addEventListener('keydown',e=>{if(e.key==='PageDown'){e.preventDefault();go(page+1);}else if(e.key==='PageUp'){e.preventDefault();go(page-1);}else if(e.key==='Home'){e.preventDefault();go(1);}else if(e.key==='End'){e.preventDefault();go(current.pages);}});
 $codex.addEventListener('animationend',()=>{$codex.classList.remove('kv-turn','kv-volume-swap');});
 new MutationObserver(()=>{if(lang()!==language)translate();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.mujtabaOpenGuide=id=>{select(id,{scroll:true});};
 translate();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
