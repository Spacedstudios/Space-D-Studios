(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const nav=$('#nav'),pars=$$('[data-par]'),hs=$('#exp'),track=$('#track'),hbar=$('#hbar');
function onS(){const y=scrollY;nav.classList.toggle('scrolled',y>30);
 pars.forEach(el=>{const r=el.getBoundingClientRect();const k=+el.dataset.par;const t=Math.max(-50,Math.min(50,(r.top+r.height/2-innerHeight/2)*-k));el.style.translate=`0 ${t}px`});
 if(innerWidth>640){const r=hs.getBoundingClientRect();const tot=hs.offsetHeight-innerHeight;const p=Math.min(1,Math.max(0,-r.top/tot));const max=track.scrollWidth-innerWidth+innerWidth*.05;track.style.transform=`translateX(${-p*max}px)`;hbar.style.width=p*100+'%'}}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();
$('#burger').onclick=()=>$('#mnav').classList.toggle('open');$$('#mnav a').forEach(a=>a.onclick=()=>$('#mnav').classList.remove('open'));
// cursor
const cur=$('#cur');let cx=0,cy=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cur.style.opacity=1});
(function f(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(f)})();
document.addEventListener('pointerover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,.item,select')));
// reveal + count
function count(el){const t=+el.dataset.count,s=el.dataset.suffix||'',t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/2000),e=1-Math.pow(1-p,4);el.innerHTML=Math.round(t*e)+(s?`<span>${s}</span>`:'');if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
$('#mqt').innerHTML+=$('#mqt').innerHTML;
// menu
const pimg=$('#pimg'),pcap=$('#pcap');
function prev(it){const src=it.dataset.img;pcap.textContent=it.querySelector('h3').textContent;if(pimg.getAttribute('src')===src)return;pimg.style.opacity=0;setTimeout(()=>{pimg.src=src;pimg.style.opacity=1},300)}
$$('.item').forEach(it=>{it.onclick=()=>{const o=it.classList.contains('open');$$('.item').forEach(x=>x.classList.remove('open'));if(!o)it.classList.add('open');prev(it)};it.onmouseenter=()=>prev(it)});
$$('#cats button').forEach(b=>b.onclick=()=>{$$('#cats button').forEach(x=>x.classList.toggle('on',x===b));const c=b.dataset.c;let first;$$('.item').forEach(it=>{const show=c==='all'||it.dataset.c===c;it.classList.toggle('hide',!show);if(show&&!first)first=it});if(first){$$('.item').forEach(x=>x.classList.remove('open'));first.classList.add('open');prev(first)}});
// quiz
const Q=[{q:'What would you most like to change?',o:['Dullness & texture','Fine lines','Volume & contour','Stress & fatigue']},{q:'How much downtime is okay?',o:['None at all','A day or two','A few days','Whatever it takes']},{q:'Your skincare routine today?',o:['Minimal','Cleanse & moisturize','Full regimen','Clinical-grade']}];
const R={0:['The Liorelle Glow Facial','A monthly glow facial with an enzyme peel to brighten and refine texture, then a home regimen built around you.'],1:['Soft-Touch Neuromodulators','Micro-dosed, expression-preserving treatment, paired with a retinoid plan to keep lines soft long-term.'],2:['Lip & Contour Refinement','A restrained, hyaluronic approach to restore balance — planned in stages so the result always looks like you.'],3:['Restorative Body Ritual','Start with our warm-stone ritual and a Vitality infusion; we\'ll layer skin treatments once you\'ve exhaled.']};
let step=0,ans=[];const qb=$('#qbox');
function draw(){let h=`<div class="qprog">${Q.map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}<i class="${step>=3?'on':''}"></i></div>`;
 if(step<3){h+=`<div class="fade"><div class="qstep">Question ${step+1} of 3</div><div class="qq">${Q[step].q}</div><div class="opts">${Q[step].o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('')}</div></div>`}
 else{const r=R[ans[0]];const dt=['zero downtime','minimal downtime','a little downtime','flexible downtime'][ans[1]];h+=`<div class="qres fade"><div class="qstep">We'd suggest</div><h4>${r[0]}</h4><p>${r[1]} Chosen for ${dt}.</p><a href="#book" class="btn btn-d">Book this consult</a> <button class="btn btn-o" id="qre" style="margin-top:22px">Start over</button></div>`}
 qb.innerHTML=h;qb.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{b.classList.add('on');ans[step]=+b.dataset.i;setTimeout(()=>{step++;draw()},280)});const re=$('#qre');if(re)re.onclick=()=>{step=0;ans=[];draw()}}
draw();window.__quiz=(a)=>{ans=a;step=3;draw()};
// billing toggle
const bill=$('#bill'),pill=bill.querySelector('.pill');
function setB(b){bill.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));pill.style.left=b.offsetLeft+'px';pill.style.width=b.offsetWidth+'px';const k=b.dataset.b;
 $$('.price span').forEach(s=>{const from=+s.textContent.replace('$',''),to=+s.dataset[k],t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/500);s.textContent='$'+Math.round(from+(to-from)*p);if(p<1)requestAnimationFrame(f)})(t0)})}
bill.querySelectorAll('button').forEach(b=>b.onclick=()=>setB(b));requestAnimationFrame(()=>setB(bill.querySelector('.on')));addEventListener('resize',()=>setB(bill.querySelector('.on')));
document.fonts&&document.fonts.ready.then(()=>setB(bill.querySelector('.on')));
// testimonials
const qs=$$('#quote blockquote'),ds=$$('#dots button');let qi=0,qt;
function showQ(i){qi=i;qs.forEach((q,j)=>q.classList.toggle('on',j===i));ds.forEach((d,j)=>d.classList.toggle('on',j===i));clearInterval(qt);qt=setInterval(()=>showQ((qi+1)%qs.length),6000)}
ds.forEach((d,i)=>d.onclick=()=>showQ(i));showQ(0);
// booking
const days=$('#days'),times=$('#times');let sel={d:null,t:null};const now=new Date();
for(let i=0;i<7;i++){const d=new Date(now);d.setDate(now.getDate()+i+1);const b=document.createElement('button');b.innerHTML=`${d.toLocaleDateString('en-US',{weekday:'short'})}<b>${d.getDate()}</b>`;b.dataset.label=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});if(d.getDay()===0)b.disabled=true;b.onclick=()=>{$$('#days button').forEach(x=>x.classList.toggle('on',x===b));sel.d=b.dataset.label;sel.t=null;drawT(i);sum()};days.appendChild(b)}
function drawT(seed){times.innerHTML='';['9:00','10:30','12:00','1:30','3:00','4:30','6:00','7:15'].forEach((t,j)=>{const b=document.createElement('button');b.textContent=t;if((j*7+seed*3)%5===0)b.classList.add('x');b.onclick=()=>{$$('#times button').forEach(x=>x.classList.toggle('on',x===b));sel.t=t+(j<3?' am':' pm');sum()};times.appendChild(b)})}
function sum(){const tr=$('#btr').selectedOptions[0].text.split(' — ')[0];$('#bsum').textContent=sel.d&&sel.t?`${tr} · ${sel.d.split(',')[0]}, ${sel.t}`:sel.d?'Now choose a time':'Select a date & time'}
$('#btr').onchange=sum;drawT(0);const firstD=$$('#days button').find(b=>!b.disabled);firstD.click();
$('#bgo').onclick=()=>{if(!sel.t){$('#bsum').textContent='Please choose a time';return}$('#bform').style.display='none';$('#bok').classList.add('show');$('#bokt').textContent=`${$('#btr').selectedOptions[0].text.split(' — ')[0]} on ${sel.d} at ${sel.t}. A concierge would confirm by text (demo).`};
$('#bagain').onclick=()=>{$('#bok').classList.remove('show');$('#bform').style.display=''};
// map
(function(){let h='<rect width="480" height="270" fill="#efe5d9"/>';for(let i=0;i<12;i++)h+=`<line x1="${i*44}" y1="0" x2="${i*44-60}" y2="270" stroke="#e5d7c6" stroke-width="${i%4?2:7}"/>`;for(let i=0;i<7;i++)h+=`<line x1="0" y1="${i*44}" x2="480" y2="${i*44+30}" stroke="#e5d7c6" stroke-width="${i%3?2:7}"/>`;
 h+='<path d="M0 200 C120 170 200 240 300 200 S440 150 480 170 L480 270 L0 270z" fill="#e8cfc4" opacity=".6"/><circle cx="250" cy="120" r="70" fill="#d8bd8e" opacity=".18"/>';
 h+='<circle cx="250" cy="120" r="12" fill="#b08d5b"><animate attributeName="r" values="12;34;12" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0;.5" dur="3s" repeatCount="indefinite"/></circle><circle cx="250" cy="120" r="10" fill="#2a1f1b" stroke="#f7f1ea" stroke-width="3"/>';
 h+='<rect x="270" y="96" width="150" height="48" rx="24" fill="#2a1f1b"/><text x="345" y="117" text-anchor="middle" fill="#d8bd8e" font-family="Cormorant Garamond,serif" font-size="17" font-style="italic">Maison Liorelle</text><text x="345" y="134" text-anchor="middle" fill="#c9b8ac" font-family="Jost,sans-serif" font-size="9" letter-spacing="2">200 EXAMPLE AVE</text>';
 $('#vmap').innerHTML=h})();
$$('.qa button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
})();
