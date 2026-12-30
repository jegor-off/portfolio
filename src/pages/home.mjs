import { layout, pic, big, bar, cvLink, esc } from '../layout.mjs';

// The awards magazine band: the cast under the title. The Holiday Issue page opens with the same picture.
const LEFT = [15.6, 31.6, 46.6, 60.5, 74, 90];
export const cast = (ctx, h) => `<div class="roll"${ctx.page.id === 'home' ? '' : ' data-mid'}><div>
    <div class="cast">${pic(ctx, 'cast', h.castAlt, { sizes: '(min-width: 801px) 97vw, 270vw', eager: ctx.page.id !== 'home' })}</div>
    <ul class="who">${h.who.map(([n, r], i) => `<li style="left:${LEFT[i]}%"><b>${esc(n)}</b>${esc(r)}</li>`).join('')}</ul>
  </div></div>`;

const cut = (ctx, name, alt, [x, y, w], sizes) => `<span class="cut" style="--ix:${x}%;--iy:${y}%;--iw:${w}%">${pic(ctx, name, alt, { sizes })}</span>`;

export function render(ctx) {
  const { t, lang } = ctx;
  const h = t.home;
  const to = id => ctx.href(lang, ctx.slugOf(id));
  const half = '(min-width: 801px) 50vw, 100vw';

  const body = `
<section class="hero">
  ${bar(ctx, t.meta.role)}
  <h1 class="d" aria-label="${esc(t.meta.name)}">${t.meta.name.split(' ').map(x => `<span aria-hidden="true"><i>${esc(x)}</i></span>`).join('')}</h1>
  <div class="fig">${pic(ctx, 'egor', t.meta.name, { sizes: '(min-width: 801px) 45vw, 104vw', eager: true })}</div>
  <p class="a">${esc(h.lead)}</p>
  <p class="b">${esc(h.based)}</p>
</section>

<section class="about wrap" id="about">
  ${big(h.aboutTitle)}
  <div class="g"><div class="say">${h.about.map(p => `<p>${esc(p)}</p>`).join('')}<a class="lk" style="font-size:17px;letter-spacing:0" href="${to('about')}">${esc(h.aboutLink)}</a></div></div>
  <dl class="g fx">${h.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>
</section>

<section class="do wrap">
  ${big(h.doTitle)}
  <div class="g">${h.nums.map(n => `<div><b class="thin">${esc(n.n)}</b><h3>${esc(n.b)}</h3><p>${esc(n.t)}</p></div>`).join('')}</div>
</section>

<section class="xp wrap k">
  ${big(h.xpTitle)}
  <ol>${h.xp.map((x, i) => `<li${i === 4 ? ' class="gap"' : ''}><span>${esc(x[0])}</span><b>${esc(x[1])}</b><span>${esc(x[2])}${x[3] ? `<small>${esc(x[3])}</small>` : ''}</span></li>`).join('')}</ol>
</section>

<div class="st" id="work">
  <section class="top">${big('Studio')}<div><p>${esc(h.studio.text)}</p><a class="lk" href="${to('studio')}">${esc(h.studio.caseLink)}</a><a class="lk" href="https://dzyubane.github.io/Studio/">${esc(h.studio.open)}</a></div></section>
  <div class="bn">
    <a class="t c8 big blue" href="${to('studio')}">${cut(ctx, 'en-page', h.studio.alts[0], [7, 11, 108], '(min-width: 801px) 72vw, 108vw')}</a>
    <div class="c4 big duo">
      <a class="t half night" href="${to('studio')}#charts">${cut(ctx, 'en-chart', h.studio.alts[1], [-37, -9, 190], '(min-width: 801px) 63vw, 190vw')}</a>
      <a class="t half sky" href="${to('studio')}#editors">${cut(ctx, 'en-hub', h.studio.alts[2], [9, 14, 175], '(min-width: 801px) 58vw, 175vw')}</a>
    </div>
  </div>
</div>

<section class="hi" id="mvp">
  <h2 class="d">Holiday Issue</h2>
  ${cast(ctx, h)}
</section>
<section class="hi2 v">
  <div class="g"><div class="say"><p>${esc(h.mvp.text)}</p><a class="lk" style="font-size:17px;letter-spacing:0" href="${to('mvp')}">${esc(h.mvp.read)}</a></div></div>
  <div class="bn"><a class="t c6" href="${to('mvp')}">${pic(ctx, 'hold', h.mvp.alts[0], { sizes: half })}</a><a class="t c6" href="${to('mvp')}">${pic(ctx, 'open', h.mvp.alts[1], { sizes: half })}</a></div>
</section>

<section class="ap" id="ai">
  <div class="top">${big(h.aiTitle)}<div><p>${esc(h.aiIntro)}</p><a class="lk" href="${to('ai')}">${esc(h.aiLink)}</a></div></div>
  <div class="bn">${h.ai.map(a => `<a class="t c4 g-${a.id}" href="${to('ai')}#${a.id}"><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>${pic(ctx, a.shot, t.ai.projects.find(p => p.id === a.id).shots.find(s => s.name === a.shot).alt, { sizes: '(min-width: 801px) 18vw, 54vw' })}</a>`).join('')}</div>
</section>

<section class="mr" id="more">
  <div class="top">${big(h.moreTitle)}<p>${esc(h.moreText)}</p></div>
  <ul>${h.more.map(([id, s]) => `<li><a href="${to(id)}"><b>${esc(t.work.cases[id].h1)}</b><span>${esc(s)}</span></a></li>`).join('')}</ul>
</section>`;

  return layout(ctx, { title: h.title, description: h.description, body, ownBar: true });
}
