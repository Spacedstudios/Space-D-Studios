
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('.tier-card').forEach(card=>{let timer;card.addEventListener('pointerdown',function(e){if(e.target.closest('a,button,input,select,textarea'))return;clearTimeout(timer);card.classList.add('is-tapped');timer=setTimeout(()=>card.classList.remove('is-tapped'),450)})});})();
