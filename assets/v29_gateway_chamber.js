/* Gateway Chamber · continuous soft signal pulses. Illustrative only. */
(()=>{
'use strict';
const root=document.querySelector('#gateway-chamber');if(!root)return;
const stage=document.querySelector('#gc-stage');
const canvas=document.querySelector('#gc-dust');const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
const device=document.querySelector('#gc-fortigate');
const explodeBtn=document.querySelector('#gc-explode');
const message=document.querySelector('#gc-message');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const narrow=window.matchMedia('(max-width: 720px)');
const names={
 ar:{kicker:'IT Specialist | Computer Engineer',name:'مجتبى ليث',role:'أخصائي تقنية المعلومات والبنية التحتية',copy:'أعمل على ربط الشبكات والخوادم والخدمات، وأبحث عن السبب قبل التغيير. خلف كل اتصال منظومة تستحق أن تُفهم.',cta1:'استكشف خبرتي',cta2:'حالات من العمل',chlabel:'GATEWAY CHAMBER / SIGNAL SPINE',chheadline:'من مزوّد الإنترنت إلى قلب الشبكة.',isp:'مصادر الاتصال',lan:'الشبكة الداخلية',gw:'بوابة الشبكة',core:'التوزيع الأساسي',flow:'تدفق بيانات توضيحي مستمر',open:'كشف طبقات الجهاز',close:'إعادة التجميع',default:'اختر جهازاً أو منفذاً لتضيء رحلته داخل الشبكة.',wan1:'اتصال مزوّد الإنترنت الأول يصل إلى WAN 1.',wan2:'اتصال مزوّد الإنترنت الثاني يصل إلى WAN 2.',gateway:'تمر البيانات عبر بوابة FortiGate وفق السياسات ومسارات التوجيه.',coremsg:'يستقبل السويتش الأساسي الاتصال ويوزّعه للشبكة الداخلية.',lanmsg:'تصل الحركة إلى أجهزة الشبكة الداخلية وخدماتها.',part:'ينفصل الغلاف وطبقة المعالجة عن الواجهة الأمامية بصرياً.',uplink:'يربط Uplink البوابة بالسويتش الأساسي.'},
 en:{kicker:'IT Specialist | Computer Engineer',name:'Mujtaba Laith',role:'IT Infrastructure & Support Specialist',copy:'I connect networks, servers and services, and look for the cause before changing settings. Every connection belongs to a system worth understanding.',cta1:'Explore my expertise',cta2:'Work cases',chlabel:'GATEWAY CHAMBER / SIGNAL SPINE',chheadline:'From the internet edge to the network core.',isp:'Internet sources',lan:'Internal network',gw:'Network gateway',core:'Core distribution',flow:'Continuous illustrative data flow',open:'Reveal device layers',close:'Reassemble',default:'Select a device or port to highlight its journey through the network.',wan1:'The first internet link reaches the WAN 1 port.',wan2:'The second internet link reaches the WAN 2 port.',gateway:'Traffic passes through FortiGate based on routing and firewall policy.',coremsg:'The core switch receives and distributes connectivity to the internal network.',lanmsg:'Traffic reaches the internal network and its services.',part:'The enclosure and processing layer separate from the front panel in a conceptual view.',uplink:'The uplink connects the gateway to the core switch.'}
};
const lang=()=>document.documentElement.lang==='en'?'en':'ar';
let expanded=false,pinned=false,focus='',active=true,layout=[],dpr=1,frame=0;
let rebuildUntil=0;
const routes=[
 {id:'wan1',from:'gc-port-isp1',to:'gc-port-wan1',color:[74,211,197],phase:.1,speed:56},
 {id:'wan2',from:'gc-port-isp2',to:'gc-port-wan2',color:[115,199,224],phase:.32,speed:52},
 {id:'uplink',from:'gc-port-fw-out',to:'gc-port-core-in',color:[99,220,225],phase:.24,speed:72},
 {id:'lan',from:'gc-port-core-out',to:'gc-port-lan',color:[114,209,232],phase:.48,speed:64}
];
function copy(){const t=names[lang()];document.querySelectorAll('.gc-hero [data-gc]').forEach(e=>{const id=e.dataset.gc;if(id==='open')e.textContent=expanded?t.close:t.open;else if(id in t)e.textContent=t[id];});if(!focus)message.textContent=t.default;}
function inform(key){focus=key||'';const t=names[lang()];message.textContent=t[focus]||t.default;root.classList.toggle('is-focus',!!focus);root.querySelectorAll('[data-focus]').forEach(e=>{let on=e.dataset.focus===focus;if(focus==='gateway'&&e.id==='gc-fortigate')on=true;e.classList.toggle('is-highlighted',on);});}
function expose(open,lock){rebuildUntil=performance.now()+750;expanded=!!open;if(lock!==undefined)pinned=lock;device.classList.toggle('is-exploded',expanded);device.setAttribute('aria-pressed',String(expanded));explodeBtn.setAttribute('aria-pressed',String(expanded));explodeBtn.querySelector('[data-gc="open"]').textContent=names[lang()][expanded?'close':'open'];if(expanded)inform('part');else if(focus==='part')inform('');requestRebuild();}
const fine=()=>window.matchMedia('(hover:hover) and (pointer:fine)').matches;
device.addEventListener('pointerenter',e=>{if(fine()&&!pinned)expose(true);});
device.addEventListener('pointerleave',()=>{if(!pinned)expose(false);device.style.setProperty('--gc-tilt','0deg');});
device.addEventListener('pointermove',e=>{if(!fine()||reduced.matches)return;const r=device.getBoundingClientRect();device.style.setProperty('--gc-tilt',(((e.clientX-r.left)/r.width-.5)*2.1).toFixed(2)+'deg');requestRebuild();});
device.addEventListener('click',e=>{if(e.target.closest('button'))return;if(!fine())expose(!expanded,true);else expose(true,true);});
device.addEventListener('keydown',e=>{if(e.target!==device)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();expose(!expanded,true);}else if(e.key==='Escape'){expose(false,false);inform('');}});
explodeBtn.addEventListener('click',()=>expose(!expanded,!expanded));
root.querySelectorAll('[data-focus]').forEach(el=>{
 if(el===device)return;
 el.addEventListener('pointerenter',()=>inform(el.dataset.focus));
 el.addEventListener('focus',()=>inform(el.dataset.focus));
 el.addEventListener('pointerleave',()=>{if(!pinned)inform('');});
 el.addEventListener('click',e=>{if(el.matches('button'))e.stopPropagation();inform(el.dataset.focus);});
});
const node= id=>document.getElementById(id);
function pos(id){const el=node(id);if(!el)return{x:0,y:0};const a=el.getBoundingClientRect(),b=stage.getBoundingClientRect();return{x:a.left+a.width/2-b.left,y:a.top+a.height/2-b.top};}
function dist(a,b){return Math.hypot(b.x-a.x,b.y-a.y);}
function lerp(a,b,t){return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};}
function makeSmooth(points){
 const pts=[points[0]];const pushLine=(start,end,n)=>{for(let j=1;j<=n;j++)pts.push(lerp(start,end,j/n));};let last=points[0];
 for(let i=1;i<points.length-1;i++){
  const prev=points[i-1],cur=points[i],next=points[i+1];const d1=dist(prev,cur),d2=dist(cur,next);
  const bend=Math.min(15,d1*.34,d2*.34);const a=lerp(cur,prev,bend/Math.max(.01,d1)),b=lerp(cur,next,bend/Math.max(.01,d2));
  pushLine(last,a,Math.max(2,Math.round(dist(last,a)/8)));
  for(let j=1;j<=8;j++){const t=j/8,one=lerp(a,cur,t),two=lerp(cur,b,t);pts.push(lerp(one,two,t));}
  last=b;
 }
 pushLine(last,points[points.length-1],Math.max(2,Math.round(dist(last,points[points.length-1])/7)));
 const cumulative=[0];for(let i=1;i<pts.length;i++)cumulative.push(cumulative[i-1]+dist(pts[i-1],pts[i]));
 return{points:pts,cumulative,length:cumulative[cumulative.length-1]||1};
}
function positionAt(route,d){const {points,cumulative,length}=route;d=Math.max(0,Math.min(d,length));let low=0,high=cumulative.length-1;while(low+1<high){const mid=(low+high)>>1;if(cumulative[mid]<d)low=mid;else high=mid;}const p=points[low],q=points[high],segment=cumulative[high]-cumulative[low]||1;const f=(d-cumulative[low])/segment;const point=lerp(p,q,f);const dx=q.x-p.x,dy=q.y-p.y,n=Math.hypot(dx,dy)||1;return{x:point.x,y:point.y,nx:-dy/n,ny:dx/n};}
function routePoints(id,a,b){
 const mobile=narrow.matches;
 if(mobile){
  if(id==='wan1'||id==='wan2'){
   const lane=id==='wan1'?20:36;
   return[a,{x:a.x,y:a.y+lane},{x:b.x,y:a.y+lane},{x:b.x,y:b.y}];
  }
  if(id==='uplink'){const midY=(a.y+b.y)*.5;return[a,{x:a.x,y:midY},{x:b.x,y:midY},{x:b.x,y:b.y}];}
  return[a,{x:(a.x+b.x)/2,y:a.y},{x:(a.x+b.x)/2,y:b.y},b];
 }
 if(id==='wan1'||id==='wan2'){
  const above=id==='wan1';
  const y=b.y+(above?-38:52);
  const margin=above?25:43;
  return[a,{x:a.x+margin,y:a.y},{x:a.x+margin,y:y},{x:b.x,y:y},b];
 }
 if(id==='uplink'){const y=Math.max(a.y,b.y)+45;return[a,{x:a.x+12,y:a.y},{x:a.x+12,y:y},{x:b.x-12,y:y},{x:b.x-12,y:b.y},b];}
 return[a,{x:a.x+18,y:a.y},{x:b.x-13,y:a.y},{x:b.x-13,y:b.y},b];
}
function requestRebuild(){window.cancelAnimationFrame(frame);frame=window.requestAnimationFrame(resize);}
function resize(){const rect=stage.getBoundingClientRect();if(rect.width<10)return;dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr));canvas.style.width=rect.width+'px';canvas.style.height=rect.height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);layout=routes.map(item=>({...item,...makeSmooth(routePoints(item.id,pos(item.from),pos(item.to)))}));draw(performance.now(),true);}
function visibleRoute(id){if(!focus||focus==='part'||focus==='gateway')return 1;if(focus==='coremsg')return id==='uplink'||id==='lan'?1:.2;if(focus==='lanmsg')return id==='lan'?1:.16;return focus===id?1:.18;}
function draw(time,staticOnly=false){
 const w=canvas.width/dpr,h=canvas.height/dpr;ctx.clearRect(0,0,w,h);
 if(time<rebuildUntil)layout=routes.map(item=>({...item,...makeSmooth(routePoints(item.id,pos(item.from),pos(item.to)))}));
 for(const route of layout){
  const brightness=visibleRoute(route.id),[r,g,b]=route.color;
  ctx.lineCap='round';ctx.lineJoin='round';
  const trace=(width,alpha)=>{ctx.beginPath();route.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.lineWidth=width;ctx.strokeStyle=`rgba(${r},${g},${b},${alpha*brightness})`;ctx.stroke();};
  trace(7,.025);trace(3,.075);trace(1,.3);
  // Two soft ribbons travel forward; the quieter return lane travels back.
  // Each ribbon follows the actual path, including rounded corners.
  for(const side of [1,-1]){
   const count=side===1?2:1;
   for(let i=0;i<count;i++){
    const progress=staticOnly||reduced.matches?(i+.5)/count:((time/1000)*route.speed*.65/route.length+i/count+route.phase)%1;
    const head=(side===1?progress:1-progress)*route.length;
    const tail=Math.min(52,route.length*.3);
    for(let j=0;j<24;j++){
     const d=head-side*tail*(1-j/24),next=d+side*tail/24;
     if(d<0||d>route.length||next<0||next>route.length)continue;
     const p=positionAt(route,d),q=positionAt(route,next),offset=side===1?-.8:.8;
     const fade=Math.sin(Math.PI*Math.max(0,Math.min(1,head/route.length)))**.3;
     const alpha=(j/24)**1.5*fade*brightness*(side===1?.95:.38);
     ctx.beginPath();ctx.moveTo(p.x+p.nx*offset,p.y+p.ny*offset);ctx.lineTo(q.x+q.nx*offset,q.y+q.ny*offset);
     ctx.strokeStyle=`rgba(${r},${g},${b},${alpha})`;ctx.lineWidth=side===1?2.2:1.2;
     ctx.shadowColor=`rgba(${r},${g},${b},${alpha*.6})`;ctx.shadowBlur=6;ctx.stroke();
    }
   }
  }
  ctx.shadowBlur=0;
 }
}
function animate(ms){if(active&&!document.hidden&&!reduced.matches){draw(ms);}window.requestAnimationFrame(animate);}
new ResizeObserver(requestRebuild).observe(stage);
new ResizeObserver(requestRebuild).observe(device);
window.addEventListener('resize',requestRebuild,{passive:true});
window.addEventListener('load',requestRebuild,{once:true});
new IntersectionObserver(entries=>{active=entries[0]?.isIntersecting??true;if(active)requestRebuild();},{threshold:0}).observe(stage);
const observer=new MutationObserver(()=>{copy();requestRebuild();});observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
reduced.addEventListener?.('change',()=>requestRebuild());
copy();resize();requestAnimationFrame(animate);
})();
