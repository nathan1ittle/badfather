/* Load once, after the site's deferred scripts. No third-party tag before opt-in. */
(() => {
 'use strict';
 if (document.getElementById('cookie-choices')) return;
 const domain = 'badfather.com.au';
 const measurementId = 'G-QX97VLJ2JZ';
 const pixelId = ''; // Only set this to the band's verified Meta Pixel ID.
 const hasPixel = /^[1-9]\d{8,19}$/.test(pixelId);
 const publicSite = location.protocol === 'https:' &&
   [domain,'www.' + domain].includes(location.hostname) && window.self === window.top;
 const key = 'tbf.choices.v1';
 const expiry = 180 * 86400000;
 const globalOptOut = navigator.globalPrivacyControl === true;
 const route = location.pathname.replace(/\/index\.html$/, '/');
 const knownPage = /^\/(?:contact|thank-you|demonstration|frosty-dan|daddy|hes-behind-you|room-service|take-on-me|frosty-dan-euroklapp|a-message-from-daddy|spicks-and-specks)?(?:\.html|\/)?$/.test(route);
 const safePage = location.origin + (knownPage ? route : '/404.html');
 let stats = false, ads = false, googleReady = false, pixelReady = false;
 const disable = 'ga-disable-' + measurementId;

 function read() {
  if (!publicSite) return null;
  try {
   const x = JSON.parse(localStorage.getItem(key));
   if (x && x.until > Date.now() && x.until <= Date.now()+expiry && x.pixel === pixelId &&
       typeof x.stats === 'boolean' && typeof x.ads === 'boolean') return x;
  } catch {}
  return null;
 }
 function load(src) {
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = src;
  document.head.append(script);
 }
 function clearCookies(names) {
  for (const name of names) for (const scope of ['', ';domain='+domain, ';domain='+location.hostname]) {
   document.cookie = name + '=;max-age=0;path=/;secure;samesite=lax' + scope;
  }
 }
 function startGoogle() {
  // Do not layer this integration on top of a different installation.
  if (window.gtag || document.querySelector('script[src*="googletagmanager.com/"]')) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){window.dataLayer.push(arguments)};
  googleReady = true;
  window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',
   ad_user_data:'denied',ad_personalization:'denied'});
  window.gtag('consent','update',{analytics_storage:'granted'});
  window.gtag('js',new Date());
  // The config sends exactly one initial page_view. In the GA4 stream turn
  // off history-change views, keeping YouTube engagement and outbound clicks.
  window.gtag('config',measurementId,{
   page_location:safePage,page_referrer:'',allow_google_signals:false,
   allow_ad_personalization_signals:false,allow_enhanced_conversions:false,
   cookie_expires:15552000,cookie_update:false
  });
  load('https://www.googletagmanager.com/gtag/js?id='+measurementId);
 }
 function startPixel() {
  if (window.fbq || document.querySelector('script[src*="connect.facebook.net"]')) return;
  const queue = function(){if (queue.callMethod) queue.callMethod.apply(queue,arguments);else queue.queue.push(arguments)};
  Object.assign(queue,{push:queue,loaded:true,version:'2.0',queue:[]});
  window.fbq = window._fbq = queue;
  queue('consent','grant');
  queue('set','autoConfig',false,pixelId);
  queue('init',pixelId);
  queue('trackSingle',pixelId,'PageView');
  pixelReady = true;
  load('https://connect.facebook.net/en_US/fbevents.js');
 }
 function setConsent(pref) {
  if (!publicSite) return;
  const wasStats = stats, wasAds = ads;
  stats = pref?.stats === true;
  ads = pref?.ads === true && hasPixel && !globalOptOut;
  window[disable] = !stats;
  if (stats && !wasStats) {
   if (!googleReady) startGoogle();
   else window.gtag('consent','update',{analytics_storage:'granted'});
  } else if (!stats && wasStats) {
   if (googleReady) window.gtag('consent','update',{analytics_storage:'denied'});
   clearCookies(['_ga','_ga_'+measurementId.slice(2)]);
  }
  // Meta infers the URL and referrer. Keep it off unrecognised URLs,
  // query strings and the page that accepts personal information.
  if (ads && !wasAds && knownPage && !route.startsWith('/contact') &&
      !location.search && !/[?#]/.test(document.referrer) &&
      /^(?:#(?:home|music|videos|gallery|about|shows|frosty-dan|received))?$/.test(location.hash)) {
   if (!pixelReady) startPixel();
   else window.fbq('consent','grant');
  } else if (!ads && wasAds) {
   if (pixelReady) window.fbq('consent','revoke');
   clearCookies(['_fbp','_fbc']);
  }
 }
 function count(event, fields={}) {
  if (stats && googleReady) window.gtag('event',event,{send_to:measurementId,...fields});
 }

 const prompt = document.createElement('section');
 prompt.id = 'cookie-prompt';
 prompt.setAttribute('aria-label','Optional cookies');
 prompt.hidden = true;
 const settings = document.createElement('dialog');
 settings.id = 'cookie-choices';
 settings.setAttribute('aria-labelledby','cookie-heading');
 const marketing = hasPixel && !globalOptOut;
 const notice = 'May we use cookies to see which songs and videos people play' +
  (marketing ? ' and measure our ads on Facebook and Instagram?' : '?');
 const options = '<button type="button" data-allow>Accept all</button><button type="button" data-refuse>Reject all</button>';
 prompt.innerHTML = '<p>'+notice+'</p><div class="cookie-buttons">'+options+'<button type="button" class="cookie-link" data-privacy>Settings</button></div>';
 settings.innerHTML = '<h2 id="cookie-heading">Cookie settings</h2>'+
  (!publicSite ? '<p>Private preview. Analytics and advertising are off. Your choices won’t be saved.</p>' : '')+
  (publicSite?'<p>We remember your choice for six months. You can change it here at any time.</p>':'')+
  '<label><input type="checkbox" name="stats"><span><b>Google Analytics</b>Measures visits, music previews, video plays and enquiries. We don’t send your name, email address or message.</span></label>'+
  (marketing ? '<label><input type="checkbox" name="ads"><span><b>Meta Pixel</b>Shares page visits and completed enquiries with Meta to measure advertising on Facebook and Instagram.</span></label>' : '')+
  '<p>Apple or YouTube may receive device information when you open a player or visit a video page.</p>'+
  '<div class="cookie-buttons">'+options+'<button type="button" class="cookie-link" data-save>Save choices</button></div>'+
  '<button type="button" class="cookie-close" aria-label="Close cookie settings">×</button>';
 document.body.append(prompt,settings);
 const firstScene = document.querySelector('main > .stage');
 if (firstScene) firstScene.after(prompt);
 const statsBox = settings.querySelector('[name="stats"]');
 const adBox = settings.querySelector('[name="ads"]');
 function choose(analytics,advertising) {
  const choice = {stats:analytics,ads:advertising && marketing,pixel:pixelId,until:Date.now()+expiry};
  if (settings.open) settings.close();
  prompt.hidden = true;
  if (!publicSite) return;
  try {localStorage.setItem(key, JSON.stringify(choice))} catch {}
  setConsent(choice);
 }
 for (const el of [settings,prompt]) {
  el.querySelector('[data-allow]').onclick = () => choose(true,true);
  el.querySelector('[data-refuse]').onclick = () => choose(false,false);
 }
 document.querySelectorAll('[data-privacy]').forEach(button => button.onclick = () => {
  statsBox.checked = stats;
  if (adBox) adBox.checked = ads;
  settings.showModal();
 });
 settings.querySelector('[data-save]').onclick = () => choose(statsBox.checked,adBox?.checked === true);
 settings.querySelector('.cookie-close').onclick = () => settings.close();
 if (!publicSite) return;

 function refresh() {
  const saved = read();
  setConsent(saved);
  prompt.hidden = !!saved;
 }
 refresh();
 window.addEventListener('storage',e=>{if (e.key === key || e.key === null) refresh()});
 window.addEventListener('pageshow',e=>{if (e.persisted) refresh()});

 // Keep lead events separate from opening the form or seeing a thank-you link.
 const receiptKey='tbf.accepted';
 document.addEventListener('enquiry:accepted',()=>{
  count('generate_lead',{method:'contact_form'});
  if (ads) try {sessionStorage.setItem(receiptKey,String(Date.now()))} catch {}
 },{once:true});
 if (route.startsWith('/thank-you')) {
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
