import { layout, esc, arrow } from '../layout.mjs';
import { CASES } from '../config.mjs';
import { traineePath, kbBeforeAfter, ticketSketch, kpiFlow } from '../diagrams.mjs';

// A work case: problem → what I did → result in numbers. Diagrams instead of screenshots.
// Studio is case 1, so these are cases 2–5; the last one hands over to Studio.
export function render(ctx) {
  const { t, lang, page } = ctx;
  const w = t.work;
  const c = w.cases[page.id];
  const i = CASES.indexOf(page.id);
  const nextId = CASES[i + 1] || 'studio';
  const nextTitle = nextId === 'studio' ? t.home.studio.name : w.cases[nextId].h1;
  const homeHref = ctx.href(lang, '');

  const items = list => `<ol class="did">${list.map(d => `<li><b>${esc(d.b)}</b><span>${esc(d.t)}</span></li>`).join('')}</ol>`;
  const figure = (svg, cap) => `<figure class="dgf">${cap ? `<figcaption class="dgc">${esc(cap)}</figcaption>` : ''}${svg}</figure>`;

  let work = '';
  if (page.id === 'trainee') work = figure(traineePath(c.dg), c.dgTitle) + items(c.did);
  if (page.id === 'kb') work = figure(kbBeforeAfter(c.dg), c.dgTitle) + items(c.did);
  if (page.id === 'kpi') work = figure(kpiFlow(c.dg), c.dgTitle) + items(c.did) + `
  <div class="calc">
    <h3>${esc(c.calcTitle)}</h3>
    <ol>${c.calc.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
  </div>`;
  if (page.id === 'tools') work = `
  <div class="tk">
    <figure class="tk-s">${ticketSketch(c.dg)}</figure>
    <div class="tk-l">
      <h3>${esc(c.extTitle)}</h3>
      <ol class="ext">${c.ext.map(e => `<li><b>${esc(e.b)}</b><span>${esc(e.t)}</span></li>`).join('')}</ol>
    </div>
  </div>
  <h3 class="more-h">${esc(c.moreTitle)}</h3>
  <ul class="dec">${c.more.map(d => `<li><b>${esc(d.b)}</b> ${esc(d.t)}</li>`).join('')}</ul>`;

  const body = `
<article>
<header class="ch wrap">
  <p class="kick ch-k">${esc(w.of.replace('{n}', i + 2))}</p>
  <h1>${esc(c.h1)}</h1>
  <p class="lead">${esc(c.lead)}</p>
</header>

<section class="sec wrap" aria-labelledby="problem">
  <div class="sh"><div class="sh-h"><p class="kick">01</p><h2 id="problem">${esc(w.problem)}</h2></div><p class="prob">${esc(c.problem)}</p></div>
</section>

<section class="sec wrap" aria-labelledby="did">
  <div class="sh"><div class="sh-h"><p class="kick">02</p><h2 id="did">${esc(w.did)}</h2></div><p>${esc(c.didIntro)}</p></div>
  ${work}
</section>

<section class="sec wrap" aria-labelledby="result">
  <div class="sh"><div class="sh-h"><p class="kick">03</p><h2 id="result">${esc(w.result)}</h2></div>${page.id === 'trainee' || page.id === 'kb' ? `<p>${esc(w.period)}</p>` : ''}</div>
  <dl class="snums">${c.nums.map(n => `<div><dt>${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('')}</dl>
</section>

<nav class="nextc wrap" aria-label="${esc(w.nextTo)}">
  <a href="${ctx.href(lang, ctx.slugOf(nextId))}"><span><small>${esc(w.nextTo)}</small>${esc(nextTitle)}</span>${arrow}</a>
  <a class="more" href="${homeHref}#work">${esc(w.back)}</a>
</nav>
</article>`;

  return layout(ctx, { title: c.title, description: c.description, body });
}
