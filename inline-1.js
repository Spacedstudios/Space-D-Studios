
document.documentElement.classList.add('motion-ready');
(function(){
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=document.querySelector('.nav'), progress=document.querySelector('.page-progress span');
let ticking=false;
function scrollFrame(){nav.classList.toggle('scrolled',scrollY>30);progress.style.transform='scaleX('+Math.min(scrollY/(document.documentElement.scrollHeight-innerHeight),1)+')';document.querySelector('.aurora').style.transform=reduced?'none':'translateY('+Math.min(scrollY*.015,70)+'px)';ticking=false}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scrollFrame)}},{passive:true});scrollFrame();
const observable=document.querySelectorAll('.reveal');
if(reduced||!('IntersectionObserver'in window)){observable.forEach(el=>el.classList.add('in'))}else{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in');observer.unobserve(entry.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.07});observable.forEach(el=>observer.observe(el));const revealPending=()=>observable.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight+80&&r.bottom>-80){el.classList.add('in');observer.unobserve(el)}});revealPending();addEventListener('load',revealPending,{once:true})}
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let width,height,stars=[],lastFrame=0,scrollPosition=0;
function sizeStars(){width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(190,Math.round(width*height/6700));stars=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,r:Math.random()*.8+.25,alpha:Math.random()*.45+.15,depth:Math.random()*.07+.01,blue:Math.random()<.25}))}
function drawStars(time){if(time-lastFrame>30){lastFrame=time;scrollPosition+= (scrollY-scrollPosition)*.22;ctx.clearRect(0,0,width,height);for(const s of stars){const y=((s.y-scrollPosition*s.depth)%height+height)%height;ctx.fillStyle=(s.blue?'rgba(149,191,238,':'rgba(219,228,238,')+s.alpha+')';ctx.beginPath();ctx.arc(s.x,y,s.r,0,6.283);ctx.fill()}}if(!reduced)requestAnimationFrame(drawStars)}
sizeStars();addEventListener('resize',sizeStars,{passive:true});if(reduced)drawStars(40);else requestAnimationFrame(drawStars);
const launchAt=new Date('2026-11-11T11:11:00-05:00').getTime();let countdownTimer;
const digits={days:document.getElementById('count-days'),hours:document.getElementById('count-hours'),minutes:document.getElementById('count-minutes'),seconds:document.getElementById('count-seconds')};
function updateCountdown(){const remaining=launchAt-Date.now();if(remaining<=0){document.querySelector('.countdown-wrap').classList.add('is-live');document.querySelector('.countdown').setAttribute('aria-label','We’re live');if(countdownTimer)clearInterval(countdownTimer);return}const whole=Math.floor(remaining/1000);const units=[Math.floor(whole/86400),Math.floor(whole/3600)%24,Math.floor(whole/60)%60,whole%60];Object.entries(digits).forEach(([k,el],i)=>el.textContent=String(units[i]).padStart(2,'0'))}
updateCountdown();if(Date.now()<launchAt)countdownTimer=setInterval(updateCountdown,1000);
const hero=document.getElementById('hero-video'),replay=document.getElementById('hero-replay'),logoFilm=document.querySelector('.logo-film');
let logoPlaying=false;
function resetLogo(){hero.pause();hero.currentTime=0;logoPlaying=false;logoFilm.classList.remove('is-playing','is-complete');replay.setAttribute('aria-pressed','false');replay.querySelector('span').textContent='Play logo film'}
function playLogo(){logoPlaying=!logoPlaying;if(!logoPlaying){resetLogo();return}logoFilm.classList.add('is-playing');hero.muted=false;replay.setAttribute('aria-pressed','true');replay.querySelector('span').textContent='Show logo still';const promise=hero.play();if(promise&&promise.catch)promise.catch(()=>resetLogo())}
replay.addEventListener('click',playLogo);hero.addEventListener('ended',resetLogo);hero.addEventListener('error',resetLogo);
// Respect reduced motion, visibility, and optional preview playback.
const previews=[...document.querySelectorAll('.demo-preview')];
function togglePreviewState(){previews.forEach(video=>{video.muted=true;video.loop=true;if(reduced){video.removeAttribute('autoplay');video.pause();video.controls=true;video.setAttribute('aria-label',video.getAttribute('aria-label')+' — play to view');}else{video.controls=false;video.setAttribute('aria-label',video.getAttribute('aria-label')+' — silent automatic preview')}})}
togglePreviewState();
// Only one full tour (in the详细介绍 original video controls are preserved through the tour links).
const salePrice=document.getElementById('sale-price');
if(salePrice&&!reduced){let pricePlayed=false;const priceObserver=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting||pricePlayed)return;pricePlayed=true;priceObserver.disconnect();salePrice.setAttribute('aria-label','$3,400');const start=performance.now();function count(now){const t=Math.min((now-start)/1200,1),ease=1-Math.pow(1-t,3);salePrice.textContent='$'+Math.round(6400-3000*ease).toLocaleString('en-US');if(t<1)requestAnimationFrame(count);else salePrice.textContent='$3,400'}requestAnimationFrame(count)},{threshold:.4});priceObserver.observe(salePrice)}
// Only one showcase video plays at a time; the initial logo film is independent.
if(!reduced)previews.forEach(video=>{if(video.autoplay&&video.paused){const promise=video.play();if(promise&&promise.catch)promise.catch(()=>{video.controls=true})}});
})();
