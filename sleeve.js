'use strict';
function setupSleeve(button, onReturn){
 const front=button.querySelector('img');
 const photo=front.getAttribute('src'), description=front.alt;
 const sleeve=document.createElement('span');
 sleeve.className='ep-sleeve';
 const back=new Image();
 back.alt='Illustrated Demonstration sleeve';
 back.src=window.artFiles?.['art/06.webp'] || 'art/06.webp';
 front.replaceWith(sleeve);
 sleeve.append(front,back);

 let visible=false, track=false, timer;
 const root=document.documentElement;
 function schedule(){
  clearTimeout(timer);
  if(track || !visible || document.hidden || root.classList.contains('still'))return;
  const drawn=sleeve.classList.contains('drawn');
  timer=setTimeout(()=>flip(!drawn),drawn?3500:11500);
 }
 function flip(drawn){
  sleeve.classList.toggle('drawn',drawn);
  button.setAttribute('aria-label',drawn?'Show original Demonstration cover':'Show illustrated Demonstration cover');
  schedule();
 }
 button.onclick=()=>{
  if(track){
   track=false;
   front.src=photo;
   front.alt=description;
   front.style.objectPosition='center';
   onReturn();
   flip(false);
  }else flip(!sleeve.classList.contains('drawn'));
 };
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>=.4;
   schedule();
  },{threshold:.4}).observe(button);
 }
 document.addEventListener('visibilitychange',schedule);
 new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['class']});

 return (src,alt,crop)=>{
  track=true;
  clearTimeout(timer);
  sleeve.classList.remove('drawn');
  front.src=src;
  front.alt=alt;
  front.style.objectPosition=crop||'center';
  button.setAttribute('aria-label','Show original Demonstration cover');
 };
}
