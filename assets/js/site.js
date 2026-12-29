// Screenshot lightbox. No dependencies.
(() => {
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

  // On a phone the cast is wider than the screen: start in the middle, at the cover star
  document.querySelectorAll('.roll').forEach(r => { r.scrollLeft = (r.scrollWidth - r.clientWidth) * .44; });
})();
