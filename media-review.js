/* Space D: one foreground player and an accessible, same-page tour dialog. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else if (root.document) factory(root.document, root);
})(typeof window !== 'undefined' ? window : globalThis, function (doc, win) {
  'use strict';
  if (doc.getElementById('space-d-tour-dialog')) return null;
  const dialog = doc.createElement('dialog');
  if (typeof dialog.showModal !== 'function') return null; // Ordinary MP4 fallback.
  dialog.id = 'space-d-tour-dialog';
  dialog.className = 'media-review-dialog';
  dialog.setAttribute('aria-labelledby', 'space-d-tour-title');
  const configuredIntro = doc.currentScript && doc.currentScript.getAttribute('data-intro-src');
  let introSource = '';
  if (configuredIntro && configuredIntro.trim()) {
    try {
      const candidate = new win.URL(configuredIntro.trim(), doc.baseURI);
      const base = new win.URL(doc.baseURI);
      if (candidate.origin === base.origin && ['http:', 'https:', 'file:'].includes(candidate.protocol)) introSource = candidate.href;
    } catch (_) { /* An invalid optional source leaves direct tours enabled. */ }
  }
  const panel = doc.createElement('div');
  panel.className = 'media-review-panel';
  const heading = doc.createElement('h2');
  heading.id = 'space-d-tour-title';
  const close = doc.createElement('button');
  close.type = 'button';
  close.className = 'media-review-close';
  close.textContent = 'Close tour';
  close.setAttribute('autofocus', '');
  const player = doc.createElement('video');
  player.controls = true;
  player.playsInline = true;
  player.preload = 'none';
  player.className = 'media-review-player';
  const status = doc.createElement('p');
  status.className = 'media-review-status';
  status.setAttribute('role', 'status');
  const skip = doc.createElement('button');
  skip.type = 'button';
  skip.className = 'media-review-skip';
  skip.textContent = 'Skip intro';
  skip.hidden = true;
  panel.append(close, heading, player, skip, status);
  dialog.append(panel);
  doc.body.append(dialog);
  let trigger = null;
  let foreground = null;
  let generation = 0;
  let loaded = false;
  let phase = 'closed';
  let tourSource = '';
  let activeSource = '';
  let tourTitle = '';
  const allMedia = () => [...doc.querySelectorAll('video, audio')];
  const decorative = media => media.classList.contains('demo-preview') && media.autoplay && media.muted;
  function pauseOthers(keep) {
    allMedia().forEach(media => { if (media !== keep) media.pause(); });
  }
  function claim(media) {
    if (doc.hidden || (dialog.open && media !== player)) {
      media.pause();
      return;
    }
    if (decorative(media)) {
      if (foreground && !foreground.paused && !foreground.ended) media.pause();
      return;
    }
    foreground = media;
    pauseOthers(media);
  }
  doc.addEventListener('play', event => {
    if (event.target instanceof win.HTMLMediaElement) claim(event.target);
  }, true);
  doc.addEventListener('volumechange', event => {
    const media = event.target;
    if (media instanceof win.HTMLMediaElement && !media.paused && !media.muted) claim(media);
  }, true);
  // The existing logo controller keeps a private toggle state. Let its own button
  // reset that state after arbitration pauses it, instead of duplicating its UI.
  const hero = doc.getElementById('hero-video');
  const replay = doc.getElementById('hero-replay');
  if (hero && replay) hero.addEventListener('pause', () => {
    if (hero.paused && replay.getAttribute('aria-pressed') === 'true') replay.click();
  });
  function cleanup(restoreFocus) {
    generation += 1;
    phase = 'closed';
    tourSource = '';
    activeSource = '';
    skip.hidden = true;
    if (loaded) {
      player.pause();
      player.removeAttribute('src');
      player.load();
      loaded = false;
    }
    if (foreground === player) foreground = null;
    status.textContent = '';
    const previous = trigger;
    trigger = null;
    if (restoreFocus && previous && previous.isConnected) previous.focus({ preventScroll: true });
  }
  function closeTour(restoreFocus = true) {
    const previous = trigger;
    cleanup(false);
    if (dialog.open) dialog.close();
    // Focus the page only after closing: background content is inert while modal.
    if (restoreFocus && previous && previous.isConnected) previous.focus({ preventScroll: true });
  }
  function tourLink(event) {
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link || link.hasAttribute('download')) return null;
    const url = new win.URL(link.href, doc.baseURI);
    const base = new win.URL('.', doc.baseURI);
    if (url.origin !== base.origin || !['http:', 'https:', 'file:'].includes(url.protocol)) return null;
    if (!/\.mp4$/i.test(url.pathname)) return null;
    // Work pages may link ../tours/ while the homepage uses tours/. Explicit
    // walkthrough markers also cover the separate Christmas MP4, without
    // intercepting arbitrary unmarked MP4s elsewhere on the site.
    const isTourPath = url.pathname.startsWith('/tours/') || url.pathname.startsWith(base.pathname + 'tours/');
    if (!link.hasAttribute('data-walkthrough') && !isTourPath) return null;
    return { link, url };
  }
  function handleLink(event) {
    if (event.defaultPrevented) return;
    const found = tourLink(event);
    if (!found) return;
    // Also stop the old page before a deliberate modified-click/new-tab opening.
    pauseOthers(null);
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const card = found.link.closest('.concept-card');
    const title = card && card.querySelector('h3');
    openTour(found.url.href, found.link.dataset.title || (title && title.textContent) || 'Concept', found.link);
  }
  function playSource(source, nextPhase) {
    player.pause();
    const request = ++generation;
    phase = nextPhase;
    activeSource = source;
    skip.hidden = phase !== 'intro';
    skip.textContent = 'Skip intro';
    status.textContent = phase === 'intro' ? 'Intro playing. You can skip directly to the walkthrough.' : '';
    player.setAttribute('aria-label', phase === 'intro' ? 'Introduction to ' + tourTitle : tourTitle);
    player.src = source;
    loaded = true;
    player.load();
    const playback = player.play();
    if (playback && playback.catch) playback.catch(() => {
      if (request === generation && dialog.open) status.textContent = 'Press play to watch the tour.';
    });
  }
  function openTour(source, title, sourceTrigger) {
    pauseOthers(null);
    cleanup(false);
    trigger = sourceTrigger;
    tourSource = source;
    tourTitle = title + ' tour';
    heading.textContent = tourTitle;
    if (!dialog.open) dialog.showModal();
    close.focus();
    playSource(introSource || tourSource, introSource ? 'intro' : 'tour');
  }
  function skipIntro() {
    if (!dialog.open || phase !== 'intro' || !tourSource) return;
    playSource(tourSource, 'tour');
    // The skip button is now hidden; move keyboard focus to the native controls.
    player.focus();
  }
  skip.addEventListener('click', skipIntro);
  player.addEventListener('ended', () => {
    // load() resets ended/currentSrc. A queued event from an old source must not
    // advance a freshly opened session or an intro that has not actually ended.
    if (dialog.open && phase === 'intro' && player.ended && player.currentSrc === activeSource) {
      playSource(tourSource, 'tour');
    }
  });
  let selector = null;
  let watch = null;
  const conceptHeading = doc.querySelector('.concept-heading');
  const choices = [...doc.querySelectorAll('.featured-frame, .concept-card')].map(card => {
    const title = card.querySelector('h3');
    const link = [...card.querySelectorAll('a[href]')].find(a => {
      const result = tourLink({ target: a });
      return Boolean(result);
    });
    return link && (link.dataset.title || title) ? { title: (link.dataset.title || title.textContent).trim(), url: link.href } : null;
  }).filter(Boolean);
  // The per-card "Watch the tour" links are the one way to pick a tour; no separate dropdown.
  if (false && conceptHeading && choices.length) {
    const chooser = doc.createElement('div');
    chooser.className = 'media-review-chooser';
    const label = doc.createElement('label');
    label.htmlFor = 'space-d-tour-select';
    label.textContent = 'Choose a walkthrough';
    selector = doc.createElement('select');
    selector.id = label.htmlFor;
    choices.forEach(choice => {
      const option = doc.createElement('option');
      option.value = choice.url;
      option.textContent = choice.title;
      selector.append(option);
    });
    selector.value = choices[0].url;
    watch = doc.createElement('button');
    watch.type = 'button';
    watch.textContent = 'Watch tour';
    watch.addEventListener('click', () => {
      const choice = choices.find(item => item.url === selector.value);
      if (choice) openTour(choice.url, choice.title, watch);
    });
    chooser.append(label, selector, watch);
    conceptHeading.insertAdjacentElement('afterend', chooser);
  }
  doc.addEventListener('click', handleLink);
  doc.addEventListener('auxclick', event => {
    if (event.button === 1 && tourLink(event)) pauseOthers(null);
  });
  close.addEventListener('click', () => closeTour());
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeTour(); });
  dialog.addEventListener('close', () => {
    // Ignore a queued close event if the dialog has already been reopened.
    if (!dialog.open) cleanup(true);
  });
  // Backdrop clicks close, but a drag beginning inside the panel does not.
  let backdropPress = false;
  dialog.addEventListener('pointerdown', event => { backdropPress = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (backdropPress && event.target === dialog) closeTour();
    backdropPress = false;
  });
  player.addEventListener('error', () => {
    if (!loaded || !dialog.open || !player.error) return;
    if (phase === 'intro') {
      player.pause();
      skip.textContent = 'Watch original tour';
      status.textContent = 'The intro could not load. Select Watch original tour to continue.';
    } else status.textContent = 'This tour could not load. Close the tour and try again.';
  });
  doc.addEventListener('visibilitychange', () => { if (doc.hidden) pauseOthers(null); });
  win.addEventListener('pagehide', () => { pauseOthers(null); closeTour(false); });
  win.addEventListener('popstate', () => { pauseOthers(null); closeTour(); });
  win.addEventListener('hashchange', () => { pauseOthers(null); closeTour(); });
  // No history entries are added. Back/Forward retain normal site navigation;
  // pagehide stops playback, including when the page enters the back/forward cache.
  return { dialog, player, close, skip, status, selector, watch, closeTour, handleLink, pauseOthers };
});/* Preview loops never show player controls. Tapping a preview opens that site's tour. */
(function(){if(typeof document==='undefined')return;
document.querySelectorAll('video.demo-preview').forEach(function(v){v.controls=false;v.removeAttribute('controls');v.muted=true;v.setAttribute('playsinline','');
  var card=v.closest('.concept-card,.featured-frame'),tour=card&&card.querySelector('a[href$=".mp4"]');
  if(tour&&!v.dataset.tapTour){v.dataset.tapTour='1';v.style.cursor='pointer';v.addEventListener('click',function(e){e.preventDefault();tour.click()})}});
})();
