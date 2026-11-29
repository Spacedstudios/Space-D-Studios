/* Linewright template engine + interactions. All business details come from site.config.js */
(function(){'use strict';
var S=window.SITE||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var PR=S.pricing||{privacy:[32,42],picket:[24,34],horizontal:[48,62],aluminum:[38,52],vinyl:[36,48],chain:[16,24],gate:[450,750],removal:[3,5]};

/* ---------- 1. Template fill ---------- */
$$('[data-site]').forEach(function(el){var v=S[el.getAttribute('data-site')];if(v!=null)el.textContent=v});
var tel='tel:+1'+String(S.phone||'').replace(/\D/g,'');$$('[data-tel]').forEach(function(a){a.href=tel});
var lead=S.leadDays||10;$$('[data-lead]').forEach(function(el){el.textContent=lead});
if(S.colors){var rs=document.documentElement.style;Object.keys(S.colors).forEach(function(k){rs.setProperty('--'+k,S.colors[k])});var tc=$('meta[name=theme-color]');if(tc&&S.colors.pine)tc.content=S.colors.pine}
if(S.name)document.title=S.name+' | Fence Installation in '+S.city+', '+S.stateAbbr;
if(S.tagline){var parts=S.tagline.split(/(?<=[?.!])\s+/);if(parts.length===2){$('#headline .l1').textContent=parts[0];$('#headline .l2').textContent=parts[1]}}
var towns=S.towns&&S.towns.length?S.towns:[S.city];
var ft=$('#foot-towns');towns.forEach(function(t){var a=document.createElement('a');a.href='#areas';a.textContent=t;ft.appendChild(a)});

/* ---------- 2. Nav ---------- */
var nav=$('#nav'),burger=$('#burger'),drawer=$('#drawer');
function onScroll(){nav.classList.toggle('solid',scrollY>40||!drawer.hidden)}addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!o));drawer.hidden=o;onScroll()});
$$('a',drawer).forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');drawer.hidden=true;onScroll()})});

/* ---------- 3. Fence drawing (shared by hero, builder, style cards, before/after) ---------- */
var uid=0;
function R(x,y,w,h,f,ex){return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+Math.max(0,w).toFixed(1)+'" height="'+Math.max(0,h).toFixed(1)+'" fill="'+f+'"'+(ex||'')+'/>'}
function fence(st,o){
  var x0=o.x0,x1=o.x1,g=o.g,h=o.h,top=g-h,n=Math.max(1,Math.round((x1-x0)/(o.sec||120))),sw=(x1-x0)/n,gates=o.gates||[],out=[],k=0;
  var A=function(s){k++;return o.anim?'<g class="bd" style="--d:'+(k*o.anim).toFixed(0)+'ms">'+s+'</g>':s};
  var cid='ch'+(++uid);
  if(st==='chain')out.push('<defs><pattern id="'+cid+'" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 6 6 0 12 6 6 12Z" fill="none" stroke="'+(o.old?'#8d8577':'#a9afb5')+'" stroke-width="1.3"/></pattern></defs>');
  for(var i=0;i<n;i++){var sx=x0+i*sw,sec=[],gate=gates.indexOf(i)>-1,j,y;
    if(st==='privacy'){var bw=sw/10,C=['#c98a52','#bf7d45','#d29660','#b9763f','#c4844c'];
      for(j=0;j<10;j++){var bx=sx+j*bw;sec.push('<path d="M'+bx.toFixed(1)+' '+g+'V'+(top+bw*.35).toFixed(1)+'l'+(bw*.3).toFixed(1)+' '+(-bw*.35).toFixed(1)+'h'+(bw*.4).toFixed(1)+'l'+(bw*.3).toFixed(1)+' '+(bw*.35).toFixed(1)+'V'+g+'z" fill="'+C[(i*3+j)%5]+'" stroke="#9a5f31" stroke-width=".6"/>')}}
    else if(st==='picket'){var pw=sw/14;sec.push(R(sx,top+h*.22,sw,h*.05,'#e3ddd0'),R(sx,g-h*.24,sw,h*.05,'#e3ddd0'));
      for(j=0;j<8;j++){var px=sx+sw/16+j*sw/8;sec.push('<path d="M'+(px-pw/2).toFixed(1)+' '+g+'V'+(top+pw*.7).toFixed(1)+'L'+px.toFixed(1)+' '+top.toFixed(1)+'L'+(px+pw/2).toFixed(1)+' '+(top+pw*.7).toFixed(1)+'V'+g+'z" fill="#f8f5ee" stroke="#d6cfc1" stroke-width=".8"/>')}}
    else if(st==='horizontal'){var sh=h/11,gap=sh*.22,W=['#6b4630','#78513a','#5f3e2a','#704a34'];for(y=top,j=0;y<g-sh*.6;y+=sh+gap,j++)sec.push(R(sx,y,sw,sh,W[(j+i)%4]))}
    else if(st==='aluminum'){sec.push(R(sx,top+h*.08,sw,h*.03,'#1f2326'),R(sx,g-h*.14,sw,h*.03,'#1f2326'));
      for(j=0;j<9;j++){var ax=sx+sw/18+j*sw/9;sec.push(R(ax-sw*.014,top+h*.02,sw*.028,h*.92,'#24292d'),'<circle cx="'+ax.toFixed(1)+'" cy="'+(top+h*.02).toFixed(1)+'" r="'+(sw*.022).toFixed(1)+'" fill="#24292d"/>')}}
    else if(st==='vinyl'){sec.push(R(sx,top+h*.07,sw,h*.89,'#fbfaf6',' stroke="#dedbd2" stroke-width=".8"'),R(sx,top+h*.02,sw,h*.06,'#f2f0ea',' stroke="#dedbd2" stroke-width=".8"'));
      for(j=1;j<8;j++)sec.push('<line x1="'+(sx+j*sw/8).toFixed(1)+'" x2="'+(sx+j*sw/8).toFixed(1)+'" y1="'+(top+h*.1).toFixed(1)+'" y2="'+(g-h*.04).toFixed(1)+'" stroke="#e7e4dc" stroke-width="1.2"/>')}
    else if(st==='chain'){sec.push(R(sx,top+3,sw,h-3,'url(#'+cid+')'),'<line x1="'+sx.toFixed(1)+'" x2="'+(sx+sw).toFixed(1)+'" y1="'+(top+2)+'" y2="'+(top+2+(o.old?6:0))+'" stroke="'+(o.old?'#8d8577':'#9aa1a7')+'" stroke-width="'+(h*.025).toFixed(1)+'"/>')}
    if(gate){var gc=(st==='aluminum'||st==='horizontal')?'#111':'#7d4a24';sec.push(R(sx+2,top+h*.04,sw-4,h*.94,'none',' stroke="'+gc+'" stroke-width="2.4" stroke-dasharray="0" opacity=".55"'),R(sx+3,top+h*.2,5,h*.08,'#2a2a2a'),R(sx+3,g-h*.28,5,h*.08,'#2a2a2a'),'<circle cx="'+(sx+sw-9).toFixed(1)+'" cy="'+(top+h*.5).toFixed(1)+'" r="3.4" fill="#2a2a2a"/>')}
    out.push(A('<g'+(gate?' class="gate"':'')+'>'+sec.join('')+'</g>'))}
  /* posts */
  var PC={privacy:['#a8683a','#8f552c'],picket:['#f8f5ee','#d6cfc1'],horizontal:['#1f2326','#1f2326'],aluminum:['#1f2326','#1f2326'],vinyl:['#fbfaf6','#dedbd2'],chain:[o.old?'#8d8577':'#9aa1a7','#7f868c']}[st];
  var pw2=st==='chain'?sw*.035:st==='aluminum'?sw*.05:sw*.075;
  for(i=0;i<=n;i++){var x=x0+i*sw-pw2/2,ex=st==='horizontal'||st==='aluminum'?'':' stroke="'+PC[1]+'" stroke-width=".8"';
    var cap=st==='chain'?'<circle cx="'+(x+pw2/2).toFixed(1)+'" cy="'+(top-2).toFixed(1)+'" r="'+(pw2*.7).toFixed(1)+'" fill="'+PC[0]+'"/>':R(x-pw2*.15,top-h*.05,pw2*1.3,h*.05,PC[0],ex);
    var tilt=o.old&&i%2?' transform="rotate('+(i%4?-4:3)+' '+(x+pw2/2).toFixed(1)+' '+g+')"':'';
    out.push(A('<g'+tilt+'>'+R(x,top-h*.03,pw2,h+h*.03,PC[0],ex)+cap+'</g>'))}
  return out.join('')}

/* hero: a cedar privacy fence builds itself board by board */
$('#hero-fence').innerHTML=fence('privacy',{x0:-60,x1:1660,g:702,h:132,sec:172,anim:reduce?0:22});
document.documentElement.classList.add('fence-go');

/* ---------- 4. Reveal ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});

/* ---------- 5. Fence builder ---------- */
var NAMES={privacy:'wood privacy',picket:'picket',horizontal:'horizontal modern',aluminum:'black aluminum',vinyl:'vinyl',chain:'chain link'};
var HF={4:.84,5:.92,6:1},state={style:'privacy',h:6,ft:180,gates:1,rem:false};
var feet=$('#feet');
function money(v){return '$'+(Math.round(v/50)*50).toLocaleString()}
function gatePos(n,secs){return n===0?[]:n===1?[Math.floor(secs/2)]:n===2?[1,secs-2]:[1,Math.floor(secs/2),secs-2]}
function price(){var b=PR[state.style],f=HF[state.h],r=PR.removal||[3,5],gt=PR.gate||[450,750];
  return [state.ft*b[0]*f+state.gates*gt[0]+(state.rem?state.ft*r[0]:0),state.ft*b[1]*f+state.gates*gt[1]+(state.rem?state.ft*r[1]:0)]}
function drawPlan(){var d=state.ft/3.6,w=d*1.6,k=1.7,wp=w*k,dp=d*k,cx=200,top=58,L=cx-wp/2,Rt=cx+wp/2,B=top+dp,hl=cx-70,hr=cx+70;
  var path='M'+hl+' '+top+'H'+L.toFixed(1)+'V'+B.toFixed(1)+'H'+Rt.toFixed(1)+'V'+top+'H'+hr;
  var gp=gatePos(state.gates,5).map(function(i){var fx=L+wp*(i+.5)/5;return '<rect class="pgate" x="'+(fx-7).toFixed(1)+'" y="'+(B-4).toFixed(1)+'" width="14" height="8" rx="2"/>'}).join('');
  $('#plan-yard').innerHTML='<rect fill="#cfe0c4" x="'+Math.min(L,hl).toFixed(1)+'" y="'+top+'" width="'+Math.max(wp,140).toFixed(1)+'" height="'+dp.toFixed(1)+'"/>'+
    '<rect fill="#d9cfbf" stroke="#9a8a74" x="'+hl+'" y="8" width="140" height="50" rx="3"/><text x="200" y="38" text-anchor="middle" class="ptxt">HOUSE</text>'+
    '<path class="pline" d="'+path+'" pathLength="100"/>'+gp+
    '<text x="200" y="'+(B+15).toFixed(1)+'" text-anchor="middle" class="ptxt">~'+Math.round(w)+' ft</text>'+
    '<text x="'+(Rt+8).toFixed(1)+'" y="'+(top+dp/2).toFixed(1)+'" class="ptxt" transform="rotate(90 '+(Rt+8).toFixed(1)+' '+(top+dp/2).toFixed(1)+')" text-anchor="middle">~'+Math.round(d)+' ft</text>'}
function update(){var hp=state.h*30;
  $('#elev-fence').innerHTML=fence(state.style,{x0:46,x1:786,g:296,h:hp,sec:126,gates:gatePos(state.gates,6)});
  $('#ft-scale').innerHTML=[2,4,6].map(function(f){var y=296-f*30;return '<line x1="0" x2="800" y1="'+y+'" y2="'+y+'" stroke="#4b5a52" stroke-opacity=".18" stroke-dasharray="3 5"/><text x="6" y="'+(y-4)+'">'+f+' ft</text>'}).join('');
  drawPlan();
  var p=price(),posts=Math.ceil(state.ft/8)+1+state.gates;$('#price').textContent=money(p[0])+' – '+money(p[1]);
  $('#perft').textContent='About $'+Math.round(p[0]/state.ft)+' to $'+Math.round(p[1]/state.ft)+' per foot, installed';
  $('#feet-v').textContent=state.ft+' ft';feet.style.setProperty('--fill',((state.ft-40)/360*100)+'%');$('#gates').textContent=state.gates;
  $('#mats').innerHTML='<div><dt>Posts</dt><dd>'+posts+'</dd></div><div><dt>Concrete bags</dt><dd>'+posts*2+'</dd></div><div><dt>Walk gates</dt><dd>'+state.gates+'</dd></div><div><dt>Crew days</dt><dd>'+Math.max(1,Math.ceil(state.ft/140))+'</dd></div>'}
function radio(group,key,cast){$$('#'+group+' button').forEach(function(b){b.addEventListener('click',function(){state[key]=cast(b.dataset.v);$$('#'+group+' button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-checked',String(on))});update()})})}
radio('style','style',String);radio('height','h',Number);
feet.addEventListener('input',function(){state.ft=+feet.value;update()});
$('#g-minus').addEventListener('click',function(){state.gates=Math.max(0,state.gates-1);update()});
$('#g-plus').addEventListener('click',function(){state.gates=Math.min(3,state.gates+1);update()});
$('#removal').addEventListener('change',function(e){state.rem=e.target.checked;update()});
function setStyle(v){var b=$('#style button[data-v="'+v+'"]');if(b)b.click()}
$('#lock').addEventListener('click',function(){var p=price();$('#sum-t').textContent=state.h+' ft '+NAMES[state.style]+' · about '+state.ft+' ft · '+state.gates+' gate'+(state.gates===1?'':'s')+(state.rem?' · old fence removed':'')+' · '+money(p[0])+' – '+money(p[1]);
  $('#summary').hidden=false;$('#qs').value=state.style;$('#qf').value=state.ft;$('#quote').scrollIntoView({behavior:reduce?'auto':'smooth'})});
update();

/* ---------- 6. Style cards ---------- */
var STY=[['privacy','Wood privacy','Backyards, dogs and privacy from the street','15–20 yrs','Seal every 2–3 years'],
 ['picket','Picket','Front yards and curb appeal','15–20 yrs','Repaint every few years'],
 ['horizontal','Horizontal modern','Modern homes, patios and pool screens','20+ yrs','Seal every 2–3 years'],
 ['aluminum','Black aluminum','Pools, views and HOA-friendly boundaries','30+ yrs','Hose it off'],
 ['vinyl','Vinyl','Full privacy with no painting, ever','30+ yrs','Wash once a year'],
 ['chain','Chain link','Big lots, pets and tight budgets','20+ yrs','Practically none']];
$('#s-grid').innerHTML=STY.map(function(s){return '<article class="scard reveal"><svg viewBox="0 0 300 150" aria-hidden="true"><rect fill="#e4ede3" width="300" height="150"/><rect fill="#9dbf96" y="132" width="300" height="18"/>'+fence(s[0],{x0:14,x1:286,g:134,h:s[0]==='picket'?78:100,sec:91})+'</svg>'+
  '<div class="sc-b"><h3>'+s[1]+'</h3><p>'+s[2]+'</p><dl><div><dt>Lasts</dt><dd>'+s[3]+'</dd></div><div><dt>Upkeep</dt><dd>'+s[4]+'</dd></div><div><dt>From</dt><dd>$'+PR[s[0]][0]+'/ft</dd></div></dl>'+
  '<button class="link-btn" type="button" data-try="'+s[0]+'">Try it in the builder →</button></div></article>'}).join('');
$$('#s-grid .reveal').forEach(function(el){io.observe(el)});
$$('[data-try]').forEach(function(b){b.addEventListener('click',function(){setStyle(b.dataset.try);$('#builder').scrollIntoView({behavior:reduce?'auto':'smooth'})})});

/* ---------- 7. How we build: post goes in as you scroll ---------- */
var CAP=['Step 1 · Lines marked, permit filed','Step 2 · Hole dug 3 ft, below the frost line','Step 3 · Post set and plumbed in concrete','Step 4 · Built to last 20+ years'];
var steps=$$('.bstep'),card=$('.post-card');
function postStep(i){card.dataset.s=i;$('#pc-cap').textContent=CAP[i];steps.forEach(function(s,j){s.classList.toggle('lit',j===i)})}
var sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)postStep(+e.target.dataset.step)})},{rootMargin:'-45% 0px -45% 0px'});steps.forEach(function(s){sio.observe(s)});postStep(0);
/* on narrow screens the diagram is not sticky, so play the steps once it is visible */
var pp=false;new IntersectionObserver(function(e){if(!e[0].isIntersecting||pp||innerWidth>900)return;pp=true;[1,2,3].forEach(function(s,i){setTimeout(function(){postStep(s)},reduce?0:900*(i+1))})},{threshold:.6}).observe(card);

/* ---------- 8. Before / after ---------- */
$('#ba-old').innerHTML=fence('chain',{x0:-20,x1:820,g:318,h:150,sec:140,old:true});
$('#ba-new').innerHTML=fence('privacy',{x0:-20,x1:820,g:318,h:190,sec:140});
var ba=$('#ba'),br=$('#ba-range');function setBA(){ba.style.setProperty('--pos',br.value+'%')}br.addEventListener('input',setBA);
var bd=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!bd&&!reduce){bd=true;var t1=null;(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1800,1);br.value=55-Math.sin(p*Math.PI*2)*28*(1-p);setBA();if(p<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.5}).observe(ba);

/* ---------- 9. Paperwork stamps ---------- */
var stamps=$$('#stamps .stamp');function stampMsg(){var n=stamps.filter(function(s){return s.classList.contains('on')}).length;$('#stamp-msg').textContent=n===4?'All 4 handled. You just pick the style.':n+' of 4 handled'}
stamps.forEach(function(s){s.addEventListener('click',function(){var on=!s.classList.contains('on');s.classList.toggle('on',on);s.setAttribute('aria-pressed',String(on));stampMsg()})});

/* ---------- 10. Areas ---------- */
var chips=$('#towns'),pins=$('#pins'),P=[[50,52],[30,62],[66,72],[38,24],[18,78],[56,22],[74,60],[84,40]],OFF=[0,2,1,4,5,3,2,5];
function pick(i){var t=towns[i];$$('[data-town-current]').forEach(function(el){el.textContent=t});var b=$('#town-blurb');b.style.opacity=0;
  setTimeout(function(){b.textContent=i===0?'Our crews and lumber yard are based in '+t+'. Pick your town to see how soon we can usually build there.':'In '+t+', we usually start about '+(lead+OFF[i%OFF.length])+' days after you sign. Same crew, same '+String(S.warranty||'workmanship warranty').toLowerCase()+'.';b.style.opacity=1},180);
  $$('button',chips).forEach(function(x,j){x.setAttribute('aria-selected',String(i===j))});$$('.pin',pins).forEach(function(x,j){x.classList.toggle('on',j===i)})}
towns.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=t;b.addEventListener('click',function(){pick(i)});chips.appendChild(b);
  var d=document.createElement('i');d.className='pin'+(i===0?' hq':'');var p=P[i%P.length];d.style.left=p[0]+'%';d.style.top=p[1]+'%';d.innerHTML='<span></span>';d.firstChild.textContent=t;pins.appendChild(d)});
pick(0);

/* ---------- 11. Quote form ---------- */
$('#qform').addEventListener('submit',function(e){e.preventDefault();var ok=true;['#qn','#qp'].forEach(function(s){var el=$(s),bad=!el.value.trim();el.classList.toggle('bad',bad);if(bad)ok=false});var m=$('#qmsg');
  if(!ok){m.textContent='Add your name and phone so we can set up the measure.';m.className='fine';return}
  m.textContent='Thanks, '+$('#qn').value.trim().split(' ')[0]+'. In the live site we call within one business day to book your free measure. (Demo: nothing was sent.)';m.className='fine ok';e.target.reset()});
})();
