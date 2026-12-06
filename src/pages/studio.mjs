import { layout, shot, esc, arrow } from '../layout.mjs';
import { studioMark } from './home.mjs';

const list = items => `<ul class="ticks">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;

export function render(ctx) {
  const { t, lang } = ctx;
  const s = t.studio;
  const half = '(min-width: 1024px) 45vw, 100vw';
  const max = Math.max(...s.weights.map(w => w.v));

  const body = `
<article>
<header class="ch wrap">
  <p class="st-kick">${studioMark}<span>${esc(s.kick)}</span></p>
  <h1>${esc(s.h1)}</h1>
  <div class="ch-l">
    <p class="lead">${esc(s.lead)}</p>
  </div>
  <dl class="facts">${s.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
  <figure class="ch-s dots">
    <div class="frame">${shot(ctx, 'hub-page', s.heroCap, { sizes: '(min-width: 1440px) 1312px, 100vw' })}</div>
    <figcaption>${esc(s.heroCap)}</figcaption>
  </figure>
</header>

<section class="sec wrap" aria-labelledby="origin">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(s.kicks.origin)}</p><h2 id="origin">${esc(s.originTitle)}</h2></div><div><p>${esc(s.origin)}</p><p>${esc(s.originMore)}</p></div></div>
  <div class="two">${s.originShots.map(o => `<figure><div class="frame">${shot(ctx, o.name, o.alt, { sizes: half })}</div><figcaption>${esc(t.work.rebuild)}</figcaption></figure>`).join('')}</div>
</section>

<section class="sec wrap" aria-labelledby="editors">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(s.kicks.editors)}</p><h2 id="editors">${esc(s.editorsTitle)}</h2></div><p>${esc(s.editorsIntro)}</p></div>
  <div class="two">
    ${['hubs', 'charts'].map((k, i) => `<div class="col">
      <h3>${esc(s[k].title)}</h3>
      <p>${esc(s[k].text)}</p>
      ${list(s[k].list)}
      <div class="frame">${shot(ctx, i ? 'charts-editor' : 'hub-constructor', s[k].alt, { sizes: half })}</div>
    </div>`).join('')}
  </div>
</section>

<section class="sec wrap" aria-labelledby="search">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(s.kicks.search)}</p><h2 id="search">${esc(s.searchTitle)}</h2></div><div><p class="before">${esc(s.searchBefore)}</p><p>${esc(s.searchIntro)}</p></div></div>
  <div class="field">
    <p class="field-n" aria-hidden="true">${esc(s.field.n)}</p>
    <p class="field-t"><span class="vh">${esc(s.field.n)} </span>${esc(s.field.t)}</p>
  </div>
  <h3 class="pipe-h">${esc(s.pipeLabel)}</h3>
  <ol class="pipe">${s.pipe.map(p => `<li${p.key ? ' class="key"' : ''}><b>${esc(p.b)}</b><span>${esc(p.s)}</span></li>`).join('')}</ol>

  <div class="gal" tabindex="0" role="region" aria-label="${esc(t.ui.examples)}">
    ${s.examples.map(e => `<figure>
      <div class="frame">${shot(ctx, e.img, e.alt, { sizes: '(min-width: 1024px) 820px, 88vw' })}</div>
      <figcaption><code class="q" lang="${/[а-я]/i.test(e.q) ? 'ru' : 'en'}">${esc(e.q)}</code> ${esc(e.t)}</figcaption>
    </figure>`).join('')}
  </div>
  <div class="galnav"><button type="button" data-gal="-1">${esc(t.ui.prev)}</button><button type="button" data-gal="1">${esc(t.ui.next)}</button></div>

  <div class="rank">
    <div>
      <h3>${esc(s.rankTitle)}</h3>
      <p>${esc(s.rankText)}</p>
      <dl class="bars" aria-label="${esc(s.weightsLabel)}">${s.weights.map(w => `<div><dt>${esc(w.k)}</dt><dd><i style="--w:${(w.v / max * 100).toFixed(1)}%"></i><b>×${w.v}</b></dd></div>`).join('')}</dl>
      ${list(s.rankList)}
    </div>
    <div class="frame">${shot(ctx, 'search-editor', s.editorAlt, { sizes: half })}</div>
  </div>
</section>

<section class="sec wrap" aria-labelledby="charts">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(s.kicks.charts)}</p><h2 id="charts">${esc(s.chartsTitle)}</h2></div><p>${esc(s.chartsIntro)}</p></div>
  <div class="two">
    <figure><div class="frame">${shot(ctx, 'charts-selected', s.chartsSelected.alt, { sizes: half })}</div><figcaption>${esc(s.chartsSelected.cap)}</figcaption></figure>
    <figure><div class="frame">${shot(ctx, 'hub-chart-card', s.chartsCard.alt, { sizes: half })}</div><figcaption>${esc(s.chartsCard.cap)}</figcaption></figure>
  </div>
</section>

<section class="sec wrap" aria-labelledby="decisions">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(s.kicks.decisions)}</p><h2 id="decisions">${esc(s.decisionsTitle)}</h2></div><p>${esc(s.decisionsIntro)}</p></div>
  <ul class="dec">${s.decisions.map(d => `<li><b>${esc(d.b)}</b> ${esc(d.t)}</li>`).join('')}</ul>
</section>

<section class="sec wrap" aria-labelledby="arch">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(s.kicks.arch)}</p><h2 id="arch">${esc(s.archTitle)}</h2></div><p>${esc(s.archIntro)}</p></div>
  <div class="two txt">
    <div class="col"><h3>${esc(s.dataTitle)}</h3>${list(s.data)}</div>
    <div class="col"><h3>${esc(s.handTitle)}</h3>${list(s.hand)}</div>
  </div>
  <dl class="snums">${s.nums.map(n => `<div><dt>${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('')}</dl>
</section>

<section class="sec wrap" aria-labelledby="timeline">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(s.kicks.timeline)}</p><h2 id="timeline">${esc(s.timelineTitle)}</h2></div></div>
  <ol class="tl">${s.timeline.map(i => `<li><span class="tl-d">${esc(i.d)}</span><p><b>${esc(i.b)}</b> ${esc(i.t)}</p></li>`).join('')}</ol>
</section>

${ctx.has('trainee') ? `<nav class="nextc wrap"><a href="${ctx.href(lang, ctx.slugOf('trainee'))}">${esc(s.next)}${arrow}</a></nav>` : ''}
</article>`;

  return layout(ctx, { title: s.title, description: s.description, body });
}
