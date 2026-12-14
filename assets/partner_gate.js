(()=>{'use strict';
const gate=document.getElementById('partner-date-gate');if(!gate)return;
const form=gate.querySelector('.chrono-form');
const fields=[...gate.querySelectorAll('.chrono-field input')];
const feedback=gate.querySelector('.chrono-feedback');
const button=gate.querySelector('.chrono-button');
const scriptUrl=gate.dataset.storyScript;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let busy=false,finishTimer=null;
const normalize=s=>String(s).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/\D/g,'');
function loadStory(){
 if(!scriptUrl||document.querySelector('script[data-loaded-story]'))return;
 const script=document.createElement('script');script.src=scriptUrl;script.defer=true;script.dataset.loadedStory='true';document.body.appendChild(script);
}
function unlock(skipAnimation){
 document.documentElement.classList.remove('partner-locked');
 if(skipAnimation){gate.hidden=true;loadStory();return}
 gate.classList.add('is-exiting');
 finishTimer=setTimeout(()=>{gate.hidden=true;loadStory();},reduced.matches?50:680);
}
function isUnlocked(){try{return sessionStorage.getItem('partnerDateUnlocked')==='yes'}catch{return false}}
function setUnlocked(){try{sessionStorage.setItem('partnerDateUnlocked','yes')}catch{}}
function syncInput(input){
 const clean=normalize(input.value).slice(0,Number(input.maxLength));
 if(input.value!==clean)input.value=clean;
 input.parentElement.classList.toggle('is-filled',clean.length>0);
 feedback.textContent='';feedback.className='chrono-feedback';
 gate.classList.remove('is-invalid');
}
fields.forEach((input,index)=>{
 input.addEventListener('input',()=>{
  syncInput(input);
  if(input.value.length===Number(input.maxLength)&&index<fields.length-1)fields[index+1].focus();
 });
 input.addEventListener('keydown',event=>{
  if(event.key==='Backspace'&&!input.value&&index>0)fields[index-1].focus();
  if(event.key==='ArrowLeft'&&index>0){event.preventDefault();fields[index-1].focus()}
  if(event.key==='ArrowRight'&&index<fields.length-1){event.preventDefault();fields[index+1].focus()}
 });
 input.addEventListener('paste',event=>{
  const raw=event.clipboardData?.getData('text')||'';
  const parts=raw.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).match(/^(\d{1,2})[.\-/\s](\d{1,2})[.\-/\s](\d{4})$/);
  if(parts){event.preventDefault();fields.forEach((field,i)=>{field.value=parts[i+1];syncInput(field)});fields[2].focus()}
 });
});
const english=gate.getAttribute('lang')==='en';
form.addEventListener('submit',event=>{
 event.preventDefault();if(busy)return;
 const [d,m,y]=fields.map(field=>Number(normalize(field.value)));
 const complete=fields.every(field=>normalize(field.value).length===Number(field.maxLength));
 if(complete&&d===19&&m===10&&y===2025){
  busy=true;button.disabled=true;fields.forEach(field=>field.disabled=true);
  gate.classList.remove('is-invalid');gate.classList.add('is-success');
  feedback.className='chrono-feedback success';
  feedback.textContent=english?'The paths have found their moment.':'وجد المساران لحظتهما.';
  button.querySelector('span').textContent=english?'The moment is yours':'اكتملت اللحظة';
  setUnlocked();
  finishTimer=setTimeout(()=>unlock(false),reduced.matches?200:2000);
 }else{
  gate.classList.remove('is-invalid');void gate.offsetWidth;gate.classList.add('is-invalid');
  feedback.className='chrono-feedback error';
  feedback.textContent=english?'These paths meet on a different day.':'لم يلتقِ المساران في هذا اليوم.';
  (fields.find(field=>!field.value)||fields[0]).focus();
 }
});
if(isUnlocked())unlock(true);
else{window.addEventListener('load',()=>{if(!gate.hidden&&document.activeElement===document.body)fields[0].focus({preventScroll:true})},{once:true})}
})();
