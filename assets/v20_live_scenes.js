/* V20 — code-drawn, continuously animated, interactive infrastructure scenes.
   No image assets, remote dependencies or simulated operational readings. */
(()=>{'use strict';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=(tag,attrs={},body='')=>`<${tag} ${Object.entries(attrs).map(([k,v])=>`${k}="${esc(v)}"`).join(' ')}>${body}</${tag}>`;
let currentLang=document.documentElement.lang==='en'?'en':'ar';
const arLabels={
 'CORE SWITCH':'السويتش الأساسي','SWITCHING / CORE':'الربط الأساسي','ACCESS POINT':'نقطة وصول','LAN / USERS':'الشبكة الداخلية',
 'WORKSTATION':'حاسوب الموظف','Name resolution':'استعلام DNS','Authentication':'مصادقة','DFS / FILES':'DFS / الملفات',
 'SERVICE HEALTH':'حالة الخدمات','ALERTS':'تنبيهات','STATUS':'حالة الخدمة',
 'PRINTER':'الطابعة','IOT / SENSORS':'المتحسسات','VIRTUAL NETWORK':'شبكة افتراضية','LAB ENVIRONMENT':'بيئة اختبار',
 'AUTHENTICATION':'المصادقة','ACTIVE DIRECTORY':'الدليل النشط','WINDOWS SERVER':'خادم Windows',
 'NETWORK INFRASTRUCTURE':'البنية الشبكية','SYSTEM MONITORING':'مراقبة الأنظمة','CONNECTED DEVICES':'الأنظمة المتصلة'
};
const localized=label=>currentLang==='ar'?(arLabels[label]||label):label;
const tx=(x,y,label,size=13,opacity=1,anchor='middle')=>`<text x="${x}" y="${y}" fill="#d4faff" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="700" text-anchor="${anchor}" opacity="${opacity}">${esc(localized(label))}</text>`;
const base=(title,body)=>`<svg class="xp-live-svg" viewBox="0 0 1000 590" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="metal-${title.replace(/\W/g,'')}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#577c91"/><stop offset=".24" stop-color="#2b536e"/><stop offset=".82" stop-color="#15334c"/><stop offset="1" stop-color="#09253a"/></linearGradient>
 <linearGradient id="flow-v20" x1="0" x2="1"><stop stop-color="#50bce4"/><stop offset=".48" stop-color="#9bfff3"/><stop offset="1" stop-color="#70dce9"/></linearGradient>
 <linearGradient id="pulse-v20" x1="0" x2="1"><stop stop-color="#a8fffa" stop-opacity="0"/><stop offset=".66" stop-color="#85ffff"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
 <linearGradient id="screen-v20" x1="0" x2=".7" y1="0" y2="1"><stop stop-color="#134562"/><stop offset=".6" stop-color="#09283e"/><stop offset="1" stop-color="#0d364f"/></linearGradient>
 <filter id="glow-v20" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="6" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="shadow-v20" x="-30%" y="-50%" width="170%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>
</defs>
<g class="xp-live-environment" aria-hidden="true">
 <ellipse cx="500" cy="512" rx="325" ry="54" fill="#041421" opacity=".7" filter="url(#shadow-v20)"/>
 <ellipse cx="500" cy="510" rx="330" ry="62" fill="none" stroke="#77dce3" stroke-width="1.4" opacity=".12"/>
 <path d="M135 455 H855" stroke="#7cf4e7" stroke-opacity=".09" stroke-width="1"/>
 <path d="M180 498 H820" stroke="#7cf4e7" stroke-opacity=".06" stroke-width="1"/>
 <circle class="xp-live-halo" cx="503" cy="271" r="211" fill="none" stroke="#63cee9" stroke-width="1.2" opacity=".14"/>
</g>
${body}</svg>`;
// V21 — sand-grain packet field: many independent micro-grains instead of a luminous LAN tube.
// Stable small SVG DOM, phase-shifted SMIL animation, no external images, canvas or timer loops.
const beam=(d,dur=4.2,delay='0s',color='#c7f5e8')=>{
 const baseDelay=Number.parseFloat(delay)||0;
 const count=23;
 const colors=['#d3f8df','#a5eadf','#f4efd5','#91d5dd','#dceff4','#b6ead0'];
 const grains=Array.from({length:count},(_,n)=>{
  const phase=n/count;
  const seed=(n*37+11)%97;
  const lane=[-7,-4,-2,0,1.5,3,5.8][n%7];
  const grainRadius=(n%9===0?2.55:(n%4===0?1.85:1.2+(seed%4)*.18));
  const grainDur=dur*(.92+(n%5)*.035);
  const begin=-(phase*grainDur+baseDelay)+(n%3)*.07;
  const opacity=(.38+(seed%6)*.075).toFixed(2);
  const fill=colors[(n*5)%colors.length];
  return `<g transform="translate(0 ${lane})"><circle class="xp-sand-grain" r="${grainRadius.toFixed(2)}" fill="${fill}" opacity="${opacity}">
    <animateMotion path="${d}" begin="${begin.toFixed(2)}s" dur="${grainDur.toFixed(2)}s" rotate="auto" repeatCount="indefinite" calcMode="linear"/>
    <animate attributeName="opacity" values="0;${opacity};${opacity};0" keyTimes="0;.12;.84;1" dur="${grainDur.toFixed(2)}s" begin="${begin.toFixed(2)}s" repeatCount="indefinite"/>
  </circle></g>`;
 }).join('');
 return `<g class="xp-sand-stream" aria-hidden="true">
  <path d="${d}" fill="none" stroke="#70d6d2" stroke-width="17" stroke-opacity=".025" stroke-linecap="round" />
  <path d="${d}" fill="none" stroke="#9bdcd1" stroke-width="1" stroke-opacity=".16" stroke-linecap="round" />
  ${grains}
 </g>`;
};
const led=(x,y,delay='0s',r=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#9efeee" class="xp-live-led" style="animation-delay:${delay}"/>`;
const panel=(x,y,w,h,opts='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="15" fill="url(#screen-v20)" stroke="#81ccdc" stroke-opacity=".27" ${opts}/>`;
const locus=(i,body)=>`<g class="xp-live-part" data-xp-cap="${i}" role="button" tabindex="0" aria-label="Inspect component ${i+1}">${body}</g>`;
const ports=(x,y,cols=12,rows=2)=>Array.from({length:cols*rows},(_,i)=>{const xx=x+(i%cols)*27,yy=y+Math.floor(i/cols)*20;return `<rect x="${xx}" y="${yy}" width="20" height="12" rx="1.5" fill="#051a2a" stroke="#6c92a2" stroke-width=".9"/>`+ (i%5===2?led(xx+15,yy-3,`${(i*.15).toFixed(2)}s`,1.5):'');}).join('');
const serverUnit=(x,y,w=216)=>`<g><rect x="${x}" y="${y}" width="${w}" height="39" rx="6" fill="#1a3b56" stroke="#79a6b5" stroke-opacity=".42"/><rect x="${x+10}" y="${y+10}" width="${w*.49}" height="7" rx="3" fill="#071d2d"/><rect x="${x+10}" y="${y+23}" width="${w*.38}" height="5" rx="2" fill="#0c2c40"/>${Array.from({length:5},(_,i)=>led(x+w-18-i*10,y+20,`${i*.4}s`,2.2)).join('')}</g>`;
const network=()=>base('NETWORK INFRASTRUCTURE',`
${beam('M190 280 C248 279 269 287 321 302',4.1,'0s')}${beam('M321 315 C274 325 237 331 190 343',4.9,'1.2s')}
${beam('M684 307 C736 312 755 274 813 270',4.6,'.2s')}${beam('M812 282 C751 325 720 348 683 330',5.5,'1.1s')}
<g class="xp-live-isp">${panel(69,225,126,166)}${tx(132,267,'ISP / WAN',16)}<path d="M94 318h73" stroke="#88dbeb" stroke-width="2" opacity=".5"/>${tx(132,350,'UPLINK',11,.82)}${led(107,289)}${led(157,289,'1.2s')}</g>
${locus(0,`<g><rect x="290" y="230" width="405" height="176" rx="24" fill="#071f32" stroke="#82d9e8" stroke-opacity=".25"/><path d="M298 230l36 -37 h322 l39 37" fill="#426a82" stroke="#a1dbe1" stroke-opacity=".32"/><rect x="320" y="259" width="346" height="110" rx="9" fill="#153d56" stroke="#80c7d7" stroke-opacity=".28"/>${ports(333,300,12,2)}${tx(493,285,'CORE SWITCH',18)}${led(644,278,'0.7s',3.1)}${led(630,278,'1.5s',2)}${tx(495,436,'SWITCHING / CORE',14,.82)}</g>`)}
${locus(1,`${panel(793,213,142,108)}${tx(864,252,'ACCESS POINT',13)}<path d="M831 280Q864 245 896 280 M842 286Q864 262 886 286" stroke="#99f3f4" stroke-width="2.8" fill="none" opacity=".72"/><circle cx="865" cy="289" r="4" fill="#a5ffff" class="xp-live-led"/>`)}
${locus(2,`${panel(792,352,144,63)}${tx(864,390,'LAN / USERS',13)}${led(812,367,'1.2s',2.4)}`)}
${locus(3,`<path d="M327 400 L690 400" stroke="#6b99ab" stroke-width="2"/><circle cx="495" cy="400" r="5" fill="#77f3e7" class="xp-live-led"/>`)}
`);
const servers=()=>base('WINDOWS SERVICES',`
${beam('M148 310 C235 305 261 314 355 320',4.8,'0s')}${beam('M650 312 C725 300 757 297 833 296',4.2,'1.1s')}
<g>${panel(75,236,157,130)}${tx(153,279,'WORKSTATION',14)}<rect x="115" y="290" width="77" height="40" rx="4" fill="#0e4860" stroke="#8bf1ef" stroke-opacity=".5"/>${led(155,319)}</g>
${locus(0,`<g><rect x="326" y="151" width="341" height="290" rx="22" fill="#081d2e" stroke="#81c3d6" stroke-opacity=".4"/><path d="M341 152l21-27 h273l32 27" fill="#31546e"/>${serverUnit(349,193,294)}${serverUnit(349,242,294)}${serverUnit(349,291,294)}${serverUnit(349,340,294)}<path d="M348 391h293" stroke="#8ae7e5" stroke-opacity=".25"/>${tx(497,414,'WINDOWS SERVER',15)}<path d="M334 170h325" stroke="#8ae7e5" stroke-opacity=".18"/></g>`)}
${locus(1,`${panel(779,196,157,83)}${tx(857,229,'DNS',16)}${tx(857,253,'Name resolution',11,.69)}`)}
${locus(2,`${panel(781,302,157,84)}${tx(857,336,'AD DS',16)}${tx(857,359,'Authentication',11,.69)}`)}
${locus(3,`${panel(768,407,157,61)}${tx(847,441,'DFS / FILES',14)}`)}
${beam('M667 220 Q708 220 770 235',5.4,'.5s')}${beam('M667 339 Q730 331 777 345',5.3,'1s')}${beam('M667 399 Q730 423 760 434',6.1,'2s')}
`);
const operations=()=>base('SYSTEM MONITORING',`
<g><path d="M183 444 L173 181 Q173 153 201 153 L809 153 Q838 153 838 181 L838 444" fill="#092439" stroke="#6fbcce" stroke-width="3"/><rect x="197" y="179" width="610" height="234" rx="15" fill="#0b2940" stroke="#8fc9d8" stroke-opacity=".27"/></g>
${locus(0,`<g>${panel(223,199,366,183)}${tx(246,227,'PRTG / SENSORS',14,1,'start')}<path d="M246 315 Q269 290 299 314 T348 293 T410 310 T471 278 T554 306" class="xp-live-monitor-trace" stroke="#8effee" stroke-width="4" fill="none" stroke-linecap="round"/>${beam('M252 315 Q292 295 329 314 T410 310 T471 278 T545 306',4.6,'0s')}</g>`)}
${locus(1,`${panel(615,199,164,82)}${tx(697,230,'ALERTS',14)}${led(653,253,'0.5s',5)}${led(685,253,'1.5s',4)}${led(717,253,'2.5s',4)}`)}
${locus(2,`${panel(615,298,164,83)}${tx(696,330,'SERVICE HEALTH',11)}<path d="M633 351h126" stroke="#9af5ed" stroke-width="2" opacity=".6"/>${led(756,351,'.5s',5)}`)}
${locus(3,`<path d="M336 448h347 M388 463h249" stroke="#7db8c8" stroke-width="4" stroke-linecap="round"/><rect x="473" y="412" width="65" height="38" fill="#153e55"/>`)}
<path class="xp-live-scanner" d="M246 240h300" stroke="#8efff4" stroke-opacity=".13" stroke-width="4"/>
`);
const workstations=()=>base('ENDPOINT SUPPORT',`
${beam('M223 334 C280 327 312 324 343 324',5.4,'0s')}${beam('M650 335 C695 323 736 312 785 307',4.6,'1s')}
${locus(0,`<g><rect x="311" y="155" width="352" height="245" rx="21" fill="#172f47" stroke="#9ed8e3" stroke-width="3"/><rect x="335" y="176" width="304" height="187" rx="9" fill="#0a334d"/><rect x="351" y="193" width="271" height="33" rx="6" fill="#1c5470" opacity=".77"/>${tx(482,216,'WORKSTATION',15)}<rect x="358" y="245" width="180" height="7" rx="3" fill="#62d2d5" opacity=".67"/><rect x="358" y="267" width="225" height="7" rx="3" fill="#72b7de" opacity=".46"/><rect x="358" y="289" width="156" height="7" rx="3" fill="#62d2d5" opacity=".39"/><circle class="xp-live-cursor" cx="566" cy="320" r="6" fill="#a3ffff" filter="url(#glow-v20)"/><rect x="452" y="401" width="65" height="28" fill="#13374d"/><path d="M395 447h183" stroke="#77a6b7" stroke-width="8" stroke-linecap="round"/></g>`)}
${locus(1,`${panel(761,265,179,131)}${tx(850,299,'PRINTER',15)}<rect x="793" y="324" width="114" height="31" rx="5" fill="#3b6580"/><rect class="xp-live-paper" x="805" y="302" width="89" height="36" rx="3" fill="#d9f5f3" stroke="#85c6ce" stroke-width="2"/>${led(888,347)}`)}
${locus(2,`${panel(69,247,158,108)}${tx(148,284,'M365 / MAIL',14)}<path d="M112 308l35 19 37-19z" fill="none" stroke="#8bf1ed" stroke-width="3"/>`)}
${locus(3,`<g><path d="M323 438h322" stroke="#4c849d" stroke-width="3"/><circle cx="480" cy="438" r="5" class="xp-live-led" fill="#a2fdf3"/></g>`)}
`);
const devices=()=>base('CONNECTED DEVICES',`
${locus(0,`<g>${panel(378,182,246,222)}${tx(500,223,'NVR / VIDEO',17)}<rect x="399" y="248" width="91" height="57" rx="7" fill="#0d3b54" stroke="#70c6db" stroke-opacity=".3"/><rect x="510" y="248" width="91" height="57" rx="7" fill="#0d3b54" stroke="#70c6db" stroke-opacity=".3"/><path class="xp-live-videoline" d="M407 294l25-17 14 12 14-23 19 13M519 295l20-24 18 12 13-20 22 15" stroke="#95f3e9" stroke-width="3" fill="none"/><rect x="420" y="338" width="160" height="29" rx="5" fill="#102e42"/>${Array.from({length:7},(_,i)=>led(432+i*23,352,`${i*.23}s`,2.7)).join('')}</g>`)}
${locus(1,`${panel(77,231,178,143)}${tx(166,264,'HIKVISION / DAHUA',12)}<path d="M122 320h65l20-15-20-15h-65Z" fill="#497187" stroke="#9bd4dd" stroke-width="1.5"/><circle cx="156" cy="305" r="13" fill="#0e3347" stroke="#a1f1ef" stroke-width="2.8"/><circle class="xp-live-camera-lens" cx="156" cy="305" r="4" fill="#a2fef1"/>`)}
${locus(2,`${panel(753,206,170,136)}${tx(838,236,'BIOTIME',15)}<path d="M827 269c-17-2-23 17-8 22m38-22c-12-16-34-7-32 13m35-1c-2 18-26 17-23-4" stroke="#85f3e9" stroke-width="3" fill="none"/><circle cx="838" cy="279" r="12" stroke="#85f3e9" fill="none" class="xp-live-ripple"/>`)}
${locus(3,`${panel(767,374,164,107)}${tx(846,408,'IOT / SENSORS',13)}<path d="M796 449h102" stroke="#6cacc2" stroke-width="2"/><path class="xp-live-sensor" d="M803 438l19-14 18 9 20-22 19 16 12-12" stroke="#8affef" stroke-width="3.5" fill="none"/>`)}
${beam('M250 311 C302 311 331 305 376 306',4.4,'0s')}${beam('M626 294 Q682 259 750 270',5.3,'1s')}${beam('M626 345 C701 355 716 422 760 419',4.7,'2.1s')}
`);
const lab=()=>base('VIRTUAL LABORATORY',`
${beam('M277 325 C341 298 378 273 445 267',4.8,'0s')}${beam('M548 266 C619 268 666 306 733 313',4.6,'1s')}
<g><ellipse cx="499" cy="452" rx="242" ry="37" fill="#051b2c" stroke="#77dce3" stroke-opacity=".16"/><ellipse cx="499" cy="442" rx="194" ry="27" fill="#103a52" stroke="#8ad7df" stroke-opacity=".2"/></g>
${locus(0,`<g class="xp-live-vm-stack"><rect x="330" y="153" width="338" height="71" rx="15" fill="#1c4a65" stroke="#9fdce3" stroke-opacity=".4"/><rect x="354" y="171" width="290" height="30" rx="6" fill="#0c273a"/>${tx(498,193,'VM / WINDOWS SERVER',14)}${led(623,182)}<rect x="350" y="246" width="305" height="70" rx="15" fill="#123c56" stroke="#8cd6e3" stroke-opacity=".32"/><rect x="370" y="265" width="265" height="29" rx="6" fill="#0c273a"/>${tx(502,285,'VIRTUAL NETWORK',14)}<rect x="373" y="341" width="259" height="61" rx="13" fill="#0c3149" stroke="#83cedb" stroke-opacity=".28"/>${tx(502,374,'LAB ENVIRONMENT',14)}${led(610,373,'1s')}${led(594,373,'2s')}</g>`)}
${locus(1,`${panel(65,220,203,104)}${tx(167,260,'ACTIVE DIRECTORY',14)}${tx(167,284,'AD DS / DNS',12,.72)}`)}
${locus(2,`${panel(735,219,211,112)}${tx(840,258,'RADIUS / NPS',14)}${tx(840,283,'AUTHENTICATION',11,.7)}`)}
${locus(3,`${panel(753,351,193,93)}${tx(847,393,'PACKETFENCE',14)}${led(892,408,'1.3s')}`)}
${beam('M564 364 C660 385 690 392 748 395',5.2,'0.9s')}
`);
window.MUJTABA_BUILD_LIVE_SCENES=(lang)=>{currentLang=lang==='en'?'en':'ar';return {network:network(),servers:servers(),operations:operations(),workstations:workstations(),devices:devices(),lab:lab()};};
window.MUJTABA_LIVE_SCENES=window.MUJTABA_BUILD_LIVE_SCENES(currentLang);
})();
