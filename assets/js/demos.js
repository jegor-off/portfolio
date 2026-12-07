// Support tools page: hands-on rebuilds of the six extensions, on sample data.
// Each card has an on/off switch; off shows the manual step the extension removes. No dependencies.
(() => {
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const checked = el => el.getAttribute('aria-checked') === 'true';

  const demos = {
    // 1. Fills the date range when a saved filter is applied
    date(card, { on, say, m, onReset }) {
      const out = card.querySelector('[data-date]');
      const mine = card.querySelector('[data-mine]');
      const clear = () => { out.textContent = out.dataset.empty; out.classList.add('empty'); out.classList.remove('fill'); };
      mine.addEventListener('click', () => mine.setAttribute('aria-checked', String(!checked(mine))));
      card.querySelector('[data-apply]').addEventListener('click', () => {
        clear();
        if (!on()) { say(m.off); return; }
        const now = new Date();
        const end = new Date(now); end.setHours(23, 59, 0, 0);
        const start = new Date(now);
        if (checked(mine)) { if (now.getHours() < 9) start.setDate(start.getDate() - 1); }
        else { start.setFullYear(start.getFullYear() - 1); start.setDate(start.getDate() + 1); }
        start.setHours(0, 0, 0, 0);
        void out.offsetWidth; // restart the highlight
        out.textContent = `${fmt(start)} ~ ${fmt(end)}`;
        out.classList.remove('empty'); out.classList.add('fill');
        say(checked(mine) ? m.mine : m.on);
      });
      onReset(clear);
    },

    // 2. A second check before closing, template comments, copying the ticket data
    edit(card, { on, say, m, onReset }) {
      const panel = card.querySelector('[data-panel]');
      const pv = card.querySelector('[data-pv]');
      const close = card.querySelector('[data-close]');
      const copy = card.querySelector('[data-copy]');
      const state = card.querySelector('[data-state]');
      const toast = card.querySelector('[data-toast]');
      const radios = [...card.querySelectorAll('input[type=radio]')];
      let closed = false, tt = 0, ct = 0;
      const preview = () => { pv.textContent = radios.find(r => r.checked).dataset.text || m.none; };
      const setClosed = v => {
        closed = v;
        state.textContent = v ? m.closed : m.open;
        state.classList.toggle('x', v);
        close.textContent = v ? m.reopen : m.close;
        close.classList.toggle('pri', !v);
      };
      const hide = () => { panel.hidden = true; };
      radios.forEach(r => r.addEventListener('change', preview));
      preview();
      close.addEventListener('click', () => {
        if (closed) { setClosed(false); say(''); return; }
        if (!on()) { setClosed(true); say(m.off); return; }
        panel.hidden = false;
        radios.find(r => r.checked).focus();
      });
      card.querySelector('[data-cancel]').addEventListener('click', () => { hide(); close.focus(); say(m.cancel); });
      card.querySelector('[data-confirm]').addEventListener('click', () => {
        hide(); setClosed(true); close.focus(); say(m.done);
        toast.hidden = false; clearTimeout(tt);
        tt = setTimeout(() => { toast.hidden = true; }, 1600); // the success window closes itself
      });
      panel.addEventListener('keydown', ev => { if (ev.key === 'Escape') { hide(); close.focus(); say(m.cancel); } });
      copy.addEventListener('click', () => {
        if (navigator.clipboard) navigator.clipboard.writeText('10482 · 120.00').catch(() => {});
        copy.textContent = m.copied; say(m.copy);
        clearTimeout(ct); ct = setTimeout(() => { copy.textContent = m.copyB; }, 1600);
      });
      onReset(() => { hide(); setClosed(false); toast.hidden = true; });
    },

    // 3. Select a payment method name, get its limits from the wiki table
    limits(card, { on, say, m, onReset }) {
      const pick = card.querySelector('[data-pick]');
      const panel = card.querySelector('[data-panel]');
      const hide = () => { panel.hidden = true; };
      const show = () => {
        if (!on()) { say(m.off); return; }
        panel.hidden = false; say(m.on);
      };
      const selectName = () => {
        const s = getSelection(), r = document.createRange();
        r.selectNodeContents(pick); s.removeAllRanges(); s.addRange(r);
      };
      pick.addEventListener('mouseup', () => setTimeout(() => {
        const s = getSelection();
        if (s.isCollapsed || !pick.contains(s.anchorNode)) selectName();
        show();
      }));
      pick.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); selectName(); show(); }
      });
      card.querySelector('[data-x]').addEventListener('click', () => { hide(); pick.focus(); });
      panel.addEventListener('keydown', ev => { if (ev.key === 'Escape') { hide(); pick.focus(); } });
      onReset(hide);
    },

    // 4. Hover an admin login in the ticket history, see the colleague's name
    admin(card, { on, say, m, onReset }) {
      const stage = card.querySelector('.dm-s');
      const tip = card.querySelector('[data-tip]');
      const hide = () => { tip.hidden = true; };
      card.querySelectorAll('[data-name]').forEach(b => {
        const show = () => {
          if (!on()) { say(m.off); return; }
          tip.textContent = b.dataset.name;
          tip.hidden = false;
          const sr = stage.getBoundingClientRect(), r = b.getBoundingClientRect();
          const x = Math.max(8, Math.min(r.left - sr.left, sr.width - tip.offsetWidth - 8));
          tip.style.left = x + 'px';
          tip.style.top = (r.top - sr.top - tip.offsetHeight - 6) + 'px';
          say(m.on.replace('{l}', b.textContent).replace('{n}', b.dataset.name));
        };
        b.addEventListener('mouseenter', show);
        b.addEventListener('focus', show);
        b.addEventListener('click', show);
        b.addEventListener('mouseleave', hide);
        b.addEventListener('blur', hide);
      });
      onReset(hide);
    },

    // 5. The site's dark theme, recoloured. CSS does the swap; the switch is the demo
    theme(card, { on, say, m, onReset }) {
      onReset(() => say(on() ? m.sw1 : m.sw0));
    },

    // 6. Hover preview and a viewer with paging, rotation, wheel zoom and dragging
    files(card, { on, say, m, onReset }) {
      const stage = card.querySelector('.dm-s');
      const pop = card.querySelector('[data-pop]');
      const vw = card.querySelector('[data-vw]');
      const area = vw.querySelector('[data-area]');
      const img = vw.querySelector('[data-img]');
      const cnt = vw.querySelector('[data-cnt]');
      const files = [...card.querySelectorAll('[data-file]')];
      const tpl = i => files[i].nextElementSibling.innerHTML;
      let i = 0, r = 0, s = 1, x = 0, y = 0;
      const draw = () => {
        img.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;
        cnt.textContent = `${i + 1} / ${files.length}`;
      };
      const load = k => { i = (k + files.length) % files.length; r = 0; s = 1; x = 0; y = 0; img.innerHTML = tpl(i); draw(); };
      const zoom = f => { s = Math.min(4, Math.max(1, s * f)); if (s === 1) { x = 0; y = 0; } draw(); };
      const open = k => {
        pop.hidden = true;
        if (!on()) { say(m.off); return; }
        load(k); vw.hidden = false; say(m.open);
        vw.querySelector('[data-a="close"]').focus();
      };
      const shut = () => { vw.hidden = true; files[i].focus(); };
      files.forEach((b, k) => {
        const peek = () => {
          if (!on() || !vw.hidden) return;
          pop.innerHTML = tpl(k); pop.hidden = false;
          const sr = stage.getBoundingClientRect(), br = b.getBoundingClientRect();
          pop.style.top = Math.max(12, Math.min(br.top - sr.top - 40, sr.height - pop.offsetHeight - 12)) + 'px';
        };
        b.addEventListener('mouseenter', peek);
        b.addEventListener('focus', peek);
        b.addEventListener('mouseleave', () => { pop.hidden = true; });
        b.addEventListener('blur', () => { pop.hidden = true; });
        b.addEventListener('click', () => open(k));
      });
      const act = { prev: () => load(i - 1), next: () => load(i + 1), rot: () => { r += 90; draw(); }, zin: () => zoom(1.25), zout: () => zoom(1 / 1.25), close: shut };
      vw.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => act[b.dataset.a]()));
      vw.addEventListener('keydown', ev => {
        const k = { Escape: 'close', ArrowLeft: 'prev', ArrowRight: 'next', r: 'rot', '+': 'zin', '=': 'zin', '-': 'zout' }[ev.key];
        if (k) { ev.preventDefault(); act[k](); }
      });
      area.addEventListener('wheel', ev => { ev.preventDefault(); zoom(ev.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
      let drag = null;
      area.addEventListener('pointerdown', ev => { drag = { px: ev.clientX - x, py: ev.clientY - y }; area.setPointerCapture(ev.pointerId); area.classList.add('drag'); });
      area.addEventListener('pointermove', ev => { if (!drag) return; x = ev.clientX - drag.px; y = ev.clientY - drag.py; draw(); });
      const end = () => { drag = null; area.classList.remove('drag'); };
      area.addEventListener('pointerup', end);
      area.addEventListener('pointercancel', end);
      onReset(() => { vw.hidden = true; pop.hidden = true; });
    },
  };

  document.querySelectorAll('.dm').forEach(card => {
    const sw = card.querySelector('.sw');
    const st = card.querySelector('.dm-st');
    const m = JSON.parse(card.dataset.msg);
    const resets = [];
    const on = () => card.dataset.on === '1';
    const say = t => { st.textContent = t; };
    sw.addEventListener('click', () => {
      const v = !on();
      card.dataset.on = v ? '1' : '0';
      sw.setAttribute('aria-checked', String(v));
      sw.querySelector('b').textContent = v ? sw.dataset.onT : sw.dataset.offT;
      say('');
      resets.forEach(f => f());
    });
    const fn = demos[card.dataset.dm];
    if (fn) fn(card, { on, say, m, onReset: f => resets.push(f) });
  });
})();
