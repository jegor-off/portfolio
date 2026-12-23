// MVP holiday issue: the parts of the magazine you can touch. No dependencies.
(() => {
  const mz = document.querySelector('.mz');
  if (!mz) return;
  const $ = (s, r = mz) => r.querySelector(s), $$ = (s, r = mz) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // Page turner: buttons, left/right arrows, current page
  const pages = $$('.sp'), bar = $('.bar'), [prev, next] = $$('[data-go]', bar);
  let cur = 0;
  let book = null; // the flip-through mode, see the end of the file
  const go = i => book ? book.turn(i) : pages[i] && pages[i].scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  const show = i => {
    cur = i;
    $('a b', bar).textContent = i + 1;
    $('a span', bar).textContent = pages[i].dataset.name;
    prev.disabled = i === 0; next.disabled = i === pages.length - 1;
  };
  const mark = () => {
    if (book) return;
    const mid = innerHeight / 2;
    let i = 0;
    pages.forEach((p, k) => { if (p.getBoundingClientRect().top <= mid) i = k; });
    if (i !== cur) show(i);
  };
  prev.disabled = true;
  let raf = 0;
  addEventListener('scroll', () => { raf = raf || requestAnimationFrame(() => { raf = 0; mark(); }); }, { passive: true });
  mark();
  $$('[data-go]', bar).forEach(b => b.addEventListener('click', () => go(cur + +b.dataset.go)));
  addEventListener('keydown', e => {
    if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (book) { e.preventDefault(); if (!e.repeat) go(cur + (e.key === 'ArrowRight' ? 1 : -1)); return; }
    if (e.target.closest && e.target.closest('.po, dialog, input, textarea')) return;
    const r = mz.getBoundingClientRect(), mid = innerHeight / 2;
    if (r.top > mid || r.bottom < mid) return;
    e.preventDefault();
    go(cur + (e.key === 'ArrowRight' ? 1 : -1));
  });

  // Cover: layers drift with the pointer, tinsel lights up under it
  const cover = $('#cover');
  cover.addEventListener('pointermove', e => {
    const r = cover.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const s = cover.style;
    if (!calm.matches) { s.setProperty('--mx', (x * 2 - 1).toFixed(3)); s.setProperty('--my', (y * 2 - 1).toFixed(3)); }
    s.setProperty('--px', x * 100 + '%'); s.setProperty('--py', y * 100 + '%'); s.setProperty('--gl', '.75');
  });
  cover.addEventListener('pointerleave', () => cover.style.setProperty('--gl', '0'));

  // Contents: the row under the pointer shows its chapter in the small cover
  const on = $('.ct-on'), cap = $('.ct-c i');
  const peek = a => {
    $$('.ct-i').forEach(p => p.classList.toggle('m-on', !!a && p.dataset.i === a.dataset.i));
    on.textContent = a ? $('.ct-n .m-mono', a).textContent : on.dataset.d;
    cap.textContent = a ? $('.ct-t i', a).textContent : cap.parentNode.dataset.d;
  };
  $$('.ct-r a').forEach(a => {
    a.addEventListener('pointerenter', () => peek(a)); a.addEventListener('focus', () => peek(a));
    a.addEventListener('blur', () => peek(null));
  });
  $('.ct-r ol').addEventListener('pointerleave', () => peek(null));

  // Numbers: the adding machine runs, digits settle from left to right
  const run = $('[data-run]');
  let busy = false;
  run.addEventListener('click', () => {
    if (busy || calm.matches) return;
    busy = true;
    const sp = run.closest('.sp'), els = $$('[data-roll]', sp), final = els.map(e => e.textContent), t0 = performance.now(), T = 1100;
    sp.classList.add('clunk');
    const tick = now => {
      const k = Math.min(1, (now - t0) / T);
      els.forEach((el, i) => {
        const s = final[i], fixed = Math.floor(k * (s.length + 1));
        el.textContent = k === 1 ? s : [...s].map((c, j) => j < fixed || !/\d/.test(c) ? c : Math.floor(Math.random() * 10)).join('');
      });
      if (k < 1) requestAnimationFrame(tick); else { busy = false; sp.classList.remove('clunk'); }
    };
    requestAnimationFrame(tick);
  });

  // Before / after: the year on the flaps and the red thread are one switch
  const yb = $('.sp-frost [data-year]'), flaps = $('[data-flaps]'), cells = $$('.fl');
  let year = '26', timers = [];
  const setYear = y => {
    if (y === year) return;
    year = y; mz.dataset.year = y;
    yb.textContent = y === '26' ? yb.dataset.a : yb.dataset.b;
    $$('[data-y]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.y === y)));
    flaps.setAttribute('aria-label', '20' + y);
    timers.forEach(clearInterval); timers = [];
    [...('20' + y)].forEach((d, i) => {
      const f = cells[i], s = f.firstElementChild;
      if (calm.matches || i < 3) { s.textContent = d; return; }
      // the last flap runs through the digits like a station board
      let n = +s.textContent, left = y === '26' ? 11 : 9;
      f.classList.remove('go'); void f.offsetWidth; f.style.setProperty('--n', left); f.classList.add('go');
      timers.push(setInterval(function () { n = (n + 1) % 10; left--; s.textContent = left ? n : d; if (!left) timers.forEach(clearInterval); }, 160));
    });
  };
  yb.addEventListener('click', () => setYear(year === '26' ? '25' : '26'));
  $$('[data-y]').forEach(b => b.addEventListener('click', () => setYear(b.dataset.y)));

  // On air: the studio lights
  const air = $('[data-air]');
  air.addEventListener('click', () => {
    const lit = air.getAttribute('aria-pressed') !== 'true';
    air.setAttribute('aria-pressed', String(lit));
    air.textContent = lit ? air.dataset.on : air.dataset.off;
    air.closest('.sp').classList.toggle('dim', !lit);
  });

  // Portraits: lift a note off the photo
  $$('.note').forEach(n => n.addEventListener('click', () => n.setAttribute('aria-pressed', String(n.getAttribute('aria-pressed') !== 'true'))));

  // Expedition: the marker dives to the depth of the crew member under the pointer
  const depth = $('[data-depth]'), dot = $('.g-l'), crew = $$('.ex li');
  let dr = 0;
  const dive = m => {
    cancelAnimationFrame(dr);
    dot.style.setProperty('--d', m / 2026 * 100 + '%');
    const from = +depth.textContent, t0 = performance.now();
    const step = now => {
      const k = calm.matches ? 1 : Math.min(1, Math.max(0, (now - t0) / 800));
      depth.textContent = Math.round(from + (m - from) * (1 - (1 - k) ** 3));
      if (k < 1) dr = requestAnimationFrame(step);
    };
    dr = requestAnimationFrame(step);
  };
  crew.forEach(c => c.addEventListener('pointerenter', () => dive(+c.dataset.m)));

  // Gifts: unwrap one or all
  const gifts = $$('.gf li'), all = $('[data-all]');
  const sync = () => { all.textContent = gifts.every(g => g.classList.contains('open')) ? all.dataset.b : all.dataset.a; };
  gifts.forEach(g => $('.wrp', g).addEventListener('click', () => { g.classList.add('open'); sync(); }));
  all.addEventListener('click', () => {
    const close = gifts.every(g => g.classList.contains('open'));
    gifts.forEach((g, i) => setTimeout(() => { g.classList.toggle('open', !close); sync(); }, calm.matches ? 0 : i * 90));
  });

  // Mirror ball: it throws light over the spread while it spins, then slows down
  const fin = $('.sp-finalist'), cv = $('.lights'), ph = $('.m-ph', fin), g = cv.getContext('2d');
  const hues = ['255,244,220', '255,214,150', '255,170,170', '190,215,255'];
  const spots = Array.from({ length: 340 }, (_, i) => ({ a: i * 2.39996, r: .1 + Math.sqrt((i + .5) / 340), s: .6 + (i * 7 % 10) / 10, c: hues[i % 4] }));
  let ang = 0, power = 0, last = 0, spin = 0;
  const draw = () => {
    const w = fin.clientWidth, h = fin.clientHeight, q = Math.min(devicePixelRatio || 1, 1.5);
    if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); }
    g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, w, h);
    if (power < .01) return;
    // the ball sits at 53.9% x 45.4% of the 3:4 photo, which is cropped to cover its box
    const bw = ph.clientWidth, bh = ph.clientHeight, k = Math.max(bw / 3, bh / 4);
    const bx = ph.offsetLeft + bw / 2 + (.539 - .5) * 3 * k, by = ph.offsetTop + bh / 2 + (.454 - .5) * 4 * k;
    const R = Math.max(w, h), size = Math.max(4, R / 210);
    for (const p of spots) {
      const a = p.a + ang * (1.2 - p.r * .4), x = bx + Math.cos(a) * p.r * R, y = by + Math.sin(a) * p.r * R * .72;
      if (x < -30 || y < -30 || x > w + 30 || y > h + 30) continue;
      g.save(); g.translate(x, y); g.rotate(a);
      const o = Math.min(1, power * 1.6) * (1.2 - p.r * .6), sx = size * p.s * (1 + p.r), sy = size * p.s * .8;
      // a soft halo, then the bright facet
      for (const [m, al] of [[2.1, .16], [1, .8]]) {
        g.fillStyle = `rgba(${p.c},${(al * o).toFixed(3)})`;
        g.beginPath(); g.ellipse(0, 0, sx * m, sy * m, 0, 0, 6.2832); g.fill();
      }
      g.restore();
    }
  };
  const loop = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    ang += power * dt * 1.6; power *= Math.exp(-dt * .32);
    if (power < .03) power = 0;
    draw();
    spin = power ? requestAnimationFrame(loop) : 0;
  };
  const push = v => {
    power = Math.min(1, power + v);
    if (calm.matches) return draw();
    if (!spin) { last = performance.now(); spin = requestAnimationFrame(loop); }
  };
  $('[data-spin]').addEventListener('click', () => { if (calm.matches && power) { power = 0; draw(); } else push(1); });
  ph.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !calm.matches) push(Math.min(.05, Math.abs(e.movementX) / 300)); });
  addEventListener('resize', () => { if (power) draw(); });

  // Flip-through mode: a landscape magazine bound on the left, one spread = one whole 1440x810 page scaled to the screen.
  // A live page always lies on the stack; the turning page is a copy cut into strips, so it bends. It exists only while it moves.
  const bk = $('.bk'), W = 1440, H = 810, wide = matchMedia('(min-width: 1100px) and (min-height: 520px)'), N = 12, SW = W / N;
  const readers = $$('[data-read]'), barRead = $('.rd-b');
  const div = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; };
  const copy = src => {
    const c = src.cloneNode(true);
    c.removeAttribute('id'); c.removeAttribute('aria-labelledby');
    $$('[id]', c).forEach(x => x.removeAttribute('id'));
    $$('details', c).forEach(x => x.removeAttribute('name')); // or the copy would close the original
    const from = $$('img', src);
    $$('img', c).forEach((im, i) => {
      if (!from[i].currentSrc) return;
      $$('source', im.parentNode).forEach(x => x.remove());
      ['srcset', 'sizes', 'loading'].forEach(x => im.removeAttribute(x));
      im.decoding = 'sync'; im.src = from[i].currentSrc;
    });
    const a = $('canvas', src), b = $('canvas', c);
    if (a && power && a.width && a.height) { b.width = a.width / 2; b.height = a.height / 2; b.getContext('2d').drawImage(a, 0, 0, b.width, b.height); } else if (b) b.remove();
    return c;
  };
  const blank = () => { const b = document.createElement('b'); b.textContent = 'MVP'; return b; };
  // Reduced motion gives every property a .01ms transition; without this the layout would trail the switch by several frames
  const still = () => { const c = document.documentElement.classList; c.add('still'); requestAnimationFrame(() => requestAnimationFrame(() => c.remove('still'))); };
  const open = () => {
    if (book || !wide.matches) return;
    const off = [];
    for (let n = mz; n !== document.body; n = n.parentNode) for (const s of n.parentNode.children) if (s !== n && !s.inert) { s.inert = true; off.push(s); }
    $$('img', bk).forEach(i => { i.loading = 'eager'; });
    const edges = [-1, 1].map(d => { const e = div('eg ' + (d < 0 ? 'eg-l' : 'eg-r')); e.dataset.d = d; return e; });
    const END = pages.length - 1; // the back cover: the outside of the magazine, not one more page
    let t = null, raf = 0, scale = 1;

    const stack = div('stk'), left = div('lp', blank());
    [stack, left].forEach(x => x.setAttribute('aria-hidden', 'true'));
    const fit = () => { scale = Math.min(innerWidth * .925 / W, (innerHeight - 106) / H); bk.style.setProperty('--s', scale.toFixed(4)); };
    const put = i => pages.forEach((p, k) => p.classList.toggle('here', k === i));
    const past = i => {
      bk.classList.toggle('past', i > 0 && i < END); bk.classList.toggle('shut', i === END); bk.classList.remove('over');
      bk.style.setProperty('--rest', i === END ? END : END - i); bk.style.translate = '';
    };
    const name = i => {
      show(i);
      edges[0].hidden = i === 0; edges[1].hidden = i === pages.length - 1;
      // focus must not stay on a page that has gone or on a button that just switched off
      const f = document.activeElement;
      if (!f || f === document.body || f.disabled || (bk.contains(f) && !pages[i].contains(f))) (next.disabled ? prev : next).focus({ preventScroll: true });
    };
    const lay = i => { put(i); past(i); name(i); };
    // q: how far the turn has gone. The free edge leads and the spine follows, so every strip has an angle of its own.
    const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    const pose = q => {
      t.q = q;
      const p = t.fwd ? q : 1 - q, LAG = t.over ? .16 : .42; // the cover is stiffer than a page
      let was = 0;
      t.strips.forEach(([el, a, b], k) => {
        const phi = 180 * ease(p * (1 + LAG) - LAG * (1 - (k + 1) / N)), s0 = Math.sin(was * Math.PI / 180), s1 = Math.sin(phi * Math.PI / 180);
        el.style.transform = `rotateY(${was - phi}deg)`; was = phi;
        // the shade runs on from strip to strip, so the bend looks round
        const shade = (dir, m) => `linear-gradient(${dir}deg, rgba(20,12,6,${(s0 * m).toFixed(3)}), rgba(20,12,6,${(s1 * m).toFixed(3)}))`;
        a.style.background = shade(90, .36); b.style.background = shade(270, .28);
      });
      t.under.style.opacity = (1 - ease(p * 1.5)) * (t.over ? 1 : .5);
      if (t.over) {
        // closing: the cover comes down on the left, and the magazine slides back to the middle of the table
        const dx = W * ease(p);
        bk.style.translate = dx * scale + 'px'; t.box.style.perspectiveOrigin = W / 2 - dx + 'px 50%';
      }
    };
    const lift = i => {
      const fwd = i > cur, over = i === END || cur === END, front = fwd ? cur : i, src = pages[front], strips = [];
      let inner = null;
      for (let k = N - 1; k >= 0; k--) {
        const c = copy(src), w = over ? copy(pages[END]) : blank(), a = div('sh-p'), b = div('sh-p');
        c.style.left = -k * SW + 'px'; c.classList.add('here');
        w.style.left = -(N - 1 - k) * SW + 'px'; w.classList.add('here');
        const el = div('st', div('fc', c, a), div('fc bkp', w, b));
        if (inner) el.append(inner);
        inner = el; strips.unshift([el, a, b]);
      }
      const under = div(over ? 'un un-t' : 'un'), box = div('tn', under, inner);
      box.inert = true; box.setAttribute('aria-hidden', 'true');
      t = { fwd, over, from: cur, to: i, box, under, strips, q: 0 };
      if (over) { put(-1); past(front); bk.classList.add('over'); }
      pose(0); bk.append(box);
      if (over) { /* nothing lies under the last sheet but the table */ } else if (fwd) { put(i); bk.style.setProperty('--rest', pages.length - 1 - i); } else past(i);
      name(i);
    };
    const settle = done => {
      if (!t) return;
      cancelAnimationFrame(raf);
      const x = t; t = null;
      lay(done ? x.to : x.from);
      x.box.remove();
    };
    const glide = done => {
      const a = t.q, b = done ? 1 : 0, T = 250 + (t.over ? 1150 : 750) * Math.abs(b - a), t0 = performance.now();
      t.done = done;
      const step = now => {
        const k = Math.min(1, Math.max(0, (now - t0) / T)), e = a ? 1 - (1 - k) ** 2 : k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
        pose(a + (b - a) * e);
        if (k < 1) raf = requestAnimationFrame(step); else settle(done);
      };
      raf = requestAnimationFrame(step);
    };
    const turn = i => {
      if (t) settle(t.done !== false);
      if (i === cur || !pages[i]) return;
      if (calm.matches) return lay(i);
      lift(i); glide(true);
    };

    // Pull the page by its outer margin; a plain click turns it
    edges.forEach(e => {
      const d = +e.dataset.d;
      let x0 = null, last = 0, v = 0;
      e.addEventListener('pointerdown', ev => {
        if (ev.button) return;
        if (t) settle(t.done !== false);
        if (!pages[cur + d]) return;
        ev.preventDefault(); e.setPointerCapture(ev.pointerId); x0 = last = ev.clientX; v = 0;
      });
      e.addEventListener('pointermove', ev => {
        if (x0 === null || calm.matches) return;
        const go = (x0 - ev.clientX) * d;
        if (!t && go > 4) { lift(cur + d); e.hidden = false; }
        if (!t) return;
        v = (last - ev.clientX) * d; last = ev.clientX;
        pose(Math.max(0, Math.min(1, go / (bk.getBoundingClientRect().width * 1.35))));
      });
      const drop = ev => {
        if (x0 === null) return;
        x0 = null;
        if (t) { edges[0].hidden = cur === 0; edges[1].hidden = cur === pages.length - 1; glide(ev.type === 'pointerup' && (t.q > .3 || v > 6)); }
        else if (ev.type === 'pointerup') turn(cur + d);
      };
      e.addEventListener('pointerup', drop); e.addEventListener('pointercancel', drop);
    });

    const links = e => {
      const a = e.target.closest('a[href^="#"]'), i = a ? pages.findIndex(p => '#' + p.id === a.getAttribute('href')) : -1;
      if (i < 0) return;
      e.preventDefault(); turn(i);
    };
    const keys = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
    const close = () => {
      if (t) settle(t.done !== false);
      book = null; still();
      removeEventListener('resize', fit); removeEventListener('keydown', keys); wide.removeEventListener('change', close); mz.removeEventListener('click', links);
      [stack, left, ...edges].forEach(e => e.remove()); off.forEach(s => { s.inert = false; });
      pages.forEach(p => p.classList.remove('here'));
      mz.classList.remove('book'); document.documentElement.classList.remove('book-open');
      mz.removeAttribute('role'); mz.removeAttribute('aria-modal'); mz.removeAttribute('aria-label');
      $('a', bar).removeAttribute('aria-live'); barRead.textContent = barRead.dataset.a;
      pages[cur].scrollIntoView({ behavior: 'instant' });
      barRead.focus({ preventScroll: true });
    };
    book = { turn, close };
    still();
    mz.classList.add('book'); document.documentElement.classList.add('book-open');
    mz.setAttribute('role', 'dialog'); mz.setAttribute('aria-modal', 'true'); mz.setAttribute('aria-label', document.querySelector('h1').textContent);
    $('a', bar).setAttribute('aria-live', 'polite'); barRead.textContent = barRead.dataset.b;
    bk.prepend(stack, left); bk.append(...edges);
    fit(); lay(cur);
    addEventListener('resize', fit); addEventListener('keydown', keys); wide.addEventListener('change', close); mz.addEventListener('click', links);
    (next.disabled ? prev : next).focus({ preventScroll: true });
  };
  readers.forEach(b => b.addEventListener('click', () => book ? book.close() : open()));
  // the home page links straight into the magazine; the address is cleaned so a reload shows the page itself
  if (location.hash === '#read') { history.replaceState(null, '', location.pathname); open(); }
})();
