import { layout, shot, esc, arrow } from '../layout.mjs';

// Built with AI. Each project is a band; while it is on screen the page takes that app's palette
// (body[data-pj], set by site.js; colours in site.css under "side projects").
// A band: title, three lead screens, how it works (rules vs AI), then three more screens.
export function render(ctx) {
  const { t, lang } = ctx;
  const a = t.ai;

  const phone = (s, k) => `<li class="ph${k === 0 ? ' ph-1' : ''}"><figure>${shot(ctx, s.name, s.alt, { sizes: k === 0 ? '(min-width: 900px) 340px, 72vw' : '(min-width: 900px) 260px, 72vw' })}<figcaption>${esc(s.cap)}</figcaption></figure></li>`;
  const row = (list, cls, label, off = 0) => `<ul class="pj-ph ${cls}" aria-label="${esc(label)}">${list.map((s, k) => phone(s, k + off)).join('')}</ul>`;

  const project = p => {
    const nums = p.nums.map(n => `<div><dt>${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('');
    const ticks = p.ticks.map(x => `<li>${esc(x)}</li>`).join('');
    const flow = p.flow.map(f => `<li${f.ai ? ' class="ai"' : ''}><b>${esc(f.b)}${f.ai ? ` <i>${esc(a.aiTag)}</i>` : ''}</b><span>${esc(f.s)}</span></li>`).join('');
    return `
<section class="pj" id="${p.id}" data-pj="${p.id}" aria-labelledby="${p.id}-h">
  <div class="wrap pj-in">
    <header class="pj-h">
      <h2 id="${p.id}-h">${esc(p.title)}</h2>
      <p class="pj-what">${esc(p.what)}</p>
    </header>
    ${row(p.shots.slice(0, 3), 'r1', p.title)}
    <div class="pj-flow">
      <h3 class="pj-fl">${esc(a.flowLabel)}</h3>
      <ol>${flow}</ol>
    </div>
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
      </div>
    </div>
    ${row(p.shots.slice(3), 'r2', p.title, 3)}
  </div>
</section>`;
  };

  const ap = a.approach;
  const approach = `
<section class="pj apr wrap" id="approach" data-pj="base" aria-labelledby="approach-h">
  <div class="sh"><h2 id="approach-h">${esc(ap.title)}</h2><p>${esc(ap.intro)}</p></div>
  <ol class="apr-l">${ap.items.map(i => `<li><b>${esc(i.b)}</b> ${esc(i.t)}</li>`).join('')}</ol>
  <p class="apr-s">${esc(ap.studio)} <a class="more" href="${ctx.href(lang, ctx.slugOf('studio'))}">${esc(ap.studioLink)}${arrow}</a></p>
</section>`;

  const body = `
<header class="ch wrap ai-h" data-pj="base">
  <h1>${esc(a.h1)}</h1>
  <p class="lead">${esc(a.lead)}</p>
  <nav class="ai-toc" aria-label="${esc(a.h1)}"><ol>${a.projects.map(p =>
    `<li><a href="#${p.id}">${esc(p.title)}</a></li>`).join('')}<li><a href="#approach">${esc(ap.title)}</a></li></ol></nav>
</header>
${a.projects.map(project).join('')}
${approach}
<section class="pj pj-last wrap" id="${a.scripts.id}" data-pj="base" aria-labelledby="scripts-h">
  <h2 id="scripts-h">${esc(a.scripts.title)}</h2>
  <p>${esc(a.scripts.text)}</p>
</section>`;

  return layout(ctx, { title: a.title, description: a.description, body });
}
