/* Drypoint template engine + interactions. All business details come from site.config.js */
(function(){'use strict';
var S=window.SITE||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Template fill ---------- */
$$('[data-site]').forEach(function(el){var v=S[el.getAttribute('data-site')];if(v!=null)el.textContent=v});
var tel='tel:+1'+String(S.phone||'').replace(/\D/g,'');$$('[data-tel]').forEach(function(a){a.href=tel});
var resp=S.responseMinutes||45;$$('[data-resp]').forEach(function(el){el.textContent=resp});$('[data-resp-count]').dataset.to=resp;
if(S.colors){var rs=document.documentElement.style;Object.keys(S.colors).forEach(function(k){rs.setProperty('--'+k,S.colors[k])});var tc=$('meta[name=theme-color]');if(tc&&S.colors.abyss)tc.content=S.colors.abyss}
if(S.name)document.title=S.name+' | 24/7 Water Damage Restoration in '+S.city+', '+S.stateAbbr;
if(S.tagline){var parts=S.tagline.split(/(?<=[?.!])\s+/);if(parts.length===2){$('#headline .l1').textContent=parts[0];$('#headline .l2').textContent=parts[1]}}
var towns=S.towns&&S.towns.length?S.towns:[S.city];
var ft=$('#foot-towns');towns.forEach(function(t){var a=document.createElement('a');a.href='#areas';a.textContent=t;ft.appendChild(a)});

/* ---------- 2. Nav ---------- */
var nav=$('#nav'),burger=$('#burger'),drawer=$('#drawer');
function onScroll(){nav.classList.toggle('solid',scrollY>40||!drawer.hidden)}addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!o));drawer.hidden=o;onScroll()});
$$('a',drawer).forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');drawer.hidden=true;onScroll()})});

/* ---------- 3. Hero water: layered waves with caustic light, rising slowly ---------- */
var cv=$('#water'),cx=cv.getContext('2d'),W,H,t0=performance.now(),mx=.5,heroOn=true;
function size(){var d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
var motes=[];for(var i=0;i<60;i++)motes.push({x:Math.random(),y:Math.random(),r:Math.random()*2+.5,s:Math.random()*.3+.1});
function frame(now){var t=(now-t0)/1000;cx.clearRect(0,0,W,H);
  var g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04101a');g.addColorStop(1,'#0a2a40');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  var rise=Math.min(t/14,1),base=H*(.78-.12*rise);
  for(var L=0;L<4;L++){var amp=10+L*6,k=.004+L*.0015,sp=.6+L*.25,y0=base+L*26;
    cx.beginPath();cx.moveTo(0,H);for(var x=0;x<=W+10;x+=10){cx.lineTo(x,y0+Math.sin(x*k+t*sp+L)*amp+Math.sin(x*k*2.3-t*sp*.7)*amp*.4+(mx-.5)*L*8)}cx.lineTo(W,H);cx.closePath();
    cx.fillStyle='rgba('+[20+L*4,90+L*20,130+L*20].join(',')+','+(.18+L*.12)+')';cx.fill()}
  cx.globalCompositeOperation='lighter';
  for(var c=0;c<14;c++){var cxp=(c/14*W+Math.sin(t*.3+c)*60+W)%W,cyp=base+40+Math.sin(t*.5+c*1.7)*30+(c%3)*40;var rg=cx.createRadialGradient(cxp,cyp,0,cxp,cyp,90);rg.addColorStop(0,'rgba(53,208,232,.12)');rg.addColorStop(1,'rgba(53,208,232,0)');cx.fillStyle=rg;cx.fillRect(cxp-90,cyp-90,180,180)}
  motes.forEach(function(m){m.y-=m.s/H*6;if(m.y<0)m.y=1;cx.fillStyle='rgba(190,240,250,.35)';cx.beginPath();cx.arc(m.x*W+Math.sin(t+m.x*9)*6,m.y*H,m.r,0,6.28);cx.fill()});
  cx.globalCompositeOperation='source-over';
  if(!reduce&&heroOn)requestAnimationFrame(frame)}
size();requestAnimationFrame(frame);
addEventListener('resize',function(){size();if(reduce)frame(performance.now())});
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth},{passive:true});
new IntersectionObserver(function(e){var was=heroOn;heroOn=e[0].isIntersecting;if(heroOn&&!was&&!reduce)requestAnimationFrame(frame)}).observe($('.hero'));
/* Dispatch card: steps light up, page clock ticks */
var dps=$$('.dp-steps li');[1400,2600].forEach(function(ms,i){setTimeout(function(){dps[i+1].classList.add('on')},ms+1000)});
var start=Date.now(),since=$('#since');setInterval(function(){var s=Math.floor((Date.now()-start)/1000);since.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},1000);

/* ---------- 4. Reveal + count-up ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
function countUp(el){var to=+el.dataset.to,t1=null;if(reduce){el.textContent=to.toLocaleString();return}(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1500,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)})(performance.now())}
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target)}})});$$('.count').forEach(function(el){cio.observe(el)});

/* ---------- 5. Damage clock ---------- */
var SRC={pipe:{x:175,y:90,pools:[1,.6,.8],cost:1},roof:{x:470,y:72,pools:[.4,1,.5],cost:1.1},appliance:{x:260,y:200,pools:[1,.4,.7],cost:.9},sewage:{x:120,y:370,pools:[0,0,1.2],cost:1.8},flood:{x:600,y:330,pools:[.3,.3,1.4],cost:1.6}};
var STAGES=[[0,'Minute zero','Water is spreading across the floor.','It is finding the lowest point and seeping under baseboards and cabinets. This is the cheapest moment to call.'],
 [3,'Hours 1 to 4','Drywall and carpet pad start to wick.','Water climbs up inside the walls like a paper towel. Floors and furniture legs begin to stain and swell.'],
 [12,'Hours 4 to 24','Wood swells. That musty smell begins.','Hardwood cups, laminate lifts and drywall softens. Humidity spreads damage into rooms that never got wet.'],
 [24,'Hours 24 to 48','Mold can start growing.','Warm, wet walls are ideal for mold. Many insurance policies expect you to act before this point.'],
 [48,'48 hours and beyond','Structural damage and mold spread.','Subfloors, framing and insulation may need replacing. Costs and time out of your home climb fast.']];
var src='pipe',hrs=$('#hrs');
function setSrc(v){src=v;$$('#src button').forEach(function(b){var on=b.dataset.v===v;b.classList.toggle('on',on);b.setAttribute('aria-checked',String(on))});var s=SRC[v];
  $('#srcmark').setAttribute('transform','translate('+(s.x-175)+' '+(s.y-90)+')');
  var dr=$('#drips');dr.innerHTML='';if(v==='roof'||v==='pipe'){for(var i=0;i<3;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',s.x+(i-1)*10);c.setAttribute('cy',s.y+10);c.setAttribute('r',3);c.style.animationDelay=(i*.35)+'s';dr.appendChild(c)}}
  update()}
function update(){var h=+hrs.value,p=h/72,s=SRC[src];hrs.style.setProperty('--fill',p*100+'%');$('#hrs-v').textContent=h+(h===1?' hr':' hrs');
  var lvl=Math.min(1,.15+h/10);[['#p1',220,s.pools[0]*28],['#p2',220,s.pools[1]*28],['#p3',380,s.pools[2]*44]].forEach(function(a){var ht=a[2]*lvl;$(a[0]).setAttribute('height',ht);$(a[0]).setAttribute('y',a[1]-ht)});
  var wk=Math.min(1,h/24);$('#wicks').style.opacity=h>0?.9:0;[['#wk1',220,s.pools[0]],['#wk2',220,s.pools[1]],['#wk3',380,s.pools[2]]].forEach(function(a){var ht=Math.min(150,a[2]*wk*110);$(a[0]).setAttribute('height',ht);$(a[0]).setAttribute('y',a[1]-ht)});
  $('#warp').style.opacity=h>=12?Math.min(1,(h-12)/12):0;$('#mold').style.opacity=h>=24?Math.min(1,(h-24)/24):0;
  var st=STAGES[0];STAGES.forEach(function(x){if(h>=x[0])st=x});$('#stage').textContent=st[1];$('#stage-h').textContent=st[2];$('#stage-p').textContent=st[3];
  $('#m-area').style.width=Math.min(100,20+p*140)+'%';$('#m-wall').style.width=Math.min(100,wk*100)+'%';$('#m-mold').style.width=(h<24?h/24*15:Math.min(100,15+(h-24)/24*85))+'%';
  var cost=Math.round((1200+Math.pow(h,1.45)*95)*s.cost/100)*100;$('#m-cost').style.width=Math.min(100,cost/260)+'%';$('#cost').textContent='$'+cost.toLocaleString()+(h>=48?'+':'')}
$$('#src button').forEach(function(b){b.addEventListener('click',function(){setSrc(b.dataset.v)})});hrs.addEventListener('input',update);setSrc('pipe');
/* Auto-play the clock once when it scrolls into view */
var played=false;new IntersectionObserver(function(e){if(!e[0].isIntersecting||played||reduce)return;played=true;var t1=null;(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/3800,1);hrs.value=Math.round(p*36);update();if(p<1)requestAnimationFrame(f)})(performance.now())},{threshold:.45}).observe($('#house'));

/* ---------- 6. Process + drying gauge ---------- */
var steps=$$('.pstep'),READ=[[92,'Day 1 · wet'],[64,'Day 2 · drying'],[31,'Day 3 · almost there'],[12,'Day 4 · dry standard met ✓']];
function gauge(i){var r=READ[i];$('#g-arc').setAttribute('stroke-dasharray',r[0]+' 100');$('#g-num').textContent=r[0];$('#g-day').textContent=r[1];steps.forEach(function(s,j){s.classList.toggle('lit',j===i)})}
var sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)gauge(+e.target.dataset.step)})},{rootMargin:'-45% 0px -45% 0px'});steps.forEach(function(s){sio.observe(s)});gauge(0);

/* ---------- 7. Before / after ---------- */
var ba=$('#ba'),br=$('#ba-range');function setBA(){ba.style.setProperty('--pos',br.value+'%')}br.addEventListener('input',setBA);
var bd=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!bd&&!reduce){bd=true;var t1=null;(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1800,1);br.value=55-Math.sin(p*Math.PI*2)*28*(1-p);setBA();if(p<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.5}).observe(ba);

/* ---------- 8. Insurance ring ---------- */
var MSG=['Tick each item to see what your claim needs.','A good start. Photos make or break a claim.','Halfway. Daily logs prove the job was done right.','Almost there. This is what adjusters approve fast.','Claim-ready. You pay only your deductible.'];
var ins=$$('#ins input');ins.forEach(function(c){c.addEventListener('change',function(){var n=ins.filter(function(x){return x.checked}).length;$('#ring').setAttribute('stroke-dasharray',(n*25)+' 100');$('#ring-n').textContent=n;$('#ring-msg').textContent=MSG[n]})});

/* ---------- 9. Areas radar ---------- */
var chips=$('#towns'),rd=$('#radar-dots'),mins=[resp-15,resp,resp-5,resp+5,resp,resp+15,resp+10,resp];
var P=[[50,50],[62,74],[30,64],[36,28],[24,56],[78,66],[54,20],[64,34]];
function pick(i){var t=towns[i];$$('[data-town-current]').forEach(function(el){el.textContent=t});var b=$('#town-blurb');b.style.opacity=0;
  setTimeout(function(){b.textContent=i===0?'Our trucks are stocked and staged in '+t+' around the clock. Pick your town to see typical arrival times.':'Typical arrival in '+t+': about '+Math.max(20,mins[i%mins.length])+' minutes, day or night. Same certified crew, same direct insurance billing.';b.style.opacity=1},180);
  $$('button',chips).forEach(function(x,j){x.setAttribute('aria-selected',String(i===j))});$$('.rdot',rd).forEach(function(x){x.classList.toggle('on',+x.dataset.i===i)})}
towns.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=t;b.addEventListener('click',function(){pick(i)});chips.appendChild(b);
  if(i>0){var d=document.createElement('i');d.className='rdot';var p=P[i%P.length];d.style.left=p[0]+'%';d.style.top=p[1]+'%';d.innerHTML='<span></span>';d.firstChild.textContent=t;rd.appendChild(d)}});
$$('.rdot',rd).forEach(function(d,j){/* offset index: dot j belongs to town j+1 */d.dataset.i=j+1});
pick(0);

/* ---------- 10. Contact ---------- */
$$('input[name=still]').forEach(function(r){r.addEventListener('change',function(){$('#tip').hidden=r.value!=='yes'||!r.checked})});
$('#cform').addEventListener('submit',function(e){e.preventDefault();var ok=true;['#cn','#cp'].forEach(function(s){var el=$(s),bad=!el.value.trim();el.classList.toggle('bad',bad);if(bad)ok=false});var m=$('#cmsg');
  if(!ok){m.textContent='Add your name and phone so we can call you.';m.className='fine';return}
  m.textContent='Got it, '+$('#cn').value.trim().split(' ')[0]+'. In the live site a technician calls back within 15 minutes. (Demo: nothing was sent.)';m.className='fine ok';e.target.reset();$('#tip').hidden=true});
})();
