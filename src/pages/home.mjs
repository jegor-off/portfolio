import { layout, shot, esc, arrow } from '../layout.mjs';
import { STUDIO_REPO } from '../config.mjs';

// A screenshot inside a link: the same <picture>s, without the lightbox button.
const still = (ctx, name, alt, sizes) =>
  shot(ctx, name, alt, { sizes }).replace(/^<button[^>]*>/, '<span class="shot">').replace(/<\/button>$/, '</span>');

// Studio's own mark (from its favicon): blocks of an org chart on an indigo tile.
export const studioMark = `<svg class="st-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#3730a3"/><g stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"><path d="M13.5 8.5H17M9.5 11.5v2M22.5 18.5v2M15 23.5h3.5"/></g><rect x="17" y="6" width="9" height="5" rx="1.6" fill="#fff"/><rect x="6" y="6" width="7.5" height="5" rx="1.6" fill="#fff" opacity=".92"/><rect x="6" y="13.5" width="20" height="5" rx="1.6" fill="#fff" opacity=".85"/><rect x="18.5" y="21" width="7.5" height="5" rx="1.6" fill="#fff" opacity=".92"/><rect x="6" y="21" width="9" height="5" rx="1.6" fill="#fff" opacity=".78"/></svg>`;

export const ext = `<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7.5 6H14v6.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

export function render(ctx) {
  const { t, lang } = ctx;
  const h = t.home;
  const st = h.studio;
  const studioHref = ctx.href(lang, ctx.slugOf('studio'));
  const aiHref = ctx.href(lang, ctx.slugOf('ai'));

  const nums = h.nums.map(n => `<div><dt>${esc(n.n)}</dt><dd>${esc(n.t)}</dd></div>`).join('');
  const cases = h.cases.map(c => {
    const linked = ctx.has(c.id);
    const title = linked ? `<a href="${ctx.href(lang, ctx.slugOf(c.id))}">${esc(c.title)}${arrow}</a>` : esc(c.title);
    return `<li class="case${linked ? ' is-l' : ''}"><h3>${title}</h3><p>${esc(c.text)}</p><span class="case-f">${esc(c.fact)}</span></li>`;
  }).join('');

  const apps = h.ai.map(a => {
    const p = t.ai.projects.find(x => x.id === a.id);
    const alt = p.shots.find(s => s.name === a.shot).alt;
    return `<li><a href="${aiHref}#${a.id}">
      <span class="aib-ph">${still(ctx, a.shot, alt, '(min-width: 900px) 300px, 64vw')}</span>
      <span class="aib-t"><b>${esc(a.title)}${arrow}</b><span>${esc(a.text)}</span></span>
    </a></li>`;
  }).join('');

  const body = `
<section class="hero wrap" data-pj="base">
  <h1><span>${esc(h.h1a)}</span> <span class="mute">${esc(h.h1b)}</span></h1>
  <p class="lead">${esc(h.lead)}</p>
</section>

<section class="stb" id="studio" data-pj="studio" aria-labelledby="stb-h">
  <div class="wrap stb-in">
    <div class="stb-t">
      <p class="st-kick">${studioMark}<span>${esc(st.kick)}</span></p>
      <h2 id="stb-h">${esc(st.name)}</h2>
      <p class="stb-tag">${esc(st.tagline)}</p>
      <p class="stb-p">${esc(st.text)}</p>
      <p class="stb-m">${esc(st.meta)}</p>
      <div class="st-act">
        <a class="st-btn pri" href="${studioHref}">${esc(st.caseLink)}${arrow}</a>
        <a class="st-btn sec" href="${STUDIO_REPO}" rel="noopener">${esc(st.code)}${ext}</a>
      </div>
    </div>
    <a class="stb-i dots" href="${studioHref}" tabindex="-1" aria-hidden="true">
      <span class="win w1">${still(ctx, 'hub-page', '', '(min-width: 1024px) 50vw, 92vw')}</span>
      <span class="win w2">${still(ctx, 'charts-editor', '', '(min-width: 1024px) 34vw, 70vw')}</span>
    </a>
  </div>
</section>

<section class="aib" id="ai" data-pj="night" aria-labelledby="ai-h">
  <div class="wrap">
    <div class="sh"><h2 id="ai-h">${esc(h.aiTitle)}</h2><p>${esc(h.aiIntro)}</p></div>
    <ul class="aib-l">${apps}</ul>
    <div class="aib-f">
      <a class="more" href="${aiHref}">${esc(h.aiLink)}${arrow}</a>
      <p>${esc(h.ruNote)}</p>
    </div>
  </div>
</section>

<section class="work wrap" id="work" data-pj="base" aria-labelledby="work-h">
  <div class="sh"><h2 id="work-h">${esc(h.workTitle)}</h2><p>${esc(h.workIntro)}</p></div>
  <div class="nums" aria-label="${esc(h.numsCaption)}">
    <p class="nums-c">${esc(h.numsCaption)}</p>
    <dl>${nums}</dl>
  </div>
  <ul class="cases">${cases}</ul>
</section>

<section class="about wrap" id="about" data-pj="base" aria-labelledby="about-h">
  <h2 id="about-h">${esc(h.aboutTitle)}</h2>
  <div class="about-t">
    <p>${esc(h.about)}</p>
    ${ctx.has('about') ? `<a class="more" href="${ctx.href(lang, ctx.slugOf('about'))}">${esc(h.aboutLink)}${arrow}</a>` : ''}
  </div>
</section>`;

  return layout(ctx, { title: h.title, description: h.description, body });
}
