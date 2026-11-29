/* Brightyard template engine + interactions. All business details come from site.config.js */
(function(){'use strict';
var S=window.SITE||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Template fill ---------- */
$$('[data-site]').forEach(function(el){var v=S[el.getAttribute('data-site')];if(v!=null)el.textContent=v});
var tel='tel:+1'+String(S.phone||'').replace(/\D/g,'');$$('[data-tel]').forEach(function(a){a.href=tel});
if(S.colors){var rs=document.documentElement.style;Object.keys(S.colors).forEach(function(k){rs.setProperty('--'+k,S.colors[k])});var tc=$('meta[name=theme-color]');if(tc&&S.colors.ink)tc.content=S.colors.ink}
if(S.name)document.title=S.name+' | Same-Day Junk Removal in '+S.city+', '+S.stateAbbr;
if(S.shortName){var tn=$('#truck-name');if(tn)tn.textContent=S.shortName.toUpperCase().slice(0,12)}
if(S.tagline){var h=$('#headline'),parts=S.tagline.split(/(?<=\.)\s+/);if(parts.length===2){h.setAttribute('aria-label',S.tagline);
  var a=parts[0].split(' '),b=parts[1].split(' ');h.innerHTML='';a.forEach(function(w){var s=document.createElement('span');s.className='w';s.textContent=w;h.appendChild(s);h.appendChild(document.createTextNode(' '))});h.appendChild(document.createElement('br'));
  b.forEach(function(w,i){var s=document.createElement('span');s.className='w hl'+(i===b.length-1?' gone':'');s.textContent=w;h.appendChild(s);h.appendChild(document.createTextNode(' '))});
  $$('.w',h).forEach(function(s,i){s.style.animationDelay=(i*.08+(i>=a.length?.18:0))+'s'})}}
var towns=S.towns&&S.towns.length?S.towns:[S.city];
var ft=$('#foot-towns');towns.forEach(function(t){var x=document.createElement('a');x.href='#areas';x.textContent=t;ft.appendChild(x)});

/* ---------- 2. Nav ---------- */
var nav=$('#nav'),burger=$('#burger'),drawer=$('#drawer');
function onScroll(){nav.classList.toggle('solid',scrollY>40||!drawer.hidden)}addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!o));drawer.hidden=o;onScroll()});
$$('a',drawer).forEach(function(x){x.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');drawer.hidden=true;onScroll()})});

/* ---------- 3. Hero truck: drives in, parks, "gone" poof, drives off on scroll ---------- */
var truck=$('#truck'),road=$('.road');
setTimeout(function(){truck.style.setProperty('--tx',(innerWidth<640?'8vw':'52vw'))},300);
setTimeout(function(){road.style.setProperty('--wheel','paused')},1900);
var gone=$('.gone');function poof(){if(reduce||!gone)return;gone.classList.remove('poof');void gone.offsetWidth;gone.classList.add('poof')}
setTimeout(function(){poof();setInterval(poof,8000)},4500);
addEventListener('scroll',function(){var p=Math.min(scrollY/innerHeight,1);if(p>0.05){road.style.setProperty('--wheel','running');truck.style.transition='transform .2s linear';truck.style.setProperty('--tx','calc('+(innerWidth<640?'8vw':'52vw')+' + '+(p*110)+'vw)')}},{passive:true});
/* Slots-left pill counts down through the day */
var hr=new Date().getHours(),left=Math.max(1,Math.min(5,Math.round((18-hr)/3)));$('#slots-left').textContent=left+' same-day pickup'+(left>1?'s':'')+' left today';

/* ---------- 4. Reveal + count-up ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);$$('.count',e.target).forEach(countUp)}})},{threshold:.15});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
function countUp(el){if(el.dataset.done)return;el.dataset.done=1;var to=+el.dataset.to,t0=null;if(reduce){el.textContent=to;return}function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}

/* ---------- 5. Load the truck ---------- */
var ICON={
 couch:'<path d="M8 30v-8a6 6 0 0 1 12 0v4h24v-4a6 6 0 0 1 12 0v8a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#ff6b4a" stroke="#111418" stroke-width="3"/><path d="M20 26V16h24v10" fill="#ff8c70" stroke="#111418" stroke-width="3"/><path d="M14 34v6M50 34v6" stroke="#111418" stroke-width="3"/>',
 mattress:'<rect x="6" y="20" width="52" height="18" rx="6" fill="#f6f3ec" stroke="#111418" stroke-width="3"/><path d="M14 29h36" stroke="#111418" stroke-width="2" stroke-dasharray="3 4"/><path d="M10 38v4M54 38v4" stroke="#111418" stroke-width="3"/>',
 fridge:'<rect x="18" y="4" width="28" height="54" rx="5" fill="#e7e9ec" stroke="#111418" stroke-width="3"/><path d="M18 24h28M24 12v6M24 30v8" stroke="#111418" stroke-width="3"/>',
 washer:'<rect x="12" y="8" width="40" height="48" rx="5" fill="#e7e9ec" stroke="#111418" stroke-width="3"/><circle cx="32" cy="36" r="11" fill="#3ddc97" stroke="#111418" stroke-width="3"/><path d="M18 16h8" stroke="#111418" stroke-width="3"/>',
 tv:'<rect x="6" y="12" width="52" height="32" rx="4" fill="#2d333b" stroke="#111418" stroke-width="3"/><path d="M24 52h16M32 44v8" stroke="#111418" stroke-width="3"/><path d="M12 18l10 10" stroke="#5b6573" stroke-width="3"/>',
 boxes:'<rect x="8" y="30" width="24" height="22" fill="#c49a6c" stroke="#111418" stroke-width="3"/><rect x="32" y="30" width="24" height="22" fill="#b0855a" stroke="#111418" stroke-width="3"/><rect x="18" y="10" width="26" height="20" fill="#c49a6c" stroke="#111418" stroke-width="3"/>',
 table:'<path d="M6 22h52v6H6z" fill="#b0855a" stroke="#111418" stroke-width="3"/><path d="M12 28v22M52 28v22" stroke="#111418" stroke-width="4"/>',
 hottub:'<rect x="6" y="22" width="52" height="28" rx="8" fill="#3ddc97" stroke="#111418" stroke-width="3"/><path d="M14 22c4-8 8 0 12-8M30 22c4-8 8 0 12-8" stroke="#111418" stroke-width="2.5" fill="none"/>',
 yard:'<path d="M8 50h48" stroke="#111418" stroke-width="3"/><path d="M16 50c0-14 6-22 10-30 4 8 10 16 10 30M34 50c0-10 6-16 10-22 4 6 8 12 8 22" fill="#3ddc97" stroke="#111418" stroke-width="3"/>'};
var ITEMS=[['couch','Couch',2.5],['mattress','Mattress set',1.5],['fridge','Fridge',1.8],['washer','Washer / dryer',1.2],['tv','TV',.5],['boxes','Boxes / bags',.8],['table','Table & chairs',1.6],['yard','Yard debris',2],['hottub','Hot tub',6]];
var P=S.pricing||{minimum:99,fullLoad:649,truckCubicYards:15},cap=P.truckCubicYards,load={},list=$('#items');
function svg(k){return '<svg viewBox="0 0 64 64" aria-hidden="true">'+ICON[k]+'</svg>'}
ITEMS.forEach(function(it){var b=document.createElement('button');b.type='button';b.className='item';b.dataset.k=it[0];
  b.innerHTML=svg(it[0])+'<span></span><small></small><span class="qty"></span>';b.children[1].textContent=it[1];b.children[2].textContent='~'+it[2]+' yd³';
  b.setAttribute('aria-label','Add '+it[1]);list.appendChild(b);dragify(b,it)});
function vol(){return ITEMS.reduce(function(s,it){return s+(load[it[0]]||0)*it[2]},0)}
function price(v){if(!v)return 0;var f=v/cap,full=Math.floor(f),rest=f-full;return Math.max(P.minimum,Math.round((full*P.fullLoad+rest*P.fullLoad*.98+ (rest>0?20:0))/5)*5)}
function sizeLabel(f){if(!f)return'Empty';if(f<=.13)return'Minimum';if(f<=.27)return'¼ truck';if(f<=.52)return'½ truck';if(f<=.77)return'¾ truck';if(f<=1)return'Full truck';return (Math.ceil(f*4)/4).toString().replace('.25','¼').replace('.5','½').replace('.75','¾')+' trucks'}
var shown=0,raf;
function render(dropKey){var v=vol(),f=v/cap,p=price(v);$('#bed-fill').style.height=Math.min(f,1)*100+'%';$('#size').textContent=sizeLabel(f);$('#bed-empty').hidden=v>0;
  cancelAnimationFrame(raf);var from=shown,t0=null;(function a(t){if(!t0)t0=t;var k=Math.min((t-t0)/450,1),val=Math.round(from+(p-from)*(1-Math.pow(1-k,3)));$('#price').textContent='$'+val.toLocaleString();if(k<1)raf=requestAnimationFrame(a);else shown=p})(performance.now());
  var ul=$('#list');ul.innerHTML='';ITEMS.forEach(function(it){var q=load[it[0]];var btn=$('.item[data-k='+it[0]+']');btn.classList.toggle('has',!!q);btn.querySelector('.qty').textContent=q?'×'+q:'';
    if(q){var li=document.createElement('li');li.innerHTML='<span></span><button type="button" aria-label="Remove one">−</button>';li.firstChild.textContent=it[1]+(q>1?' ×'+q:'');var rb=li.lastChild;rb.style.cssText='background:none;border:0;color:#ffd23f;font:800 18px Archivo;cursor:pointer;padding:0 6px';rb.addEventListener('click',function(){load[it[0]]--;if(!load[it[0]])delete load[it[0]];rebuildStack();render()});ul.appendChild(li)}});
  if(dropKey){var c=document.createElement('span');c.className='chip';c.innerHTML=svg(dropKey);$('#stack').appendChild(c)}}
function rebuildStack(){var st=$('#stack');st.innerHTML='';ITEMS.forEach(function(it){for(var i=0;i<(load[it[0]]||0);i++){var c=document.createElement('span');c.className='chip';c.style.animation='none';c.innerHTML=svg(it[0]);st.appendChild(c)}})}
function add(k){load[k]=(load[k]||0)+1;render(k);var bed=$('#bed');bed.classList.add('over');setTimeout(function(){bed.classList.remove('over')},220)}
$('#clear').addEventListener('click',function(){load={};$('#stack').innerHTML='';render()});
function dragify(b,it){var sx,sy,ghost=null,moved=false,bed=$('#bed');
  b.addEventListener('pointerdown',function(e){if(e.button)return;sx=e.clientX;sy=e.clientY;moved=false;b.setPointerCapture(e.pointerId)});
  b.addEventListener('pointermove',function(e){if(sx==null)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){moved=true;ghost=document.createElement('div');ghost.className='ghost';ghost.innerHTML=svg(it[0]).replace('<svg','<svg width="70" height="70"');document.body.appendChild(ghost)}
    if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';var r=bed.getBoundingClientRect();bed.classList.toggle('over',e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)}});
  function end(e){if(sx==null)return;var r=bed.getBoundingClientRect(),inBed=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;
    if(ghost){ghost.remove();ghost=null;bed.classList.remove('over');if(inBed)add(it[0])}else if(e.type==='pointerup')add(it[0]);sx=null}
  b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();add(it[0])}})}
render();
$('#book-load').addEventListener('click',function(){var m=$('#bm');var txt=ITEMS.filter(function(it){return load[it[0]]}).map(function(it){return it[1]+(load[it[0]]>1?' ×'+load[it[0]]:'')}).join(', ');if(txt)m.value=txt+'. Online price: '+$('#price').textContent+' ('+$('#size').textContent+')'});

/* ---------- 6. Before / after ---------- */
var ba=$('#ba'),br=$('#ba-range');function setBA(){ba.style.setProperty('--pos',br.value+'%')}br.addEventListener('input',setBA);
var baDone=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!baDone&&!reduce){baDone=true;var t0=null;(function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1800,1);br.value=60-Math.sin(p*Math.PI*2)*28*(1-p);setBA();if(p<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.5}).observe(ba);

/* ---------- 7. Donut ---------- */
var C=2*Math.PI*80;new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();$$('#donut .arc').forEach(function(c,i){var p=+c.dataset.p/100*C,off=-(+c.dataset.o/100)*C;c.style.strokeDashoffset=off;setTimeout(function(){c.style.strokeDasharray=p+' '+C},i*250)})},{threshold:.4}).observe($('#donut'));

/* ---------- 8. Areas ---------- */
var tw=$('#towns'),mins=[0,25,20,30,20,30,30,30];
function pick(i){var t=towns[i];$$('[data-town-current]').forEach(function(el){el.textContent=t});var b=$('#town-blurb');b.style.opacity=0;
  setTimeout(function(){b.textContent=i===0?'Same-day pickup across '+t+', usually within 3 hours of booking. Pick your town for local details.':'Our trucks reach '+t+' in about '+(mins[i%mins.length]||30)+' minutes. Same-day pickup, same flat truck-load pricing, same donate-first promise.';b.style.opacity=1},180);
  $$('button',tw).forEach(function(x,j){x.setAttribute('aria-selected',String(i===j))})}
towns.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=t;b.addEventListener('click',function(){pick(i)});tw.appendChild(b)});pick(0);

/* ---------- 9. Booking ---------- */
var days=$('#days'),slots=$('#slots'),sel={d:null,s:null},WIN=[['8–10 AM',8],['10–12 PM',10],['12–2 PM',12],['2–4 PM',14],['4–6 PM',16],['6–8 PM',18]];
var now=new Date(),DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
for(var i=0;i<5;i++){var d=new Date(now);d.setDate(now.getDate()+i);var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');
  b.innerHTML='<small></small><b></b>';b.children[0].textContent=i===0?'Today':i===1?'Tmrw':DN[d.getDay()];b.children[1].textContent=d.getDate();b.dataset.i=i;b.dataset.label=(i===0?'Today':i===1?'Tomorrow':DN[d.getDay()]+' '+(d.getMonth()+1)+'/'+d.getDate());
  b.addEventListener('click',function(){pickDay(+this.dataset.i)});days.appendChild(b)}
function pickDay(i){sel.d=i;sel.s=null;$$('button',days).forEach(function(x,j){x.setAttribute('aria-checked',String(i===j))});slots.innerHTML='';
  WIN.forEach(function(w,k){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.innerHTML='<span></span><small></small>';b.children[0].textContent=w[0];
    var past=i===0&&w[1]<=now.getHours()+1,full=(i*7+k*3)%5===0&&!past;b.disabled=past||full;b.children[1].textContent=past?'':full?'Booked':(i===0?'Same day':'Open');
    b.addEventListener('click',function(){sel.s=w[0];$$('button',slots).forEach(function(x){x.setAttribute('aria-checked',String(x===b))});upd()});slots.appendChild(b)});upd()}
function upd(){var lbl=$$('button',days)[sel.d].dataset.label;$('#sel').textContent=sel.s?lbl+', '+sel.s:lbl+': pick a window'}
pickDay(0);if(!$$('button:not([disabled])',slots).length)pickDay(1);
$('#bform').addEventListener('submit',function(e){e.preventDefault();var ok=true;['#bn','#bp'].forEach(function(s){var el=$(s),bad=!el.value.trim();el.classList.toggle('bad',bad);if(bad)ok=false});var m=$('#bmsg');
  if(!sel.s){m.textContent='Pick an arrival window first.';m.className='fine';return}if(!ok){m.textContent='Add your name and mobile so we can text you.';m.className='fine';return}
  m.textContent='Booked! '+$('#sel').textContent+'. In the live site, '+$('#bn').value.trim().split(' ')[0]+' gets a text right now. (Demo: nothing was sent.)';m.className='fine ok';e.target.reset()});
})();
