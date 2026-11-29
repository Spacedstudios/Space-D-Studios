/* Hollowcrest template engine + interactions. All business details come from site.config.js */
(function(){'use strict';
var S=window.SITE||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Template fill ---------- */
$$('[data-site]').forEach(function(el){var v=S[el.getAttribute('data-site')];if(v!=null)el.textContent=v});
var tel='tel:+1'+String(S.phone||'').replace(/\D/g,'');
$$('[data-tel]').forEach(function(a){a.href=tel});
if(S.colors){var root=document.documentElement.style;Object.keys(S.colors).forEach(function(k){root.setProperty('--'+k,S.colors[k])});
  var tc=$('meta[name=theme-color]');if(tc&&S.colors.forest)tc.content=S.colors.forest}
if(S.name){document.title=S.name+' | Tree Removal in '+S.city+', '+S.stateAbbr}
if(S.tagline){var parts=S.tagline.split(/(?<=\.)\s+/),h=$('.hero h1');
  if(h&&parts.length===2){h.innerHTML='<span class="line"></span> <em class="line"></em>';h.children[0].textContent=parts[0];h.children[1].textContent=parts[1]}}
var towns=S.towns&&S.towns.length?S.towns:[S.city];
var ft=$('#foot-towns');if(ft)towns.forEach(function(t){var a=document.createElement('a');a.href='#areas';a.textContent=t;ft.appendChild(a)});

/* ---------- 2. Nav ---------- */
var nav=$('#nav'),burger=$('#burger'),drawer=$('#drawer');
function onScroll(){nav.classList.toggle('solid',scrollY>40||!drawer.hidden)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!o));drawer.hidden=o;onScroll()});
$$('a',drawer).forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');drawer.hidden=true;onScroll()})});

/* ---------- 3. Hero forest canvas: layered ridges, parallax, drifting leaves ---------- */
var cv=$('#forest'),cx=cv.getContext('2d'),W,H,dpr,layers=[],leaves=[],mx=0,my=0,tmx=0,tmy=0;
function rnd(a,b){return a+Math.random()*(b-a)}
function build(){dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  layers=[];var cols=['#3c6a55','#2b5443','#1f4334','#153527','#0e2a20'];
  for(var l=0;l<5;l++){var base=H*(.42+l*.11),trees=[],x=-40;
    while(x<W+60){var th=rnd(50,140)*(1+l*.35),tw=th*rnd(.28,.38);trees.push({x:x,h:th,w:tw,sway:rnd(0,6.28)});x+=tw*rnd(.5,.9)}
    var ridge=[];for(var i=0;i<=24;i++)ridge.push(base+Math.sin(i*.7+l*2)*18+Math.sin(i*1.9+l)*10);
    layers.push({base:base,trees:trees,ridge:ridge,col:cols[l],depth:(l+1)*6})}
  leaves=[];var n=Math.round(W/40);for(var k=0;k<n;k++)leaves.push(newLeaf(true))}
function newLeaf(any){return{x:rnd(-50,W),y:any?rnd(-H,H):-20,s:rnd(4,9),vy:rnd(.4,1.1),vx:rnd(.2,.9),r:rnd(0,6.28),vr:rnd(-.03,.03),c:Math.random()<.5?'#e8a54b':'#c97a3a'}}
function draw(t){
  mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;
  var g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a2b3f');g.addColorStop(.35,'#6a4b46');g.addColorStop(.6,'#c98a5a');g.addColorStop(.75,'#3c5a48');g.addColorStop(1,'#0e2a20');
  cx.fillStyle=g;cx.fillRect(0,0,W,H);
  var sy=H*.5-scrollY*.15;var sg=cx.createRadialGradient(W*.68,sy,0,W*.68,sy,H*.45);sg.addColorStop(0,'rgba(255,214,150,.9)');sg.addColorStop(.12,'rgba(255,190,120,.45)');sg.addColorStop(1,'rgba(255,190,120,0)');
  cx.fillStyle=sg;cx.fillRect(0,0,W,H);
  layers.forEach(function(L,li){var ox=mx*L.depth,oy=my*L.depth*.4+scrollY*(.05*(5-li));cx.save();cx.translate(ox,oy);cx.fillStyle=L.col;
    cx.beginPath();cx.moveTo(-60,H+60);var step=(W+120)/24;L.ridge.forEach(function(y,i){cx.lineTo(-60+i*step,y)});cx.lineTo(W+60,H+60);cx.fill();
    L.trees.forEach(function(tr){var by=L.base+Math.sin(tr.x*.01+li)*14+10,sw=reduce?0:Math.sin(t*.0008+tr.sway)*tr.h*.015;
      cx.beginPath();cx.moveTo(tr.x-tr.w/2,by);cx.lineTo(tr.x+sw,by-tr.h);cx.lineTo(tr.x+tr.w/2,by);cx.fill();
      cx.beginPath();cx.moveTo(tr.x-tr.w*.38,by-tr.h*.3);cx.lineTo(tr.x+sw*.7,by-tr.h*.95);cx.lineTo(tr.x+tr.w*.38,by-tr.h*.3);cx.fill()});
    cx.restore();
    if(li===1){cx.fillStyle='rgba(245,225,200,.07)';cx.fillRect(0,L.base-40,W,120)}});
  leaves.forEach(function(f,i){f.y+=f.vy;f.x+=f.vx+Math.sin(t*.001+i)*.4+mx*.02;f.r+=f.vr;if(f.y>H+20||f.x>W+40)leaves[i]=newLeaf(false);
    cx.save();cx.translate(f.x,f.y);cx.rotate(f.r);cx.fillStyle=f.c;cx.globalAlpha=.85;cx.beginPath();cx.ellipse(0,0,f.s,f.s*.45,0,0,6.28);cx.fill();cx.restore()});
  if(!reduce&&heroVisible)requestAnimationFrame(draw)}
var heroVisible=true;
new IntersectionObserver(function(e){var was=heroVisible;heroVisible=e[0].isIntersecting;if(heroVisible&&!was&&!reduce)requestAnimationFrame(draw)}).observe($('.hero'));
addEventListener('pointermove',function(e){tmx=(e.clientX/innerWidth-.5)*2;tmy=(e.clientY/innerHeight-.5)*2},{passive:true});
var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){build();if(reduce)draw(0)},150)});
build();requestAnimationFrame(draw);

/* ---------- 4. Reveal + count-up ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
function countUp(el){var to=parseFloat(el.dataset.to),dec=+(el.dataset.dec||0),t0=null;if(reduce||!to){el.textContent=to.toLocaleString(undefined,{minimumFractionDigits:dec});return}
  function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1600,1),e=1-Math.pow(1-p,3);el.textContent=(to*e).toLocaleString(undefined,{minimumFractionDigits:dec,maximumFractionDigits:dec});if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
setTimeout(function(){$$('.count').forEach(countUp)},1100);

/* ---------- 5. Card tilt + spotlight ---------- */
if(matchMedia('(hover:hover)').matches&&!reduce)$$('[data-tilt]').forEach(function(c){
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.transform='rotateX('+((.5-y)*8)+'deg) rotateY('+((x-.5)*10)+'deg) translateY(-4px)';c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});
  c.addEventListener('pointerleave',function(){c.style.transform=''})});

/* ---------- 6. Estimator ---------- */
var P=S.pricing||{base:350,perFoot:14,perInch:9,nearHouse:1.35,overHouse:1.8,craneAdd:900,stump:225,haulAway:150};
var hI=$('#h'),dI=$('#d'),stump=$('#stump'),haul=$('#haul'),where='open',shown=0;
function money(n){return '$'+(Math.round(n/50)*50).toLocaleString()}
function fill(r){r.style.setProperty('--fill',((r.value-r.min)/(r.max-r.min)*100)+'%')}
var crownEl=$('#crown'),trunk=$('#trunk');
(function(){var spots=[[0,-1,1],[-.55,-.7,.8],[.55,-.7,.8],[-.3,-.35,.85],[.35,-.35,.85],[0,-.55,.9],[-.7,-.25,.6],[.7,-.25,.6]];
  spots.forEach(function(s,i){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.dataset.s=s.join(',');c.setAttribute('fill',i%3?'#2f6247':'#3d7a58');crownEl.appendChild(c)})})();
var ruler=$('#ruler');[20,40,60,80,100].forEach(function(ft){var y=300-ft*2.6;var t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x','392');t.setAttribute('y',y+3);t.setAttribute('text-anchor','end');t.textContent=ft+' ft';
  var l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1','8');l.setAttribute('x2','360');l.setAttribute('y1',y);l.setAttribute('y2',y);l.setAttribute('stroke','rgba(245,239,226,.07)');l.setAttribute('stroke-dasharray','4 6');ruler.appendChild(l);ruler.appendChild(t)});
function drawTree(h,d){var px=h*2.6,tx=where==='open'?250:where==='near'?170:120,lean=where==='over'?-28:0,tw=Math.max(4,d*.45),top=300-px,cw=Math.max(24,px*.32);
  trunk.setAttribute('d','M'+(tx-tw)+' 300 Q'+(tx-tw*.6)+' '+(300-px*.5)+' '+(tx+lean-tw*.3)+' '+(top+cw*.4)+' L'+(tx+lean+tw*.3)+' '+(top+cw*.4)+' Q'+(tx+tw*.6)+' '+(300-px*.5)+' '+(tx+tw)+' 300Z');
  var hx=tx+lean,hy=Math.max(40,top-10);$('#boom').setAttribute('d','M334 '+(hy-20)+' L'+(hx)+' '+hy);$('#hook').setAttribute('d','M'+hx+' '+hy+'V'+(top+cw*.3));$('#crane path').setAttribute('d','M330 300V'+(hy-24)+'h8V300');
  $$('circle',crownEl).forEach(function(c){var s=c.dataset.s.split(',').map(Number);c.setAttribute('cx',tx+lean+s[0]*cw);c.setAttribute('cy',top+cw*.6+(s[1]+1)*cw*.55);c.setAttribute('r',cw*.55*s[2])})}
function calc(){var h=+hI.value,d=+dI.value;$('#hv').textContent=h+' ft';$('#dv').textContent=d+' in';fill(hI);fill(dI);
  var mult=where==='near'?P.nearHouse:where==='over'?P.overHouse:1,crane=where==='over'&&h>=55;
  var core=(P.base+h*P.perFoot+d*P.perInch)*mult,total=core+(crane?P.craneAdd:0)+(stump.checked?P.stump+d*4:0)+(haul.checked?P.haulAway:0);
  var lo=total*.88,hi=total*1.12;
  var lines=[['Removal'+(mult>1?' (structure nearby)':''),core]];if(crane)lines.push(['Crane lift',P.craneAdd]);if(stump.checked)lines.push(['Stump grinding',P.stump+d*4]);if(haul.checked)lines.push(['Haul-away & cleanup',P.haulAway]);
  $('#lines').innerHTML='';lines.forEach(function(l){var li=document.createElement('li');li.innerHTML='<span></span><b></b>';li.children[0].textContent=l[0];li.children[1].textContent=money(l[1]);$('#lines').appendChild(li)});
  $('#crane').style.opacity=crane?1:0;drawTree(h,d);animatePrice(lo,hi)}
var raf;function animatePrice(lo,hi){cancelAnimationFrame(raf);var from=shown||lo,t0=null;
  function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/400,1),v=from+(lo-from)*(1-Math.pow(1-p,3));$('#price').textContent=money(v)+' – '+money(v*hi/lo);if(p<1)raf=requestAnimationFrame(f);else shown=lo}raf=requestAnimationFrame(f)}
[hI,dI].forEach(function(r){r.addEventListener('input',calc)});[stump,haul].forEach(function(c){c.addEventListener('change',calc)});
$$('#where button').forEach(function(b){b.addEventListener('click',function(){where=b.dataset.v;$$('#where button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',String(on))});calc()})});
calc();
$('#lock').addEventListener('click',function(){var m=$('#qm');if(m&&!m.value)m.value='About '+hI.value+' ft tall, '+dI.value+' in trunk, '+{open:'open yard',near:'near the house',over:'over the house'}[where]+(stump.checked?', stump grinding':'')+'. Online estimate: '+$('#price').textContent});

/* ---------- 7. Process line ---------- */
var steps=$('#steps');function prog(){var r=steps.getBoundingClientRect(),p=Math.min(Math.max((innerHeight*.75-r.top)/(r.height+innerHeight*.3),0),1);steps.style.setProperty('--prog',p);
  $$('.step',steps).forEach(function(s,i){s.classList.toggle('lit',p>=(i+.3)/4||innerWidth<1000&&s.getBoundingClientRect().top<innerHeight*.75)})}
addEventListener('scroll',prog,{passive:true});prog();

/* ---------- 8. Before / after ---------- */
var ba=$('#ba'),br=$('#ba-range');function setBA(){ba.style.setProperty('--pos',br.value+'%')}br.addEventListener('input',setBA);
var baDone=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!baDone&&!reduce){baDone=true;var t0=null;function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1800,1),v=55+Math.sin(p*Math.PI*2)*-25*(1-p);br.value=v;setBA();if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}},{threshold:.5}).observe(ba);
/* After: stump-ground patch, fresh mulch ring */
$('#ba-after').innerHTML='<ellipse cx="160" cy="338" rx="46" ry="8" fill="#6b4a2e" opacity=".55"/><ellipse cx="160" cy="336" rx="30" ry="5" fill="#8a6440" opacity=".6"/>';

/* ---------- 9. Storm checklist ---------- */
var cks=$$('#checklist input');cks.forEach(function(c){c.addEventListener('change',function(){$('#storm-done').hidden=!cks.every(function(x){return x.checked})})});

/* ---------- 10. Reviews ---------- */
var track=$('#rev');function slide(dir){var card=track.querySelector('.rev');track.scrollBy({left:dir*(card.offsetWidth+20),behavior:reduce?'auto':'smooth'})}
$('#rev-prev').addEventListener('click',function(){slide(-1)});$('#rev-next').addEventListener('click',function(){slide(1)});
var auto=setInterval(function(){if(track.scrollLeft+track.clientWidth>=track.scrollWidth-4)track.scrollTo({left:0,behavior:'smooth'});else slide(1)},6000);
track.addEventListener('pointerdown',function(){clearInterval(auto)});
if(reduce)clearInterval(auto);

/* ---------- 11. Service areas (each town = a page in the full build) ---------- */
var chips=$('#towns'),dots=$('#map-dots'),drive=[0,25,30,22,35,40,28,20];
var pos=[[200,150],[245,225],[125,215],[150,170],[155,85],[80,250],[265,190],[220,70]];
function pickTown(i){var t=towns[i];$$('[data-town-current]').forEach(function(el){el.textContent=t});
  var b=$('#town-blurb');b.style.opacity=0;setTimeout(function(){b.textContent=i===0?'Our crews are based in '+t+' and reach most addresses within 40 minutes. Pick your town to see local details.':'Crews reach '+t+' in about '+(drive[i%drive.length]||30)+' minutes from our '+(S.city||'')+' yard. Same certified arborists, same flat-rate quotes, same 24/7 storm line.';b.style.opacity=1},200);
  $$('button',chips).forEach(function(x,j){x.setAttribute('aria-selected',String(j===i))});$$('.mdot',dots).forEach(function(x,j){x.classList.toggle('on',j===i)})}
towns.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.role='tab';b.textContent=t;b.addEventListener('click',function(){pickTown(i)});chips.appendChild(b);
  var p=pos[i%pos.length],g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','mdot');g.setAttribute('tabindex','-1');
  g.innerHTML='<circle class="h" cx="'+p[0]+'" cy="'+p[1]+'" r="9"/><circle class="c" cx="'+p[0]+'" cy="'+p[1]+'" r="7"/><text x="'+(p[0]+12)+'" y="'+(p[1]+4)+'"></text>';g.querySelector('text').textContent=t;
  g.addEventListener('click',function(){pickTown(i)});dots.appendChild(g)});
pickTown(0);

/* ---------- 12. Quote form (demo) ---------- */
$('#qform').addEventListener('submit',function(e){e.preventDefault();var ok=true;['#qn','#qp'].forEach(function(s){var el=$(s),bad=!el.value.trim();el.classList.toggle('bad',bad);if(bad)ok=false});
  var m=$('#qmsg');if(!ok){m.textContent='Please add your name and phone.';m.className='fine';return}
  m.textContent='Thanks, '+$('#qn').value.trim().split(' ')[0]+'! In the live site this goes straight to the crew. (Demo: nothing was sent.)';m.className='fine ok';e.target.reset()});
})();
