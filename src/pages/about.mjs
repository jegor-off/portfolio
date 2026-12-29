import { layout, pic, big, bar, cvLink, cvRuLink, esc } from '../layout.mjs';

// About: the portrait, the path as a dated list, languages, education, the CV.
export function render(ctx) {
  const { t } = ctx;
  const a = t.about;
  const body = `
<header class="abh">
  ${bar(ctx)}
  ${big(a.h1, 'h1')}
  ${pic(ctx, 'egor', t.meta.name, { sizes: '(min-width: 801px) 45vw, 100vw', eager: true })}
  <p class="say">${esc(a.lead)}</p>
</header>

<section class="sec wrap" aria-labelledby="path">
  <div class="sh"><h2 id="path">${esc(a.pathTitle)}</h2></div>
  <ol class="rows">${a.timeline.map(i => `<li><span class="dt">${esc(i.d)}</span><span>${esc(i.t)}</span></li>`).join('')}</ol>
</section>

<section class="sec wrap" style="padding-bottom:clamp(90px,10vw,190px)" aria-label="${esc(a.langTitle)}">
  <dl class="g fx" style="margin-top:0">
    <div><dt>${esc(a.langTitle)}</dt>${a.langs.map(l => `<dd>${esc(l.k)}: ${esc(l.v)}</dd>`).join('')}</div>
    <div><dt>${esc(a.eduTitle)}</dt><dd>${esc(a.edu)}</dd></div>
    <div><dt>${esc(t.ui.nav.cv)}</dt><dd>${esc(a.cvText)}</dd><dd>${cvLink(ctx, t.ui.cv, 'lk')}${cvRuLink(ctx, t.ui.cvRu)}</dd></div>
  </dl>
</section>`;
  return layout(ctx, { title: a.title, description: a.description, body, ownBar: true });
}
