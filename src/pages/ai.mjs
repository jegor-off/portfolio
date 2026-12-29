import { layout, shot, big, esc } from '../layout.mjs';
import { next } from './case.mjs';

// Side projects. Each app has its own ground (.g-<id> in site.css). The apps are in Russian,
// so every screen stands next to a text that says what is on it.
export function render(ctx) {
  const { t, lang } = ctx;
  const a = t.ai;

  const project = p => `
<section class="pj g-${p.id}" id="${p.id}" aria-label="${esc(p.title)}">
  ${big(p.title)}
  <div class="g"><p class="say">${esc(p.what)}</p></div>
  <ul class="scr">${p.shots.map(s => `<li>${shot(ctx, s.name, s.alt, { sizes: '(min-width: 801px) 24vw, 300px' })}<div><h3>${esc(s.cap)}</h3><p>${esc(s.p)}</p></div></li>`).join('')}</ul>
  <h3 class="sub">${esc(a.flowLabel)}</h3>
  <ol class="how">${p.flow.map(f => `<li><b>${esc(f.b)}${f.ai ? ` <i><span>${esc(a.aiTag)}</span></i>` : ''}</b>${esc(f.s)}</li>`).join('')}</ol>
  <div class="two">
    <div class="col"><h3>${esc(p.h3)}</h3><p>${esc(p.text)}</p><ul class="ticks">${p.ticks.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><dl class="g fx">${p.nums.map(n => `<div><dt class="thin">${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('')}</dl>
    <p style="margin-top:36px">${esc(a.stack)}: ${esc(p.stack)}.${p.note ? ` ${esc(p.note)}` : ''}</p></div>
  </div>
</section>`;

  const ap = a.approach;
  const body = `
<header class="ph">
  ${big(a.h1, 'h1')}
  <div class="g"><div class="say"><p>${esc(a.lead)}</p></div></div>
  <div class="g"><nav class="toc" style="grid-column:2/-1;margin:0" aria-label="${esc(a.h1)}">${a.projects.map(p => `<a href="#${p.id}">${esc(p.title)}</a>`).join('')}<a href="#approach">${esc(ap.title)}</a></nav></div>
</header>
${a.projects.map(project).join('')}
<section class="sec wrap" id="approach" aria-labelledby="approach-h">
  <div class="sh"><h2 id="approach-h">${esc(ap.title)}</h2><p>${esc(ap.intro)}</p></div>
  <ol class="did">${ap.items.map(i => `<li><b>${esc(i.b)}</b><span>${esc(i.t)}</span></li>`).join('')}</ol>
  <p class="blk-r">${esc(ap.studio)}</p>
</section>
${next(ctx, 'studio', 'Studio')}`;

  return layout(ctx, { title: a.title, description: a.description, body });
}
