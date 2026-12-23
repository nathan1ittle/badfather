'use strict';
// Run directly from disk or as a static site.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, body=document.body;
const tag=(name,attrs={})=>Object.assign(document.createElement(name),attrs);
const icon=(name,extra='')=>'<svg aria-hidden="true" class="'+extra+'"><use href="#'+name+'"/></svg>';
const img=x=>window.artFiles?.[x] || x;
const art=x=>img('art/'+(typeof x==='number'?String(x).padStart(2,'0'):x)+'.webp');
const shot=x=>img('film/'+films[x].id+'.jpg');
const pad=n=>String(n).padStart(2,'0'), clock=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let still=reduced.matches;
let toastTimer;
function tell(s){$('#toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',4800)}
function motion(s){
 still=s; root.classList.toggle('still',s);root.classList.toggle('allow',!s);
 $$('[data-motion]').forEach(b=>b.textContent=s?'Resume animation':'Pause animation');
 if(s){$('#iris').style.transform='';$('.house').style.removeProperty('--scrollstage')}
}
motion(still);reduced.addEventListener?.('change',e=>motion(e.matches));
$$('[data-motion]').forEach(b=>b.onclick=()=>motion(!still))
const turn=(el,frames,duration=500)=>{if(!still && el.animate)el.animate(frames,{duration,easing:'cubic-bezier(.2,.8,.25,1)'})};
const map=$('#map'),eye=$('#eye'),viewer=$('#viewer'),player=$('#player');
let lastFocus=null;
function modal(d){
 // Keep the current gallery item underneath its video. Native dialog focus
 // restoration returns to the caption action when the player closes.
 if(d===player && viewer.open){
  if(!player.open)player.showModal();
  player.scrollTop=0;
  return;
 }
 let other=$('dialog[open]');
 if(!other)lastFocus=document.activeElement;
 else if(d!==other)other.close();
 if(!d.open)d.showModal();d.scrollTop=0;
}
function closeModal(d){d.close();if(!viewer.open && lastFocus?.isConnected)lastFocus.focus({preventScroll:true})}
for(let d of $$('dialog')){
 d.querySelector('.dismiss').onclick=()=>closeModal(d);
 d.addEventListener('click',e=>{if(e.target===d)closeModal(d)})
 d.addEventListener('cancel',e=>{e.preventDefault();closeModal(d)})
}
function openMap(e){
 map.style.setProperty('--ox',e.currentTarget===eye?'95%':'50%');
 map.style.setProperty('--oy',e.currentTarget===eye?'6%':'85%');
 eye.setAttribute('aria-expanded','true');modal(map)
}
$('#jubilee').onclick=()=>modal($('#anniversary'));
if(location.hash==='#xy')location.replace('#about');
if(location.hash==='#contact')location.replace('contact.html');
eye.onclick=openMap;$$('[data-map]').forEach(b=>b.onclick=openMap);
map.addEventListener('close',()=>eye.setAttribute('aria-expanded','false'));
const shutter=$('#iris-cover');
function closeDialogs(){ $$('dialog[open]').reverse().forEach(d=>d.close()) }
function visit(id,transition=true){
 const dest=document.getElementById(id);if(!dest)return;
 function move(){
  $('#mast').classList.toggle('compact',id!=='home');
  dest.scrollIntoView({block:'start'});
  dest.focus({preventScroll:true});syncMast()
 }
 closeDialogs();
 if(location.hash!=='#'+id){try{history.pushState(null,'','#'+id)}catch{}}
 if(still||!transition){move();return}
 shutter.classList.remove('run');void shutter.offsetWidth;shutter.classList.add('run');setTimeout(move,270)
}
shutter.onanimationend=e=>{if(e.target===shutter)shutter.classList.remove('run')};
window.addEventListener('popstate',()=>{closeDialogs();requestAnimationFrame(syncMast)})
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
 visit(a.getAttribute('href').slice(1))
}));
for(const a of $$('#map nav a,.hot[href]')){
 let lit=state=>{$$('#map a[href="'+a.getAttribute('href')+'"]').forEach(q=>q.classList.toggle('lit',state))};
 a.onmouseenter=a.onfocus=()=>lit(true);a.onmouseleave=a.onblur=()=>lit(false)
}
const mast=$('#mast'),house=$('.stage'),links=$$('.links a[href^="#"]');
const stops=links.map(a=>$(a.getAttribute('href')));
let tick=false;
function syncMast(){
 tick=false;
 let y=scrollY;
 mast.classList.toggle('compact',y>house.offsetHeight*.47);
 if(!still && y<house.offsetHeight*1.14)$('.house').style.setProperty('--scrollstage',Math.max(y*.18,0)+'px');
 let ix=stops.findLastIndex(sec=>sec.getBoundingClientRect().top<innerHeight*.42);
 if(y+innerHeight>=document.documentElement.scrollHeight-6)ix=stops.length-1;
 links.forEach((a,i)=>i===ix?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
function onScroll(){if(!tick)requestAnimationFrame(syncMast);tick=true}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);addEventListener('load',syncMast)
document.addEventListener('pointermove',e=>{
 if(still||e.pointerType!=='mouse'||map.open)return;
 let r=eye.getBoundingClientRect(),x=e.clientX-r.left-r.width*.5,y=e.clientY-r.top-r.height*.38,d=Math.max(68,Math.hypot(x,y));
 $('#iris').style.transform='translate('+x/d*7+'px,'+y/d*3+'px)';
},{passive:true})
document.documentElement.onpointerleave=()=>$('#iris').style.transform='';
for(const [j,[x,y,w]] of [[21,27,12],[4,37,9],[53,33,21],[82,40,10],[95,23,10],[17,47,15],[84,20,17],[49,45,9],[28,20,7],[9,48,6],[91,51,11],[74,26,9],[43,25,11],[58,21,6],[6,21,8]].entries()){
 let star=tag('i');star.innerHTML=icon('star');let node=star.firstChild;
 node.style.cssText='left:'+x+'%;top:'+y+'%;--w:'+w+'px;--s:'+(2+j*.11)+'s;--wait:-'+(j*1.4)+'s';$('#sky').append(node);
}
if('IntersectionObserver' in window){
 const scenes=new IntersectionObserver(items=>items.forEach(({isIntersecting,target})=>{
 if(!isIntersecting)return;
 turn(target,[{opacity:.43,transform:'translateY(34px)'},{opacity:1,transform:'none'}],770);scenes.unobserve(target)
 }),{threshold:.075});
 $$('.scene>.wrap,.street').forEach(el=>scenes.observe(el));
}
const ep='https://music.apple.com/au/album/demonstration-ep/1281565945';
const audio=new Audio();audio.preload='none';
const deck=$('#deck'),playPause=$('#playpause'),position=$('#time');
let current=1,loaded=-1,side='original';
const setCover=setupSleeve($('#record'),()=>{side='original';setButtons()});
function choose(i){
 current=(i+songs.length)%songs.length;
 let song=songs[current];
 side='song';setCover(art(song.plate),song.alt,song.side);
 $('#watchtrack span').textContent=current===2?'Watch video':current===4?'Watch live version':'Watch '+song.title;
 $('#watchtrack').setAttribute('aria-label','Watch '+song.title);
 setButtons()
}
function setButtons(){
 const playing=!audio.paused && !audio.ended;
 body.classList.toggle('playing',playing);
 playPause.innerHTML=icon(playing?'pause':'play');
 playPause.setAttribute('aria-label',playing?'Pause':'Play preview');
 $('#listen span:last-child').textContent=playing?'Pause':'Listen';
 $('#listen').setAttribute('aria-label',(playing?'Pause ':'Play a preview of ')+songs[current].title);
 $$('.track').forEach((b,i)=>{
 const active=deck.hidden?(side==='song'&&current===i):loaded===i,plays=loaded===i&&playing;
 if(active)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
 b.querySelector('.trackeye').hidden=!active;
 b.querySelector('use').setAttribute('href',plays?'#pause':'#play');
 b.setAttribute('aria-label',(plays?'Pause ':'Play preview of ')+songs[i].title+', track length '+clock(songs[i].length));
 })
}
$('#songs').replaceChildren();
songs.forEach((s,i)=>{
 let b=tag('button',{className:'track'});
 b.innerHTML='<span class="position">'+pad(i+1)+'</span><img class="trackeye" hidden src="'+img('art/Eye.svg')+'" alt=""><strong>'+s.title+'</strong><time>'+clock(s.length)+'</time>'+icon('play');
 b.onclick=()=>toggleSong(i);
 b.onpointermove=e=>{if(e.pointerType==='mouse'&&deck.hidden&&(current!==i||side!=='song'))choose(i)};
 b.onfocus=()=>{if(deck.hidden&&b.matches(':focus-visible'))choose(i)};
 $('#songs').append(b)
});
function startSong(i){
 if(player.open)player.close();
 choose(i);
 const s=songs[current];
 if(current!==loaded){
 loaded=current;audio.src=s.preview;position.value=0;$('#elapsed').textContent=$('#end').textContent='0:00';
 $('#mini').src=art(s.plate);$('#mini').style.objectPosition=s.side;$('#tune').textContent=s.title;$('#apple-link').href=s.url;
 }
 deck.hidden=false;body.classList.add('listening');
 setButtons();
 const serial=loaded;
 audio.play().catch(e=>{if(e.name!=='AbortError'&&loaded===serial){
 tell('Preview unavailable here. Open the song in Apple Music.');$('#apple-link').textContent='Open in Apple Music';setButtons()
 }})
}
function toggleSong(i){if(i===loaded&&!audio.paused)audio.pause();else startSong(i)}
function stopAudio(){audio.pause();loaded=-1;audio.removeAttribute('src');audio.load();deck.hidden=true;body.classList.remove('listening');setButtons()}
$('#listen').onclick=()=>toggleSong(current);
playPause.onclick=()=>toggleSong(current);
$('#stop').onclick=()=>{stopAudio();(mast.classList.contains('compact')?eye:$('#listen')).focus({preventScroll:true})};
$('#back').onclick=()=>startSong(current-1);$('#forward').onclick=()=>startSong(current+1);
audio.onplay=()=>{$('#apple-link').textContent='Open in Apple Music';setButtons()};
audio.onpause=audio.onended=setButtons;
audio.ontimeupdate=()=>{
 if(!isFinite(audio.duration))return;
 position.max=audio.duration;position.value=audio.currentTime;
 $('#elapsed').textContent=clock(audio.currentTime);$('#end').textContent=clock(audio.duration)
};
audio.onloadedmetadata=audio.ontimeupdate;
position.oninput=()=>{if(isFinite(audio.duration))audio.currentTime=Number(position.value)};
setButtons();
const playerSlot=$('#player-slot'),now=$('#now'),direct=$('#outgoing');
let showing=-1,queue=[];
function loadMedia(i,selection=programme){
 audio.pause();
 const album=i===-1;
 const url=album?ep:'https://www.youtube.com/watch?v='+films[i].id;
 const src=album?ep.replace('music.apple','embed.music.apple')+'?theme=dark':'https://www.youtube-nocookie.com/embed/'+films[i].id+'?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin);
 if(!album&&location.protocol==='file:'){
  if(player.open)player.close();
  window.open(url,'_blank','noopener');return;
 }
 showing=i;queue=album?[]:selection;
 now.textContent=album?'Demonstration':films[i].title;
 direct.href=url;direct.textContent=album?'Open in Apple Music':'Watch on YouTube';
 $('#nextFilm').hidden=queue.length<2;playerSlot.classList.toggle('apple',album);
 let frame=tag('iframe',{title:now.textContent,allow:'autoplay; fullscreen; encrypted-media; picture-in-picture; clipboard-write',allowFullscreen:true,referrerPolicy:'strict-origin-when-cross-origin'});
 playerSlot.replaceChildren(frame);modal(player);frame.src=src
}
player.onclose=()=>{
 if(player.open)return;
 playerSlot.replaceChildren();showing=-1;queue=[];
};
$('#ep').onclick=$('#moremusic').onclick=()=>loadMedia(-1);
$('#watchtrack').onclick=()=>loadMedia(current);
$('#nextFilm').onclick=()=>{
 if(queue.length<2)return;
 const next=queue[(queue.indexOf(showing)+1)%queue.length];
 if(queue===visibleFilms)tune(next,true);
 loadMedia(next,queue)
};
$$('[data-film]').forEach(b=>b.onclick=()=>loadMedia(+b.dataset.film));

// Videos
let programme=[1,0,2,3,4,5,6,7,8,9,10,11,12],visibleFilms=programme,channel=1;
const reel=$('#reel'),screen=$('#projector');
const groups=$$('.film-navigator .filters button');
function videoType(i){
 if(i===1)return 'Original music video';
 if(i===12)return 'Live on ABC TV';
 return {Songs:'Music video',Live:'Live performance',Shorts:'Short film'}[films[i].group];
}
function tune(i,scroll=false){
 channel=i;const f=films[i];
 $('#film-title').textContent=f.title;
 $('#film-legend').textContent=videoType(i)+' · '+f.year+' · '+f.duration;
 $('#synopsis').textContent=filmNotes[i];
 const link=document.querySelector('[data-clip="'+f.id+'"]');
 $('#watch-page').hidden=!link;
 if(link)$('#watch-page').href=link.href;
 screen.querySelector('img').src=shot(i);screen.setAttribute('aria-label','Play '+f.title);
 $$('#reel button').forEach(b=>b.setAttribute('aria-current',String(Number(b.dataset.id)===i)));
 turn(screen.querySelector('img'),[{filter:'brightness(1.5) grayscale(1)',transform:'scaleY(.06)'},{filter:'brightness(1.1)',transform:'scaleY(1)'},{filter:'none'}],290)
 if(scroll){let item=$('#reel [aria-current=true]');if(item)reel.scrollTo({left:item.offsetLeft-reel.offsetLeft,behavior:still?'instant':'smooth'})}
}
function showReel(group){
 visibleFilms=programme.filter(i=>group==='All'||films[i].group===group);
 $('#turnup').hidden=$('#turndown').hidden=visibleFilms.length<2;
 reel.replaceChildren();
 visibleFilms.forEach(i=>{
  const f=films[i],b=tag('button');
  b.dataset.id=i;
  const wide=['EvKmX--pTF8','MNiO_2MVk4A','S0bE8Lu-Qo0','W9CGoNLiZJM'].includes(f.id);
  b.innerHTML='<span><img src="'+shot(i)+'" alt="" width="640" height="'+(wide?360:480)+'"></span><strong>'+f.title+' <time>'+f.duration+'</time></strong>';
  b.setAttribute('aria-label','Play '+f.title+' · '+f.year+' · '+f.duration);
  b.setAttribute('aria-haspopup','dialog');
  b.onclick=()=>{if(channel!==i)tune(i);loadMedia(i,visibleFilms)};
  reel.append(b)
 });
 reel.scrollLeft=0;tune(visibleFilms[0]);updateReel()
}
function updateReel(){
 let end=reel.scrollWidth-reel.clientWidth;
 $('.film-navigator .navbtn').hidden=end<4;
 $$('[data-reel]').forEach(b=>{b.disabled=b.dataset.reel==='-1'?reel.scrollLeft<4:reel.scrollLeft>=end-4})
}
groups.forEach(b=>b.onclick=()=>{
 groups.forEach(c=>c.setAttribute('aria-pressed',b===c));showReel(b.dataset.group || b.textContent)
});
reel.addEventListener('scroll',updateReel,{passive:true});addEventListener('resize',updateReel)
$$('[data-reel]').forEach(b=>b.onclick=()=>reel.scrollBy({left:b.dataset.reel*reel.clientWidth*.9,behavior:still?'instant':'smooth'}));
function dial(dir){
 const n=visibleFilms.length;tune(visibleFilms[(visibleFilms.indexOf(channel)+dir+n)%n],true)
}
$('#turnup').onclick=()=>dial(-1);$('#turndown').onclick=()=>dial(1);
screen.onclick=$('#watch').onclick=()=>loadMedia(channel,visibleFilms);
showReel('All');
// The archive
const drawings=illustrated.map(([k,title,alt,side])=>({key:k,src:art(k),title,alt,side}));
// Keep artwork already displayed elsewhere on the homepage out of this tab.
const galleryKeys=new Set(['monkey-dance','correct','love-song','optometrist',10,7]);
const galleryArt=drawings.filter(card=>galleryKeys.has(card.key));
const photoShows={
 feast:'Feast Festival, Adelaide · 22 November 2007',
 tas:'Brisbane Hotel, Hobart · 6 November 2009'
};
function makePhoto([num,title,description,motif,show,illustration]){
 const src=show==='tas'?art('TPF_'+num):show?art(num):img('art/'+num+'.jpg');
 const alt=photoShows[show]?photoShows[show]+'. '+description:description;
 if(show==='tas' && title!=='TasPride')title+=' at TasPride';
 return {num,src,title,alt,show,illustration,format:show==='portrait'||num==='0176'||num==='0178'?'portrait':'landscape',motif};
}
const photos=photoSelection.map(makePhoto);
const songbook=songs.map((s,i)=>({src:art(s.plate),title:s.title,alt:s.alt,line:s.line,side:s.side,song:i}));
// Follow the EP cover with all six sleeves in track order.
// Show only the microphone close-up in the full collection. The other versions keep their direct links.
const allArt=drawings.filter(card=>card.key!==1 && card.key!=='night').flatMap(card=>card.key===6?[card,...songbook]:[card]);
function openArt(key){
 const matches=card=>card.key!==undefined&&String(card.key)===String(key);
 const collection=galleryArt.some(matches)?galleryArt:allArt;
 const index=collection.findIndex(matches);
 if(index>=0)openViewer(collection,index);
 else if(drawings.some(matches))openViewer(drawings.filter(matches),0);
}
const prints=$('#prints');
let experience=allArt,frame=0;
function changeFrame(j,showPhoto=false){
 frame=(j+experience.length)%experience.length;
 const entry=experience[frame],full=$('#full'),mount=$('#mount');
 const album=entry.key===6;
 const card=album && showPhoto?original:entry;
 const swap=()=>changeFrame(frame,!showPhoto);
 let toggle=mount.querySelector('button');
 if(album){
  if(!toggle){
   toggle=tag('button',{type:'button',className:'album-swap'});
   full.replaceWith(toggle);toggle.append(full);
  }
  toggle.setAttribute('aria-label',showPhoto?'Show illustrated Demonstration cover':'Show original Demonstration cover');
  toggle.onclick=swap;
 }else if(toggle)toggle.replaceWith(full);
 mount.className=card.format?'framed '+card.format:'';
 if(card.motif)mount.dataset.motif=card.motif;else delete mount.dataset.motif;
 if(card.format)mount.dataset.format=card.format;else delete mount.dataset.format;
 mount.style.removeProperty('--aspect');
 full.onload=card.format?()=>{
  // Measure the complete print, including its decorative border.
  if(!full.offsetHeight)return;
  const ratio=full.offsetWidth/full.offsetHeight;
  const limit=parseFloat(getComputedStyle(mount).getPropertyValue('--aspect'));
  if(ratio<limit)mount.style.setProperty('--aspect',ratio);
 }:null;
 full.src=card.src;full.alt=card.alt;full.classList.toggle('square',!!card.side);full.style.objectPosition=card.side||'center';
 $('#caption').replaceChildren();
 if(card.title)$('#caption').append(tag('strong',{textContent:card.title}));
 $('#caption').append(tag('span',{textContent:card.line||card.alt}));
 let actions=tag('div');
 function action(label,handler){
  let b=tag('button',{textContent:label,className:'textlink'});b.onclick=handler;actions.append(b)
 }
 if(card.song!==undefined){
  action('Play preview',()=>{viewer.close();startSong(card.song)});
  action(card.song===4?'Watch live performance':'Watch video',()=>loadMedia(card.song))
 }
 if(card.num==='take-floor')action('Watch Take On Me',()=>loadMedia(0));
 if(card.key==='switchboard')action('Contact the band',()=>location.assign('contact.html'));
 if(card.key==='street'||card.key==='dan')action('Watch Frosty Dan',()=>loadMedia(1));
 if(card.key==='klamidia')action('Explore the map',()=>openMap({currentTarget:null}));
 if(card.key==='love-song')action('Watch Love Song',()=>loadMedia(6));
 if(card.key===10)action('Watch the short',()=>loadMedia(11));
 if(actions.childElementCount)$('#caption').append(actions);
 $('.viewnav').hidden=experience.length<2;
 $('#count').textContent=pad(frame+1)+' / '+pad(experience.length);
 turn(card.format?mount:full,[{opacity:.38,transform:'scale(.975)'},{opacity:1,transform:'scale(1)'}],365);
}
function openViewer(choices,j){
 experience=choices;changeFrame(j);modal(viewer);
 if(viewer.contains(document.activeElement)===false)viewer.querySelector('.dismiss').focus();
}
const original={title:'Demonstration',src:img('art/demonstration.jpg'),alt:'Original EP cover, 2011.'};
$$('[data-art]').forEach(b=>b.onclick=()=>openArt(b.dataset.art));
$('#prevPhoto').onclick=()=>changeFrame(frame-1);$('#nextPhoto').onclick=()=>changeFrame(frame+1);
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')changeFrame(frame-1);if(e.key==='ArrowRight')changeFrame(frame+1)};
let startTouch=null;
viewer.ontouchstart=e=>{startTouch=e.touches.length===1?e.touches[0]:null};
viewer.ontouchend=e=>{if(!startTouch)return;const end=e.changedTouches[0],dx=startTouch.clientX-end.clientX,dy=startTouch.clientY-end.clientY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)changeFrame(frame+Math.sign(dx));startTouch=null};
// Keep the curated grids compact and make the rest available with Next.
const artViewer=galleryArt.concat(allArt.filter(card=>!galleryKeys.has(card.key)));
function gallery(set){
 const photo=set==='photos';
 const collection=photo?photos:galleryArt;
 $$('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===set));
 prints.replaceChildren();
 for(const [i,card] of collection.entries()){
  const b=tag('button',{className:'print '+(photo?'framed '+card.format:'art')});
  if(card.motif)b.dataset.motif=card.motif;
  b.setAttribute('aria-label','Enlarge '+(photo?card.title+'. '+card.alt:card.title||card.alt));
  b.style.setProperty('--tilt',[-2,1.55,-1.2,1.5,-1.4,2][i%6]+'deg');
  const image=tag('img',{src:card.src,alt:card.alt,loading:'lazy'});
  if(card.side)image.style.objectPosition=card.side;
  if(!photo&&!card.side)image.style.aspectRatio='auto';
  b.append(image);b.onclick=()=>openViewer(photo?photos:artViewer,i);prints.append(b)
 }

}
$$('[data-set]').forEach(b=>b.onclick=()=>{gallery(b.dataset.set);turn(prints,[{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}])});
gallery('photos');
$('[data-year]').textContent=new Date().getFullYear();
$$('a[href^="https://"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
syncMast();


const tourFlip=$('.tour-flip');
tourFlip.onclick=()=>{
 const photo=tourFlip.classList.toggle('photo');
 tourFlip.setAttribute('aria-label',photo?'Show the Correction Tour illustration':'Show the original Correction Tour photograph');
};

// The three pairs share a single original costume sheet.
let look=1;
const roles=['The Correction Tour','In concert','On the road','At the palace'];
$('#costumes').onclick=()=>{
 look=look%3+1;
 const face=$('.couple img');
 face.style.objectPosition=['center','left','center','right'][look];
 face.alt=['Amy with her cigarette holder. Nathan with an upright keyboard.','X and Y with their red scarves.','X and Y as bikers in black leather.','X and Y in royal dress.'][look];
 $('#role').textContent=roles[look];
 turn(face,[{transform:'translateY(45%)',opacity:0},{transform:'translateY(-3%)',opacity:1,offset:.76},{transform:'none'}],475)
};


// Keep the timing of the transformation relative to the first view of the road.
const street=$('#frosty-dan'),customer=$('#customer');
let onStreet=false;
function playStreet(){
 street.classList.toggle('running',onStreet&&!document.hidden&&!$('dialog[open]'));
 customer.setAttribute('aria-label',still?'Change the Frosty Dan costume':'Replay the Frosty Dan costume change');
}
new MutationObserver(playStreet).observe(root,{attributes:true,attributeFilter:['class']});
const curtain=new MutationObserver(playStreet);
for(const d of $$('dialog'))curtain.observe(d,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',playStreet);
if('IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{
  onStreet=entry.intersectionRatio>=.62||(entry.intersectionRatio>=.35&&innerHeight<street.clientHeight*.84);playStreet()
 },{threshold:[0,.35,.62,1]}).observe(street)
}else{onStreet=true;playStreet()}
customer.onclick=()=>{
 if(still){street.dataset.look=street.dataset.look==='disco'?'waiting':'disco';return}
 street.classList.add('reset');void street.offsetWidth;street.classList.remove('reset')
};

// One rigid paper cutout at a time, hinged at the stage lip.
{
 const poses=$$('.backdrop .pose');
 const signal=$('.wires path');
 const leads=[
  'M650 584 C663 734 682 816 805 754 C923 691 876 618 828 652 C782 691 843 796 969 780 Q1030 766 1029 554',
  'M682 706 C730 833 862 733 878 615 C895 526 800 608 789 518 C787 450 868 420 881 470 C886 515 778 531 802 603 C835 662 759 760 847 778',
  'M721 579 C735 703 742 752 803 743 C873 726 804 643 820 592 C834 538 916 486 870 453 C819 421 735 559 844 565 C933 570 830 655 823 691 C807 788 930 787 943 562'
 ];
 signal.setAttribute('d',leads[0]);
 let visible=false,index=0,timeout,animation;
 function schedulePose(){
  clearTimeout(timeout);
  if(still || !visible || document.hidden){
   animation?.finish();
   return;
  }
  if(!animation)timeout=setTimeout(swapPose,8500);
 }
 async function swapPose(){
  const current=poses[index],next=poses[(index+1)%poses.length];
  const picture=next.querySelector('img');
  if(!picture.complete || !picture.naturalWidth){schedulePose();return}
  signal.style.visibility='hidden';
  animation=current.animate([
   {transform:'none'},{transform:'perspective(1100px) rotateX(-9deg) rotateZ(-1.5deg)',offset:.32},
   {transform:'perspective(1100px) rotateX(90deg)'}
  ],{duration:315,easing:'ease-in',fill:'forwards'});
  await animation.finished;
  current.classList.remove('onstage');
  animation.cancel();
  next.classList.add('onstage');
  index=(index+1)%poses.length;
  if(!still && visible && !document.hidden){
   animation=next.animate([
    {transform:'perspective(1100px) rotateX(-90deg)'},
    {transform:'perspective(1100px) rotateX(8deg) rotateZ(1deg)',offset:.65},
    {transform:'perspective(1100px) rotateX(-3deg)',offset:.84},{transform:'none'}
   ],{duration:475,easing:'ease-out'});
   await animation.finished;
  }
  signal.setAttribute('d',leads[index]);
  signal.style.visibility='';
  animation=null;
  schedulePose();
 }
 if('IntersectionObserver' in window && poses[0]?.animate){
  new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>.15;schedulePose();
  },{threshold:[0,.16]}).observe($('#home'));
  document.addEventListener('visibilitychange',schedulePose);
  new MutationObserver(schedulePose).observe(root,{attributes:true,attributeFilter:['class']});
 }
}
