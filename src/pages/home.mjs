import { layout, shot, esc, arrow } from '../layout.mjs';

export function render(ctx) {
  const { t, lang } = ctx;
  const h = t.home;
  const studioHref = ctx.href(lang, ctx.slugOf('studio'));

  const nums = h.nums.map(n => `<div><dt>${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('');

  const cases = h.cases.map(c => {
    const linked = ctx.has(c.id);
    const title = linked ? `<a href="${ctx.href(lang, ctx.slugOf(c.id))}">${esc(c.title)}${arrow}</a>` : esc(c.title);
    return `<li class="case"><h3>${title}</h3><p>${esc(c.text)}</p><span class="case-f">${esc(c.fact)}</span></li>`;
  }).join('');

  const aiHref = ctx.has('ai') ? ctx.href(lang, ctx.slugOf('ai')) : null;
  const ai = h.ai.map(a => `<li><h3>${aiHref ? `<a href="${aiHref}#${a.id}">${esc(a.title)}${arrow}</a>` : esc(a.title)}</h3><p>${esc(a.text)}</p></li>`).join('');

  const body = `
<section class="hero wrap">
  <div class="hero-t">
    <h1><span>${esc(h.h1a)}</span> <span class="mute">${esc(h.h1b)}</span></h1>
    <p class="lead">${esc(h.lead)}</p>
  </div>
  <figure class="hero-s">
    <div class="frame bleed">${shot(ctx, 'hub-page', h.heroCap, { sizes: '(min-width: 1024px) 62vw, 100vw' })}</div>
    <figcaption><span>${esc(h.heroCap)}</span><a class="more" href="${studioHref}">${esc(t.ui.readCase)}${arrow}</a></figcaption>
  </figure>
</section>

<section class="nums wrap" aria-label="${esc(h.numsCaption)}">
  <p class="nums-c">${esc(h.numsCaption)}</p>
  <dl>${nums}</dl>
</section>

<section class="work wrap" id="work" aria-labelledby="work-h">
  <div class="sh"><h2 id="work-h">${esc(h.workTitle)}</h2><p>${esc(h.workIntro)}</p></div>
  <article class="feat">
    <a class="feat-i frame" href="${studioHref}" tabindex="-1" aria-hidden="true">${shot(ctx, 'search-typo', h.studio.title, { sizes: '(min-width: 1024px) 58vw, 100vw' }).replace(/^<button[^>]*>/, '<span class="shot">').replace(/<\/button>$/, '</span>')}</a>
    <div class="feat-t">
      <h3><a href="${studioHref}">${esc(h.studio.title)}</a></h3>
      <p>${esc(h.studio.text)}</p>
      <p class="feat-m">${esc(h.studio.meta)}</p>
      <a class="more" href="${studioHref}">${esc(t.ui.readCase)}${arrow}</a>
    </div>
  </article>
  <ul class="cases">${cases}</ul>
</section>

<section class="ai wrap" id="ai" aria-labelledby="ai-h">
  <div class="sh"><h2 id="ai-h">${esc(h.aiTitle)}</h2><p>${esc(h.aiIntro)}</p></div>
  <ul class="ai-l">${ai}</ul>
  ${aiHref ? `<a class="more ai-more" href="${aiHref}">${esc(h.aiLink)}${arrow}</a>` : ''}
</section>

<section class="about wrap" id="about" aria-labelledby="about-h">
  <h2 id="about-h">${esc(h.aboutTitle)}</h2>
  <div class="about-t">
    <p>${esc(h.about)}</p>
    ${ctx.has('about') ? `<a class="more" href="${ctx.href(lang, ctx.slugOf('about'))}">${esc(h.aboutLink)}${arrow}</a>` : ''}
  </div>
</section>`;

  return layout(ctx, { title: h.title, description: h.description, body });
}
