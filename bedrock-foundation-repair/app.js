/* Bedrock template engine + interactions. All business details come from site.config.js */
(function(){'use strict';
var S=window.SITE||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,NS='http://www.w3.org/2000/svg';

/* ---------- 1. Template fill ---------- */
$$('[data-site]').forEach(function(el){var v=S[el.getAttribute('data-site')];if(v!=null)el.textContent=v});
$$('.lede [data-site=warranty]').forEach(function(el){el.textContent=el.textContent.charAt(0).toLowerCase()+el.textContent.slice(1)});
var tel='tel:+1'+String(S.phone||'').replace(/\D/g,'');$$('[data-tel]').forEach(function(a){a.href=tel});
if(S.colors){var rs=document.documentElement.style;Object.keys(S.colors).forEach(function(k){rs.setProperty('--'+k,S.colors[k])});var tc=$('meta[name=theme-color]');if(tc&&S.colors.charcoal)tc.content=S.colors.charcoal}
if(S.name)document.title=S.name+' | Foundation Repair in '+S.city+', '+S.stateAbbr;
if(S.tagline){var parts=S.tagline.split(/(?<=[.!?])\s+/);if(parts.length===2){$('#headline .l1').textContent=parts[0];$('#headline .l2').textContent=parts[1]}}
var towns=S.towns&&S.towns.length?S.towns:[S.city];
var ft=$('#foot-towns');towns.forEach(function(t){var a=document.createElement('a');a.href='#areas';a.textContent=t;ft.appendChild(a)});

/* ---------- 2. Nav ---------- */
var nav=$('#nav'),burger=$('#burger'),drawer=$('#drawer');
function onScroll(){nav.classList.toggle('solid',scrollY>40||!drawer.hidden)}addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!o));drawer.hidden=o;onScroll()});
$$('a',drawer).forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');drawer.hidden=true;onScroll()})});

/* ---------- 3. Hero: scroll drives piers down to bedrock, house lifts level, cracks close ---------- */
var hero=$('.hero'),house=$('#house'),shafts=$$('.pier .shaft'),cracks=$$('.crack'),bubble=$('#bubble'),lread=$('#level-read b'),lline=$('#level-line');
var autoP=null;
function scene(p){p=Math.max(0,Math.min(1,p));
  var drive=Math.min(1,p/.55),lift=Math.max(0,(p-.55)/.4);lift=Math.min(1,lift);
  shafts.forEach(function(s,i){var d=(195)*Math.min(1,Math.max(0,drive*1.15-i*.08));s.setAttribute('height',d)});
  var tilt=2.4*(1-lift),drop=14*(1-lift);house.setAttribute('transform','translate(0 '+drop+') rotate('+tilt+' 300 230)');
  cracks.forEach(function(c){c.style.opacity=1-lift});lline.style.opacity=lift>.95?1:0;
  bubble.style.left='calc(50% - 14px + '+(tilt*22)+'px)';lread.textContent=tilt.toFixed(1)+'°';
  $('#ss1').classList.toggle('on',p<.2);$('#ss2').classList.toggle('on',p>=.2&&p<.8);$('#ss3').classList.toggle('on',p>=.8)}
function heroScroll(){if(innerWidth<1000)return;var r=hero.getBoundingClientRect(),tot=hero.offsetHeight-innerHeight;if(tot>0)scene(-r.top/tot)}
if(innerWidth>=1000){addEventListener('scroll',heroScroll,{passive:true});heroScroll()}
else{/* phones: play the repair once it is visible */scene(0);new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();if(reduce){scene(1);return}var t1=null;setTimeout(function(){(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/4200,1);scene(p);if(p<1)requestAnimationFrame(f)})(performance.now())},900)},{threshold:.5}).observe($('#scene'))}
/* The level bubble also follows the pointer on the hero, for fun */
$('.level').addEventListener('pointermove',function(e){var r=this.getBoundingClientRect();bubble.style.left=Math.max(0,Math.min(152,e.clientX-r.left-14))+'px'});

/* ---------- 4. Reveal + count-up ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
function countUp(el){var to=+el.dataset.to,t1=null;if(reduce){el.textContent=to.toLocaleString();return}(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1500,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)})(performance.now())}
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target)}})});$$('.count').forEach(function(el){cio.observe(el)});

/* ---------- 5. Crack decoder ---------- */
var BRICK='<pattern id="bk" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#b5654a"/><path d="M0 0h40M0 10h40M20 0v10M0 10v10M40 10v10" stroke="#e8ddd0" stroke-width="2"/></pattern>';
var BLOCK='<pattern id="bl" width="60" height="30" patternUnits="userSpaceOnUse"><rect width="60" height="30" fill="#a9a49b"/><path d="M0 0h60M0 15h60M30 0v15M0 15v15M60 15v15" stroke="#8f8a81" stroke-width="2"/></pattern>';
var SIGNS=[
 {k:'stair',t:'Stair-step cracks in brick',sev:55,l:'Moderate',p:'A crack that zig-zags along the mortar joints usually means one corner of the house is settling faster than the rest.',fix:'Steel piers under the settling corner to lift and hold it.',art:'<defs>'+BRICK+'</defs><rect width="320" height="200" fill="url(#bk)"/><path class="draw" d="M90 20h20v20h20v20h20v20h20v20h20v20h20v20" fill="none" stroke="#17191c" stroke-width="5"/>'},
 {k:'horiz',t:'Horizontal crack in a block wall',sev:85,l:'Serious',p:'Soil pressure from outside is pushing the wall inward. Left alone, the wall can bow and eventually fail.',fix:'Wall anchors or carbon fiber straps to stop the push and pull it back.',art:'<defs>'+BLOCK+'</defs><rect width="320" height="200" fill="url(#bl)"/><path class="draw" d="M0 105 C80 112 240 112 320 105" fill="none" stroke="#17191c" stroke-width="6"/>'},
 {k:'vert',t:'Vertical crack in poured concrete',sev:25,l:'Usually minor',p:'Often just shrinkage as the concrete cured. Worth sealing so water stays out, and worth watching for widening.',fix:'Seal the crack; monitor with a crack gauge.',art:'<rect width="320" height="200" fill="#c4c0b8"/><path class="draw" d="M160 0 L156 50 L163 100 L157 150 L161 200" fill="none" stroke="#17191c" stroke-width="4"/>'},
 {k:'doors',t:'Doors and windows sticking',sev:50,l:'Moderate',p:'When frames go out of square, the foundation under them has usually moved. Look for drywall cracks at the corners too.',fix:'Find and stabilize the moving section, often with piers.',art:'<rect width="320" height="200" fill="#ece6da"/><g transform="rotate(-4 160 110)"><rect x="110" y="30" width="100" height="170" fill="#8a5a3a"/><circle cx="195" cy="120" r="6" fill="#e2b04a"/></g><path class="draw" d="M210 30l30-25M110 30L80 5" stroke="#17191c" stroke-width="3" fill="none"/>'},
 {k:'slope',t:'Sloping or bouncy floors',sev:45,l:'Moderate',p:'In crawl space homes, this usually means beams or posts underneath are sagging or sitting on wet, soft soil.',fix:'Adjustable steel crawl space supports, often with encapsulation.',art:'<rect width="320" height="200" fill="#ece6da"/><path d="M0 120 L320 160 V200 H0z" fill="#b07a4f"/><circle class="roll" cx="40" cy="112" r="8" fill="#3f6d8e"/><path class="draw" d="M20 60 L300 100" stroke="#e2602b" stroke-width="3" stroke-dasharray="8 6" fill="none"/>'},
 {k:'bow',t:'Basement wall bowing in',sev:95,l:'Urgent',p:'The wall is already moving. This is the stage to act on quickly, before cracks widen and water follows.',fix:'Wall anchors or steel I-beams, tightened over time to straighten the wall.',art:'<defs>'+BLOCK+'</defs><rect width="320" height="200" fill="url(#bl)"/><path d="M60 0 Q140 100 60 200" fill="none" stroke="#17191c" stroke-opacity=".35" stroke-width="40"/><path class="draw" d="M0 100 C100 120 220 120 320 100" fill="none" stroke="#17191c" stroke-width="5"/>'}];
var signs=$('#signs');
SIGNS.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.className='sign';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');
  b.innerHTML='<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+s.art.replace(/id="(bk|bl)"/g,'id="$1'+i+'"').replace(/url\(#(bk|bl)\)/g,'url(#$1'+i+')').replace(/class="draw"/g,'')+'</svg><span></span>';b.lastChild.textContent=s.t;
  b.addEventListener('click',function(){decode(i)});signs.appendChild(b)});
function decode(i){var s=SIGNS[i];$$('.sign',signs).forEach(function(b,j){b.setAttribute('aria-checked',String(i===j))});
  $('#dec-art').innerHTML=s.art;$('#sev').style.width=s.sev+'%';$('#sev-l').textContent=s.l;$('#dec-h').textContent=s.t;$('#dec-p').textContent=s.p;$('#dec-fix').textContent=s.fix;
  var roll=$('#dec-art .roll');if(roll&&!reduce){var t1=null;(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1600,1),x=40+p*240;roll.setAttribute('cx',x);roll.setAttribute('cy',112+p*240*40/320);if(p<1)requestAnimationFrame(f)})(performance.now())}}
decode(0);
$('#dec-cta').addEventListener('click',function(){var cur=$$('.sign',signs).findIndex(function(b){return b.getAttribute('aria-checked')==='true'});var box=$('#checks input[data-k="'+SIGNS[cur].k+'"]');if(box)box.checked=true});

/* ---------- 6. Repair method tabs ---------- */
var TABS=[
 {h:'Steel push piers',p:'Steel tubes driven through the soft clay to bedrock or load-bearing soil, then used to lift the house back toward level and hold it there for good.',f:['Installed in 1 to 2 days','Driven to verified load-bearing depth','Each pier load-tested on install'],art:'<rect width="400" height="280" fill="#22262a"/><rect y="0" width="400" height="90" fill="#3a3f44"/><rect x="60" y="40" width="280" height="50" fill="#ece6da"/><rect y="90" width="400" height="130" fill="#8b5a3c"/><rect y="220" width="400" height="60" fill="#4b4f55"/><rect class="pdrive" x="96" y="90" width="12" height="0" fill="#c8ccd0"/><rect class="pdrive" x="194" y="90" width="12" height="0" fill="#c8ccd0"/><rect class="pdrive" x="292" y="90" width="12" height="0" fill="#c8ccd0"/><g fill="#e2602b"><rect x="84" y="86" width="36" height="8"/><rect x="182" y="86" width="36" height="8"/><rect x="280" y="86" width="36" height="8"/></g>'},
 {h:'Wall anchors',p:'Steel plates on the inside of the wall connect through to earth anchors buried in stable soil outside. Tightened over time, they stop the push and pull the wall back.',f:['No excavation of the whole wall','Adjustable for years','Ideal for horizontal cracks'],art:'<rect width="400" height="280" fill="#22262a"/><rect x="0" y="0" width="190" height="280" fill="#8b5a3c"/><rect x="190" y="20" width="30" height="240" fill="#a9a49b"/><rect class="rod" x="80" y="136" width="110" height="8" fill="#c8ccd0"/><rect x="60" y="120" width="30" height="40" fill="#5a5f64"/><rect x="220" y="122" width="22" height="36" fill="#e2602b"/>'},
 {h:'Carbon fiber straps',p:'Straps ten times stronger than steel, bonded to the wall with structural epoxy. Slim, clean and paintable, for walls that have just started to move.',f:['Installs in a day','Nearly invisible once painted','No digging outside'],art:'<rect width="400" height="280" fill="#a9a49b"/><path d="M0 70h400M0 140h400M0 210h400M100 0v70M300 0v70M200 70v70M100 140v70M300 140v70M200 210v70" stroke="#8f8a81" stroke-width="3"/><g class="straps" fill="#17191c"><rect x="80" y="0" width="18" height="280"/><rect x="190" y="0" width="18" height="280"/><rect x="300" y="0" width="18" height="280"/></g>'},
 {h:'Crawl space supports',p:'Adjustable steel jacks set on engineered footings under sagging beams. Paired with a vapor barrier, they firm up bouncy floors and keep the crawl space dry.',f:['Adjustable as the house settles','Pairs with encapsulation','Fixes bouncy, sloping floors'],art:'<rect width="400" height="280" fill="#22262a"/><rect x="0" y="40" width="400" height="30" fill="#b07a4f"/><rect y="230" width="400" height="50" fill="#5a4636"/><g fill="#c8ccd0"><rect class="jack" x="90" y="70" width="14" height="160"/><rect class="jack" x="200" y="70" width="14" height="160"/><rect class="jack" x="310" y="70" width="14" height="160"/></g><g fill="#e2602b"><rect x="78" y="222" width="38" height="10"/><rect x="188" y="222" width="38" height="10"/><rect x="298" y="222" width="38" height="10"/></g>'}];
function tab(i){var t=TABS[i];$$('#tabs button').forEach(function(b,j){b.setAttribute('aria-selected',String(i===j))});var art=$('#tab-art');art.innerHTML=t.art;
  $('#tab-h').textContent=t.h;$('#tab-p').textContent=t.p;var ul=$('#tab-f');ul.innerHTML='';t.f.forEach(function(x){var li=document.createElement('li');li.textContent=x;ul.appendChild(li)});
  var panel=$('#panel');panel.classList.remove('fade');void panel.offsetWidth;panel.classList.add('fade');
  $$('.pdrive',art).forEach(function(r,k){var t1=null,d=reduce?0:300+k*250;setTimeout(function(){(function f(tt){if(!t1)t1=tt;var p=Math.max(0,Math.min((tt-t1)/900,1));r.setAttribute('height',Math.max(0,150*p));if(p<1)requestAnimationFrame(f)})(performance.now())},d)})}
$$('#tabs button').forEach(function(b){b.addEventListener('click',function(){tab(+b.dataset.t)})});tab(0);
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();tab(0)}},{threshold:.4}).observe($('#panel'));

/* ---------- 7. Before / after ---------- */
var ba=$('#ba'),br=$('#ba-range');function setBA(){ba.style.setProperty('--pos',br.value+'%')}br.addEventListener('input',setBA);
var bd=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!bd&&!reduce){bd=true;var t1=null;(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1800,1);br.value=55-Math.sin(p*Math.PI*2)*28*(1-p);setBA();if(p<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.5}).observe(ba);

/* ---------- 8. Areas ---------- */
var tw=$('#towns');function pick(i){var t=towns[i];$$('[data-town-current]').forEach(function(el){el.textContent=t});var b=$('#town-blurb');b.style.opacity=0;
  setTimeout(function(){b.textContent=i===0?'Our crews and equipment are based in '+t+'. Free inspections across the region; pick your town for local details.':'Free inspections in '+t+' and the surrounding area, with the same crews and the same '+(S.warranty||'warranty').toLowerCase()+'.';b.style.opacity=1},180);
  $$('button',tw).forEach(function(x,j){x.setAttribute('aria-selected',String(i===j))})}
towns.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=t;b.addEventListener('click',function(){pick(i)});tw.appendChild(b)});pick(0);

/* ---------- 9. Inspection form ---------- */
var ck=$('#checks');SIGNS.forEach(function(s){var l=document.createElement('label');l.className='ck';l.innerHTML='<input type="checkbox"/><span></span>';l.firstChild.dataset.k=s.k;l.lastChild.textContent=s.t;ck.appendChild(l)});
$('#iform').addEventListener('submit',function(e){e.preventDefault();var ok=true;['#in','#ip'].forEach(function(s){var el=$(s),bad=!el.value.trim();el.classList.toggle('bad',bad);if(bad)ok=false});var m=$('#imsg');
  if(!ok){m.textContent='Add your name and phone so a specialist can call.';m.className='fine';return}
  var n=$$('#checks input:checked').length;m.textContent='Booked, '+$('#in').value.trim().split(' ')[0]+'. '+(n?n+' sign'+(n>1?'s':'')+' noted. ':'')+'In the live site a specialist calls to set a time. (Demo: nothing was sent.)';m.className='fine ok';e.target.reset()});
})();
