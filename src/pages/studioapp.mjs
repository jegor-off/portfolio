import { layout, esc } from '../layout.mjs';

const SOURCE = 'https://github.com/jegor-off/portfolio/tree/main/studio-app';
const ICON = {
  reg: ['#4f46e5', '<path d="M3.5 1.5h4l2.5 2.5v7.5h-6.5z"/><path d="M7.5 1.5V4H10"/><path d="M5.3 7h3M5.3 9h2"/>'],
  agr: ['#0e7490', '<circle cx="4.9" cy="6.5" r="2.9"/><circle cx="8.1" cy="6.5" r="2.9"/>'],
};

// The front page of the Studio app (the app's files come from studio-app/).
// Its first screen is a Studio canvas: assets/js/studio-front.js moves the cards and hands the chart over to the editor.
export function render(ctx) {
  const { t } = ctx, a = t.app, c = a.chart;
  const node = (n, i) => `<button class="nd" type="button" data-i="${i}" aria-expanded="false" style="--c:${n.color};--x:${n.at[0]};--y:${n.at[1]};--mx:${n.phone[0]};--my:${n.phone[1]}"><b>${esc(n.role)}</b><span>${esc(n.dept)}</span></button>`;
  const doc = (l, i) => l.doc ? `<span class="bb" data-l="${i}"><svg viewBox="0 0 13 13" style="color:${ICON[l.doc.type][0]}" aria-hidden="true">${ICON[l.doc.type][1]}</svg>${esc(l.doc.title)}</span>` : '';

  const header = `<header class="sb">
  <a class="sb-n" href="#main">Studio</a>
  <nav aria-label="${esc(a.nav.label)}"><a class="u" href="#hubs">${esc(a.nav.hubs)}</a><a class="u" href="../">${esc(a.nav.about)}</a><a class="bt" href="dashboard.html">${esc(a.open)}</a></nav>
</header>`;

  const body = `
<section class="cvs">
  <div class="cvs-t">
    <h1>${a.title2.map(esc).join('<br>')}</h1>
    <p>${esc(a.lead)}</p>
    <div class="go"><a class="bt" href="dashboard.html?new=charts" id="take">${esc(a.take)}</a><small>${esc(a.hint)}</small></div>
  </div>
  <div class="stage" id="stage" role="group" aria-label="${esc(c.label)}">
    <svg class="ln" aria-hidden="true"></svg>
    ${c.nodes.map(node).join('\n    ')}
    ${c.links.map(doc).join('')}
    <div class="pn" id="pn" role="region" aria-live="polite" hidden></div>
  </div>
  <script type="application/json" id="chart">${JSON.stringify({ ...c, ui: a.panel }).replace(/</g, '\\u003c')}</script>
</section>

<section class="hub" id="hubs" aria-labelledby="hubs-h">
  <div class="hub-t">
    <h2 id="hubs-h">${esc(a.hubs.title)}</h2>
    <p>${esc(a.hubs.text)}</p>
    <div class="bl" role="group" aria-label="${esc(a.hubs.blocksLabel)}">${a.hubs.blocks.map((b, i) => `<button type="button" data-b="${b.id}" aria-pressed="${!i}">${esc(b.name)}</button>`).join('')}</div>
    <div class="go"><a class="bt" href="dashboard.html?new=hubs" id="take-hub">${esc(a.take)}</a><a class="lk" href="demo.html">${esc(a.hubs.whole)}</a></div>
  </div>
  <div class="win"><iframe src="demo.html" title="${esc(a.hubs.frame)}"></iframe></div>
</section>

<section class="fcts" aria-label="${esc(a.factsLabel)}"><ul>${a.facts.map(f => `<li><h3>${esc(f.b)}</h3><p>${esc(f.t)}</p></li>`).join('')}</ul></section>

<section class="end"><h2>${esc(a.end.title)}</h2><div class="go"><a class="bt" href="dashboard.html?new=charts">${esc(a.end.chart)}</a><a class="bt" href="dashboard.html?new=hubs">${esc(a.end.hub)}</a></div></section>`;

  const footer = `<footer class="sf"><span>${esc(a.foot.license)} <a class="u" href="${SOURCE}">${esc(a.foot.source)}</a></span><span>${esc(a.foot.by)} <a class="u" href="../../">${esc(t.meta.name)}</a></span></footer>`;
  const head = `\n<link rel="stylesheet" href="${ctx.rel}assets/css/studio-front.css">\n<script src="${ctx.rel}assets/js/studio-front.js" defer></script>`;
  return layout(ctx, { title: a.title, description: a.description, body, head, header, footer });
}
