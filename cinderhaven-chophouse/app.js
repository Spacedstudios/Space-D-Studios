(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const nav=$('#nav'),fab=$('#fab');
function onS(){const y=scrollY;nav.classList.toggle('scrolled',y>40);fab&&fab.classList.toggle('show',y>innerHeight*.8&&y<document.body.scrollHeight-innerHeight*1.6);
 $$('[data-par]').forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const c=(r.top+r.height/2-innerHeight/2);let t=-c*parseFloat(el.dataset.par);const m=r.height*.12;t=Math.max(-m,Math.min(m,t));el.style.transform='translate3d(0,'+t+'px,0)';});}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();
const bg=$('#burger'),mn=$('#mnav');bg.onclick=()=>mn.classList.toggle('open');$$('#mnav a').forEach(a=>a.onclick=()=>mn.classList.remove('open'));
// reveals & counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.rv').forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.count,suf=el.dataset.suffix||'',t0=performance.now(),d=1800;
 (function f(t){const p=Math.min(1,(t-t0)/d),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString()+suf;if(p<1)requestAnimationFrame(f);})(t0);}),{threshold:.5});
$$('[data-count]').forEach(el=>co.observe(el));
// cinders
const cv=$('#cinders'),cx=cv.getContext('2d');let W,H,P=[];const dpr=Math.min(2,devicePixelRatio||1);
function rs(){W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);}rs();addEventListener('resize',rs);
const N=innerWidth<700?45:100;function mk(init){return{x:Math.random()*W,y:init?Math.random()*H:H+10,r:Math.random()*2+.6,vy:-(Math.random()*.9+.35),vx:(Math.random()-.5)*.3,ph:Math.random()*6.28,l:Math.random()*.6+.4}}
for(let i=0;i<N;i++)P.push(mk(true));
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
function tick(t){requestAnimationFrame(tick);if(!vis)return;cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
 P.forEach((p,i)=>{p.y+=p.vy;p.x+=p.vx+Math.sin(t/900+p.ph)*.35;const a=Math.max(0,Math.min(1,p.y/H))*p.l*(.6+.4*Math.sin(t/200+p.ph));
  const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);g.addColorStop(0,'rgba(255,200,120,'+a+')');g.addColorStop(.35,'rgba(255,110,40,'+a*.5+')');g.addColorStop(1,'rgba(255,60,20,0)');
  cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r*5,0,6.28);cx.fill();if(p.y<-20)P[i]=mk(false);});cx.globalCompositeOperation='source-over';}
requestAnimationFrame(tick);
// dates
const D=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const days=[];
for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()+i);days.push(d);}
$('#qd').innerHTML=days.map((d,i)=>`<option>${i?D[d.getDay()]+', '+M[d.getMonth()]+' '+d.getDate():'Tonight'}</option>`).join('');
// menu
const MENU={steaks:[['Bone-in Ribeye','22 oz · 45-day dry-aged','78','Signature'],['Filet Mignon','8 oz · center cut, bone marrow butter','64'],['New York Strip','16 oz · 60-day dry-aged','72'],['Tomahawk for Two','40 oz · carved tableside','165','For two'],['Wagyu Zabuton','6 oz · A5 Kagoshima, sea salt','96'],['Hearth Short Rib','Oak-braised 12 hours, horseradish','48']],
raw:[['Oysters on Ice','Half dozen · mignonette, lemon','24'],['Shrimp Cocktail','Colossal · fire-roasted cocktail sauce','26'],['Beef Tartare','Hand-cut, cured yolk, grilled bread','22','Chef pick'],['Chilled Seafood Tower','Lobster, crab, oysters, shrimp','140','For the table']],
sides:[['Cinder Potatoes','Smashed, crispy, black garlic aioli','14'],['Creamed Spinach','Gruyère, nutmeg, toasted crumb','13'],['Truffle Fries','Parmesan, chive, truffle salt','15'],['Charred Broccolini','Chili, lemon, smoked almonds','13'],['Lobster Mac','Three cheeses, brown butter crumb','28','Indulgent'],['Hearth Mushrooms','Wild, thyme, sherry','14']],
cellar:[['Smoked Old Fashioned','Bourbon, demerara, oak smoke tableside','19','Signature'],['Cinderhaven Martini','Gin or vodka, blue cheese olives','17'],['Napa Cabernet','By the glass · rotating selection','24'],['Whiskey Flight','Three 1oz pours, curated weekly','32'],['Reserve Bordeaux','By the bottle · ask your sommelier','MP']]};
const ml=$('#mlist');function showM(k){ml.innerHTML=MENU[k].map((d,i)=>`<div class="dish" style="animation-delay:${i*.07}s"><div class="top"><h3>${d[0]}${d[3]?`<span class="tg">${d[3]}</span>`:''}</h3><span class="ld"></span><span class="p">${d[2]==='MP'?'MP':'$'+d[2]}</span></div><p>${d[1]}</p></div>`).join('');}
showM('steaks');$$('#mtabs button').forEach(b=>b.onclick=()=>{$$('#mtabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');showM(b.dataset.t);});
// cut guide
const CUTS=[['Ribeye','The richest cut — generous marbling melts into the crust over open flame.','Rich','8/10','$78',[1,1]],['Filet Mignon','Lean and buttery-soft. The most tender steak on the menu.','Lean','10/10','$64',[.82,.9]],['New York Strip','A tight grain and a bold, beefy bite with a ribbon of fat.','Medium','7/10','$72',[.95,.85]],['Tomahawk','The showpiece — a long-bone ribeye carved at the table for two.','Rich','8/10','$165',[1.04,1.05]]];
const DON=[['Rare','120°F','#a3142e','#b5283c'],['Medium-rare','130°F','#c0283f','#cf5a5e'],['Medium','140°F','#cf6a6a','#c98a7a'],['Medium-well','150°F','#b88c74','#a4806a'],['Well','160°F','#8f6b55','#7c5e4a']];
function setCut(i){const c=CUTS[i];$('#cutName').textContent=c[0];$('#cutDesc').textContent=c[1];$('#mMarb').textContent=c[2];$('#mTend').textContent=c[3];$('#mPrice').textContent=c[4];
 const s=$('#steakOuter'),n=$('#steakIn');[s,n].forEach(e=>{e.style.transformOrigin='200px 120px';e.style.transformBox='view-box';e.style.transition='transform .6s cubic-bezier(.2,.8,.2,1)';e.style.transform=`scale(${c[5][0]},${c[5][1]})`;});
 $('#marble').style.opacity=c[2]==='Rich'?1:c[2]==='Medium'?.6:.25;$('#marble').style.transition='opacity .6s';
 $$('#cutbtns button').forEach((b,j)=>b.classList.toggle('on',j==i));}
function setDon(v){const d=DON[v];$('#donName').textContent=d[0]+' · '+d[1];$('#s0').setAttribute('stop-color',d[2]);$('#s1').setAttribute('stop-color',d[3]);$('#grill').style.opacity=.15+v*.1;}
$$('#cutbtns button').forEach(b=>b.onclick=()=>setCut(+b.dataset.c));$('#don').oninput=e=>setDon(+e.target.value);setCut(0);setDon(1);
// reservation
let ps=4,di=0,ti=null,oc='';const TIMES=['5:00','5:30','6:15','6:45','7:30','8:00','8:45','9:30'];
$('#rdays').innerHTML=days.map((d,i)=>`<button type="button" class="${i?'':'on'}">${i?D[d.getDay()]:'Today'}<b>${d.getDate()}</b></button>`).join('');
function rt(){const seed=(di*7+ps*3);$('#rtimes').innerHTML=TIMES.map((t,i)=>{const x=((seed+i*5)%7===0)&&i!==4;return `<button type="button" class="${x?'x':''}${i===ti?' on':''}">${t} pm</button>`}).join('');
 $$('#rtimes button').forEach((b,i)=>b.onclick=()=>{ti=i;rt();sum();});}
function sum(){const d=days[di];$('#rsum').innerHTML=`<small>Your table</small>${ps} guest${ps>1?'s':''} · ${di?D[d.getDay()]+' '+M[d.getMonth()]+' '+d.getDate():'Tonight'} · ${ti===null?'pick a time':TIMES[ti]+' pm'}`;$('#pn').textContent=ps+' guest'+(ps>1?'s':'');}
$('#pm').onclick=()=>{ps=Math.max(1,ps-1);rt();sum();};$('#pp').onclick=()=>{ps=Math.min(8,ps+1);rt();sum();};
$$('#rdays button').forEach((b,i)=>b.onclick=()=>{di=i;$$('#rdays button').forEach((x,j)=>x.classList.toggle('on',j===i));rt();sum();});
$$('#rnote button').forEach(b=>b.onclick=()=>{const on=!b.classList.contains('on');$$('#rnote button').forEach(x=>x.classList.remove('on'));if(on){b.classList.add('on');oc=b.textContent}else oc='';});
ti=4;rt();sum();
$('#rgo').onclick=()=>{if(ti===null){$('#rtimes').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});return;}
 const d=days[di];$('#rokt').textContent=`${ps} guest${ps>1?'s':''}, ${di?D[d.getDay()]+' '+M[d.getMonth()]+' '+d.getDate():'tonight'} at ${TIMES[ti]} pm${oc?' — we\u2019ll note the '+oc.toLowerCase():''}. See you by the fire.`;
 $('#rform').style.display='none';$('#rok').classList.add('show');};
$('#rback').onclick=()=>{$('#rok').classList.remove('show');$('#rform').style.display='';};
$('#qres').onsubmit=e=>{e.preventDefault();const p=parseInt($('#qp').value)||4;ps=p;di=$('#qd').selectedIndex;const t=$('#qt').value.replace(' pm','');const k=TIMES.indexOf(t);ti=k<0?4:k;$$('#rdays button').forEach((x,j)=>x.classList.toggle('on',j===di));rt();sum();$('#reserve').scrollIntoView({behavior:'smooth'});};
})();
