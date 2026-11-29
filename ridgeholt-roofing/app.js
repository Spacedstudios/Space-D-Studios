(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// hero words
const h1=$('#h1');h1.innerHTML=h1.textContent.split(' ').map((w,i)=>`<span class="w" style="animation-delay:${.15+i*.07}s">${w}</span>`).join(' ');
// nav + parallax
const nav=$('#nav'),hb=$('#heroBg'),pars=$$('[data-par]');
function onS(){const y=scrollY;nav.classList.toggle('scrolled',y>40);if(y<innerHeight)hb.style.translate=`0 ${y*.3}px`;
 pars.forEach(el=>{const r=el.parentElement.getBoundingClientRect();const k=+el.dataset.par;const t=Math.max(-.12*r.height,Math.min(.12*r.height,(r.top+r.height/2-innerHeight/2)*-k));el.style.transform=`translateY(${t}px)`})}
addEventListener('scroll',onS,{passive:true});onS();
$('#burger').onclick=()=>$('#mnav').classList.toggle('open');$$('#mnav a').forEach(a=>a.onclick=()=>$('#mnav').classList.remove('open'));
// reveals + counters
const fmt=n=>n.toLocaleString('en-US');
function count(el){const t=+el.dataset.count,suf=el.dataset.suffix||'',t0=performance.now(),D=1800;(function f(now){const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,4);el.innerHTML=fmt(Math.round(t*e))+(suf?`<span>${suf}</span>`:'');if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-count]').forEach(count);if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}}),{threshold:.15});
$$('.rv,[data-count]').forEach(el=>io.observe(el));
// ZIP
$('#zipf').onsubmit=e=>{e.preventDefault();const z=$('#zip').value.trim();const m=$('#hmsg');if(!/^\d{5}$/.test(z)){m.textContent='Enter a 5-digit ZIP.';return}
 const d=new Date();d.setDate(d.getDate()+1+(+z[4]%3));m.textContent=`✓ ${z} is in our area — next open slot: ${d.toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'})}, 9:00am (demo)`};
// estimator
const MAT=[{n:'Architectural',lo:4.6,hi:5.6,life:30,wind:130,en:25,col:'#3a4352',col2:'#2a313d'},{n:'Designer',lo:6.2,hi:7.4,life:40,wind:150,en:40,col:'#5a4636',col2:'#433427'},{n:'Metal',lo:10.5,hi:12.8,life:55,wind:160,en:85,col:'#2c3e57',col2:'#1f2d40'}];
const PITCH=[1,1.12,1.3];let m=0,p=1;
const sz=$('#sz'),svg=$('#roofsvg');
function roof(){const M=MAT[m];const ph=[34,52,74][p];const top=120-ph;
 let lines='';const metal=m==2;
 for(let i=0;i<14;i++){const t=i/13;if(metal){const x1=70+t*260;lines+=`<line x1="${200+(x1-200)*0.0+ (x1-200)}" y1="120" x2="${200+(x1-200)*.18}" y2="${top}" stroke="rgba(255,255,255,.13)" stroke-width="2"/>`}
  else{const y=top+t*(120-top);const w=(y-top)/(120-top);lines+=`<line x1="${200-130*w-0}" y1="${y}" x2="${200+130*w}" y2="${y}" stroke="rgba(255,255,255,.1)" stroke-width="1.5"/>`}}
 svg.innerHTML=`<defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${M.col}"/><stop offset="1" stop-color="${M.col2}"/></linearGradient><clipPath id="rc"><polygon points="200,${top} 330,120 70,120"/></clipPath></defs>
 <rect x="95" y="120" width="210" height="46" fill="#dfe7f3" rx="2"/><rect x="185" y="134" width="30" height="32" fill="#13305a"/><rect x="120" y="132" width="34" height="20" fill="#7cc0ff" opacity=".7"/><rect x="246" y="132" width="34" height="20" fill="#7cc0ff" opacity=".7"/>
 <polygon points="200,${top} 336,122 64,122" fill="url(#rg)" style="transition:all .5s"/><g clip-path="url(#rc)">${lines}</g>
 <line x1="64" y1="122" x2="336" y2="122" stroke="#7cc0ff" stroke-width="3" stroke-linecap="round"/>`}
const money=n=>'$'+(Math.round(n/100)*100).toLocaleString('en-US');
let cur=[0,0],anim;
function upd(){const v=+sz.value,M=MAT[m];sz.style.setProperty('--v',((v-1000)/4000*100)+'%');$('#szv').textContent=v.toLocaleString()+' sq ft';
 const sqft=v*1.15*PITCH[p];const lo=sqft*M.lo,hi=sqft*M.hi;const from=[...cur];const t0=performance.now();cancelAnimationFrame(anim);
 (function f(now){const k=Math.min(1,(now-t0)/600),e=1-Math.pow(1-k,3);cur=[from[0]+(lo-from[0])*e,from[1]+(hi-from[1])*e];$('#estv').textContent=money(cur[0])+' – '+money(cur[1]);$('#mov').textContent=`or about $${Math.round((lo+hi)/2/120*1.4/10)*10}/mo with financing*`;if(k<1)anim=requestAnimationFrame(f)})(t0);
 $('#b1').style.width=M.life/60*100+'%';$('#b1v').textContent=M.life+'y';$('#b2').style.width=M.wind/170*100+'%';$('#b2v').textContent=M.wind;$('#b3').style.width=M.en+'%';$('#b3v').textContent=M.en>70?'High':M.en>35?'Med':'Low';roof()}
sz.oninput=upd;
$$('#matseg button').forEach(b=>b.onclick=()=>{$$('#matseg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');m=+b.dataset.m;upd()});
$$('#pitchseg button').forEach(b=>b.onclick=()=>{$$('#pitchseg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');p=+b.dataset.p;upd()});
upd();
// materials tabs
const MT=[{h:'Architectural Shingle',img:'assets/suburb.jpg',p:'The dimensional, do-everything roof. Great wind ratings, dozens of colors, and the best value per year of life.',s:[60,75,70,95],e:['30 yrs','130 mph','Classic','$$']},
{h:'Designer Shingle',img:'assets/dusk-house.jpg',p:'Thick, slate- and shake-look profiles that add serious curb appeal without the weight or price of the real thing.',s:[75,88,92,70],e:['40 yrs','150 mph','Elevated','$$$']},
{h:'Standing-Seam Metal',img:'assets/house2.jpg',p:'Concealed-fastener panels that shed snow, reflect summer heat, and will likely outlast the mortgage.',s:[100,96,95,60],e:['50+ yrs','160 mph','Modern','$$$$']}];
const specs=$$('.spec div'),mi=$('#matimg');
function tab(i){const T=MT[i];$$('#tabs button').forEach((b,j)=>b.classList.toggle('on',j==i));$('#mth').textContent=T.h;$('#mtp').textContent=T.p;mi.style.opacity=0;setTimeout(()=>{mi.src=T.img;mi.style.opacity=1},250);
 specs.forEach((d,j)=>{d.querySelector('b').style.width='0';d.querySelector('em').textContent=T.e[j];setTimeout(()=>d.querySelector('b').style.width=T.s[j]+'%',80+j*90)})}
$$('#tabs button').forEach(b=>b.onclick=()=>tab(+b.dataset.t));tab(0);
// area map
(function(){const s=$('#amap');let h='<rect width="400" height="225" fill="#eef3fa"/>';
 for(let i=0;i<9;i++)h+=`<path d="M${-20+i*55} 0 Q ${i*55+10} 110 ${-20+i*55+30} 225" stroke="#dfe7f3" stroke-width="10" fill="none"/>`;
 h+='<path d="M0 150 C 90 120 140 190 230 150 S 360 110 400 130" stroke="#c9dcf5" stroke-width="14" fill="none"/>';
 h+='<path d="M200 112 m-150 0 a150 92 0 1 0 300 0 a150 92 0 1 0 -300 0" fill="rgba(47,140,255,.1)" stroke="#2f8cff" stroke-width="2" stroke-dasharray="6 6"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="1.4s" repeatCount="indefinite"/></path>';
 [[120,80,'North Yard'],[280,95,'East Yard'],[190,160,'South Yard']].forEach(([x,y,n],i)=>{h+=`<circle cx="${x}" cy="${y}" r="8" fill="#2f8cff"><animate attributeName="r" values="8;22;8" dur="2.4s" begin="${i*.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".5;0;.5" dur="2.4s" begin="${i*.6}s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="7" fill="#0b1f3a" stroke="#fff" stroke-width="3"/><text x="${x+13}" y="${y+5}" font-size="13" font-weight="700" fill="#0b1f3a" font-family="Plus Jakarta Sans,sans-serif">${n}</text>`});
 s.innerHTML=h})();
// forms + faq
$('#cform').onsubmit=e=>{e.preventDefault();$('#okmsg').classList.add('show')};
$$('.qa button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));$$('.qa')[0].classList.add('open');
})();
