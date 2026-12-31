(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The chapters themselves are scrubbed GSAP timelines: the hero and the
  // two car chapters in js/chapters.js, chapters 03–06 in js/story.js.

  /* ---------- Magnetic buttons ---------- */
  if (!reduceMotion && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  /* ---------- The closing chapter's Copy button ----------
   * One click puts the address on the clipboard. The button's own small light
   * comes on and the headset's brightens with it (js/now/now.js), then both settle. */
  document.querySelectorAll('.reach-copy').forEach((button) => {
    const label = button.querySelector('span');
    const chapter = button.closest('.story--contact');
    button.addEventListener('click', async () => {
      const text = button.dataset.copy || '';
      let done = false;
      try {
        await navigator.clipboard.writeText(text);
        done = true;
      } catch (error) {
        // (no clipboard access, e.g. an older browser or a page opened from disk: the old way)
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
        document.body.appendChild(field);
        field.select();
        try { done = document.execCommand('copy'); } catch (e) { done = false; }
        field.remove();
      }
      if (!done) return;
      label.textContent = 'Copied';
      button.classList.add('is-done');
      chapter?.classList.add('is-reached');
      if (window.NowState) NowState.reached = true;
      clearTimeout(button._reset);
      button._reset = setTimeout(() => {
        label.textContent = 'Copy';
        button.classList.remove('is-done');
        chapter?.classList.remove('is-reached');
        if (window.NowState) NowState.reached = false;
      }, 2200);
    });
  });

  /* ---------- In-page links ----------
   * Chapter links travel through the chapter dial (js/dial.js), which knows
   * each chapter's landing pose and glides or cuts there. Anything else falls
   * back to an instant jump. History is replaced, never pushed: Back should
   * leave the page, not replay a sweep through every chapter in between. */
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link || event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
    // The dial handles its own links; game cards open the works player.
    if (link.closest('.dial') || link.hasAttribute('aria-haspopup') || link.closest('.player')) return;
    const hash = link.getAttribute('href');
    const target = hash.length > 1 && document.getElementById(hash.slice(1));
    if (!target && hash !== '#top') return;
    event.preventDefault();
    if (window.SiteDial?.goToHash(hash, { source: event.detail === 0 ? 'keyboard' : 'pointer' })) return;
    (target || document.documentElement).scrollIntoView({ block: 'start' });
  });
})();
