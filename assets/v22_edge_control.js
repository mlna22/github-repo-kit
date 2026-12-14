/* V22 — The Edge Control Table + Signal Journey.
   Replaces only the site-systems scene in V21. No image assets, external APIs,
   implied production telemetry, or navigation when a component is selected. */
(()=>{'use strict';
const buildOriginal=window.MUJTABA_BUILD_LIVE_SCENES;
if(typeof buildOriginal!=='function')return;
const langStrings={
 ar:{
  scene:'الأنظمة المتصلة بالمواقع',hint:'المس أي جهاز لتتبّع اتصاله',
  camera:'الكاميرا',nvr:'وحدة التسجيل',switch:'محور الربط',attendance:'الحضور',sensor:'المتحسس',gateway:'بوابة الاتصال',service:'خدمة النظام',
  video:'مسار الفيديو',access:'مسار الحضور',iot:'مسار المتحسسات',
  videoPath:'الكاميرا ← الشبكة ← التسجيل',accessPath:'جهاز الحضور ← الشبكة ← الخدمة',iotPath:'المتحسس ← البوابة ← الخدمة',
  videoTiny:'اكتشاف • وصول • تسجيل',accessTiny:'اتصال • مصادقة • وصول',iotTiny:'قراءة • إرسال • متابعة',
  sceneText:'انتقل بين المسارات، أو اختر الجهاز مباشرة',
  aria:{camera:'اختيار الكاميرا ومسار التسجيل',nvr:'اختيار وحدة التسجيل ومسار الكاميرا',switch:'اختيار السويتش ومسار الشبكة',attendance:'اختيار جهاز الحضور ومسار الوصول',sensor:'اختيار المتحسس ومسار القراءة',gateway:'اختيار بوابة الاتصال ومسار المتحسسات',service:'اختيار خدمة الأنظمة المساندة'}
 },
 en:{
  scene:'Site-connected systems',hint:'Tap any device to follow its path',
  camera:'Camera',nvr:'Recorder',switch:'Network switch',attendance:'Attendance',sensor:'Sensor',gateway:'Wireless gateway',service:'System service',
  video:'Video flow',access:'Attendance flow',iot:'Sensor flow',
  videoPath:'Camera → Network → Recording',accessPath:'Attendance → Network → Service',iotPath:'Sensor → Gateway → Service',
  videoTiny:'Discover • Reach • Record',accessTiny:'Connect • Verify • Access',iotTiny:'Read • Send • Observe',
  sceneText:'Explore a path, or select a device directly',
  aria:{camera:'Select camera and recording path',nvr:'Select recorder and video path',switch:'Select network switch',attendance:'Select attendance and access path',sensor:'Select sensor and data path',gateway:'Select gateway and IoT path',service:'Select connected systems service'}
 }
};
const E=(x)=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const svgText=(x,y,str,size=13,opts='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="Inter,'Segoe UI',Arial,sans-serif" fill="#e4fcfb" font-weight="700" ${opts}>${E(str)}</text>`;
const pathDefs={
 desktop:{
  cv:'M213 184 C295 171 303 235 397 271',vn:'M592 266 C676 256 685 191 770 186',
  at:'M216 390 C286 388 321 310 398 288',ts:'M594 291 C671 305 691 393 761 393',
  se:'M528 468 C570 466 606 462 649 444',ei:'M693 438 C734 432 743 407 764 395'
 },
 mobile:{
  cv:'M153 129 C221 113 248 182 307 215',vn:'M441 215 C508 189 534 135 608 131',
  at:'M143 392 C210 383 247 298 311 255',ts:'M436 248 C511 284 545 365 605 388',
  se:'M351 453 C415 458 454 447 502 424',ei:'M540 420 C572 411 583 390 605 383'
 }
};
const grains=(d,id,duration=4.4)=>{
 const ref=`edge-route-${id}`;
 const packets=Array.from({length:15},(_,i)=>{
  const size=[1.7,2.2,1.4,2.65,1.9,2.05,1.45][i%7];
  const phase=-(i/15*duration).toFixed(2);
  const drift=[-5,-3,0,2,4][i%5];
  const col=['#d9fff3','#9be9e5','#a0d5eb','#f6f9e9','#a7f4d9'][i%5];
  return `<circle r="${size}" fill="${col}" opacity="${(.42+(i%5)*.1).toFixed(2)}"><animateMotion dur="${duration}s" begin="${phase}s" repeatCount="indefinite" calcMode="linear" keyPoints="0;1" keyTimes="0;1"><mpath href="#${ref}"/></animateMotion><animate attributeName="opacity" values="0;.88;.88;0" keyTimes="0;.14;.85;1" dur="${duration}s" begin="${phase}s" repeatCount="indefinite"/></circle>`;
 }).join('');
 return `<g class="edge-particle-track"><path id="${ref}" d="${d}" fill="none" stroke="#87e5d9" stroke-width="1.3" stroke-opacity=".18" stroke-linecap="round"/>
  <g class="edge-grain-field">${packets}</g></g>`;
};
const route=(which,ids,paths,mode)=>`<g class="edge-route edge-route-${which}" data-edge-flow="${which}" aria-hidden="true">${ids.map((id,i)=>grains(paths[id],`${mode}-${which}-${id}-${i}`,3.7+i*.7)).join('')}</g>`;
const dialLED=(cx,cy,k=0)=>`<circle cx="${cx}" cy="${cy}" r="3.1" fill="#72e9d0" class="edge-led" style="animation-delay:${k*.31}s"/>`;
const desktopDevices=t=>`
<g class="edge-device edge-device-camera" data-edge-device="camera" data-edge-route="video" role="button" tabindex="0" aria-label="${E(t.aria.camera)}" transform="translate(92 111)">
 <ellipse cx="103" cy="112" rx="65" ry="14" fill="#041726" opacity=".52"/>
 <path d="M47 39 L89 23 L153 50 L111 67 Z" fill="#aac6d1"/><path d="M47 39 L47 89 L111 116 L111 67 Z" fill="#7897a6"/><path d="M111 67 L153 50 L153 94 L111 116 Z" fill="#c3d9dc"/>
 <path d="M88 29 L88 11 L121 11 L121 40" fill="none" stroke="#8fd9dd" stroke-width="6" opacity=".9"/>
 <circle cx="126" cy="79" r="26" fill="#163c54" stroke="#d4edeb" stroke-width="5"/><circle cx="126" cy="79" r="15" fill="#071d2d" stroke="#58b7bb" stroke-width="3"/><circle cx="126" cy="79" r="5" fill="#b2f9f0" class="edge-lens"/>
 ${svgText(100,143,t.camera,15)}<path d="M82 153h40" stroke="#78d8d7" stroke-opacity=".45"/>
 <rect class="edge-hit" x="0" y="0" width="190" height="164" fill="transparent"/>
</g>
<g class="edge-device edge-device-switch" data-edge-device="switch" data-edge-route="video" role="button" tabindex="0" aria-label="${E(t.aria.switch)}" transform="translate(368 226)">
 <ellipse cx="129" cy="109" rx="123" ry="17" fill="#041726" opacity=".55"/>
 <path d="M18 23 L50 -3 L244 -3 L269 23 Z" fill="#4a6f81" stroke="#96b9c6" stroke-width="2"/><path d="M18 23H269V93H18Z" fill="#1a415a" stroke="#9ab6bf" stroke-width="3"/><path d="M18 93L44 108H291L269 93Z" fill="#0d2a3c"/><path d="M269 23L291 41V108L269 93Z" fill="#264e62"/>
 ${Array.from({length:12},(_,i)=>{let x=36+(i%6)*31,y=40+Math.floor(i/6)*27;return `<rect x="${x}" y="${y}" width="22" height="16" rx="2" fill="#061b2a" stroke="#6b93a4" stroke-width="1.5"/><path d="M${x+4} ${y+12}h14" stroke="#34707d" stroke-width="2"/>`+(i%3===0?dialLED(x+20,y-3,i):'');}).join('')}
 <rect x="234" y="38" width="23" height="41" rx="2" fill="#062033" stroke="#4eabc1" stroke-width="2"/>
 ${svgText(140,132,t.switch,15)}<rect class="edge-hit" x="0" y="0" width="300" height="142" fill="transparent"/>
</g>
<g class="edge-device edge-device-nvr" data-edge-device="nvr" data-edge-route="video" role="button" tabindex="0" aria-label="${E(t.aria.nvr)}" transform="translate(742 130)">
 <ellipse cx="103" cy="118" rx="90" ry="14" fill="#051726" opacity=".6"/>
 <path d="M18 42 L51 18 H183 L210 42Z" fill="#557789"/><rect x="18" y="42" width="192" height="67" rx="9" fill="#274b60" stroke="#91c1cd" stroke-width="2"/>
 <rect x="35" y="56" width="106" height="34" rx="4" fill="#071f32" stroke="#4b9bac"/>
 ${Array.from({length:4},(_,i)=>`<path d="M${46+i%2*46} ${66+Math.floor(i/2)*13}h31" stroke="#4dc3c2" stroke-width="3" stroke-opacity="${i%2?.4:.8}"/>`).join('')}
 ${dialLED(175,72)}${dialLED(187,72,2)}${svgText(112,141,t.nvr,15)}<rect class="edge-hit" width="226" height="154" fill="transparent"/>
</g>
<g class="edge-device edge-device-attendance" data-edge-device="attendance" data-edge-route="access" role="button" tabindex="0" aria-label="${E(t.aria.attendance)}" transform="translate(109 328)">
 <ellipse cx="85" cy="151" rx="73" ry="14" fill="#051726" opacity=".5"/>
 <path d="M42 19L55 2H138L151 19Z" fill="#7798a7"/><rect x="42" y="19" width="109" height="119" rx="17" fill="#20445a" stroke="#b0d2d4" stroke-width="3"/>
 <rect x="61" y="38" width="71" height="47" rx="7" fill="#0c283e"/><path d="M74 59h42M74 67h27" stroke="#8be4de" stroke-width="3"/>
 <circle cx="97" cy="106" r="16" fill="#0a2b3f" stroke="#82d7cf" stroke-width="2"/><path d="M93 95Q109 99 99 115M85 102Q95 109 90 116" fill="none" stroke="#b3fff1" stroke-width="2.2"/>
 ${svgText(97,171,t.attendance,15)}<rect class="edge-hit" x="0" width="179" height="174" fill="transparent"/>
</g>
<g class="edge-device edge-device-sensor" data-edge-device="sensor" data-edge-route="iot" role="button" tabindex="0" aria-label="${E(t.aria.sensor)}" transform="translate(414 385)">
 <ellipse cx="92" cy="111" rx="79" ry="15" fill="#041726" opacity=".52"/>
 <path d="M49 27 L78 8H148L171 27Z" fill="#7ca7b6"/><rect x="49" y="27" width="122" height="77" rx="12" fill="#c1d9da" stroke="#f0f9f6" stroke-width="2"/>
 <rect x="64" y="44" width="91" height="33" rx="6" fill="#0d3749"/><path d="M74 66h18l10-11 10 14 13-9 20 3" fill="none" stroke="#83efd5" stroke-width="3"/>
 <circle cx="77" cy="91" r="3" fill="#208e88"/><circle cx="90" cy="91" r="3" fill="#208e88"/>
 ${svgText(111,132,t.sensor,15)}<rect class="edge-hit" x="0" width="192" height="146" fill="transparent"/>
</g>
<g class="edge-device edge-device-gateway" data-edge-device="gateway" data-edge-route="iot" role="button" tabindex="0" aria-label="${E(t.aria.gateway)}" transform="translate(627 399)">
 <ellipse cx="71" cy="82" rx="67" ry="13" fill="#031a28" opacity=".55"/>
 <path d="M37 35L64 19H111L132 35Z" fill="#62899c"/><rect x="37" y="35" width="95" height="44" rx="11" fill="#25495d" stroke="#8dbbc5" stroke-width="2"/>
 <path d="M62 56q24-21 47 0M74 61q12-12 23 0" fill="none" stroke="#91e8e0" stroke-width="2"/>${dialLED(112,70,2)}
 ${svgText(86,101,t.gateway,13)}<rect class="edge-hit" x="0" width="154" height="116" fill="transparent"/>
</g>
<g class="edge-device edge-device-service" data-edge-device="service" data-edge-route="access" role="button" tabindex="0" aria-label="${E(t.aria.service)}" transform="translate(753 328)">
 <ellipse cx="90" cy="143" rx="78" ry="14" fill="#061522" opacity=".45"/>
 <path d="M36 31 L59 12 H159 L181 31Z" fill="#3e7083"/><rect x="36" y="31" width="145" height="101" rx="14" fill="#173a54" stroke="#83c5d2" stroke-width="2"/>
 <rect x="54" y="48" width="109" height="53" rx="6" fill="#0c2537" stroke="#4c9fb2"/>
 <path d="M69 83h17l11-15 11 8 12-15 24 13" fill="none" stroke="#9beede" stroke-width="3"/>
 ${dialLED(148,117)}${svgText(110,159,t.service,14)}<rect class="edge-hit" x="0" y="0" width="209" height="165" fill="transparent"/>
</g>`;

function phoneDevices(t){return `
<g class="edge-device edge-device-camera" data-edge-device="camera" data-edge-route="video" role="button" tabindex="0" aria-label="${E(t.aria.camera)}" transform="translate(48 60)">
 <ellipse cx="95" cy="92" rx="77" ry="15" fill="#041726" opacity=".6"/><path d="M25 30L60 8 153 25 115 48Z" fill="#b0ccd1"/><path d="M25 30v49l90 25V48Z" fill="#789dab"/><path d="M115 48l38-23v53l-38 26Z" fill="#a8c6c8"/>
 <circle cx="132" cy="62" r="23" fill="#0b3145" stroke="#d7eee8" stroke-width="4"/><circle cx="132" cy="62" r="12" fill="#0b1929" stroke="#63b9be" stroke-width="2"/><circle cx="132" cy="62" r="4" fill="#e2ffef" class="edge-lens"/>
 ${svgText(99,129,t.camera,17)}<rect class="edge-hit" width="184" height="143" fill="transparent"/>
</g>
<g class="edge-device edge-device-nvr" data-edge-device="nvr" data-edge-route="video" role="button" tabindex="0" aria-label="${E(t.aria.nvr)}" transform="translate(569 67)">
 <ellipse cx="80" cy="92" rx="79" ry="12" fill="#051726" opacity=".6"/><path d="M10 24L36 6h121l18 18Z" fill="#6b8fa3"/><rect x="10" y="24" width="165" height="65" rx="8" fill="#284a5f" stroke="#a6d0d7" stroke-width="2"/><rect x="27" y="36" width="94" height="29" rx="5" fill="#092438"/><path d="M41 53h19m12 0h33" stroke="#87edda" stroke-width="3"/>${dialLED(143,55)}${svgText(89,117,t.nvr,16)}<rect class="edge-hit" width="184" height="130" fill="transparent"/>
</g>
<g class="edge-device edge-device-switch" data-edge-device="switch" data-edge-route="video" role="button" tabindex="0" aria-label="${E(t.aria.switch)}" transform="translate(292 186)">
 <ellipse cx="91" cy="111" rx="90" ry="13" fill="#041726" opacity=".6"/><path d="M5 22L26 1h160l19 21Z" fill="#557e93"/><rect x="5" y="22" width="200" height="81" rx="8" fill="#244d65" stroke="#8fc4cf" stroke-width="2"/>
 ${Array.from({length:10},(_,i)=>{const x=20+(i%5)*33,y=39+Math.floor(i/5)*27;return `<rect x="${x}" y="${y}" width="24" height="15" rx="2" fill="#061e2c" stroke="#6fa2b5"/>`;}).join('')}
 ${svgText(104,128,t.switch,15)}<rect class="edge-hit" width="214" height="137" fill="transparent"/>
</g>
<g class="edge-device edge-device-attendance" data-edge-device="attendance" data-edge-route="access" role="button" tabindex="0" aria-label="${E(t.aria.attendance)}" transform="translate(51 332)">
 <ellipse cx="71" cy="96" rx="63" ry="12" fill="#041726" opacity=".5"/><rect x="33" y="0" width="91" height="87" rx="12" fill="#2a5267" stroke="#b4ced1" stroke-width="3"/><rect x="45" y="11" width="67" height="33" rx="4" fill="#0d3146"/><path d="M55 30h36m-36-9h20" stroke="#91e7d6" stroke-width="3"/><circle cx="79" cy="63" r="13" stroke="#8be7da" fill="none" stroke-width="3"/>
 ${svgText(78,120,t.attendance,15)}<rect class="edge-hit" width="142" height="137" fill="transparent"/>
</g>
<g class="edge-device edge-device-sensor" data-edge-device="sensor" data-edge-route="iot" role="button" tabindex="0" aria-label="${E(t.aria.sensor)}" transform="translate(273 400)">
 <ellipse cx="73" cy="85" rx="66" ry="14" fill="#041726" opacity=".5"/><rect x="26" y="9" width="108" height="65" rx="10" fill="#c5dddc" stroke="#f7ffff" stroke-width="2"/><rect x="40" y="22" width="80" height="25" rx="4" fill="#0b3545"/><path d="M48 38h17l10-10 13 12 10-6 14 5" stroke="#85ead8" fill="none" stroke-width="2.7"/>
 ${svgText(81,107,t.sensor,15)}<rect class="edge-hit" width="155" height="127" fill="transparent"/>
</g>
<g class="edge-device edge-device-gateway" data-edge-device="gateway" data-edge-route="iot" role="button" tabindex="0" aria-label="${E(t.aria.gateway)}" transform="translate(487 369)">
 <ellipse cx="60" cy="79" rx="58" ry="12" fill="#041726" opacity=".5"/><rect x="19" y="20" width="90" height="53" rx="12" fill="#32556d" stroke="#92c8ce" stroke-width="2"/><path d="M40 49Q64 26 88 49M50 55Q64 40 78 55" stroke="#a4eee0" stroke-width="3" fill="none"/>${dialLED(98,61)}
 ${svgText(65,103,t.gateway,14)}<rect class="edge-hit" width="132" height="130" fill="transparent"/>
</g>
<g class="edge-device edge-device-service" data-edge-device="service" data-edge-route="access" role="button" tabindex="0" aria-label="${E(t.aria.service)}" transform="translate(580 323)">
 <ellipse cx="67" cy="104" rx="68" ry="11" fill="#041726" opacity=".5"/><rect x="10" y="6" width="122" height="88" rx="12" fill="#1b455d" stroke="#91c7d0" stroke-width="2"/><rect x="25" y="21" width="91" height="46" rx="6" fill="#0a283d"/><path d="M38 53h14l11-17 13 10 10-14 18 13" stroke="#a0f8e2" stroke-width="3" fill="none"/>${dialLED(102,79)}
 ${svgText(69,127,t.service,14)}<rect class="edge-hit" width="151" height="136" fill="transparent"/>
</g>`;}
const makeSvg=(lang,mode)=>{
 const t=langStrings[lang]||langStrings.ar;
 const mobile=mode==='mobile', ids=pathDefs[mode];
 const w=mobile?800:1000,h=mobile?545:590;
 // A low-contrast technical tabletop without enclosing card outlines around devices.
 const floor= mobile ?
 '<path d="M40 335L378 171 768 293 411 527Z" fill="#123f53" fill-opacity=".37" stroke="#81bfc9" stroke-opacity=".12"/><path d="M40 335v15l370 192v-15M410 527l358-234v19l-358 230" fill="#0c3044" opacity=".48"/>' :
 '<path d="M51 363L526 102 951 315 460 555Z" fill="#123f53" fill-opacity=".3" stroke="#81bfc9" stroke-opacity=".13"/><path d="M51 363v21l408 191v-20M460 555l491-240v20L460 575" fill="#082b3e" fill-opacity=".53"/>';
 const deco= mobile?'<ellipse cx="402" cy="292" rx="334" ry="180" fill="none" stroke="#7bcbd1" stroke-opacity=".12"/>':'<ellipse cx="500" cy="293" rx="429" ry="211" fill="none" stroke="#7bcbd1" stroke-opacity=".12"/>';
 return `<svg class="xp-live-svg edge-svg edge-svg-${mode}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="${E(t.scene)}">
 <defs>
  <radialGradient id="edge-ambient-${mode}"><stop stop-color="#25a6ad" stop-opacity=".17"/><stop offset="1" stop-color="#0b3044" stop-opacity="0"/></radialGradient>
  <filter id="edge-soft-shadow-${mode}" x="-40%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="14"/></filter>
 </defs>
 <ellipse cx="${w*.48}" cy="${h*.51}" rx="${w*.48}" ry="${h*.48}" fill="url(#edge-ambient-${mode})"/>
 <g class="edge-floor" aria-hidden="true">${floor}${deco}</g>
 ${route('video',['cv','vn'],ids,mode)}
 ${route('access',['at','ts'],ids,mode)}
 ${route('iot',['se','ei'],ids,mode)}
 ${mobile?phoneDevices(t):desktopDevices(t)}
 </svg>`;
};
const build=(lang)=>`<div class="edge-control-stage" data-edge-scenario="video" data-edge-lang="${lang}">
 <div class="edge-header" aria-hidden="true"><span class="edge-live-pulse"></span><span>EDGE / SIGNAL JOURNEY</span></div>
 <div class="edge-canvases">${makeSvg(lang,'desktop')}${makeSvg(lang,'mobile')}</div>
 <div class="edge-journey-note" role="status" aria-live="polite"><strong data-edge-title>${E(langStrings[lang].videoPath)}</strong><span data-edge-sub>${E(langStrings[lang].videoTiny)}</span></div>
 <div class="edge-mode-switch" aria-label="${E(langStrings[lang].sceneText)}">
  ${['video','access','iot'].map(k=>`<button type="button" class="edge-mode" data-edge-select="${k}" aria-pressed="${k==='video'}">${E(langStrings[lang][k])}</button>`).join('')}
 </div>
</div>`;
window.MUJTABA_BUILD_LIVE_SCENES=(lang)=>{
 const scenes=buildOriginal(lang);
 scenes.devices=build(lang==='en'?'en':'ar');
 return scenes;
};
window.MUJTABA_LIVE_SCENES=window.MUJTABA_BUILD_LIVE_SCENES(document.documentElement.lang==='en'?'en':'ar');

const sceneContainer=document.querySelector('#xp-scenes');
if(!sceneContainer)return;
let lastManual=0, current='video', currentVisible=false, lastLang='ar';
const initTimers=()=>{if(window.__edgeAutoCycle)return;
 window.__edgeAutoCycle=window.setInterval(()=>{
  if(document.hidden||!currentVisible||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(Date.now()-lastManual<15000)return;
  const keys=['video','access','iot'];
  setScenario(keys[(keys.indexOf(current)+1)%keys.length],false);
 },6500);
};
const label=(s,lang)=>langStrings[lang]?.[s]||s;
function setScenario(s,manual){
 if(!['video','access','iot'].includes(s))return;
 current=s;if(manual)lastManual=Date.now();
 const scene=sceneContainer.querySelector('.xp-scene[data-xp-scene="4"] .edge-control-stage');
 if(!scene)return;
 const lang=scene.dataset.edgeLang==='en'?'en':'ar';lastLang=lang;
 scene.dataset.edgeScenario=s;
 const name=scene.querySelector('[data-edge-title]');if(name)name.textContent=label(s+'Path',lang);
 const tiny=scene.querySelector('[data-edge-sub]');if(tiny)tiny.textContent=label(s+'Tiny',lang);
 scene.querySelectorAll('.edge-mode').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.edgeSelect===s)));
 scene.querySelectorAll('.edge-device').forEach(el=>{
  el.classList.toggle('edge-selected',el.dataset.edgeRoute===s);
 });
}
// Delegated handlers continue working when the site's language system redraws the scene.
sceneContainer.addEventListener('click',event=>{
 const target=event.target.closest('[data-edge-route],[data-edge-select]');
 if(!target||!target.closest('.xp-scene.is-active'))return;
 event.stopPropagation();
 setScenario(target.dataset.edgeSelect||target.dataset.edgeRoute,true);
});
sceneContainer.addEventListener('keydown',event=>{
 if(event.key!=='Enter'&&event.key!==' ')return;
 const device=event.target.closest('.edge-device');
 if(!device||!device.closest('.xp-scene.is-active'))return;
 event.preventDefault();event.stopPropagation();setScenario(device.dataset.edgeRoute,true);
});
// Keep the active path visible even when the main stage is redrawn for language switches.
const observer=new MutationObserver(()=>{
 const scene=sceneContainer.querySelector('.xp-scene[data-xp-scene="4"] .edge-control-stage');
 if(!scene)return;
 if(scene.dataset.edgeScenario!==current||scene.dataset.edgeLang!==lastLang){
   setScenario(current,false);
 }
 // Hidden scene is excluded from the keyboard tab order.
 sceneContainer.querySelectorAll('.edge-device').forEach(el=>el.setAttribute('tabindex',el.closest('.xp-scene.is-active')?'0':'-1'));
});
observer.observe(sceneContainer,{childList:true,subtree:false});
if('IntersectionObserver'in window){
 new IntersectionObserver(entries=>{currentVisible=entries[0].isIntersecting;},{threshold:.05}).observe(document.querySelector('#xp-art'));
}else{currentVisible=true;}
initTimers();
})();
