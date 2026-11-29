/* Slabcraft template engine + interactions. All business details come from site.config.js */
(function(){'use strict';
var S=window.SITE||{},$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var PR=S.pricing||{broom:[8,11],exposed:[11,15],stamped:[14,19],color:[1.5,2.5],tearout:[2,4],minimum:1800};

/* ---------- 1. Template fill ---------- */
$$('[data-site]').forEach(function(el){var v=S[el.getAttribute('data-site')];if(v!=null)el.textContent=v});
var tel='tel:+1'+String(S.phone||'').replace(/\D/g,'');$$('[data-tel]').forEach(function(a){a.href=tel});
var psi=S.psi||'4,000',psiN=+String(psi).replace(/\D/g,'')||4000;$$('[data-psi]').forEach(function(el){el.textContent=psi});
$$('[data-warranty]').forEach(function(el){if(S.warranty)el.textContent=S.warranty.toLowerCase()});
if(S.colors){var rs=document.documentElement.style;Object.keys(S.colors).forEach(function(k){rs.setProperty('--'+k,S.colors[k])});var tc=$('meta[name=theme-color]');if(tc&&S.colors.slate)tc.content=S.colors.slate}
if(S.name)document.title=S.name+' | Driveways, Patios & Stamped Concrete in '+S.city+', '+S.stateAbbr;
if(S.tagline){var parts=S.tagline.split(/(?<=[?.!])\s+/);if(parts.length===2){$('#headline .l1').textContent=parts[0];$('#headline .l2').textContent=parts[1]}}
var towns=S.towns&&S.towns.length?S.towns:[S.city];
var ft=$('#foot-towns');towns.forEach(function(t){var a=document.createElement('a');a.href='#areas';a.textContent=t;ft.appendChild(a)});

/* ---------- 2. Nav ---------- */
var nav=$('#nav'),burger=$('#burger'),drawer=$('#drawer');
function onScroll(){nav.classList.toggle('solid',scrollY>40||!drawer.hidden)}addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',function(){var o=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-expanded',String(!o));drawer.hidden=o;onScroll()});
$$('a',drawer).forEach(function(a){a.addEventListener('click',function(){burger.setAttribute('aria-expanded','false');drawer.hidden=true;onScroll()})});

/* ---------- 3. Hero: concrete pours in, a screed levels it, then broom finish and control joints ---------- */
var cv=$('#pour'),cx=cv.getContext('2d'),W,H,tex={},t0=null,done=false,tag=$('#pour-tag');
function tile(w,h,fn){var c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return cx.createPattern(c,'repeat')}
function noise(g,w,h,amp){var d=g.getImageData(0,0,w,h),a=d.data;for(var i=0;i<a.length;i+=4){var n=(Math.random()-.5)*amp;a[i]+=n;a[i+1]+=n;a[i+2]+=n}g.putImageData(d,0,0)}
function mkTex(){
  tex.gravel=tile(220,220,function(g,w,h){g.fillStyle='#5f5c57';g.fillRect(0,0,w,h);for(var i=0;i<520;i++){var v=70+Math.random()*80|0;g.fillStyle='rgb('+v+','+(v-3)+','+(v-8)+')';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,1.5+Math.random()*4,1.5+Math.random()*3,Math.random()*3,0,6.3);g.fill()}});
  tex.wet=tile(260,260,function(g,w,h){g.fillStyle='#8f8c86';g.fillRect(0,0,w,h);for(var i=0;i<70;i++){var x=Math.random()*w,y=Math.random()*h,r=10+Math.random()*30,gr=g.createRadialGradient(x,y,0,x,y,r),l=Math.random()<.5;gr.addColorStop(0,l?'rgba(190,188,182,.55)':'rgba(70,68,64,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}noise(g,w,h,18)});
  tex.smooth=tile(256,256,function(g,w,h){g.fillStyle='#b4b1ab';g.fillRect(0,0,w,h);noise(g,w,h,10)});
  tex.broom=tile(400,64,function(g,w,h){for(var i=0;i<90;i++){var y=Math.random()*h;g.strokeStyle='rgba(60,58,54,'+(.05+Math.random()*.08)+')';g.lineWidth=.6+Math.random()*.8;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+1.5,w*.6,y-1.5,w,y);g.stroke()}});
}
function size(){var d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
var ease=function(p){p=Math.max(0,Math.min(1,p));return p*p*(3-2*p)};
function blob(px,py,R,t){cx.beginPath();for(var a=0;a<=6.3;a+=.08){var r=R*(1+.1*Math.sin(5*a+t*2)+.06*Math.sin(11*a-t*3));var x=px+Math.cos(a)*r,y=py+Math.sin(a)*r*.8;a?cx.lineTo(x,y):cx.moveTo(x,y)}cx.closePath()}
var TP=[2.8,5.2,6.6,8];   /* phase ends: pour, screed, broom, joints */
function frame(now){if(t0===null)t0=now;var t=reduce?99:(now-t0)/1000;
  cx.fillStyle=tex.gravel;cx.fillRect(0,0,W,H);
  var px=W*.86,py=H*.18,R=Math.hypot(W,H)*1.15*ease(t/TP[0]);
  /* wet, lumpy concrete spreading from the chute */
  cx.save();blob(px,py,R,t);cx.clip();cx.fillStyle=tex.wet;cx.fillRect(0,0,W,H);cx.restore();
  /* screed: a straight board sweeping right to left leaves a flat surface behind it */
  var sp=ease((t-TP[0])/(TP[1]-TP[0])),bx=W+30-(W+60)*sp;
  if(t>TP[0]){cx.fillStyle=tex.smooth;cx.fillRect(bx,0,W-bx+30,H);
    if(t<TP[1]+.2){var gr=cx.createLinearGradient(bx-40,0,bx,0);gr.addColorStop(0,'rgba(80,78,72,0)');gr.addColorStop(1,'rgba(80,78,72,.55)');cx.fillStyle=gr;cx.fillRect(bx-40,0,40,H);
      cx.fillStyle='#b0773f';cx.fillRect(bx,0,16,H);cx.fillStyle='rgba(0,0,0,.25)';cx.fillRect(bx+16,0,6,H)}}
  /* broom finish */
  var br=ease((t-TP[1])/(TP[2]-TP[1]));if(br>0){cx.globalAlpha=br*.5;cx.fillStyle=tex.broom;cx.fillRect(0,0,W*br+40,H);cx.globalAlpha=1}
  /* control joints, cut one by one */
  var jp=ease((t-TP[2])/(TP[3]-TP[2]));if(jp>0){var step=Math.max(180,Math.min(300,W/5)),xs=[],ys=[];for(var x=step;x<W;x+=step)xs.push(x);for(var y=step;y<H;y+=step)ys.push(y);
    cx.lineWidth=3;var all=xs.length+ys.length,k=jp*all;
    xs.forEach(function(x,i){var f=Math.max(0,Math.min(1,k-i));if(f>0){cx.strokeStyle='rgba(55,53,50,.55)';cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,H*f);cx.stroke();cx.strokeStyle='rgba(255,255,255,.18)';cx.beginPath();cx.moveTo(x+2,0);cx.lineTo(x+2,H*f);cx.stroke()}});
    ys.forEach(function(y,i){var f=Math.max(0,Math.min(1,k-xs.length-i));if(f>0){cx.strokeStyle='rgba(55,53,50,.55)';cx.beginPath();cx.moveTo(W,y);cx.lineTo(W-W*f,y);cx.stroke();cx.strokeStyle='rgba(255,255,255,.18)';cx.beginPath();cx.moveTo(W,y+2);cx.lineTo(W-W*f,y+2);cx.stroke()}})}
  var lab=t<TP[0]?'Pouring':t<TP[1]?'Screeding':t<TP[2]?'Broom finish':t<TP[3]?'Cutting control joints':'Finished · '+psi+' PSI';
  if(tag.textContent!==lab)tag.textContent=lab;tag.classList.toggle('done',t>=TP[3]);
  if(t<TP[3]+.1&&!reduce)requestAnimationFrame(frame);else done=true}
size();mkTex();requestAnimationFrame(frame);
addEventListener('resize',function(){size();if(done){t0=null;reduce=true;requestAnimationFrame(frame)}});

/* ---------- 4. Reveal + count-up ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
function countUp(el){var to=+el.dataset.to,t1=null;if(reduce){el.textContent=to.toLocaleString();return}(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1500,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)})(performance.now())}
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){countUp(e.target);cio.unobserve(e.target)}})});$$('.count').forEach(function(el){cio.observe(el)});

/* ---------- 5. Pour planner ---------- */
var PRE={driveway:[40,20,5],patio:[16,14,4],sidewalk:[30,4,4],garage:[24,24,5]},NAMES={driveway:'driveway',patio:'patio',sidewalk:'sidewalk',garage:'garage slab'};
var FN={broom:'broom finish',exposed:'exposed aggregate',slate:'stamped slate',cobble:'stamped cobblestone',plank:'stamped wood plank'};
var CN={'#c9c7c1':'natural gray','#d8c3a2':'sandstone','#7f7d7a':'charcoal','#b57a5a':'terracotta'};
var st={proj:'driveway',L:40,W:20,t:5,fin:'broom',col:'#c9c7c1',tear:false},len=$('#len'),wid=$('#wid');
function money(v){return '$'+(Math.round(v/50)*50).toLocaleString()}
function shade(hex,f){var n=parseInt(hex.slice(1),16);return 'rgb('+[(n>>16)&255,(n>>8)&255,n&255].map(function(v){return Math.round(v*f)}).join(',')+')'}
function calc(){var sq=st.L*st.W,yd=sq*(st.t/12)/27*1.08,key=st.fin==='broom'||st.fin==='exposed'?st.fin:'stamped',b=PR[key],tf={4:1,5:1.12,6:1.24}[st.t],
  colr=st.col!=='#c9c7c1'?PR.color:[0,0],tr=st.tear?PR.tearout:[0,0],
  lo=Math.max(PR.minimum,sq*(b[0]*tf+colr[0]+tr[0])),hi=Math.max(PR.minimum*1.3,sq*(b[1]*tf+colr[1]+tr[1]));
  var nL=Math.ceil(st.W/1.5)+1,nW=Math.ceil(st.L/1.5)+1;return {sq:sq,yd:yd,trucks:Math.max(1,Math.ceil(yd/10)),rebar:nL*st.L+nW*st.W,lo:lo,hi:hi}}
function drawIso(){var L=st.L,Wd=st.W,c=.866,tp=st.t*2.6,bp=4*2.6,width=(L+Wd)*c,height=(L+Wd)*.5;
  var s=Math.min(540/width,(330-tp-bp-36)/height),ox=300-(L-Wd)*c*s/2,oy=(380-(height*s+tp+bp))/2+4;
  var P=function(u,v,dy){return [ox+(u-v)*c*s,oy+(u+v)*.5*s+(dy||0)]},pt=function(a){return a[0].toFixed(1)+','+a[1].toFixed(1)},poly=function(ps,f,ex){return '<polygon points="'+ps.map(pt).join(' ')+'" fill="'+f+'"'+(ex||'')+'/>'};
  var B=[L,0],C=[L,Wd],D=[0,Wd],o=[];
  /* gravel base */
  o.push(poly([P(B[0],B[1],tp),P(C[0],C[1],tp),P(C[0],C[1],tp+bp),P(B[0],B[1],tp+bp)],'url(#gravel)'),poly([P(C[0],C[1],tp),P(D[0],D[1],tp),P(D[0],D[1],tp+bp),P(C[0],C[1],tp+bp)],'url(#gravel)',' opacity=".8"'));
  /* concrete sides */
  o.push(poly([P(B[0],B[1]),P(C[0],C[1]),P(C[0],C[1],tp),P(B[0],B[1],tp)],shade(st.col,.62)),poly([P(C[0],C[1]),P(D[0],D[1]),P(D[0],D[1],tp),P(C[0],C[1],tp)],shade(st.col,.78)));
  /* top face drawn in feet, mapped onto the iso plane so the finish pattern lies flat */
  var joints='',step=st.proj==='sidewalk'?5:10;for(var x=step;x<L-1;x+=step)joints+='<line x1="'+x+'" x2="'+x+'" y1="0" y2="'+Wd+'" stroke-width="1.6" vector-effect="non-scaling-stroke"/>';if(Wd>12)joints+='<line x1="0" x2="'+L+'" y1="'+Wd/2+'" y2="'+Wd/2+'" stroke-width="1.6" vector-effect="non-scaling-stroke"/>';
  o.push('<g transform="matrix('+(c*s).toFixed(3)+','+(.5*s).toFixed(3)+','+(-c*s).toFixed(3)+','+(.5*s).toFixed(3)+','+ox.toFixed(1)+','+oy.toFixed(1)+')"><rect width="'+L+'" height="'+Wd+'" fill="url(#f-'+st.fin+')"/><rect width="'+L+'" height="'+Wd+'" fill="none" stroke="'+shade(st.col,.55)+'" stroke-width="2" vector-effect="non-scaling-stroke"/><g stroke="#2a2a2a" stroke-opacity=".45">'+joints+'</g></g>');
  /* dimensions */
  var m1=P(L,Wd/2,tp+bp),m2=P(L/2,Wd,tp+bp),m3=P(L,Wd,tp+bp);
  o.push('<g class="dim"><text x="'+(m1[0]+14).toFixed(1)+'" y="'+(m1[1]+16).toFixed(1)+'">'+Wd+' ft</text><text x="'+(m2[0]-14).toFixed(1)+'" y="'+(m2[1]+16).toFixed(1)+'" text-anchor="end">'+L+' ft</text><text class="th" x="'+m3[0].toFixed(1)+'" y="'+(m3[1]+22).toFixed(1)+'" text-anchor="middle">'+st.t+' in slab · 4 in stone base</text></g>');
  $('#iso').style.setProperty('--fc',st.col);$('#iso-g').innerHTML=o.join('')}
var TRUCK='<svg viewBox="0 0 64 36" aria-hidden="true"><rect x="2" y="10" width="14" height="16" rx="2" fill="#f2b705"/><rect x="5" y="13" width="8" height="6" rx="1" fill="#232528"/><path d="M18 24h40v-2H18z" fill="#5c5f63"/><ellipse cx="38" cy="14" rx="18" ry="10" fill="#e9e6df" transform="rotate(-12 38 14)"/><path d="M28 7l5 15M38 4l5 16M48 3l4 14" stroke="#f2b705" stroke-width="3" stroke-linecap="round"/><circle cx="10" cy="29" r="5" fill="#232528"/><circle cx="40" cy="29" r="5" fill="#232528"/><circle cx="52" cy="29" r="5" fill="#232528"/></svg>';
function update(){var r=calc();drawIso();
  $('#len-v').textContent=st.L+' ft';$('#wid-v').textContent=st.W+' ft';len.style.setProperty('--fill',(st.L-4)/76*100+'%');wid.style.setProperty('--fill',(st.W-3)/37*100+'%');
  $('#o-area').textContent=r.sq.toLocaleString()+' sq ft';$('#o-yd').textContent=r.yd.toFixed(1)+' yd³';$('#o-rebar').textContent=Math.round(r.rebar).toLocaleString()+' ft';
  $('#price').textContent=money(r.lo)+' – '+money(r.hi);$('#per').textContent=r.lo<=PR.minimum?'Includes our '+money(PR.minimum)+' minimum':'About $'+(r.lo/r.sq).toFixed(2)+' to $'+(r.hi/r.sq).toFixed(2)+' per sq ft';
  var n=r.trucks;$('#trucks').innerHTML=new Array(Math.min(n,6)+1).join(TRUCK)+(n>6?'<b>+'+(n-6)+'</b>':'');
  $('#tk-note').textContent=n+' mixer truck'+(n>1?'s':'')+' · up to 10 yd³ each · includes 8% extra so we never run short';
  $('#thick-hint').textContent={4:'Right for patios and walkways.',5:'Our standard for driveways.',6:'For RVs, work trucks and heavy loads.'}[st.t]}
function radio(id,key,cast,attr){$$('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){st[key]=cast(b.dataset.v);$$('#'+id+' button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute(attr||'aria-checked',String(on))});update()})})}
radio('thick','t',Number);radio('finish','fin',String);radio('color','col',String);
function setThick(t){$$('#thick button').forEach(function(x){var on=+x.dataset.v===t;x.classList.toggle('on',on);x.setAttribute('aria-checked',String(on))})}
$$('#proj button').forEach(function(b){b.addEventListener('click',function(){var p=PRE[b.dataset.v];st.proj=b.dataset.v;st.L=p[0];st.W=p[1];st.t=p[2];len.value=p[0];wid.value=p[1];setThick(p[2]);
  $$('#proj button').forEach(function(x){x.setAttribute('aria-selected',String(x===b))});update()})});
len.addEventListener('input',function(){st.L=+len.value;update()});wid.addEventListener('input',function(){st.W=+wid.value;update()});
$('#tearout').addEventListener('change',function(e){st.tear=e.target.checked;update()});
$('#lock').addEventListener('click',function(){var r=calc();$('#sum-t').textContent=st.L+' × '+st.W+' ft '+NAMES[st.proj]+' · '+st.t+' in · '+FN[st.fin]+', '+CN[st.col]+(st.tear?' · tear-out':'')+' · '+r.yd.toFixed(1)+' yd³ · '+money(r.lo)+' – '+money(r.hi);
  $('#summary').hidden=false;$('#qj').value=st.proj;$('#qf').value=r.sq;$('#quote').scrollIntoView({behavior:reduce?'auto':'smooth'})});
update();

/* ---------- 6. Layers build as you scroll ---------- */
var LC=['Layer 1 · compacted subgrade','Layer 2 · 4 in crushed stone base','Layer 3 · rebar on chairs','Layer 4 · '+psi+' PSI concrete, jointed'];
var lst=$$('.lstep'),lcard=$('#ly-card');
function layer(i){lcard.dataset.s=i;$('#ly-cap').textContent=LC[i];lst.forEach(function(s,j){s.classList.toggle('lit',j===i)})}
var lio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)layer(+e.target.dataset.step)})},{rootMargin:'-45% 0px -45% 0px'});lst.forEach(function(s){lio.observe(s)});layer(0);
var lp=false;new IntersectionObserver(function(e){if(!e[0].isIntersecting||lp||innerWidth>900)return;lp=true;[1,2,3].forEach(function(s,i){setTimeout(function(){layer(s)},reduce?0:850*(i+1))})},{threshold:.6}).observe(lcard);

/* ---------- 7. Cure clock ---------- */
var days=$('#days'),X=function(d){return 40+d/28*360},Y=function(p){return 210-p/100*180},str=function(d){return d<=0?0:Math.min(100,100*d/(4+.85*d))};
var path='';for(var d=0;d<=28.01;d+=.25)path+=(d?'L':'M')+X(d).toFixed(1)+' '+Y(str(d)).toFixed(1);$('#c-line').setAttribute('d',path);$('#c-area').setAttribute('d',path+'L400 210L40 210Z');
function cure(){var d=+days.value,p=str(d);days.style.setProperty('--fill',d/28*100+'%');$('#c-dot').setAttribute('cx',X(d));$('#c-dot').setAttribute('cy',Y(p));$('#c-x').setAttribute('x1',X(d));$('#c-x').setAttribute('x2',X(d));
  $('#c-day').textContent=d;$('#c-pct').textContent=Math.round(p)+'%';$('#c-psi').textContent=(Math.round(psiN*p/100/50)*50).toLocaleString()+' PSI';
  $$('#uses li').forEach(function(li){li.classList.toggle('ok',d>=+li.dataset.day)})}
days.addEventListener('input',cure);cure();
var cp=false;new IntersectionObserver(function(e){if(!e[0].isIntersecting||cp||reduce)return;cp=true;var t1=null;(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/2600,1);days.value=Math.round(p*7);cure();if(p<1)requestAnimationFrame(f)})(performance.now())},{threshold:.5}).observe($('.curve'));

/* ---------- 8. Before / after ---------- */
var ba=$('#ba'),br2=$('#ba-range');function setBA(){ba.style.setProperty('--pos',br2.value+'%')}br2.addEventListener('input',setBA);
var bd=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!bd&&!reduce){bd=true;var t1=null;(function f(t){if(!t1)t1=t;var p=Math.min((t-t1)/1800,1);br2.value=55-Math.sin(p*Math.PI*2)*28*(1-p);setBA();if(p<1)requestAnimationFrame(f)})(performance.now())}},{threshold:.5}).observe(ba);

/* ---------- 9. Areas ---------- */
var tiles=$('#towns'),WK=[1,1,2,1,2,2,1,2];
function pick(i){var t=towns[i];$$('[data-town-current]').forEach(function(el){el.textContent=t});var b=$('#town-blurb');b.style.opacity=0;
  setTimeout(function(){b.textContent=i===0?'Our crews and trucks run out of '+t+'. Pick your town to see how soon we can usually pour there.':'We pour in '+t+' most weeks. Free measure within a couple of days, and pours are usually booked about '+WK[i%WK.length]+(WK[i%WK.length]>1?' weeks':' week')+' out, weather permitting.';b.style.opacity=1},180);
  $$('button',tiles).forEach(function(x,j){x.setAttribute('aria-selected',String(i===j))})}
towns.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.innerHTML='<b></b><span></span>';b.firstChild.textContent=t;b.lastChild.textContent=i===0?'Home base':'Pours weekly';b.addEventListener('click',function(){pick(i)});tiles.appendChild(b)});
pick(0);

/* ---------- 10. Quote form ---------- */
$('#qform').addEventListener('submit',function(e){e.preventDefault();var ok=true;['#qn','#qp'].forEach(function(s){var el=$(s),bad=!el.value.trim();el.classList.toggle('bad',bad);if(bad)ok=false});var m=$('#qmsg');
  if(!ok){m.textContent='Add your name and phone so we can set up the measure.';m.className='fine';return}
  m.textContent='Thanks, '+$('#qn').value.trim().split(' ')[0]+'. In the live site we call within one business day to book your free measure. (Demo: nothing was sent.)';m.className='fine ok';e.target.reset()});
})();
