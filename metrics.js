/* Only the live, top-level HTTPS site can load the measurement tags. */
(() => {
 'use strict';
 const domain = 'badfather.com.au';
 const measurementId = 'G-QX97VLJ2JZ';
 const pixelId = ''; // Only set this to the band's verified Meta Pixel ID.
 if (location.protocol !== 'https:' || ![domain,'www.' + domain].includes(location.hostname) ||
     window.self !== window.top || window.__badFatherMetrics) return;
 window.__badFatherMetrics = true;

 const key = 'tbf.choices.v1';
 const disable = 'ga-disable-' + measurementId;
 const route = location.pathname.replace(/\/index\.html$/, '/');
 const knownPage = /^\/(?:privacy-policy|contact|thank-you|demonstration|frosty-dan|daddy|hes-behind-you|room-service|take-on-me|frosty-dan-euroklapp|a-message-from-daddy|spicks-and-specks)?(?:\.html|\/)?$/.test(route);
 const safePage = location.origin + (knownPage ? route : '/404.html');

 // Honour previous refusals regardless of the current pixel ID.
 function previousChoice() {
  try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
 }
 function optedOut() {
  return navigator.globalPrivacyControl === true ||
    [navigator.doNotTrack,window.doNotTrack,navigator.msDoNotTrack].some(value=>value==='1'||value==='yes'||value===1);
 }
 const previous = previousChoice();
 const button = document.getElementById('analytics-choice');
 if (button) {
  const status = document.getElementById('choice-status');
  if (optedOut() || window[disable] === true) {
   status.textContent='Analytics is off because of your browser settings.';
  } else {
   const off = previous?.stats === false;
   button.hidden=false;
   button.textContent=off?'Turn on analytics':'Turn off analytics';
   status.textContent=off?'Analytics is off in this browser.':'Analytics is on in this browser.';
   button.onclick=()=>{
    try {
     localStorage.setItem(key,JSON.stringify({...previousChoice(),stats:off}));
    } catch {
     status.textContent='Your browser blocked this change. Allow site storage or use Do Not Track.';
     return;
    }
    if (!off) {
     window[disable]=true;
     for (const name of ['_ga','_ga_'+measurementId.slice(2)]) {
      document.cookie=name+'=; Max-Age=0; Path=/; Domain='+domain+'; Secure';
     }
    }
    location.reload();
   };
  }
  window.addEventListener('storage',e=>{if(e.key===key || e.key===null) location.reload()});
  window.addEventListener('pageshow',e=>{if(e.persisted) location.reload()});
 }
 if (optedOut() || window[disable] === true || previous?.stats === false) return;
 let ads = /^[1-9]\d{8,19}$/.test(pixelId) && previous?.ads !== false;
 let googleReady = false, pixelReady = false;
 function load(src) {
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = src;
  document.head.append(script);
 }
 function startGoogle() {
  // Do not layer this integration on top of a different installation.
  if (window.gtag || document.querySelector('script[src*="googletagmanager.com/"]')) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){window.dataLayer.push(arguments)};
  googleReady = true;
  // Keep analytics cookieless in the EEA, UK and Switzerland.
  const noAds={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  window.gtag('consent','default',{...noAds,analytics_storage:'denied',
   region:'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH'.split(' ')});
  window.gtag('consent','default',{...noAds,analytics_storage:'granted'});
  window.gtag('js',new Date());
  // The config sends exactly one initial page_view. In the GA4 stream turn
  // off history-change views, keeping YouTube engagement and outbound clicks.
  window.gtag('config',measurementId,{
   page_location:safePage,page_referrer:'',allow_google_signals:false,
   allow_ad_personalization_signals:false,allow_enhanced_conversions:false,
   cookie_domain:domain,cookie_flags:'SameSite=Lax;Secure',cookie_expires:15552000,cookie_update:false
  });
  load('https://www.googletagmanager.com/gtag/js?id='+measurementId);
 }
 function startPixel() {
  if (window.fbq || document.querySelector('script[src*="connect.facebook.net"]')) return;
  const queue = function(){if (queue.callMethod) queue.callMethod.apply(queue,arguments);else queue.queue.push(arguments)};
  Object.assign(queue,{push:queue,loaded:true,version:'2.0',queue:[]});
  window.fbq = window._fbq = queue;
  queue('set','autoConfig',false,pixelId);
  queue('init',pixelId);
  queue('trackSingle',pixelId,'PageView');
  pixelReady = true;
  load('https://connect.facebook.net/en_US/fbevents.js');
 }
 startGoogle();
 // Keep Meta off the form and URLs that may contain personal details.
 if (ads && knownPage && !route.startsWith('/contact') && !location.search &&
     !/[?#]/.test(document.referrer) &&
     /^(?:#(?:home|music|videos|gallery|about|shows|frosty-dan|received))?$/.test(location.hash)) {
  startPixel();
 }
 function respectOptOut() {
  const saved = previousChoice();
  if (optedOut() || saved?.stats === false) window[disable] = true;
  if (ads && (window[disable] || saved?.ads === false)) {
   ads = false;
   if (pixelReady) window.fbq('consent','revoke');
  }
 }
 window.addEventListener('storage',e=>{if (e.key === key) respectOptOut()});
 window.addEventListener('pageshow',e=>{if (e.persisted) respectOptOut()});
 function count(event, fields={}) {
  if (googleReady && !window[disable]) window.gtag('event',event,{send_to:measurementId,...fields});
 }

 // Keep lead events separate from opening the form or seeing a thank-you link.
 const receiptKey='tbf.accepted';
 document.addEventListener('enquiry:accepted',()=>{
  count('generate_lead',{method:'contact_form'});
  if (ads) try {sessionStorage.setItem(receiptKey,String(Date.now()))} catch {}
 },{once:true});
 if (ads && route.startsWith('/thank-you')) {
  try {
   const at=Number(sessionStorage.getItem(receiptKey));
   sessionStorage.removeItem(receiptKey);
   if (ads && pixelReady && at>0 && Date.now()-at<60000 && Date.now()>=at)
    window.fbq('trackSingle',pixelId,'Lead');
  } catch {}
 }
 const services = {
  'music.apple.com':'apple_music','open.spotify.com':'spotify','music.youtube.com':'youtube_music',
  'music.amazon.com':'amazon_music','www.deezer.com':'deezer','tidal.com':'tidal',
  'www.youtube.com':'youtube','www.facebook.com':'facebook'
 };
 document.addEventListener('click',event=>{
  const a=event.target.closest('a[href]');
  if (!a) return;
  if (a.origin===location.origin && /^\/contact(?:\.html|\/)?$/.test(a.pathname) && !route.startsWith('/contact')) {
   count('contact_click',{method:'form',placement:a.closest('footer')?'footer':a.closest('dialog')?'menu':'navigation'});
  }
  if (!Object.hasOwn(services,a.hostname)) return;
  const provider=services[a.hostname];
  if (a.closest('.hero-services')) {
   count(provider==='youtube'?'social_click':'music_service_click',{provider,placement:'home'});
  } else if (a.closest('#platforms') || a.id==='apple-link' || (a.id==='outgoing' && provider==='apple_music')) {
   count('music_service_click',{provider,placement:a.closest('#platforms')?'ep':'player'});
  } else if (a.closest('.social,.tiny-social') || (provider==='youtube' && a.pathname==='/@BadFather')) {
   count('social_click',{provider});
  }
 },true);

 // show.js creates a detached Audio object. Count only real play starts,
 // once per playback, never for hovering, seeking, buffering or resuming.
 if (typeof audio !== 'undefined' && audio instanceof HTMLAudioElement) {
  let played=false;
  const reset=()=>{played=false};
  for (const type of ['loadstart','emptied']) audio.addEventListener(type,reset);
  audio.addEventListener('playing',()=>{
   if (played) return;
   played=true;
   count('preview_start',{provider:'apple_music',track_name:document.getElementById('tune').textContent});
  });
  audio.addEventListener('ended',()=>{
   if (played) count('preview_complete',{provider:'apple_music',track_name:document.getElementById('tune').textContent});
   reset();
  });
 }
 // Opening a player does not prove playback. GA4's enhanced YouTube
 // measurement owns video_start, video_progress and video_complete.
 const slot = document.getElementById('player-slot');
 if (slot) new MutationObserver(changes=>{
  for (const change of changes) for (const frame of change.addedNodes) {
   if (frame.tagName !== 'IFRAME' || frame.parentNode !== slot) continue;
   const host = new URL(frame.src,location.href).hostname;
   if (host==='embed.music.apple.com') count('player_open',{provider:'apple_music'});
   if (host==='www.youtube-nocookie.com') count('player_open',{provider:'youtube',video_title:frame.title});
  }
 }).observe(slot,{childList:true});
})();
