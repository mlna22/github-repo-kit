/* V11 Human Signal: compact narrative interaction, respectful of motion preferences. */
(()=>{'use strict';
const root=document.querySelector('#about.hs-about');if(!root)return;
const nodes=[...root.querySelectorAll('[data-hs-step]')];
const panels=[...root.querySelectorAll('[data-hs-story]')];
const prev=root.querySelector('#hs-prev'),next=root.querySelector('#hs-next');
const track=root.querySelector('#hs-track-line');
const motes=[root.querySelector('.hs-glow-pulse-a'),root.querySelector('.hs-glow-pulse-b')];
const motionQuery=window.matchMedia('(prefers-reduced-motion: reduce)');
let activeStep=0,frameId=null,visible=false,origin=performance.now();
const language=()=>document.documentElement.lang==='en'?'en':'ar';
const translated=(key)=>window.PORTFOLIO_DATA?.ui?.[key]?.[language()]||key;
function selectStep(i,focus=false){
  const n=nodes.length;activeStep=((i%n)+n)%n;
  nodes.forEach((node,index)=>{const on=index===activeStep;node.classList.toggle('is-current',on);node.setAttribute('aria-pressed',String(on));});
  panels.forEach((panel,index)=>{const on=index===activeStep;panel.hidden=!on;panel.classList.toggle('is-current',on);});
  if(focus)nodes[activeStep].focus({preventScroll:true});
}
nodes.forEach((node,i)=>{
  node.addEventListener('click',()=>selectStep(i));
  // Only mouse hover previews a stop; touch selection is always explicit.
  node.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')selectStep(i);});
  node.addEventListener('keydown',e=>{
    const nextKey=language()==='ar'?'ArrowLeft':'ArrowRight',prevKey=language()==='ar'?'ArrowRight':'ArrowLeft';
    if(e.key===nextKey||e.key===prevKey){e.preventDefault();selectStep(i+(e.key===nextKey?1:-1),true);}
    if(e.key==='Home'){e.preventDefault();selectStep(0,true);}
    if(e.key==='End'){e.preventDefault();selectStep(nodes.length-1,true);}
  });
});
prev.addEventListener('click',()=>selectStep(activeStep-1));next.addEventListener('click',()=>selectStep(activeStep+1));
function syncLabels(){
 nodes.forEach((node,i)=>node.setAttribute('aria-label',`${translated('hs.station'+(i+1))} — ${translated('hs.micro'+(i+1))}`));
 prev.setAttribute('aria-label',translated('hs.prev'));next.setAttribute('aria-label',translated('hs.next'));
 prev.setAttribute('title',translated('hs.prev'));next.setAttribute('title',translated('hs.next'));
 root.querySelector('.hs-experience').setAttribute('aria-label',translated('hs.label'));
 prev.querySelector('span').textContent=language()==='ar'?'›':'‹';next.querySelector('span').textContent=language()==='ar'?'‹':'›';
}
new MutationObserver(syncLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function stop(){if(frameId!==null){cancelAnimationFrame(frameId);frameId=null;}motes.forEach(m=>m.style.opacity='0');}
function runningAllowed(){return visible&&!document.hidden&&!motionQuery.matches;}
function draw(time){
 frameId=null;if(!runningAllowed()){stop();return;}
 const length=track.getTotalLength(),rtl=document.documentElement.dir==='rtl';
 motes.forEach((m,i)=>{
  // Two evenly-spaced luminous signals travel along the same SVG fiber.
  const progress=((time-origin)/(i===0?9300:9300)+(i*.55))%1;
  const pt=track.getPointAtLength(progress*length);
  const x=rtl?1000-pt.x:pt.x;
  m.style.left=`${x/10}%`;m.style.top=`${pt.y/310*100}%`;
  m.style.opacity=i===0?'.95':'.5';
 });
 frameId=requestAnimationFrame(draw);
}
function syncMotion(){if(runningAllowed()&&frameId===null){origin=performance.now();frameId=requestAnimationFrame(draw);}else if(!runningAllowed())stop();}
if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;syncMotion();},{rootMargin:'90px 0px',threshold:0});obs.observe(root);}else{visible=true;syncMotion();}
if(motionQuery.addEventListener)motionQuery.addEventListener('change',syncMotion);else if(motionQuery.addListener)motionQuery.addListener(syncMotion);
document.addEventListener('visibilitychange',syncMotion);
selectStep(0);syncLabels();
})();
