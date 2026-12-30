// Studio front page: a small working canvas. Cards move with a mouse, a finger or the arrow keys, a click opens a card,
// and the button hands the chart, as arranged here, over to the editor.
(() => {
  const stage = document.getElementById('stage');
  if (!stage) return;
  const data = JSON.parse(document.getElementById('chart').textContent), ui = data.ui;
  const cards = [...stage.querySelectorAll('.nd')], svg = stage.querySelector('.ln'), panel = document.getElementById('pn');
  const NS = 'http://www.w3.org/2000/svg';
  let open = -1, z = 1;
  cards.forEach((c, i) => c.style.setProperty('--k', i));
  const paths = data.links.map(() => svg.appendChild(document.createElementNS(NS, 'path')));
  const box = c => ({ l: c.offsetLeft, t: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight });

  // The same curves as in the editor: from edge to edge, straight across when two cards stand side by side.
  function draw() {
    data.links.forEach((l, i) => {
      const a = box(cards[l.from]), b = box(cards[l.to]), p = paths[i];
      const top = Math.max(a.t, b.t), bot = Math.min(a.t + a.h, b.t + b.h);
      let x1 = a.l + a.w / 2, x2 = b.l + b.w / 2, y1, y2;
      if (bot > top) {
        const right = x1 <= x2;
        y1 = y2 = (top + bot) / 2; x1 = right ? a.l + a.w : a.l; x2 = right ? b.l : b.l + b.w;
        p.setAttribute('d', `M${x1},${y1}L${x2},${y2}`);
      } else {
        const down = b.t >= a.t + a.h, m = ((y1 = down ? a.t + a.h : a.t) + (y2 = down ? b.t : b.t + b.h)) / 2;
        p.setAttribute('d', `M${x1},${y1}C${x1},${m} ${x2},${m} ${x2},${y2}`);
      }
      const on = open === l.from || open === l.to;
      p.classList.toggle('on', on);
      if (on) p.style.setProperty('--on', data.nodes[open].color);
      const bb = stage.querySelector(`.bb[data-l="${i}"]`);
      if (bb) { bb.style.left = (x1 + x2) / 2 + 'px'; bb.style.top = (y1 + y2) / 2 + 'px'; bb.style.visibility = 'visible'; }
    });
    if (open >= 0) place();
  }

  function place() {
    const c = box(cards[open]), W = stage.clientWidth, H = stage.clientHeight, w = panel.offsetWidth, h = panel.offsetHeight;
    let x = c.l + c.w + 12, y = c.t;
    if (x + w > W - 8) x = c.l - w - 12;
    if (x < 8) { x = Math.min(Math.max(8, c.l), W - w - 8); y = c.t + c.h + 10; if (y + h > H - 8) y = c.t - h - 10; }
    panel.style.left = x + 'px';
    panel.style.top = Math.max(8, Math.min(y, H - h - 8)) + 'px';
  }

  const el = (tag, text, parent) => { const e = document.createElement(tag); e.textContent = text; parent.append(e); return e; };
  function show(i) {
    cards.forEach((c, k) => c.setAttribute('aria-expanded', k === i));
    open = i; panel.hidden = i < 0; panel.textContent = '';
    if (i >= 0) {
      const n = data.nodes[i];
      panel.style.setProperty('--c', n.color);
      el('h3', n.role, panel); el('p', n.dept, panel);
      const list = (title, items) => { if (!items.length) return; el('h4', title, panel); const ul = el('ul', '', panel); items.forEach(x => el('li', x, ul)); };
      list(ui.duties, n.duties);
      list(ui.people, n.people);
      const x = el('button', '×', panel);
      x.type = 'button'; x.setAttribute('aria-label', ui.close);
      x.onclick = () => { show(-1); cards[i].focus(); };
    }
    draw();
  }

  function move(c, x, y) {
    c.style.left = Math.max(4, Math.min(x, stage.clientWidth - c.offsetWidth - 4)) + 'px';
    c.style.top = Math.max(4, Math.min(y, stage.clientHeight - c.offsetHeight - 4)) + 'px';
    draw();
  }

  cards.forEach((c, i) => {
    let from = null, moved = false;
    c.addEventListener('pointerdown', e => {
      if (e.button) return;
      moved = false; from = { x: e.clientX, y: e.clientY, l: c.offsetLeft, t: c.offsetTop };
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener('pointermove', e => {
      if (!from) return;
      const dx = e.clientX - from.x, dy = e.clientY - from.y;
      if (!moved && Math.hypot(dx, dy) < 5) return;
      if (!moved) { moved = true; c.classList.add('drag'); c.style.zIndex = ++z > 5 ? (z = 5) : z; }
      move(c, from.l + dx, from.t + dy);
    });
    const end = () => { from = null; c.classList.remove('drag'); };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    c.addEventListener('click', () => { if (moved) { moved = false; return; } show(open === i ? -1 : i); });
    c.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
      if (d) { e.preventDefault(); move(c, c.offsetLeft + d[0], c.offsetTop + d[1]); }
    });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open >= 0) { const i = open; show(-1); cards[i].focus(); } });
  document.addEventListener('pointerdown', e => { if (open >= 0 && !e.target.closest('.nd, .pn')) show(-1); });

  // Another width, another arrangement: cards go back to their places.
  let width = stage.clientWidth;
  new ResizeObserver(() => {
    if (stage.clientWidth !== width) { width = stage.clientWidth; cards.forEach(c => { c.style.left = c.style.top = ''; }); }
    draw();
  }).observe(stage);
  document.fonts?.ready.then(draw);
  draw();

  // Saves a document the way the editors do and returns its id.
  function store(kind, title, body) {
    const now = Date.now(), id = 'd' + now.toString(36) + Math.random().toString(36).slice(2, 7);
    const index = JSON.parse(localStorage.getItem('studio:index') || '[]');
    localStorage.setItem('studio:doc:' + id, JSON.stringify(body));
    index.unshift({ id, kind, title, created: now, updated: now });
    localStorage.setItem('studio:index', JSON.stringify(index));
    return id;
  }

  // To the editor. Without storage the link still opens an empty chart.
  document.getElementById('take').addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    try {
      const k = 200 / cards[0].offsetWidth;
      const nodes = {}, key = i => 'n' + (i + 1);
      data.nodes.forEach((n, i) => {
        nodes[key(i)] = { id: key(i), kind: 'role', x: Math.round(cards[i].offsetLeft * k), y: Math.round(cards[i].offsetTop * k), role: n.role, dept: n.dept, sched: 'Mon–Fri', color: n.color, desc: '', docs: [], duties: n.duties, emps: n.people.map(name => ({ name, login: '', avatar: '' })) };
      });
      const conns = data.links.map(l => ({ from: key(l.from), to: key(l.to), color: '#8b8b8b', ...(l.doc && { docs: [{ ...l.doc, url: '' }] }) }));
      const id = store('chart', data.name, { nodes, conns });
      e.preventDefault();
      location.href = 'editor.html?id=' + id;
    } catch { /* follow the link */ }
  });

  // The hub: a page exported from Hubs, shown one block at a time and as tall as that block.
  const frame = document.querySelector('.win iframe'), picks = [...document.querySelectorAll('.bl button')];
  let page, sizes;
  function pick(b) {
    picks.forEach(x => x.setAttribute('aria-pressed', x === b));
    if (!page) return;
    // inline, so that it does not wait for the page's web fonts
    const id = 'hub-section-' + b.dataset.b, main = page.querySelector('main'), show = (el, on) => el.style.setProperty('display', on ? '' : 'none', on ? '' : 'important');
    [page.documentElement, page.body, page.getElementById('app-root')].forEach(el => { el.style.cssText += ';height:auto!important;min-height:0!important;overflow:hidden!important'; });
    main.style.padding = '24px 0';
    [...main.parentElement.children].forEach(el => show(el, el === main));
    page.querySelectorAll('.hub-sec').forEach(el => show(el, el.id === id));
    fit();
  }
  const fit = () => { const h = page.querySelector('main')?.offsetHeight; if (h) frame.style.height = h + 'px'; };
  function ready() {
    const d = frame.contentDocument;
    if (!d?.getElementById('hub-model') || page === d) return;
    page = d;
    pick(picks.find(b => b.getAttribute('aria-pressed') === 'true'));
    sizes = new ResizeObserver(() => requestAnimationFrame(fit)); sizes.observe(d.querySelector('main'));
  }
  frame.addEventListener('load', ready); ready();
  picks.forEach(b => b.addEventListener('click', () => pick(b)));
  document.getElementById('take-hub').addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !page) return;
    try {
      const m = JSON.parse(page.getElementById('hub-model').textContent), id = store('hub', m.docTitle, m);
      e.preventDefault();
      location.href = 'hub.html?id=' + id;
    } catch { /* follow the link */ }
  });
})();
