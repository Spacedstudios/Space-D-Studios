/* A disclosure, not an ARIA menu: native links and Tab order are preserved. */
(function () {
  'use strict';
  function init() {
    document.querySelectorAll('header.nav').forEach(function (header, index) {
      var wrap = header.querySelector('.wrap');
      var links = header.querySelector('.navlinks');
      if (!wrap || !links || header.classList.contains('nav-enhanced')) return;
      var cta = Array.from(wrap.children).find(function (el) { return el.matches('a.button'); });
      var media = window.matchMedia('(max-width: 1000px)');
      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'nav-toggle';
      toggle.textContent = 'Menu';
      links.id = links.id || 'review-navigation-' + index;
      var controls = links.id;
      if (cta) {
        cta.id = cta.id || 'review-navigation-cta-' + index;
        controls += ' ' + cta.id;
      }
      toggle.setAttribute('aria-controls', controls);
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      wrap.insertBefore(toggle, links);
      var open = false;
      function setOpen(next, restoreFocus) {
        open = !!next && media.matches;
        if (!open && restoreFocus) toggle.focus();
        header.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'Close' : 'Menu';
        toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        links.hidden = media.matches && !open;
        if (cta) cta.hidden = media.matches && !open;
        toggle.hidden = !media.matches;
      }
      toggle.addEventListener('click', function () { setOpen(!open, false); });
      header.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          setOpen(false, true);
        }
      });
      header.addEventListener('click', function (event) {
        if (open && event.target.closest('a')) {
          setOpen(false, links.contains(document.activeElement) || (cta && cta.contains(document.activeElement)));
        }
      });
      document.addEventListener('pointerdown', function (event) {
        if (open && !header.contains(event.target)) setOpen(false, header.contains(document.activeElement));
      });
      document.addEventListener('focusin', function (event) {
        if (open && !header.contains(event.target)) setOpen(false, false);
      });
      function breakpointChanged() {
        var focused = document.activeElement;
        setOpen(false, media.matches && (links.contains(focused) || (cta && cta.contains(focused))));
        if (!media.matches && focused === toggle) {
          var first = links.querySelector('a');
          if (first) first.focus();
        }
      }
      if (media.addEventListener) media.addEventListener('change', breakpointChanged);
      else media.addListener(breakpointChanged);
      header.classList.add('nav-enhanced');
      setOpen(false, false);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}());