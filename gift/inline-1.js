
(function(){
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const nav=document.querySelector('.nav');
function navState(){nav.classList.toggle('scrolled',scrollY>20)}addEventListener('scroll',navState,{passive:true});navState();
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let stars=[];
function drawStars(){ctx.clearRect(0,0,innerWidth,innerHeight);for(const s of stars){ctx.fillStyle=s.blue?'rgba(149,191,238,'+s.a+')':'rgba(219,228,238,'+s.a+')';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.283);ctx.fill()}}
function sizeStars(){const dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:Math.min(190,Math.round(innerWidth*innerHeight/6700))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*.8+.25,a:Math.random()*.45+.15,blue:Math.random()<.25}));drawStars()}sizeStars();addEventListener('resize',sizeStars,{passive:true});
const plans={launch:{name:'Launch',price:'$1,400'},orbit:{name:'Orbit',price:'$2,400'},discovered:{name:'Warp',price:'$3,400'}};
const text=(id,value,limit=180)=>{const el=document.getElementById(id);if(el)el.textContent=String(value).trim().slice(0,limit)};
document.querySelectorAll('input[name="gift"]').forEach(input=>input.addEventListener('change',function(){
 const plan=plans[this.value];
 const amount=/^(?:250|500|1000)$/.test(this.value)?Number(this.value):0;
 text('card-plan',plan?plan.name+' plan · Black Friday pricing':'Toward any Space D service');
 const value=plan?plan.price:'$'+amount.toLocaleString('en-US');
 text('card-value',value,20);text('selected-gift',value,20);
 text('selection-announcement',plan?plan.name+' plan selected':value+' gift amount selected',100);
 text('done-value',value,20);
}));
const recipient=document.getElementById('recipient'),sender=document.getElementById('sender'),message=document.getElementById('message');
function updatePreview(){text('card-recipient',recipient?.value||'Someone extraordinary',45);text('card-sender',sender?.value||'With appreciation',45);text('card-message',message?.value||'',180);if(message)text('message-count',message.value.length,3)}
[recipient,sender,message].filter(Boolean).forEach(field=>field.addEventListener('input',updatePreview));
updatePreview();if(!recipient&&!sender&&!message){text('card-recipient','Confirmed by email',45);text('card-sender','Delivery arranged by email',45)}
const card=document.getElementById('gift-card'),scene=document.querySelector('.card-scene');let motionFrame=0;
function resetTilt(){cancelAnimationFrame(motionFrame);motionFrame=requestAnimationFrame(()=>{card.style.transform='';card.style.setProperty('--gx','75%');card.style.setProperty('--gy','0%')})}
function tilt(e){if(reduced.matches||e.pointerType==='touch'&&e.type==='pointermove'&&e.buttons===0)return;const r=card.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));cancelAnimationFrame(motionFrame);motionFrame=requestAnimationFrame(()=>{const rx=(.5-y)*6,ry=(x-.5)*8;card.style.transform='rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)';card.style.setProperty('--gx',(x*100)+'%');card.style.setProperty('--gy',(y*100)+'%')})}
scene.addEventListener('pointermove',tilt,{passive:true});scene.addEventListener('pointerleave',resetTilt);scene.addEventListener('pointercancel',resetTilt);scene.addEventListener('pointerup',resetTilt);reduced.addEventListener('change',resetTilt);
})();
