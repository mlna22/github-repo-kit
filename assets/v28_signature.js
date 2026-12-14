/* The Engineer's Signature — self-contained finale, no external libraries. */
(()=>{'use strict';
  const section=document.querySelector('.sig-contact-section');
  if(!section)return;
  const panel=section.querySelector('.sig-panel');
  const canvas=section.querySelector('#sig-particles');
  const trigger=section.querySelector('#sig-name-trigger');
  const nameEl=section.querySelector('.sig-name');
  if(!panel||!canvas||!trigger||!nameEl)return;
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return;
  const strings={
    ar:{
      eyebrow:'THE HUMAN BEHIND THE SYSTEMS', label:'النهاية التي تبدأ منها محادثة',head:'خلف كل نظام، شخص.',
      intro:'أنا مجتبى ليث. إذا لفتتك فكرة، أو حبيت نتناقش بموضوع تقني، يسعدني التواصل.',
      name:'مجتبى ليث',role:'IT Specialist  |  Computer Engineer',quote:'التقنية تربط الأنظمة. والأفكار تربط الناس.',
      whatsapp:'راسلني على واتساب',linkedin:'تواصل معي على LinkedIn',hint:'حرّك المؤشر أو المس التوقيع',
      status:'SIGNAL · CONNECTED',foot:'من البصرة، إلى أي فكرة تستحق النقاش.',
      waAria:'فتح محادثة واتساب مع مجتبى ليث',liAria:'فتح صفحة مجتبى ليث على LinkedIn',
      buttonAria:'تفاعل مع التوقيع الهندسي لمجتبى ليث',panelAria:'المشهد التفاعلي للتوقيع الهندسي'
    },
    en:{
      eyebrow:'THE HUMAN BEHIND THE SYSTEMS',label:'Where a conversation begins',head:'Behind every system, a person.',
      intro:'I’m Mujtaba Laith. If an idea caught your attention, or you’d like to discuss something technical, let’s connect.',
      name:'Mujtaba Laith',role:'IT Specialist  |  Computer Engineer',quote:'Technology connects systems. Ideas connect people.',
      whatsapp:'Message me on WhatsApp',linkedin:'Connect on LinkedIn',hint:'Move your pointer or touch the signature',
      status:'SIGNAL · CONNECTED',foot:'From Basra, open to a good conversation.',
      waAria:'Open WhatsApp chat with Mujtaba Laith',liAria:'Open Mujtaba Laith’s LinkedIn profile',
      buttonAria:'Interact with Mujtaba Laith’s engineering signature',panelAria:'Interactive engineering signature scene'
    }
  };
  const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)');
  let w=1,h=1,dpr=1,visible=false,raf=0,seed=27,frame=0;
  let last=0;
  const pointer={x:0,y:0,px:0,py:0,in:false};
  const ripples=[];
  let glyphs=[];
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const dots=Array.from({length:105},(_,i)=>({side:i%2===0?1:-1,phase:rand(),band:rand(),spread:rand(),size:.6+rand()*1.25,speed:.000038+rand()*.000040,offset:rand()*6.28}));
  const filaments=Array.from({length:29},(_,i)=>({side:i%2===0?1:-1,k:i/28,phase:rand()*6.28}));
  const bezier=(a,b,c,t)=>((1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c);
  const rgba=(r,g,b,a)=>`rgba(${r},${g},${b},${Math.max(0,Math.min(1,a))})`;
  function glyphSample(){
    const rc=nameEl.getBoundingClientRect(),pr=panel.getBoundingClientRect();
    if(!rc.width||!rc.height)return;
    const style=getComputedStyle(nameEl);
    const off=document.createElement('canvas');
    off.width=Math.ceil(rc.width+36);off.height=Math.ceil(rc.height+24);
    const x=off.getContext('2d',{willReadFrequently:true});
    x.clearRect(0,0,off.width,off.height);
    x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';
    x.direction=document.documentElement.dir==='ltr'?'ltr':'rtl';
    x.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    x.fillText(nameEl.textContent.trim(),off.width/2,off.height*.5);
    let data;
    try{data=x.getImageData(0,0,off.width,off.height).data;}catch(e){return;}
    const all=[];
    for(let y=4;y<off.height-4;y+=8){for(let xx=4;xx<off.width-4;xx+=8){
      if(data[(y*off.width+xx)*4+3]>145 && rand()>.27)all.push({x:rc.left-pr.left+xx-18,y:rc.top-pr.top+y-12,p:rand()*6.28});
    }}
    glyphs=all.length>260?all.filter((_,i)=>i%2===0):all;
  }
  function resize(){
    const r=panel.getBoundingClientRect();
    w=Math.max(1,r.width);h=Math.max(1,r.height);
    dpr=Math.min(1.8,window.devicePixelRatio||1);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.style.width=`${w}px`;canvas.style.height=`${h}px`;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    glyphSample();if(prefersReduced.matches)draw(performance.now());
  }
  function route(side,band,t,clock){
    const centerY=h*.31;
    const yShift=(band-.5)*Math.min(h*.3,175);
    const wiggle=Math.sin(clock*.00027+band*6.8)*4;
    const x0=side>0?-w*.06:w*1.06;
    const xb=w*.5 + side*(-w*.18);
    const xe=w*.5 + side*(-w*.035);
    const y0=centerY+yShift+wiggle;
    const yb=centerY+yShift*.52-20;
    const ye=centerY+yShift*.12;
    return {x:bezier(x0,xb,xe,t),y:bezier(y0,yb,ye,t)};
  }
  function draw(ts){
    ctx.clearRect(0,0,w,h);
    // Softly woven filaments sweep from the edges toward the center signature.
    for(const f of filaments){
      const drift=Math.sin(ts*.00038+f.phase)*5;
      const a=route(f.side,f.k,0,ts),b=route(f.side,f.k,.53,ts),c=route(f.side,f.k,1,ts);
      ctx.beginPath();ctx.moveTo(a.x,a.y+drift);ctx.quadraticCurveTo(b.x,b.y+drift,c.x,c.y);
      const grad=ctx.createLinearGradient(a.x,a.y,c.x,c.y);
      grad.addColorStop(0,rgba(57,182,197,0));grad.addColorStop(.5,rgba(96,211,219,.055));grad.addColorStop(1,rgba(136,242,228,.11));
      ctx.lineWidth=.75;ctx.strokeStyle=grad;ctx.stroke();
    }
    // Sand-like light particles flow continually along the filaments.
    for(const dot of dots){
      const t=(dot.phase+ts*dot.speed)%1;
      const pt=route(dot.side,dot.band,t,ts);
      const influence=pointer.in?Math.max(0,1-Math.hypot(pt.x-pointer.x,pt.y-pointer.y)/180):0;
      const px=pt.x+(pointer.x-pt.x)*influence*.07;
      const py=pt.y+(pointer.y-pt.y)*influence*.07;
      const alpha=(.13+.62*Math.sin(Math.PI*t))*(.7+influence*.5);
      ctx.beginPath();ctx.arc(px,py,dot.size*(1+influence*.28),0,Math.PI*2);
      ctx.fillStyle=rgba(110,238,228,alpha);ctx.fill();
      if(iStableDot(dot)){ctx.beginPath();ctx.arc(px,py,dot.size*2.4,0,Math.PI*2);ctx.fillStyle=rgba(91,224,222,alpha*.08);ctx.fill();}
    }
    // Micro-particles outline the actual text, not a separate image.
    const shimmer=Math.sin(ts*.00075);
    for(let i=0;i<glyphs.length;i++){
      const g=glyphs[i];
      const bounce=Math.sin(ts*.0012+g.p)*1.3;
      const alpha=.085+Math.max(0,.095*shimmer)+.055*Math.sin(g.p+ts*.001);
      ctx.beginPath();ctx.arc(g.x+bounce,g.y+Math.cos(ts*.0009+g.p)*.8,.6,0,6.283);
      ctx.fillStyle=rgba(123,237,230,alpha);ctx.fill();
    }
    for(let i=ripples.length-1;i>=0;i--){
      const r=ripples[i],life=(ts-r.born)/1100;
      if(life>=1){ripples.splice(i,1);continue;}
      const radius=24+life*Math.min(w*.3,230),opacity=Math.pow(1-life,2)*.6;
      ctx.beginPath();ctx.arc(r.x,r.y,radius,0,6.283);
      ctx.lineWidth=1.5;ctx.strokeStyle=rgba(105,246,226,opacity);ctx.stroke();
      ctx.beginPath();ctx.arc(r.x,r.y,radius*.63,0,6.283);
      ctx.lineWidth=.8;ctx.strokeStyle=rgba(99,187,237,opacity*.35);ctx.stroke();
    }
  }
  const iStableDot=d=>d.size>1.3;
  function tick(ts){raf=0;if(!visible||prefersReduced.matches)return;
    if(ts-last>24){last=ts;draw(ts);}raf=requestAnimationFrame(tick);
  }
  function start(){if(visible&&!prefersReduced.matches&&!raf)raf=requestAnimationFrame(tick);}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
  function burst(){
    const pr=panel.getBoundingClientRect(),nr=nameEl.getBoundingClientRect();
    ripples.push({x:nr.left-pr.left+nr.width/2,y:nr.top-pr.top+nr.height/2,born:performance.now()});
    panel.classList.remove('sig-burst');void panel.offsetWidth;panel.classList.add('sig-burst');
    if(prefersReduced.matches){draw(performance.now());panel.classList.remove('sig-burst');}
    else setTimeout(()=>panel.classList.remove('sig-burst'),700);
  }
  let activeLang='';
  function applyLanguage(){
    const lang=document.documentElement.lang==='en'?'en':'ar';
    if(lang===activeLang)return;
    activeLang=lang;const s=strings[lang];
    section.querySelectorAll('[data-signature-key]').forEach(n=>{const v=s[n.dataset.signatureKey];if(v)n.textContent=v;});
    section.querySelectorAll('[data-signature-outline]').forEach(n=>n.textContent=s.name);
    section.querySelector('.sig-link-primary')?.setAttribute('aria-label',s.waAria);
    section.querySelector('.sig-link-secondary')?.setAttribute('aria-label',s.liAria);
    panel.setAttribute('aria-label',s.panelAria);
    trigger.setAttribute('aria-label',s.buttonAria);
    requestAnimationFrame(resize);
  }
  function move(e){
    if(e.pointerType==='touch')return;
    const r=panel.getBoundingClientRect();
    pointer.in=true;pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;
    const tr=trigger.getBoundingClientRect();
    const px=(e.clientX-tr.left)/Math.max(1,tr.width)-.5;
    const py=(e.clientY-tr.top)/Math.max(1,tr.height)-.5;
    trigger.style.setProperty('--sig-tilt-x',`${Math.max(-4,Math.min(4,-py*4))}deg`);
    trigger.style.setProperty('--sig-tilt-y',`${Math.max(-4,Math.min(4,px*6))}deg`);
  }
  panel.addEventListener('pointermove',move,{passive:true});
  panel.addEventListener('pointerleave',()=>{pointer.in=false;trigger.style.setProperty('--sig-tilt-x','0deg');trigger.style.setProperty('--sig-tilt-y','0deg');});
  trigger.addEventListener('click',burst);
  window.addEventListener('mujtaba:lang-changed',()=>{activeLang='';applyLanguage();});
  const obs=new MutationObserver(()=>{if(document.documentElement.lang!==activeLang)applyLanguage();});
  obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
  const ro=new ResizeObserver(resize);ro.observe(panel);ro.observe(nameEl);
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){start();}else stop();},{threshold:.025});
  io.observe(section);
  prefersReduced.addEventListener?.('change',()=>{if(prefersReduced.matches){stop();draw(performance.now());}else start();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();});
  applyLanguage();resize();
})();
