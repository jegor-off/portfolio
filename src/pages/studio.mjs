import { layout, shot, big, esc } from '../layout.mjs';
import { next } from './case.mjs';

const list = items => `<ul class="ticks">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

export function render(ctx) {
  const { t } = ctx;
  const s = t.studio;
  const max = Math.max(...s.weights.map(w => w.v));
  const full = (name, alt, ground, sizes = '94vw', cls = 'c12') => `<div class="t pad ${ground} ${cls}">${shot(ctx, name, alt, { sizes: `(min-width: 801px) ${sizes}, 92vw` })}</div>`;
  const tile = (name, alt, ground, cap) => `<figure class="c6">${full(name, alt, ground, '46vw', '')}<figcaption class="cap">${cap}</figcaption></figure>`;
  const wide = inner => `<div class="bn stt" style="margin-inline:calc(var(--m) * -1)">${inner}</div>`;

  const body = `
<article>
<header class="ph">
  ${big('Studio', 'h1', { attrs: ' ' })}
  <div class="g"><div class="say"><p>${esc(s.lead)}</p><a class="lk" style="font-size:17px;letter-spacing:0" href="app/">${esc(t.home.studio.open)}</a></div></div>
  <dl class="g fx">${s.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
</header>
<div class="bn stt"><figure class="c12"><div class="t pad blue pair">${shot(ctx, 'en-page', s.heroAlts[0], { sizes: '(min-width: 801px) 62vw, 92vw' })}${shot(ctx, 'en-page-phone', s.heroAlts[1], { sizes: '(min-width: 801px) 19vw, 60vw' })}</div><figcaption class="cap" style="padding-left:calc(var(--m) - 6px)"><p>${esc(s.heroCap)}</p></figcaption></figure></div>

<section class="sec wrap" aria-labelledby="origin">
  <div class="sh"><h2 id="origin">${esc(s.originTitle)}</h2><div><p>${esc(s.origin)}</p><p>${esc(s.originMore)}</p></div></div>
</section>

<section class="sec wrap" aria-labelledby="editors">
  <div class="sh"><h2 id="editors">${esc(s.editorsTitle)}</h2><p>${esc(s.editorsIntro)}</p></div>
  ${wide(tile('en-hub', s.hubs.alt, 'sky', `<p>${esc(s.hubs.alt)}</p>`) + tile('en-chart', s.charts.alt, 'night', `<p>${esc(s.charts.alt)}</p>`))}
  <div class="two" style="margin-top:12px">${['hubs', 'charts'].map(k => `<div class="col"><h3>${esc(s[k].title)}</h3><p>${esc(s[k].text)}</p>${list(s[k].list)}</div>`).join('')}</div>
</section>

<section class="sec wrap" aria-labelledby="search">
  <div class="sh"><h2 id="search">${esc(s.searchTitle)}</h2><div><p>${esc(s.searchBefore)}</p><p>${esc(s.searchIntro)}</p></div></div>
  <div class="fld blue"><p class="thin">${esc(s.field.n)}</p><p>${esc(s.field.t)}</p></div>
  <h3 class="sub">${esc(s.pipeLabel)}</h3>
  <ol class="rows">${s.pipe.map(p => `<li><b>${esc(p.b)}</b><span>${esc(p.s)}</span></li>`).join('')}</ol>
  ${wide(s.examples.map((e, i) => tile(e.img, e.alt, ['sky', 'blue', 'blue', 'sky'][i], `<p><code class="q" lang="${/[а-я]/i.test(e.q) ? 'ru' : 'en'}">${esc(e.q)}</code> ${esc(e.t)}</p>`)).join(''))}
  <div class="rank">
    <div><h3>${esc(s.rankTitle)}</h3><p>${esc(s.rankText)}</p>${list(s.rankList)}</div>
    <dl class="bars" aria-label="${esc(s.weightsLabel)}">${s.weights.map(w => `<div><dt>${esc(w.k)}</dt><dd><i style="--w:${(w.v / max * 100).toFixed(1)}%"></i><b>×${w.v}</b></dd></div>`).join('')}</dl>
  </div>
  ${wide(`<figure class="c12">${full('en-search-editor', s.editorAlt, 'night', '88vw')}<figcaption class="cap" style="padding-left:calc(var(--m) - 6px)"><p>${esc(s.editorCap)}</p></figcaption></figure>`)}
</section>

<section class="sec wrap" aria-labelledby="charts">
  <div class="sh"><h2 id="charts">${esc(s.chartsTitle)}</h2><p>${esc(s.chartsIntro)}</p></div>
  ${wide(tile('en-chart-sel', s.chartsSelected.alt, 'night', `<p>${esc(s.chartsSelected.cap)}</p>`) + tile('en-card', s.chartsCard.alt, 'sky', `<p>${esc(s.chartsCard.cap)}</p>`))}
</section>

<section class="sec wrap" aria-labelledby="decisions">
  <div class="sh"><h2 id="decisions">${esc(s.decisionsTitle)}</h2><p>${esc(s.decisionsIntro)}</p></div>
  <ul class="did">${s.decisions.map(d => `<li><b>${esc(d.b)}</b><span>${esc(d.t)}</span></li>`).join('')}</ul>
</section>

<section class="sec wrap k res" aria-labelledby="arch">
  <div class="sh"><h2 id="arch">${esc(s.archTitle)}</h2><p>${esc(s.archIntro)}</p></div>
  <dl class="g">${s.nums.map(n => `<div><dt class="thin">${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('')}</dl>
  <div class="two">
    <div class="col"><h3>${esc(s.dataTitle)}</h3>${list(s.data)}</div>
    <div class="col"><h3>${esc(s.handTitle)}</h3>${list(s.hand)}</div>
  </div>
</section>

<section class="sec wrap" aria-labelledby="timeline">
  <div class="sh"><h2 id="timeline">${esc(s.timelineTitle)}</h2></div>
  <ol class="rows">${s.timeline.map(i => `<li><span class="dt">${esc(i.d)}</span><span><strong>${esc(i.b)}</strong> ${esc(i.t)}</span></li>`).join('')}</ol>
</section>
${next(ctx, 'mvp', 'Holiday Issue')}
</article>`;

  return layout(ctx, { title: s.title, description: s.description, body });
}
