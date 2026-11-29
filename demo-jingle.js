/* Floating "Hear our jingle" player for the portfolio demo sites. */
(function(){'use strict';
var me=document.currentScript,src=me&&me.getAttribute('data-src'),name=(me&&me.getAttribute('data-name'))||'our';if(!src)return;
var a=new Audio();a.preload='none';a.src=src;
var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Play '+name+' jingle');b.className='demo-jingle';b.setAttribute('aria-pressed','false');
b.innerHTML='<span class="dj-icon" aria-hidden="true"></span><span class="dj-label">Hear '+name+' jingle</span><span class="dj-short" aria-hidden="true">Jingle</span><span class="dj-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
var label=b.querySelector('.dj-label'),orig=label.textContent;
function stop(){a.pause();b.setAttribute('aria-pressed','false');b.classList.remove('on');label.textContent=orig}
b.addEventListener('click',function(){if(!a.paused){stop();return}document.querySelectorAll('audio,video').forEach(function(m){if(!m.muted)m.pause()});var p=a.play();b.setAttribute('aria-pressed','true');b.classList.add('on');label.textContent='Pause jingle';if(p&&p.catch)p.catch(stop)});
a.addEventListener('ended',function(){a.currentTime=0;stop()});
document.body.appendChild(b);
})();
