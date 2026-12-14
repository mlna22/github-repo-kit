(()=>{'use strict';
const stage=document.querySelector('.heartsync-shell');
const trigger=stage?.querySelector('.heart-trigger');
const canvas=stage?.querySelector('.heart-canvas');
const hint=stage?.querySelector('.signal-description');
if(!stage||!trigger||!canvas)return;
const ctx=canvas.getContext('2d',{alpha:true});
if(!ctx)return;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const mobile=window.matchMedia('(max-width:680px)');
const TWO=Math.PI*2;
const w=1000,h=650,cx=500,cy=305,heartScale=13.6;
let W=0,H=0,dpr=1,raf=0,visible=true,elapsed=0,last=0;
let pointerX=0,pointerY=0,tiltX=0,tiltY=0,charge=0,chargeStart=-99999,revealed=false;

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const easeOut=x=>1-Math.pow(1-clamp(x,0,1),3);
const stroke=(path,color,width,alpha=1)=>{ctx.beginPath();path(ctx);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.globalAlpha=alpha;ctx.stroke();ctx.globalAlpha=1};
function fit(){
 const r=canvas.getBoundingClientRect();
 if(!r.width||!r.height)return;
 W=r.width;H=r.height;dpr=Math.min(window.devicePixelRatio||1,2);
 canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
 draw();
}
if('ResizeObserver' in window)new ResizeObserver(fit).observe(canvas);else window.addEventListener('resize',fit,{passive:true});
function beginScene(){
 const virtualW=mobile.matches?735:1000,virtualH=mobile.matches?650:650;
 const scale=Math.min(W/virtualW,H/virtualH);
 ctx.setTransform(dpr*scale,0,0,dpr*scale,(canvas.width-virtualW*scale*dpr)/2,(canvas.height-virtualH*scale*dpr)/2);
 if(mobile.matches)ctx.translate(-132.5,0);
}
function heart(t,k=1,depth=0){
 const x=16*Math.sin(t)**3;
 const y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));
 const shift=depth*1.3;
 return {x:cx+heartScale*k*x+tiltX*.34+shift,y:cy+heartScale*k*y+tiltY*.29+depth*.48};
}
function cubic(p0,p1,p2,p3,t){const u=1-t;return {x:u*u*u*p0.x+3*u*u*t*p1.x+3*u*t*t*p2.x+t*t*t*p3.x,y:u*u*u*p0.y+3*u*u*t*p1.y+3*u*t*t*p2.y+t*t*t*p3.y};}
const lRoute=[{x:89,y:352},{x:194,y:351},{x:242,y:319},{x:309,y:268}];
const rRoute=[{x:911,y:352},{x:806,y:351},{x:758,y:319},{x:691,y:268}];
function dot(x,y,r,color,opacity=1,blur=0){ctx.save();ctx.globalAlpha=opacity;ctx.fillStyle=color;ctx.shadowColor=color;ctx.shadowBlur=blur;ctx.beginPath();ctx.arc(x,y,r,0,TWO);ctx.fill();ctx.restore()}
function baseGrid(t){
 ctx.save();
 const grad=ctx.createRadialGradient(500,302,18,500,302,365);
 grad.addColorStop(0,'rgba(226,159,140,.060)');grad.addColorStop(.62,'rgba(226,159,140,.018)');grad.addColorStop(1,'rgba(226,159,140,0)');
 ctx.fillStyle=grad;ctx.beginPath();ctx.ellipse(500,305,410,320,0,0,TWO);ctx.fill();
 ctx.strokeStyle='rgba(229,192,176,.055)';ctx.lineWidth=.7;
 for(let i=-2;i<=2;i++){
  const y=307+i*64;ctx.beginPath();ctx.moveTo(160,y);ctx.lineTo(840,y);ctx.stroke();
 }
 for(let i=-3;i<=3;i++){const x=500+i*94;ctx.beginPath();ctx.moveTo(x,113);ctx.lineTo(x,527);ctx.stroke()}
 // broken engraved arc segments (non-circular hardware interface)
 ctx.strokeStyle='rgba(245,201,174,.15)';ctx.lineWidth=.75;
 [[-2.8,-2.15],[-.93,-.39],[.43,.83],[2.22,2.61]].forEach(([a,b])=>{
  ctx.beginPath();ctx.ellipse(500,316,328,258,-.15,a,b);ctx.stroke();
 });
 // fine quiet corner bracket details
 stroke(c=>{c.moveTo(155,215);c.lineTo(155,173);c.lineTo(201,173);c.moveTo(845,215);c.lineTo(845,173);c.lineTo(799,173);},'rgba(234,188,167,.15)',1);
 ctx.restore();
}
function routeShape(points,offset=0){
 ctx.beginPath();ctx.moveTo(points[0].x,points[0].y+offset);
 ctx.bezierCurveTo(points[1].x,points[1].y+offset,points[2].x,points[2].y+offset,points[3].x,points[3].y+offset);
}
function routes(t,highlight){
 [lRoute,rRoute].forEach((points,idx)=>{
  const hue=idx===0?'rgba(146,220,220,':'rgba(246,179,162,';
  [-7,0,7].forEach((off,i)=>{
   ctx.save();ctx.setLineDash(i===1?[]:[3,12]);ctx.lineDashOffset=-(t*.036)*(idx?-.85:1);
   routeShape(points,off);ctx.strokeStyle=hue+(i===1?'.23)':'.12)');ctx.lineWidth=i===1?1.05:.7;ctx.stroke();ctx.restore();
  });
  // soft dual packet clouds glide from each terminal into the sculpture
  for(let i=0;i<45;i++){
   const phase=(i/45+t*(idx===0?.000095:.000083))%1;
   const p=cubic(...points,phase);
   const dist=Math.sin(Math.PI*phase);
   const lateral=Math.sin(i*6.52+t*.00039)*4.3*dist;
   const alpha=(.2+dist*.72)*(.5+.5*Math.sin(i*6.3+1));
   dot(p.x,p.y+lateral, i%7===0?1.6:.65,idx===0?'#a6ece4':'#ffd5be',alpha, i%12===0?3:0);
  }
  const start=points[0];
  dot(start.x,start.y,9,'#efd1b7',.16,9);
  dot(start.x,start.y,3.2,idx===0?'#a1e7e0':'#ffcfb2',.75,5);
  ctx.save();ctx.strokeStyle='rgba(231,186,167,.25)';ctx.lineWidth=.9;ctx.beginPath();ctx.arc(start.x,start.y,11+(Math.sin(t*.001+iD(idx))*1.7),0,TWO);ctx.stroke();ctx.restore();
 });
}
function iD(idx){return idx*2.4}
function lineOnHeart(t0,t1,k=1,dep=0){
 ctx.beginPath();let steps=70;
 for(let i=0;i<=steps;i++){
  let t=t0+(t1-t0)*i/steps;
  let p=heart(t,k,dep);
  if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
 }
}
function heartSculpture(t,highlight){
 ctx.save();
 const introduction=reduced.matches?1:easeOut((t-140)/2700);
 const squeeze=1+Math.sin(t*.0012)*.005;
 const wave=charge*(1.8-.8*Math.min(1,charge));
 // a woven heart, not a simple bright contour
 for(let layer=-6;layer<=6;layer++){
  const k=squeeze+layer*.0033;
  const depth=layer*1.45;
  const a=clamp(.14-Math.abs(layer)*.014,.025,.16)+highlight*.03;
  let canvasGrad=ctx.createLinearGradient(315,165,680,445);
  canvasGrad.addColorStop(0,'#bcf4e7');
  canvasGrad.addColorStop(.40,'#edbda8');
  canvasGrad.addColorStop(.7,'#ffe2b6');
  canvasGrad.addColorStop(1,'#c78c88');
  ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=canvasGrad;ctx.lineWidth=layer===0?1.5:.77;
  ctx.beginPath();
  const steps=Math.max(16,Math.floor(230*introduction));
  for(let i=0;i<=steps;i++){
   const p=heart((i/steps)*TWO*introduction,k,depth);
   if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
  }
  ctx.stroke();ctx.restore();
 }
 // Holographic fabric: gold and aqua fibers are clipped inside the shape.
 // They form a living circuit textile rather than a plain heart outline.
 ctx.save();
 ctx.beginPath();
 for(let i=0;i<=300;i++){
  const p=heart(i/300*TWO,.986);
  if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
 }
 ctx.closePath();ctx.clip();
 const clothGradient=ctx.createLinearGradient(312,185,695,482);
 clothGradient.addColorStop(0,'rgba(137,220,220,.52)');
 clothGradient.addColorStop(.48,'rgba(243,175,167,.34)');
 clothGradient.addColorStop(1,'rgba(255,227,170,.65)');
 for(let i=-13;i<=14;i++){
  const band=i*15;
  ctx.beginPath();
  ctx.moveTo(245,306+band);
  ctx.bezierCurveTo(372,276+band+Math.sin(i*.6+t*.00035)*9,603,344+band-Math.cos(i*.39+t*.00027)*12,759,300+band);
  ctx.strokeStyle=clothGradient;ctx.lineWidth=i%4===0?1.25:.76;
  ctx.globalAlpha=(i%4===0?.30:.15)*introduction;ctx.stroke();
 }
 for(let i=-14;i<=15;i++){
  const band=i*17;
  ctx.beginPath();ctx.moveTo(280+band,106);
  ctx.bezierCurveTo(460+band*.26,212,435+band*.34,382,700+band*.42,522);
  ctx.strokeStyle=i%2?'#a5e2df':'#e6b8a8';ctx.lineWidth=.65;
  ctx.globalAlpha=(i%5===0?.24:.10)*introduction;ctx.stroke();
 }
 // a pair of traveling ribbons merges into a single heartbeat conductor
 for(let side=0;side<2;side++){
  const fromX=side===0?323:677;
  const hue=side===0?'#90dbd8':'#ffd4b6';
  for(let i=-2;i<=2;i++){
   const y=244+i*5;
   ctx.beginPath();ctx.moveTo(fromX,y);
   ctx.bezierCurveTo(side===0?406:594,246+i*4,side===0?447:553,326+i*4,500,325+i*2);
   ctx.strokeStyle=hue;ctx.globalAlpha=(i===0?.34:.13)*introduction;
   ctx.lineWidth=i===0?1.35:.7;ctx.stroke();
  }
  for(let k=0;k<16;k++){
   const q=(k/16+t*(side===0?.00013:.00011))%1;
   const fromX=side===0?323:677;
   const control1=side===0?406:594;
   const control2=side===0?447:553;
   const point=cubic({x:fromX,y:244},{x:control1,y:246},{x:control2,y:326},{x:500,y:325},q);
   dot(point.x,point.y,k%5===0?1.2:.65,hue,(.18+.55*Math.sin(q*Math.PI))*introduction,k%7===0?3:0);
  }
 }
 ctx.globalAlpha=1;ctx.restore();
 dot(500,325,4.4,'#fff0ca',(.3+.3*Math.sin(t*.0025))*introduction,10);
 // architectural filaments across the heart — thread to thread
 for(let i=0;i<33;i++){
  const ratio=(i+.7)/34;
  const p1=heart(.16+ratio*2.75,.985,-3);
  const p2=heart(TWO-(.16+ratio*2.75),.985,3);
  ctx.beginPath();ctx.moveTo(p1.x,p1.y);
  const warp=Math.sin(i*.59+t*.00035)*16;
  ctx.bezierCurveTo(410,p1.y+warp,590,p2.y-warp,p2.x,p2.y);
  ctx.lineWidth=i%5===0?1.15:.62;
  ctx.strokeStyle=i%5===0?'rgba(239,206,184,.26)':'rgba(218,182,176,.10)';
  ctx.stroke();
 }
 // two subtly different light signatures that merge into a single path
 for(let side=0;side<2;side++){
  ctx.save();
  const start=side===0?0:Math.PI;
  const end=side===0?Math.PI:TWO;
  const visibleUntil=start+(end-start)*introduction;
  const gradient=ctx.createLinearGradient(340,180,660,450);
  if(side===0){gradient.addColorStop(0,'#9cefe8');gradient.addColorStop(.46,'#e8b8ab');gradient.addColorStop(1,'#ffe1b8')}
  else{gradient.addColorStop(0,'#f2b5ad');gradient.addColorStop(.5,'#ffd8ae');gradient.addColorStop(1,'#fff3ce')}
  ctx.shadowColor=side===0?'#7ac5ca':'#eab4a6';ctx.shadowBlur=11+charge*12;
  ctx.lineWidth=1.95+charge*.8;ctx.strokeStyle=gradient;
  lineOnHeart(start,visibleUntil,squeeze,0);ctx.stroke();ctx.restore();
 }
 // suspended gold dust: luminous particles riding the strands
 for(let i=0;i<150;i++){
  let progress=(i*.6180339+t*.000028*(i%3+1))%1;
  const pt=heart(progress*TWO,(i%5===0?.988:1.002),Math.sin(i*2.3)*3);
  const pulse=.5+.5*Math.sin(t*.002+i*4.7);
  dot(pt.x,pt.y,i%17===0?1.85:i%4===0?.9:.47,i%2===0?'#fff1ca':'#adf0e4',.13+.5*pulse, i%22===0?5:0);
 }
 const apex=heart(Math.PI,1);
 dot(apex.x,apex.y,2.8,'#ffe1b7',.7,7);
 // a breathing center, with a subtle embedded network pulse, not a solid icon
 const coreAlpha=(.12+.08*Math.sin(t*.002))*introduction;
 ctx.strokeStyle=`rgba(240,199,171,${coreAlpha})`;ctx.lineWidth=.85;
 ctx.beginPath();ctx.moveTo(477,337);ctx.lineTo(490,337);ctx.lineTo(498,327);ctx.lineTo(505,346);ctx.lineTo(514,335);ctx.lineTo(525,335);ctx.stroke();
 ctx.restore();
}
function pulses(t){
 if(chargeStart<0)return;
 const age=t-chargeStart;
 if(age>1800)return;
 const f=clamp(age/1800,0,1);
 ctx.save();
 const alpha=Math.pow(1-f,1.6)*.55;
 for(let layer=0;layer<2;layer++){
  const s=1+(f+layer*.16)*.23;
  const grad=ctx.createLinearGradient(332,165,670,445);grad.addColorStop(0,'rgba(160,240,221,1)');grad.addColorStop(1,'rgba(255,206,166,1)');
  ctx.strokeStyle=grad;ctx.globalAlpha=alpha*(layer===0?1:.37);ctx.lineWidth=1.5;
  lineOnHeart(0,TWO,s,0);ctx.stroke();
 }
 ctx.restore();
 for(let i=0;i<44;i++){
  const phase=i/44;
  const n=Math.sin(i*5.16)*.5+.5;
  const spread=easeOut(f)*(35+n*72);
  const p=heart(phase*TWO);
  const dx=(p.x-cx)/195,dy=(p.y-cy)/180;
  dot(p.x+dx*spread,p.y+dy*spread,.65+n*.9,i%2?'#ffeac6':'#a7e7e5',alpha*(.4+n*.7),n>.84?5:0);
 }
}
function draw(){
 if(!W||!H)return;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
 beginScene();
 const t=elapsed;
 tiltX+=(pointerX-tiltX)*.08;tiltY+=(pointerY-tiltY)*.08;
 if(reduced.matches){tiltX=0;tiltY=0;}
 const chargeEased=clamp(1-(t-chargeStart)/1050,0,1);
 charge=chargeEased*chargeEased;
 baseGrid(t);
 routes(t,charge);
 heartSculpture(t,charge);
 pulses(t);
}
function tick(now){
 raf=0;
 if(!visible||document.hidden)return;
 const dt=last?Math.min(40,now-last):16;
 last=now;
 if(!reduced.matches)elapsed+=dt;
 draw();
 if(!reduced.matches)start();
}
function start(){if(!raf&&visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(tick)}
if('IntersectionObserver'in window){
 new IntersectionObserver(([entry])=>{visible=!!entry?.isIntersecting;if(visible){last=0;draw();start()}else if(raf){cancelAnimationFrame(raf);raf=0;}},{threshold:.03}).observe(stage);
}
document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden){draw();start()}});
reduced.addEventListener?.('change',()=>{last=0;elapsed=0;draw();start()});
trigger.addEventListener('pointermove',e=>{
 if(reduced.matches)return;
 const box=trigger.getBoundingClientRect();
 pointerX=clamp((e.clientX-box.left)/box.width-.5,-.5,.5)*26;
 pointerY=clamp((e.clientY-box.top)/box.height-.5,-.5,.5)*20;
});
trigger.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0});
function reveal(){
 revealed=true;
 stage.classList.add('is-revealed');
 const message=stage.querySelector('.message-reveal');
 const note=stage.querySelector('.heartsync-note');
 message?.setAttribute('aria-hidden','false');
 note?.setAttribute('aria-hidden','false');
 // Repeated touches replay the gentle note glow as well as the heart pulse.
 stage.classList.remove('note-echo');
 void stage.offsetWidth;
 stage.classList.add('note-echo');
 trigger.setAttribute('aria-label',document.documentElement.lang==='ar'?'أعيدي نبضة القلب':'Replay our heart beat');
 chargeStart=elapsed;
 // Ensure reveal is visible even with reduced motion enabled.
 draw();start();
}
trigger.addEventListener('click',reveal);
fit();draw();stage.classList.add('canvas-ready');start();
})();
