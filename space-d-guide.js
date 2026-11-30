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
