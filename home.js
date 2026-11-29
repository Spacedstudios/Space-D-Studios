/* Space D homepage behaviour: countdown, logo film, jingle sample, preview videos, price count-up. */
(function(){
'use strict';
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Countdown to launch: Wed Nov 11 2026, 11:11 AM ET */
var launchAt=new Date('2026-11-11T11:11:00-05:00').getTime(),timer;
var ids=['count-days','count-hours','count-minutes','count-seconds'].map(function(i){return document.getElementById(i)});
function tick(){
  var left=launchAt-Date.now(),wrap=document.querySelector('.countdown-wrap');
  if(left<=0){if(wrap)wrap.classList.add('is-live');clearInterval(timer);return}
  var s=Math.floor(left/1000),u=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];
  ids.forEach(function(el,i){if(el)el.textContent=String(u[i]).padStart(2,'0')});
}
tick();timer=setInterval(tick,1000);

/* Media: only one thing makes sound at a time */
function pauseOthers(except){document.querySelectorAll('audio,video').forEach(function(m){if(m!==except&&!m.muted&&!m.paused)m.pause()})}

/* Logo film: plays to its real end, with sound, then returns to the still */
var hero=document.getElementById('hero-video'),replay=document.getElementById('hero-replay'),film=document.querySelector('.logo-film');
if(hero&&replay&&film){
  var label=replay.querySelector('.film-label');
  var reset=function(){hero.pause();try{hero.currentTime=0}catch(e){}film.classList.remove('is-playing');replay.setAttribute('aria-pressed','false');label.textContent='Play logo film'};
  replay.addEventListener('click',function(){
    if(film.classList.contains('is-playing')){reset();return}
    pauseOthers(hero);film.classList.add('is-playing');hero.muted=false;replay.setAttribute('aria-pressed','true');label.textContent='Stop';
    var p=hero.play();if(p&&p.catch)p.catch(reset);
  });
  hero.addEventListener('ended',reset);hero.addEventListener('error',reset);
}

/* Jingle sample */
var jb=document.getElementById('jingle-play'),ja=document.getElementById('jingle-audio');
if(jb&&ja){
  var jl=jb.querySelector('.jp-label'),player=jb.closest('.jingle-player');
  var stop=function(){ja.pause();jb.setAttribute('aria-pressed','false');jl.textContent='Hear our jingle';player.classList.remove('playing')};
  jb.addEventListener('click',function(){
    if(!ja.paused){stop();return}
    pauseOthers(ja);var p=ja.play();
    jb.setAttribute('aria-pressed','true');jl.textContent='Pause';player.classList.add('playing');
    if(p&&p.catch)p.catch(stop);
  });
  ja.addEventListener('ended',function(){ja.currentTime=0;stop()});
  ja.addEventListener('pause',function(){if(jb.getAttribute('aria-pressed')==='true')stop()});
}

/* Silent preview loops: respect reduced motion */
/* No native player controls on previews: if the phone blocks autoplay, the poster
   stays up and tapping the preview opens that site's tour instead. */
var pio='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.25}):null;
document.querySelectorAll('video.demo-preview').forEach(function(v){
  v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.controls=false;v.removeAttribute('controls');
  if(reduced){v.removeAttribute('autoplay');v.pause();return}
  if(pio)pio.observe(v);else{var p=v.play();if(p&&p.catch)p.catch(function(){})}
});

/* Black Friday price counts down once when it comes into view */
var price=document.getElementById('sale-price');
if(price&&!reduced&&'IntersectionObserver' in window){
  var done=false,io=new IntersectionObserver(function(en){
    if(!en[0].isIntersecting||done)return;done=true;io.disconnect();
    var t0=performance.now();
    (function step(now){var t=Math.min((now-t0)/1200,1),e=1-Math.pow(1-t,3);price.textContent='$'+Math.round(6400-3000*e).toLocaleString('en-US');if(t<1)requestAnimationFrame(step);else price.textContent='$3,400'})(t0);
  },{threshold:.5});
  io.observe(price);
}
/* Show the nav logo only after the big hero logo scrolls away */
var heroLogo=document.querySelector('.logo-film');
if(heroLogo&&'IntersectionObserver' in window){new IntersectionObserver(function(e){document.body.classList.toggle('past-hero',!e[0].isIntersecting)},{rootMargin:'-72px 0px 0px 0px'}).observe(heroLogo)}
else document.body.classList.add('past-hero');
})();
