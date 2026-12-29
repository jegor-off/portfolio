import { layout, shot, big, esc } from '../layout.mjs';
import { CASES } from '../config.mjs';
import { traineePath, kbBeforeAfter, ticketSketch } from '../diagrams.mjs';
import { demos } from '../demos.mjs';
import { hasRebuild, rebuild, dsGlyphs } from '../rebuilds.mjs';

// The way on: the next piece of work set as a heading, and a link back to the list.
export const next = (ctx, id, title) => `<nav class="nx" aria-label="${esc(ctx.t.work.nextTo)}">
  <a href="${ctx.href(ctx.lang, ctx.slugOf(id))}">${esc(ctx.t.work.nextTo)}${big(title, 'span')}</a>
  <a class="lk" href="${ctx.href(ctx.lang, '')}#more">${esc(ctx.t.work.back)}</a>
</nav>`;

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
  const wide = '(min-width: 1440px) 1312px, 100vw';

  const items = list => `<ol class="did${list.length > 6 ? ' long' : ''}">${list.map(d => typeof d === 'string'
    ? `<li><span>${esc(d)}</span></li>`
    : `<li><b>${esc(d.b)}</b><span>${esc(d.t)}</span></li>`).join('')}</ol>`;
  const figure = (svg, cap) => `<figure class="dgf">${cap ? `<figcaption class="dgc">${esc(cap)}</figcaption>` : ''}${svg}</figure>`;
  // Rebuilds are drawn in HTML in the page's language; anything else stays a screenshot
  const used = new Set();
  const picture = s => hasRebuild(s.name)
    ? (used.add(s.name), `<figure class="wshot"><div class="rb" role="group" aria-label="${esc(s.alt)}">${rebuild(s.name, lang)}</div><figcaption>${esc(w.rebuild)}</figcaption></figure>`)
    : `<figure class="wshot"><div class="frame">${shot(ctx, s.name, s.alt, { sizes: wide })}</div><figcaption>${esc(w.rebuild)}</figcaption></figure>`;
  const facts = f => f ? `<dl class="g fx">${f.map(x => `<div><dt>${esc(x.k)}</dt><dd>${esc(x.v)}</dd></div>`).join('')}</dl>` : '';

  // The main picture stands right under the title; the rest of the work follows the problem
  let work = '', lead = c.shot ? picture(c.shot) : '';
  if (page.id === 'trainee') lead = figure(traineePath(c.dg), c.dgTitle);
  if (page.id === 'kb') lead = figure(kbBeforeAfter(c.dg), c.dgTitle);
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
<header class="ph">
  ${big(c.h1, 'h1')}
  <div class="g"><p class="say">${esc(c.lead)}</p></div>
  ${facts(c.facts)}
</header>
${lead ? `<div class="lead-pic">${lead}</div>` : ''}

<section class="sec wrap" aria-labelledby="problem">
  <div class="sh"><h2 id="problem">${esc(w.problem)}</h2><p class="prob">${esc(c.problem)}</p></div>
</section>

<section class="sec wrap" aria-labelledby="did">
  <div class="sh"><h2 id="did">${esc(w.did)}</h2><p>${esc(c.didIntro)}</p></div>
  ${work}
</section>
${c.demo ? demos(c, w) + `
<script src="${ctx.rel}assets/js/demos.js" defer></script>` : ''}
${blocks}
<section class="sec wrap k res" aria-labelledby="result">
  <div class="sh"><h2 id="result">${esc(w.result)}</h2>${c.result ? `<p class="prob">${esc(c.result)}</p>` : page.id === 'trainee' || page.id === 'kb' ? `<p>${esc(w.period)}</p>` : ''}</div>
  ${c.nums ? `<dl class="g">${c.nums.map(n => `<div><dt class="thin">${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('')}</dl>` : ''}
</section>
${next(ctx, nextId, nextTitle)}
</article>`;

  // The design system rebuild shows its own typefaces: load only the glyphs it uses
  const extra = (used.has('work-design-system')
    ? `
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700&family=Manrope:wght@400&display=swap&text=${encodeURIComponent([...new Set(dsGlyphs(lang))].join(''))}">` : '')
    + (used.has('work-kpi') ? `
<script src="${ctx.rel}assets/js/rebuilds.js" defer></script>` : '');
  return layout(ctx, { title: c.title, description: c.description, body: body + extra });
}
