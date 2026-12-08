import { layout, shot, esc, arrow } from '../layout.mjs';
import { CASES } from '../config.mjs';
import { traineePath, kbBeforeAfter, ticketSketch } from '../diagrams.mjs';
import { demos } from '../demos.mjs';
import { hasRebuild, rebuild, dsGlyphs } from '../rebuilds.mjs';

// A work case: problem → what I did → result. Studio is case 1, these follow it; the last one hands over to Studio.
// Optional parts of a case (i18n work.cases.<id>): facts (type, role), did (headed items) or list (plain items),
// a diagram (by page), shot (an interface rebuild), blocks (related pieces of work, each with its own shot), result, nums.
export function render(ctx) {
  const { t, lang, page } = ctx;
  const w = t.work;
  const c = w.cases[page.id];
  const i = CASES.indexOf(page.id);
  const nextId = CASES[i + 1] || 'studio';
  const nextTitle = nextId === 'studio' ? t.home.studio.name : w.cases[nextId].h1;
  const homeHref = ctx.href(lang, '');
  const wide = '(min-width: 1440px) 1312px, 100vw';

  const items = list => `<ol class="did">${list.map(d => typeof d === 'string'
    ? `<li><span>${esc(d)}</span></li>`
    : `<li><b>${esc(d.b)}</b><span>${esc(d.t)}</span></li>`).join('')}</ol>`;
  const figure = (svg, cap) => `<figure class="dgf">${cap ? `<figcaption class="dgc">${esc(cap)}</figcaption>` : ''}${svg}</figure>`;
  // Rebuilds are drawn in HTML in the page's language; anything else stays a screenshot
  const used = new Set();
  const picture = s => hasRebuild(s.name)
    ? (used.add(s.name), `<figure class="wshot"><div class="rb" role="group" aria-label="${esc(s.alt)}">${rebuild(s.name, lang)}</div><figcaption>${esc(w.rebuild)}</figcaption></figure>`)
    : `<figure class="wshot"><div class="frame">${shot(ctx, s.name, s.alt, { sizes: wide })}</div><figcaption>${esc(w.rebuild)}</figcaption></figure>`;
  const facts = f => f ? `<dl class="facts">${f.map(x => `<div><dt>${esc(x.k)}</dt><dd>${esc(x.v)}</dd></div>`).join('')}</dl>` : '';

  let work = '';
  if (page.id === 'trainee') work = figure(traineePath(c.dg), c.dgTitle);
  if (page.id === 'kb') work = figure(kbBeforeAfter(c.dg), c.dgTitle);
  if (page.id === 'tools') work = `
  <div class="tk">
    <figure class="tk-s">${ticketSketch(c.dg)}</figure>
    <div class="tk-l">
      <h3>${esc(c.extTitle)}</h3>
      <ol class="ext">${c.ext.map(e => `<li><b>${esc(e.b)}</b><span>${esc(e.t)}</span></li>`).join('')}</ol>
    </div>
  </div>`;
  if (c.did) work += items(c.did);
  if (c.list) work += items(c.list);
  if (c.shot) work += picture(c.shot);
  if (c.more) work += `
  <h3 class="more-h">${esc(c.moreTitle)}</h3>
  <ul class="dec">${c.more.map(d => `<li><b>${esc(d.b)}</b> ${esc(d.t)}</li>`).join('')}</ul>`;

  const blocks = (c.blocks || []).map((b, n) => {
    const id = `${page.id}-b${n + 1}`;
    const f = b.facts ? [{ k: w.type, v: b.facts[0][0] }, { k: w.role, v: b.facts[1][0] }] : null;
    return `
<section class="sec wrap blk" aria-labelledby="${id}">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(b.kick)}</p><h2 id="${id}">${esc(b.title)}</h2></div>${b.problem ? `<p>${esc(b.problem)}</p>` : ''}</div>
  ${f ? `<div class="blk-f">${facts(f)}</div>` : ''}
  ${items(b.list)}
  ${b.shot ? picture(b.shot) : ''}
  ${b.result ? `<p class="blk-r">${esc(b.result)}</p>` : ''}
</section>`;
  }).join('');

  const body = `
<article>
<header class="ch wrap">
  <p class="kick ch-k">${esc(w.of.replace('{n}', i + 2).replace('{total}', CASES.length + 1))}</p>
  <h1>${esc(c.h1)}</h1>
  <p class="lead">${esc(c.lead)}</p>
  ${facts(c.facts)}
</header>

<section class="sec wrap" aria-labelledby="problem">
  <div class="sh"><div class="sh-h"><p class="kick">01</p><h2 id="problem">${esc(w.problem)}</h2></div><p class="prob">${esc(c.problem)}</p></div>
</section>

<section class="sec wrap" aria-labelledby="did">
  <div class="sh"><div class="sh-h"><p class="kick">02</p><h2 id="did">${esc(w.did)}</h2></div><p>${esc(c.didIntro)}</p></div>
  ${work}
</section>
${c.demo ? demos(c, w) + `
<script src="${ctx.rel}assets/js/demos.js" defer></script>` : ''}
${blocks}
<section class="sec wrap" aria-labelledby="result">
  <div class="sh"><div class="sh-h"><p class="kick">03</p><h2 id="result">${esc(w.result)}</h2></div>${c.result ? `<p class="prob">${esc(c.result)}</p>` : page.id === 'trainee' || page.id === 'kb' ? `<p>${esc(w.period)}</p>` : ''}</div>
  ${c.nums ? `<dl class="snums">${c.nums.map(n => `<div><dt>${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('')}</dl>` : ''}
</section>

<nav class="nextc wrap" aria-label="${esc(w.nextTo)}">
  <a href="${ctx.href(lang, ctx.slugOf(nextId))}"><span><small>${esc(w.nextTo)}</small>${esc(nextTitle)}</span>${arrow}</a>
  <a class="more" href="${homeHref}#work">${esc(w.back)}</a>
</nav>
</article>`;

  // The design system rebuild shows its own typefaces: load only the glyphs it uses
  const extra = (used.has('work-design-system')
    ? `
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700&family=Manrope:wght@400&display=swap&text=${encodeURIComponent([...new Set(dsGlyphs(lang))].join(''))}">` : '')
    + (used.has('work-kpi') ? `
<script src="${ctx.rel}assets/js/rebuilds.js" defer></script>` : '');
  return layout(ctx, { title: c.title, description: c.description, body: body + extra });
}
