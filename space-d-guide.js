const guide = document.querySelector('#guide');
const launch = document.querySelector('.launch');
const close = document.querySelector('.dismiss');
const mascot = document.querySelector('#martian');
document.querySelectorAll('.guide-wrap .art').forEach((art,i)=>{const icon=mascot.content.cloneNode(true);icon.querySelector('linearGradient').id='space-d-helmet-'+i;icon.querySelector('[fill="url(#helmet)"]').setAttribute('fill','url(#space-d-helmet-'+i+')');art.append(icon);});
function show(open, focus = false) {
  guide.hidden = !open;
  launch.setAttribute('aria-expanded', String(open));
  if (focus) (open ? close : launch).focus();
}
launch.addEventListener('click', () => show(guide.hidden, true));
close.addEventListener('click', () => show(false, true));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !guide.hidden) {
    show(false, guide.contains(document.activeElement));
  }
});
for (const link of guide.querySelectorAll('a')) {
  link.addEventListener('click', () => {
    show(false);
    const target = document.querySelector(link.hash);
    if (target) target.focus({preventScroll:true});
  });
}

const sdPortfolio = document.querySelector('.portfolio-dropdown');
if (sdPortfolio) {
  document.addEventListener('pointerdown', event => {
    if (sdPortfolio.open && !sdPortfolio.contains(event.target)) sdPortfolio.open = false;
  });
  sdPortfolio.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sdPortfolio.open) {
      event.preventDefault();
      event.stopPropagation();
      sdPortfolio.open = false;
      sdPortfolio.querySelector('summary').focus();
    }
  });
  sdPortfolio.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { sdPortfolio.open = false; }));
}
const sdClosing = document.querySelector('#closing-title');
if (sdClosing && 'IntersectionObserver' in window) {
  const growObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('sd-grow-on', entry.isIntersecting);
  }, {threshold: .45});
  growObserver.observe(sdClosing);
}

const sdReveal = document.querySelector('.sd-reveal');
const sdReplay = document.querySelector('.sd-replay');
if (sdReveal && sdReplay) {
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const seenKey = 'space-d-ship-intro-seen';
  let introSeen = false;
  let revealTimer;
  try { introSeen = sessionStorage.getItem(seenKey) === '1'; } catch {}
  const playReveal = () => {
    if (quiet.matches || sdReveal.closest('.logo-film').classList.contains('is-playing')) return;
    clearTimeout(revealTimer);
    introSeen = true;
    try { sessionStorage.setItem(seenKey, '1'); } catch {}
    sdReveal.classList.remove('sd-running');
    void sdReveal.offsetWidth;
    sdReveal.classList.add('sd-running');
    revealTimer = setTimeout(() => sdReveal.classList.remove('sd-running'), 4150);
  };
  sdReplay.hidden = false;
  sdReplay.addEventListener('click', playReveal);
  if ('IntersectionObserver' in window && !introSeen && !quiet.matches) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .32)) {
        observer.disconnect();
        if (!introSeen) playReveal();
      }
    }, {threshold:.32});
    observer.observe(sdReveal);
  }
}
