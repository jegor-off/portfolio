import { layout, shot, esc, arrow } from '../layout.mjs';

// Built with AI. Each project is a band; while it is on screen the page takes that app's palette
// (body[data-pj], set by site.js; colours in site.css under "side projects").
export function render(ctx) {
  const { t } = ctx;
  const a = t.ai;

  const project = (p, i) => {
    const phones = p.shots.map((s, k) =>
      `<li class="ph${k === 0 ? ' ph-1' : ''}">${shot(ctx, s.name, s.alt, { sizes: k === 0 ? '(min-width: 900px) 340px, 78vw' : '(min-width: 900px) 260px, 78vw' })}</li>`).join('');
    const nums = p.nums.map(n => `<div><dt>${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('');
    const ticks = p.ticks.map(x => `<li>${esc(x)}</li>`).join('');
    const open = p.url
      ? `<a class="pj-open" href="${p.url}" target="_blank" rel="noopener">${esc(a.open)}${arrow}<span class="vh"> (${esc(p.title)})</span></a>`
      : '';
    return `
<section class="pj" id="${p.id}" data-pj="${p.id}" aria-labelledby="${p.id}-h">
  <div class="wrap pj-in">
    <header class="pj-h">
      <h2 id="${p.id}-h">${esc(p.title)}</h2>
      <p class="pj-what">${esc(p.what)}</p>
    </header>
    <ul class="pj-ph${p.shots.length > 3 ? ' n4' : ''}" aria-label="${esc(p.title)}">${phones}</ul>
    <div class="pj-t">
      <div class="pj-why">
        <h3>${esc(p.h3)}</h3>
        <p>${esc(p.text)}</p>
        <ul class="ticks">${ticks}</ul>
      </div>
      <div class="pj-side">
        <dl class="pj-n">${nums}</dl>
        <p class="pj-stack"><span>${esc(a.stack)}</span> ${esc(p.stack)}</p>
        ${p.note ? `<p class="pj-note">${esc(p.note)}</p>` : ''}
        ${open}
      </div>
    </div>
  </div>
</section>`;
  };

  const body = `
<header class="ch wrap ai-h" data-pj="base">
  <h1>${esc(a.h1)}</h1>
  <p class="lead">${esc(a.lead)}</p>
  <nav class="ai-toc" aria-label="${esc(a.h1)}"><ol>${a.projects.concat(a.scripts).map(p =>
    `<li><a href="#${p.id}">${esc(p.title)}</a></li>`).join('')}</ol></nav>
</header>
${a.projects.map(project).join('')}
<section class="pj pj-last wrap" id="${a.scripts.id}" data-pj="base" aria-labelledby="scripts-h">
  <h2 id="scripts-h">${esc(a.scripts.title)}</h2>
  <p>${esc(a.scripts.text)}</p>
</section>`;

  return layout(ctx, { title: a.title, description: a.description, body });
}
