// Theme, language memory, screenshot lightbox, gallery buttons. No dependencies.
(() => {
  const root = document.documentElement;
  const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  // Theme toggle
  const tg = document.querySelector('[data-theme-toggle]');
  const sync = () => tg && tg.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  sync();
  tg && tg.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store('theme', root.dataset.theme);
    sync();
  });
  // Follow the system while the visitor has not chosen
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    let s = null; try { s = localStorage.getItem('theme'); } catch (err) {}
    if (!s) { root.dataset.theme = e.matches ? 'dark' : 'light'; sync(); }
  });

  // Language: remember the explicit choice
  document.querySelectorAll('.seg a[data-lang]').forEach(a =>
    a.addEventListener('click', () => store('lang', a.dataset.lang)));

  // Lightbox
  const lb = document.querySelector('.lb');
  if (lb) {
    const img = lb.querySelector('img');
    const close = () => lb.close();
    document.querySelectorAll('button.shot').forEach(b => b.addEventListener('click', () => {
      const shown = [...b.querySelectorAll('img')].find(i => i.offsetParent !== null) || b.querySelector('img');
      const src = shown.currentSrc || shown.src;
      img.src = shown.dataset.full + (src.match(/\.(avif|webp)$/) || ['.webp'])[0];
      img.alt = shown.alt;
      if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    }));
    lb.addEventListener('click', close);
    lb.addEventListener('close', () => { img.removeAttribute('src'); });
  }

  // Side projects: the band crossing the middle of the viewport lends the page its palette (CSS does the fade)
  const bands = [...document.querySelectorAll('main [data-pj], .ft')];
  if (bands.length > 1) {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const mid = innerHeight / 2;
      let cur = bands[0];
      for (const b of bands) if (b.getBoundingClientRect().top <= mid) cur = b;
      const pj = cur.dataset.pj || 'base'; // the footer hands the page back to the site's own palette
      if (document.body.dataset.pj !== pj) document.body.dataset.pj = pj;
    };
    addEventListener('scroll', () => { raf = raf || requestAnimationFrame(pick); }, { passive: true });
    addEventListener('resize', pick);
    pick();
  }

  // Gallery
  const gal = document.querySelector('.gal');
  if (gal) {
    const btns = [...document.querySelectorAll('[data-gal]')];
    const figs = [...gal.children];
    const index = () => {
      const x = gal.scrollLeft;
      let best = 0, d = Infinity;
      figs.forEach((f, i) => { const dd = Math.abs(f.offsetLeft - gal.offsetLeft - x - parseFloat(getComputedStyle(gal).scrollPaddingLeft || 0)); if (dd < d) { d = dd; best = i; } });
      return best;
    };
    const state = () => {
      const max = gal.scrollWidth - gal.clientWidth - 2;
      btns[0].disabled = gal.scrollLeft <= 2;
      btns[1].disabled = gal.scrollLeft >= max;
    };
    const go = dir => {
      const t = Math.max(0, Math.min(figs.length - 1, index() + dir));
      const pad = parseFloat(getComputedStyle(gal).scrollPaddingLeft || 0);
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      gal.scrollTo({ left: figs[t].offsetLeft - gal.offsetLeft - pad, behavior: smooth ? 'smooth' : 'auto' });
    };
    btns.forEach(b => b.addEventListener('click', () => go(+b.dataset.gal)));
    gal.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    gal.addEventListener('scroll', state, { passive: true });
    addEventListener('resize', state);
    state();
  }
})();
