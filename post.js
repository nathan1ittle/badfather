'use strict';
const $=s=>document.querySelector(s);
const albumSwap=$('#album-swap');
if(albumSwap){
 const image=albumSwap.querySelector('img');
 const drawing=image.getAttribute('src'),alt=image.alt;
 albumSwap.onclick=()=>{
  const photo=image.getAttribute('src')===drawing;
  image.src=photo?'art/demonstration.jpg':drawing;
  image.alt=photo?'Original Demonstration cover by The Bad Father.':alt;
  albumSwap.setAttribute('aria-label',photo?'Show illustrated Demonstration cover':'Show original Demonstration cover');
 };
}
const eye=$('#eye'),map=$('#map'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
function setMotion(paused){
 document.documentElement.classList.toggle('still',paused);
 document.documentElement.classList.toggle('allow',!paused);
 if(paused)$('#iris').style.transform='';
 document.querySelectorAll('[data-motion]').forEach(b=>{
  b.textContent=paused?'Play motion':'Pause motion';b.onclick=()=>setMotion(!paused);
 });
}
setMotion(reduced.matches);
reduced.addEventListener?.('change',e=>setMotion(e.matches));
$('[data-year]').textContent=new Date().getFullYear();
eye.onclick=()=>{eye.setAttribute('aria-expanded','true');map.showModal()};
map.querySelector('.dismiss').onclick=()=>map.close();
map.addEventListener('close',()=>{eye.setAttribute('aria-expanded','false');eye.focus({preventScroll:true})});
map.addEventListener('click',e=>{if(e.target===map||e.target.closest('a'))map.close()});
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||map.open||document.documentElement.classList.contains('still'))return;
 const r=eye.getBoundingClientRect(),x=e.clientX-r.left-r.width*.5,y=e.clientY-r.top-r.height*.38,d=Math.max(68,Math.hypot(x,y));
 $('#iris').style.transform='translate('+x/d*7+'px,'+y/d*3+'px)';
},{passive:true});
document.documentElement.onpointerleave=()=>$('#iris').style.transform='';
for(const a of document.querySelectorAll('a[href^="https://"]')){a.target='_blank';a.rel='noopener'}
for(const a of document.querySelectorAll('#map nav a,.hot[href]')){
 const lit=state=>document.querySelectorAll('#map a[href="'+a.getAttribute('href')+'"]').forEach(q=>q.classList.toggle('lit',state));
 a.onmouseenter=a.onfocus=()=>lit(true);a.onmouseleave=a.onblur=()=>lit(false);
}

// Keep send disabled until a dedicated form exists and release is approved.
const account='21547921';
const formId='eb58c1c1-1a8b-4d9f-8f7c-d9cd8ac691d3';
const approved=true;
const enabled=approved && location.protocol==='https:' && ['badfather.com.au','www.badfather.com.au'].includes(location.hostname) && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(formId);
const enquiry=$('#enquiry');
if(enquiry && !enabled){
 enquiry.addEventListener('submit',event=>event.preventDefault());
 enquiry.querySelector('fieldset').disabled=true;
 enquiry.insertAdjacentHTML('beforebegin','<p role="alert">This form is unavailable here. No message has been sent.</p><a class="solid" href="https://badfather.com.au/contact.html">Open secure contact page</a>');
}else if(enquiry){
 const send=enquiry.querySelector('button'),alert=$('#response');
 if(enabled){
  send.textContent='Send message';
 }
 const keys=['firstname','lastname','email','message'];
 const controls=keys.map(name=>enquiry.elements.namedItem(name));
 controls.forEach(input=>input.addEventListener('input',()=>input.setCustomValidity('')));
 enquiry.addEventListener('submit',async event=>{
  event.preventDefault();
  if(send.disabled)return;
  alert.textContent='';
  for(const field of controls){
   if(!field.value.trim())field.setCustomValidity('Please fill in this field.');
  }
  if(!enquiry.reportValidity())return;
  const fields=controls.map(el=>({objectTypeId:'0-1',name:el.name,value:el.value.trim()}));
  // Keep the published form's own hidden classification. No phone number is requested.
  fields.push({objectTypeId:'0-1',name:'conversion_type',value:'Contact form on website'});
  const context={pageUri:location.origin+location.pathname,pageName:document.title};
  send.disabled=true;send.textContent='Sending…';enquiry.setAttribute('aria-busy','true');
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  try{
   const result=await fetch('https://api.hsforms.com/submissions/v3/integration/submit/'+account+'/'+formId,{
    method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',redirect:'error',referrerPolicy:'strict-origin',
    body:JSON.stringify({fields,context}),signal:controller.signal
   });
   if(!result.ok){
    alert.textContent=result.status===429?'Please wait a moment before trying again.':'We couldn’t send your message. Check your details and try again.';
    return;
   }
   document.dispatchEvent(new Event("enquiry:accepted"));
   enquiry.reset();
   // HubSpot may return a redirect for another site. Always use this band's receipt.
   location.replace('https://badfather.com.au/thank-you.html#received');
  }catch{
   alert.textContent='We couldn’t confirm delivery. Your message is still here. Check your connection before trying again.';
  }finally{
   clearTimeout(timeout);send.disabled=false;send.textContent='Send message';enquiry.removeAttribute('aria-busy');
  }
 });
 enquiry.querySelector('fieldset').disabled=false;
}else if(enabled && document.body.classList.contains("thank-you-page")){
 $('#receipt-note').hidden=true;
 if(location.hash==='#received'){
  $('#received').textContent='Your message has been sent to The Bad Father.';
  try{history.replaceState(null,'',location.pathname)}catch{}
 }
}
