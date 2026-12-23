import { layout, esc, arrow } from '../layout.mjs';
import { CASES } from '../config.mjs';

// The MVP holiday issue: an awards presentation rebuilt as a magazine of twelve live spreads.
// Texts: i18n "mvp". Look: assets/css/mvp.css. Everything reads without JavaScript; assets/js/mvp.js adds the play.
const ORDER = ['cover', 'contents', 'story', 'numbers', 'frost', 'system', 'talk', 'portraits', 'finalist', 'expedition', 'gifts', 'finale'];
// contents row -> spread, chapter colour, picture shown while the row is pointed at
const CHAPTERS = [
  ['story', '#C4122F', 'story'], ['numbers', '#6E2E66', 'machine'], ['frost', '#3E5A72', null], ['talk', '#1E5A43', 'window'],
  ['portraits', '#8E1B30', 'lionel'], ['expedition', '#2A3F70', 'odette'], ['gifts', '#8C6A24', 'gift-reflexes'],
];
const BARS = 'M0 0h2v80h-2zM4 0h1v80h-1zM8 0h4v80h-4zM14 0h2v80h-2zM19 0h1v80h-1zM22 0h5v80h-5zM30 0h2v80h-2zM34 0h1v80h-1zM38 0h3v80h-3zM43 0h1v80h-1zM47 0h4v80h-4zM53 0h2v80h-2zM58 0h1v80h-1zM61 0h3v80h-3zM67 0h2v80h-2zM71 0h5v80h-5zM79 0h1v80h-1zM82 0h2v80h-2zM87 0h4v80h-4zM93 0h1v80h-1zM96 0h3v80h-3zM102 0h2v80h-2zM106 0h1v80h-1zM110 0h5v80h-5zM117 0h2v80h-2zM122 0h1v80h-1zM125 0h3v80h-3zM131 0h2v80h-2zM135 0h4v80h-4zM142 0h1v80h-1zM145 0h2v80h-2zM150 0h5v80h-5zM157 0h1v80h-1zM161 0h3v80h-3zM166 0h2v80h-2zM171 0h1v80h-1zM174 0h4v80h-4zM180 0h1v80h-1zM183 0h2v80h-2z';

export function render(ctx) {
  const { t, lang, page } = ctx;
  const m = t.mvp, w = t.work;
  const i = CASES.indexOf(page.id);
  const nextId = CASES[i + 1] || 'studio';
  const nextTitle = nextId === 'studio' ? t.home.studio.name : w.cases[nextId].h1;
  const homeHref = ctx.href(lang, '');

  const pic = (name, alt, sizes, eager = false) => {
    const s = ctx.shots[name], base = `${ctx.rel}assets/img/mvp/${name}`;
    const set = f => s.ws.map(x => `${base}-${x}.${f} ${x}w`).join(', ');
    return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img src="${base}-${s.ws.at(-1)}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${s.w}" height="${s.h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
  };
  const half = '(min-width: 900px) 43vw, 100vw';
  const lines = a => a.map(x => `<span>${esc(x)}</span>`).join(' ');
  const barcode = text => `<div class="bc"><svg viewBox="0 0 185 80" aria-hidden="true"><path d="${BARS}"/></svg><p class="m-mono">${esc(text)}</p></div>`;
  const head = rh => `<p class="run m-mono"><span>${esc(m.run)}</span>${rh ? `<span>${esc(rh)}</span>` : ''}</p>`;
  const spread = (id, cls, inner) => {
    const n = ORDER.indexOf(id) + 1;
    return `
<section class="sp sp-${id} ${cls}" id="${id}" data-n="${n}" data-name="${esc(m[id].name)}" aria-labelledby="${id}-h">
${inner}
</section>`;
  };
  const pn = id => `<p class="pn" aria-hidden="true">${ORDER.indexOf(id) + 1}</p>`;
  const qa = (d, one) => d.qa.map(([q, a], k) => one
    ? `<details name="${one}"${k ? '' : ' open'}><summary><b>${esc(d.q)}</b> <span>${esc(q)}</span></summary><p><b>${esc(d.a)}</b> ${esc(a)}</p></details>`
    : `<p><b>${esc(d.q)}</b> ${esc(q)}</p><p class="an"><b>${esc(d.a)}</b> ${esc(a)}</p>`).join('');

  const c = m.cover;
  const cover = spread('cover', 'dark', `
  <div class="cv-bg" aria-hidden="true"></div><div class="cv-gl" aria-hidden="true"></div>
  <h2 class="cv-m" id="cover-h">MVP</h2>
  <div class="cv-v">${pic('vesper', c.alt, '(min-width: 900px) 39vw, 110vw', true)}</div>
  <p class="cv-top m-mono">${lines(c.top)}</p>
  <div class="m-cv-h"><p class="cv-t">${lines(c.head)}</p><p class="m-mono">${esc(c.sub)}</p><button class="bt js-only rd-c" type="button" data-read>${esc(m.bar.read)}</button></div>
  ${c.lines.map(l => `<a class="cl cl-${l.to}" href="#${l.to}"><span>${esc(l.b)}</span><i>${esc(l.t)}</i></a>`).join('\n  ')}
  ${barcode('2026 12 · 02')}`);

  const k = m.contents;
  const contents = spread('contents', 'light', `
  ${head(k.rh)}
  <div class="ct-l">
    <h2 id="contents-h">${esc(k.h)}</h2>
    <p class="m-mono red">${esc(k.kick)}</p>
    <p class="ct-p">${esc(k.text)}</p>
    <div class="ct-w" aria-hidden="true">
      <div class="mini"><b>MVP</b>${pic('vesper', '', '230px')}</div>
      ${CHAPTERS.map(([, , img], n) => img ? `<div class="ct-i" data-i="${n}">${pic(img, '', '(min-width: 900px) 31vw, 1px')}</div>` : `<div class="ct-i frost" data-i="${n}"></div>`).join('')}
    </div>
    <p class="m-mono red ct-on" data-d="${esc(k.onCover)}">${esc(k.onCover)}</p>
    <p class="ct-c" data-d="${esc(k.coverLine)}"><i>${esc(k.coverLine)}</i></p>
  </div>
  <div class="ct-r">
    <ol>${k.items.map(([col, a, b], n) => `<li style="--c:${CHAPTERS[n][1]}"><a href="#${CHAPTERS[n][0]}" data-i="${n}"><span class="ct-n"><b>${String(n + 1).padStart(2, '0')}</b><span class="m-mono">${esc(col)}</span></span><span class="ct-t"><span>${esc(a)}</span><i>${esc(b)}</i></span><span class="m-mono ct-pg">${esc(k.p)} ${String(ORDER.indexOf(CHAPTERS[n][0]) + 1).padStart(2, '0')}</span></a></li>`).join('')}</ol>
    <div class="ct-co"><p class="m-mono red">${esc(k.coloH)}</p><p>${k.colo.map(([a, b]) => `<span><i>${esc(a)}</i> ${esc(b)}</span>`).join('')}</p></div>
  </div>
  ${pn('contents')}`);

  const s = m.story;
  const story = spread('story', 'dark split', `
  <div class="tx">
    ${head()}
    <p class="m-mono m-kk"><span>${esc(s.kick[0])}</span> · ${esc(s.kick[1])}</p>
    <h2 class="hh" id="story-h"><b>${esc(s.h[0])}</b> <i>${esc(s.h[1])}</i></h2>
    <p class="ld">${esc(s.lead)}</p>
    <div class="qa">${qa(s, 'vesper')}</div>
    <p class="m-mono ftn">${esc(s.foot)}</p>
  </div>
  <div class="m-ph">${pic('story', s.alt, half)}</div>`);

  const n = m.numbers;
  const numbers = spread('numbers', 'light split', `
  <div class="tx">
    ${head(n.rh)}
    <h2 class="m-vh" id="numbers-h">${esc(n.name)}</h2>
    <dl class="fg">${n.nums.map(([a, b]) => `<div><dt class="m-mono">${esc(b)}</dt><dd data-roll>${esc(a)}</dd></div>`).join('')}</dl>
    <button class="bt js-only" type="button" data-run>${esc(n.btn)}</button>
    <p class="nm-h"><i>${lines(n.h)}</i></p>
    <p class="nm-r">${esc(n.red)}</p>
    <p class="m-mono ftn">${esc(n.foot)}</p>
  </div>
  <div class="m-ph">${pic('machine', n.alt, half)}</div>`);

  const f = m.frost;
  const flap = [...'2026'].map(d => `<span class="fl"><span>${d}</span></span>`).join('');
  const frost = spread('frost', 'dark', `
  <div class="fr-bg" aria-hidden="true"></div>
  <p class="m-mono">${esc(f.kick)}</p>
  <p class="fr-no"><i>${esc(f.no)}</i></p>
  <h2 class="fr-h" id="frost-h" aria-label="${esc(f.name)}"><span aria-hidden="true">${lines(f.h)}</span></h2>
  <div class="fr-f"><p class="flaps m-mono" role="img" aria-label="2026" data-flaps>${flap}</p>
  <button class="bt js-only" type="button" data-year data-a="${esc(f.btn25)}" data-b="${esc(f.btn26)}">${esc(f.btn25)}</button></div>
  <p class="fr-s"><i><span class="was">${esc(f.was)}</span> <span class="m-now">${esc(f.now)}</span></i></p>
  <p class="m-mono fr-v" aria-hidden="true">${esc(f.side)}</p>`);

  const y = m.system;
  const system = spread('system', 'light', `
  ${head(y.rh)}
  <div class="sy-t"><h2 class="hh" id="system-h"><b class="was">${esc(y.h[0])}</b> <i class="m-now">${esc(y.h[1])}</i></h2>
  <div class="m-sw m-mono js-only" role="group" aria-label="${esc(y.swLabel)}"><button type="button" data-y="25" aria-pressed="false">${esc(y.sw[0])}</button><button type="button" data-y="26" aria-pressed="true">${esc(y.sw[1])}</button></div></div>
  <ol class="sy-l">${y.teams.map(([a, b], j) => `<li><span class="m-mono">0${j + 1}</span><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
  <p class="sy-b m-now">${esc(y.big)}</p>
  <p class="sy-q m-now"><i>${esc(y.quote)}</i></p>
  ${pn('system')}`);

  const a = m.talk;
  const talk = spread('talk', 'light split', `
  <div class="tx">
    <div class="tk-top">${head()}<button class="air m-mono" type="button" aria-pressed="true" aria-label="${esc(a.airLabel)}" data-air data-on="${esc(a.on)}" data-off="${esc(a.off)}">${esc(a.on)}</button></div>
    <p class="m-mono m-kk">${esc(a.kick)}</p>
    <h2 class="hh" id="talk-h"><b>${esc(a.h[0])}</b> <i>${esc(a.h[1])}</i></h2>
    <p class="ld">${esc(a.lead)}</p>
    <div class="qa">${qa(a)}</div>
    <p class="x2"><b>×2</b><i>${esc(a.x2)}</i></p>
    <p class="m-mono ftn">${esc(a.foot)}</p>
  </div>
  <div class="m-ph">${pic('window', a.alt, half)}</div>`);

  const p = m.portraits;
  const portraits = spread('portraits', 'dark', `
  ${head(p.rh)}
  <h2 class="hh one" id="portraits-h"><b>${p.h[0].split(/(?<=\.) /).map(x => `<span class="nb">${esc(x)}</span>`).join(' ')}</b> <i>${esc(p.h[1])}</i></h2>
  <p class="m-mono po-k">${esc(p.kick)}</p>
  <ul class="po" tabindex="0" aria-label="${esc(p.name)}">${p.p.map(x => `<li>${pic(x.id, x.alt, '(min-width: 900px) 19vw, 74vw')}<button class="note m-mono" type="button" aria-pressed="false"><b>${esc(x.n)}</b><span class="role">${esc(x.r)}</span><span>${esc(x.t)}</span></button></li>`).join('')}</ul>
  <p class="po-h js-only"><i>${esc(p.hint)}</i></p>
  ${pn('portraits')}`);

  const z = m.finalist;
  const finalist = spread('finalist', 'dark split', `
  <div class="tx">
    <p class="run m-mono">${lines(z.top)}</p>
    <p class="fi-m" aria-hidden="true">MVP</p>
    <h2 class="fi-h" id="finalist-h">${esc(z.h)}</h2>
    <p class="fi-t"><i>${esc(z.text)}</i></p>
    <button class="bt js-only" type="button" data-spin>${esc(z.btn)}</button>
  </div>
  <div class="m-ph">${pic('mirror', z.alt, half)}<p class="m-tag m-mono">${esc(z.tag)}</p></div>
  <canvas class="lights" aria-hidden="true"></canvas>`);

  const e = m.expedition;
  const expedition = spread('expedition', 'light', `
  ${head(e.rh)}
  <p class="m-mono red ex-k">${esc(e.kick)}</p>
  <h2 class="hh one" id="expedition-h"><b>${esc(e.h[0])}</b> <i>${esc(e.h[1])}</i></h2>
  <div class="gauge m-mono" aria-hidden="true"><span class="g-l"><i></i></span><span>${esc(e.depth)} ▾ <b data-depth>2026</b> ${esc(e.m)}</span></div>
  <ol class="ex">${e.p.map((x, j) => `<li data-m="${[0, 1013, 2026][j]}"><p class="m-mono ex-r"><b>0${j + 1}</b><span>${esc(x.r)}</span></p>${pic(x.id, x.alt, '(min-width: 900px) 30vw, 100vw')}<h3>${esc(x.n)}</h3><p><i>${esc(x.t)}</i></p></li>`).join('')}</ol>
  ${pn('expedition')}`);

  const g = m.gifts;
  const gifts = spread('gifts', 'light', `
  ${head(g.rh)}
  <h2 class="hh one" id="gifts-h"><b>${esc(g.h[0])}</b> <i>${esc(g.h[1])}</i> <b>${esc(g.h[2])}</b></h2>
  <ol class="gf">${g.g.map((x, j) => `<li class="gw${j + 1}"><div class="gp">${pic(`gift-${x.id}`, x.alt, '(min-width: 900px) 13vw, 42vw')}<button class="wrp js-only" type="button" aria-label="${esc(g.open)}: ${esc(x.n)}"><i></i><i></i><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M30 20C18 2 4 4 4 14s14 12 26 6zM30 20C42 2 56 4 56 14s-14 12-26 6zM29 21 18 38l8-2 4-13zM31 21l11 17-8-2-4-13z"/><circle cx="30" cy="20" r="4.5"/></svg></button></div>
    <div class="gt"><p class="m-mono gn">Nº 0${j + 1}</p><h3>${esc(x.n)}</h3><p class="gd"><i>${esc(x.t)}</i></p><p class="m-mono gc">${esc(g.price)} <span>${esc(x.p)}</span></p></div></li>`).join('')}</ol>
  <div class="gf-e"><p><i>${esc(g.end[0])} <span class="red">${esc(g.end[1])}</span></i></p><button class="bt js-only" type="button" data-all data-a="${esc(g.all)}" data-b="${esc(g.again)}">${esc(g.all)}</button></div>
  ${pn('gifts')}`);

  const u = m.finale;
  const finale = spread('finale', 'dark', `
  <div class="fn">
    <p class="m-mono">${esc(u.top)}</p>
    <h2 id="finale-h">${esc(u.h)}</h2>
    <p class="fn-s"><i>${esc(u.sub)}</i></p>
    <p class="m-mono">${lines(u.lines)}</p>
    <a class="bt" href="#cover">${esc(u.back)}</a>
  </div>
  ${barcode(m.seeyou)}`);

  const chev = d => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.75"/></svg>`;
  const body = `
<article>
<header class="ch wrap">
  <p class="kick ch-k">${esc(w.of.replace('{n}', i + 2).replace('{total}', CASES.length + 1))}</p>
  <h1>${esc(m.h1)}</h1>
  <p class="lead">${esc(m.lead)}</p>
  <dl class="facts">${m.facts.map(x => `<div><dt>${esc(x.k)}</dt><dd>${esc(x.v)}</dd></div>`).join('')}</dl>
</header>

<div class="mz" data-year="26">
<div class="bk">${cover}${contents}${story}${numbers}${frost}${system}${talk}${portraits}${finalist}${expedition}${gifts}${finale}
</div>
<nav class="bar m-mono js-only" aria-label="${esc(m.bar.label)}">
  <button type="button" data-go="-1" aria-label="${esc(m.bar.prev)}">${chev('M12.5 4 6.5 10l6 6')}</button>
  <a href="#contents" title="${esc(m.bar.toc)}"><b>1</b>/${ORDER.length} <span>${esc(c.name)}</span></a>
  <button type="button" data-go="1" aria-label="${esc(m.bar.next)}">${chev('M7.5 4l6 6-6 6')}</button>
  <button class="rd-b" type="button" data-read data-a="${esc(m.bar.flip)}" data-b="${esc(m.bar.close)}">${esc(m.bar.flip)}</button>
</nav>
</div>

<section class="sec wrap" aria-labelledby="made">
  <div class="sh"><h2 id="made">${esc(m.made.h)}</h2><p>${esc(m.made.intro)}</p></div>
  <ol class="did">${m.made.items.map(d => `<li><b>${esc(d.b)}</b><span>${esc(d.t)}</span></li>`).join('')}</ol>
</section>

<nav class="nextc wrap" aria-label="${esc(w.nextTo)}">
  <a href="${ctx.href(lang, ctx.slugOf(nextId))}"><span><small>${esc(w.nextTo)}</small>${esc(nextTitle)}</span>${arrow}</a>
  <a class="more" href="${homeHref}#work">${esc(w.back)}</a>
</nav>
</article>`;

  const headExtra = `
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&family=PT+Mono&display=swap">
<link rel="stylesheet" href="${ctx.rel}assets/css/mvp.css">
<script>document.documentElement.classList.add('js')</script>
<script src="${ctx.rel}assets/js/mvp.js" defer></script>`;
  return layout(ctx, { title: m.title, description: m.description, body, head: headExtra, og: { file: `mvp-${lang}.jpg`, alt: m.ogAlt } });
}
