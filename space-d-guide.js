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
