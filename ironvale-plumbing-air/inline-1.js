
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=$('#tick');t.innerHTML+=t.innerHTML;
$('#burger').onclick=()=>$('#mnav').classList.toggle('open');$$('#mnav a').forEach(a=>a.onclick=()=>$('#mnav').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=el.dataset.s||'',t0=performance.now(),em=el.querySelector('em');
 (function f(now){const p=Math.min(1,(now-t0)/1800),v=Math.round(n*(1-Math.pow(1-p,3)));if(em)em.textContent=v;else el.innerHTML=v+(s?'<em>'+s+'</em>':'');if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
$$('[data-n]').forEach(e=>co.observe(e));
const bg=$('#heroBg'),par=$$('[data-p]'),nav=$('#nav'),fab=$('#fab');
function sc(){const y=scrollY;nav.classList.toggle('scrolled',y>20);fab.classList.toggle('show',y>innerHeight*.7);if(y<innerHeight*1.3)bg.style.transform=`translateY(${y*.3}px) scale(1.05)`;
 par.forEach(i=>{const r=i.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;i.style.transform=`translateY(${(-(r.top+r.height/2-innerHeight/2)*+i.dataset.p-30).toFixed(1)}px)`})}
addEventListener('scroll',sc,{passive:true});sc();
setInterval(()=>{$('#techs').textContent=3+Math.floor(Math.random()*3)},4000);
$$('#dchips button,#bsvc button').forEach(b=>b.onclick=()=>{[...b.parentElement.children].forEach(x=>x.classList.toggle('on',x===b))});
$('#dzip').oninput=e=>{const z=e.target.value;if(z.length===5){const m=35+(+z%40);$('#eta').textContent=m+' min'}};
$('#dgo').onclick=()=>{$('#dmsg').textContent='✓ Demo: request received. A real site would text you an arrival window.';$('#dmsg').style.color='#9ff0c4'};
const P=[['🔥','No heat','Failed igniter or flame sensor','Most no-heat calls trace to a dirty flame sensor, a failed hot-surface igniter, or a tripped limit switch.',92,'$150–$420','1–2 hrs','Yes','Check that the thermostat is set to HEAT and the furnace filter isn\'t clogged.'],
['❄️','A/C blowing warm','Bad capacitor or low refrigerant','A swollen run capacitor or a refrigerant leak is the usual culprit when the fan runs but the air stays warm.',78,'$180–$650','1–3 hrs','Usually','Turn the system off for 30 minutes if you see ice on the copper lines.'],
['💧','Leak or burst pipe','Pipe failure or loose fitting','Active leaks can damage drywall and floors within hours. Shut-off and repair come first, then a moisture check.',98,'$220–$900','1–4 hrs','Yes','Shut off your main water valve now, usually near the water heater or where the line enters.'],
['🚽','Clogged drain','Buildup or root intrusion','Repeated clogs in several drains often point to a main-line blockage instead of a single fixture.',55,'$140–$480','1–2 hrs','Yes','Stop running water in the home until we clear the line to avoid a backup.'],
['🚿','No hot water','Water heater element or pilot','Electric units often lose an element or thermostat; gas units may have a pilot or thermocouple issue.',70,'$160–$1,800','1–3 hrs','Usually','Check the breaker (electric) or pilot light (gas) before calling.'],
['🔊','Strange noises','Sediment, motor or ductwork','Banging, squealing or rattling usually means sediment, a worn blower motor bearing, or loose duct.',35,'$120–$540','1 hr','Often','Note when the sound happens. It helps your tech diagnose faster.']];
const pr=$('#probs');pr.innerHTML=P.map((p,i)=>`<button type="button" data-i="${i}"${i===0?' class="on"':''}><i>${p[0]}</i>${p[1]}</button>`).join('');
function show(i){const p=P[i];$('#rt').textContent=p[2];$('#rd').textContent=p[3];$('#rm').style.width=p[4]+'%';$('#rl').textContent=p[4]>85?'Urgent':p[4]>60?'Soon':'Can schedule';$('#rp').textContent=p[5];$('#rh').textContent=p[6];$('#rs').textContent=p[7];$('#ry').textContent='Quick tip: '+p[8];
 const r=$('#result');r.animate([{opacity:.4,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})}
pr.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#probs button').forEach(x=>x.classList.toggle('on',x===b));show(+b.dataset.i)};show(0);
const D=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],now=new Date();let dh='';for(let k=0;k<5;k++){const d=new Date(now.getTime()+k*864e5);dh+=`<button type="button"${k===0?' class="on"':''} data-l="${k===0?'Today':D[d.getDay()]+' '+(d.getMonth()+1)+'/'+d.getDate()}">${k===0?'Today':D[d.getDay()]}<small>${d.getDate()}</small></button>`}$('#days').innerHTML=dh;
const S=['8–10am','10–12pm','12–2pm','2–4pm','4–6pm','6–8pm','8–10pm','After hrs'];
function slots(k){const r=(k*7+3);$('#slots').innerHTML=S.map((s,i)=>`<button type="button" class="${((i*3+r)%5===0)?'full':''}">${s}</button>`).join('');const f=$('#slots button:not(.full)');if(f)f.classList.add('on')}
slots(0);$('#days').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#days button').forEach(x=>x.classList.toggle('on',x===b));slots([...b.parentElement.children].indexOf(b))};
$('#slots').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#slots button').forEach(x=>x.classList.toggle('on',x===b))};
$('#bgo').onclick=()=>{const d=$('#days .on').dataset.l,s=$('#slots .on')?.textContent||'',v=$('#bsvc .on').textContent;const c=$('#conf');c.innerHTML=`✓ <b>${v}</b> booked for <b>${d}</b>, ${s}. (Demo: nothing was sent.)`;c.classList.remove('show');void c.offsetWidth;c.classList.add('show')};
$$('.qa button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=q.classList.contains('open');$$('.qa').forEach(x=>x.classList.remove('open'));if(!o)q.classList.add('open')});
// map
const T=[['Knoxville',500,300,1],['Farragut',290,360],['Maryville',470,500],['Alcoa',440,450],['Oak Ridge',260,170],['Powell',450,170],['Halls',540,160],['Karns',350,240],['Seymour',650,430],['Lenoir City',180,440]];
let m=`<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice"><defs><pattern id="g" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="rgba(255,255,255,.05)"/></pattern><radialGradient id="cv"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".22"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient></defs><rect width="800" height="600" fill="#0c0e10"/><rect width="800" height="600" fill="url(#g)"/>`;
m+=`<path d="M0 420 C120 400 200 380 300 350 C380 330 430 320 500 310 C580 300 640 330 800 300" stroke="#1f4f7a" stroke-width="10" fill="none" opacity=".7"/><path d="M500 310 C540 360 560 420 600 600" stroke="#1f4f7a" stroke-width="5" fill="none" opacity=".6"/>`;
m+=`<path d="M0 260 L800 330 M120 0 L600 600 M500 0 L460 600 M0 140 L800 180" stroke="rgba(255,194,26,.18)" stroke-width="3" fill="none"/>`;
m+=`<circle cx="470" cy="320" r="300" fill="url(#cv)"/><circle cx="470" cy="320" r="250" fill="none" stroke="rgba(255,90,31,.45)" stroke-dasharray="6 8" stroke-width="2"/>`;
T.forEach((t,i)=>{m+=`<g><circle cx="${t[1]}" cy="${t[2]}" r="${t[3]?11:6}" fill="${t[3]?'#ff5a1f':'#ffc21a'}"><animate attributeName="r" values="${t[3]?'11;14;11':'6;8;6'}" dur="2.4s" begin="${i*.2}s" repeatCount="indefinite"/></circle><text x="${t[1]+14}" y="${t[2]+5}" fill="#e9ecef" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="600" font-size="${t[3]?20:16}" letter-spacing="1">${t[0].toUpperCase()}</text></g>`});
m+=`<g id="truck"><rect x="-14" y="-9" width="28" height="18" rx="3" fill="#ff5a1f"/><rect x="6" y="-6" width="8" height="8" fill="#ffc21a"/></g></svg><div class="lbl"><b>~25 mile service radius</b>Centered on Knoxville · placeholder HQ</div>`;
$('#mapbox').innerHTML=m;
const tr=$('#truck');let tt=0;(function mv(){tt+=.0025;const a=tt*6.283;const x=470+170*Math.cos(a),y=320+110*Math.sin(a);tr.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);requestAnimationFrame(mv)})();
})();
