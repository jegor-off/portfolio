// KPI rebuild: the block calculator recounts as you type, and the norm change can be applied. No dependencies.
(() => {
  document.querySelectorAll('[data-kpi]').forEach(root => {
    const ru = root.dataset.lang === 'ru';
    const t = root.querySelector('[data-tickets]');
    const er = root.querySelector('[data-errors]');
    const lv = root.querySelector('[data-level]');
    const bn = root.querySelector('[data-bonus]');
    const rows = [...root.querySelectorAll('tr[data-max]')];
    const calc = () => {
      const n = Math.max(0, +t.value || 0), x = Math.max(0, +er.value || 0);
      const rate = n ? x / n * 100 : 0;
      const row = rows.find(r => rate <= +r.dataset.max) || rows[rows.length - 1];
      rows.forEach(r => r.classList.toggle('hl', r === row));
      lv.textContent = row.dataset.lv;
      bn.textContent = row.dataset.b;
    };
    t.addEventListener('input', calc);
    er.addEventListener('input', calc);
    const ap = root.querySelector('[data-apply]');
    ap.addEventListener('click', () => {
      root.querySelector('[data-norm]').textContent = ru ? '1 300' : '1,300';
      root.querySelector('[data-chg]').textContent = '4';
      ap.textContent = ap.dataset.done;
      ap.disabled = true;
    });
    calc();
  });
})();
