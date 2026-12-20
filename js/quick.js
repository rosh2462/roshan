(() => {
  /* ---------- The 30-second version ----------
   * The whole site on one screen, for a visitor in a hurry: who, what he has
   * done, three games with their own footage, and how to reach him. Opened by
   * the link in the opening's corner (or any link to #quick, so it can be
   * sent straight to someone); Esc, the close button or "Watch the full
   * story" closes it, and the page is where it was. While it covers the
   * screen, the page under it is not painted (css/quick.css), and its clips
   * play only while it is open.
   */
  const quick = document.getElementById('quick');
  if (!quick) return;
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const closeButton = quick.querySelector('.quick__close');
  const storyButton = quick.querySelector('.quick__story');
  const clips = [...quick.querySelectorAll('video[data-src]')];
  let shown = false;
  let returnFocus = null;
  let timer = 0;

  clips.forEach((clip) => {
    const from = Number(clip.dataset.from) || 0;
    clip.loop = !from;
    // (shown once it is really playing, and from where it should be)
    clip.addEventListener('timeupdate', () => {
      if (clip.currentTime >= from - 0.05) clip.classList.add('is-playing');
    });
    if (from) {
      // (it loops from here: its opening is a flash and a title card)
      clip.addEventListener('loadedmetadata', () => { if (clip.currentTime < from) clip.currentTime = from; });
      clip.addEventListener('ended', () => { clip.currentTime = from; clip.play()?.catch?.(() => {}); });
    }
  });
  function playClips(on) {
    clips.forEach((clip) => {
      if (on && !reduceMotion) {
        if (!clip.getAttribute('src')) clip.src = clip.dataset.src + (clip.dataset.from ? `#t=${clip.dataset.from}` : '');
        clip.play()?.catch?.(() => {});
      } else if (clip.getAttribute('src')) {
        clip.pause();
        clip.classList.remove('is-playing');
        clip.removeAttribute('src');
        clip.load();
      }
    });
  }

  function open() {
    if (shown) return;
    shown = true;
    clearTimeout(timer);
    returnFocus = document.activeElement;
    quick.hidden = false;
    quick.scrollTop = 0;
    root.classList.add('is-quick-open');
    void quick.offsetWidth;
    quick.classList.add('is-shown');
    timer = setTimeout(() => root.classList.add('is-quick-covered'), reduceMotion ? 0 : 480);
    playClips(true);
    quick.focus({ preventScroll: true });
  }

  function close() {
    if (!shown) return;
    shown = false;
    clearTimeout(timer);
    root.classList.remove('is-quick-covered');
    quick.classList.remove('is-shown');
    playClips(false);
    if (location.hash === '#quick') history.replaceState(null, '', location.pathname + location.search);
    timer = setTimeout(() => {
      quick.hidden = true;
      root.classList.remove('is-quick-open');
    }, reduceMotion ? 0 : 450);
    const back = returnFocus && document.contains(returnFocus) && returnFocus !== document.body ? returnFocus : null;
    back?.focus?.({ preventScroll: true });
    returnFocus = null;
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href="#quick"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    event.preventDefault();
    open();
  });
  closeButton?.addEventListener('click', close);
  storyButton?.addEventListener('click', close);

  // The email can be copied in one tap, with the button saying so.
  quick.querySelectorAll('.quick__copy').forEach((button) => {
    button.addEventListener('click', async () => {
      const text = button.dataset.copy || '';
      let done = false;
      try {
        await navigator.clipboard.writeText(text);
        done = true;
      } catch (error) {
        // (no clipboard access, e.g. an older browser: the old way)
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
        quick.appendChild(field);
        field.select();
        try { done = document.execCommand('copy'); } catch (e) { done = false; }
        field.remove();
      }
      if (!done) return;
      button.textContent = 'Copied';
      button.classList.add('is-done');
      clearTimeout(button._reset);
      button._reset = setTimeout(() => {
        button.textContent = 'Copy';
        button.classList.remove('is-done');
      }, 1800);
    });
  });

  // While it is open, the keys and the wheel are its own: nothing under it
  // (the opening's headset, the chapter dial, the players) hears them.
  // (On the window, first in line: the rest of the site listens after.)
  window.addEventListener('wheel', (event) => { if (shown) event.stopPropagation(); }, { capture: true, passive: true });
  window.addEventListener('keydown', (event) => {
    if (!shown) return;
    event.stopPropagation();
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key !== 'Tab') return;
    // Keep focus inside the sheet.
    const focusable = [...quick.querySelectorAll('a[href], button:not([disabled])')]
      .filter((node) => node.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !quick.contains(document.activeElement) || document.activeElement === quick)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !quick.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }, true);

  // The way in shows from the first screen until the visitor scrolls on.
  const link = document.querySelector('.quick-link');
  if (link) {
    let away = false;
    const place = () => {
      const next = scrollY > innerHeight * 0.5;
      if (next !== away) { away = next; link.classList.toggle('is-away', away); link.tabIndex = away ? -1 : 0; }
    };
    addEventListener('scroll', place, { passive: true });
    place();
  }

  const fromAddress = () => { if (location.hash === '#quick') open(); };
  window.addEventListener('hashchange', fromAddress);
  fromAddress();

  window.QuickView = { open, close, get shown() { return shown; } };
})();
