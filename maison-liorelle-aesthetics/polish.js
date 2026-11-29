/* Space D polish layer — refined motion. Respects prefers-reduced-motion. */
(function(){
var d=document,h=d.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var cfg=(d.currentScript&&d.currentScript.dataset)||{};
h.classList.add(RM?'pz-rm':'pz');
var bar=d.createElement('div');bar.className='pz-progress';bar.setAttribute('aria-hidden','true');d.body.appendChild(bar);
var nav=d.getElementById('nav'),hero=cfg.hero?d.querySelector(cfg.hero):null,hk=+(cfg.heroK||0),busy=false;
function frame(){busy=false;var y=scrollY,H=h.scrollHeight-innerHeight;
 bar.style.transform='scaleX('+(H>0?Math.min(1,y/H):0).toFixed(4)+')';
 if(nav)nav.classList.toggle('pz-condensed',y>60);
 if(!RM&&hero&&hk&&y<innerHeight*1.3)hero.style.translate='0 '+(y*hk).toFixed(1)+'px';}
addEventListener('scroll',function(){if(!busy){busy=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',frame);frame();
if(RM)return;
/* staggered cascades: siblings that reveal together get 90ms offsets (author delays are kept) */
var seen=new Set();
d.querySelectorAll('.rv').forEach(function(el){var p=el.parentElement;if(!p||seen.has(p))return;seen.add(p);
 var kids=[].filter.call(p.children,function(c){return c.classList.contains('rv')});if(kids.length<2)return;
 var k=0,t0=null;kids.forEach(function(c){var t=c.getBoundingClientRect().top+scrollY;
  if(t0===null||t-t0>innerHeight*.45){t0=t;k=0}
  if(!c.style.getPropertyValue('--d'))c.style.setProperty('--d',Math.min(k*.09,.45).toFixed(2)+'s');k++;});});
/* once a reveal has finished, drop its delay so hover states respond instantly */
d.addEventListener('transitionend',function(e){var t=e.target;if(e.propertyName==='opacity'&&t.classList&&t.classList.contains('rv')&&t.classList.contains('in'))t.classList.add('pz-done')},true);
/* image reveals: soft clip-open + settle from a slight zoom */
var skip=cfg.skipImg||'';
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('pz-in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
d.querySelectorAll('section img, figure img').forEach(function(im){
 if(im.closest('.hero,header,nav,footer')||im.hasAttribute('data-par')||im.hasAttribute('data-p')||(skip&&im.matches(skip)))return;
 var r=im.getBoundingClientRect();if(r.width&&r.width<140)return;
 if(r.width&&r.top<innerHeight*.9&&r.bottom>0)im.classList.add('pz-in');
 im.classList.add('pz-img');io.observe(im);});
})();
