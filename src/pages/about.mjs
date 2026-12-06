import { layout, esc, cvLink } from '../layout.mjs';

// About: a short intro, the path as years-by-stage bars and a dated list, languages, education, the CV.
const FROM = 2015, TO = 2027; // the scale runs to the end of 2026

export function render(ctx) {
  const { t } = ctx;
  const a = t.about;
  const pct = y => ((y - FROM) / (TO - FROM) * 100).toFixed(3) + '%';
  const last = a.phases.length - 1;

  const bars = a.phases.map((p, i) => `<li>
    <span class="pa-l"><b>${esc(p.b)}</b> <span>${esc(p.d)}</span></span>
    <span class="pa-t" aria-hidden="true"><i${i === last ? ' class="now"' : ''} style="left:${pct(p.s)};width:${pct(FROM + p.e + 1 - p.s)}"></i></span>
  </li>`).join('');
  const ticks = [2015, 2019, 2023, 2026].map(y => `<span style="left:${pct(y)}">${y}</span>`).join('');

  const body = `
<header class="ch wrap ab-h">
  <h1>${esc(a.h1)}</h1>
  <p class="lead">${esc(a.lead)}</p>
</header>

<section class="sec wrap" aria-labelledby="path">
  <div class="sh"><h2 id="path">${esc(a.pathTitle)}</h2><p>${esc(a.pathIntro)}</p></div>
  <figure class="pa">
    <figcaption class="vh">${esc(a.phasesLabel)}</figcaption>
    <ol>${bars}</ol>
    <div class="pa-x" aria-hidden="true"><span class="pa-l"></span><span class="pa-t">${ticks}</span></div>
  </figure>
  <ol class="tl ab-tl">${a.timeline.map(i => `<li><span class="tl-d">${esc(i.d)}</span><p><b>${esc(i.p)}.</b> ${esc(i.t)}</p></li>`).join('')}</ol>
</section>

<section class="sec wrap ab-f" aria-labelledby="langs">
  <div class="ab-c">
    <h2 id="langs">${esc(a.langTitle)}</h2>
    <dl>${a.langs.map(l => `<div><dt>${esc(l.k)}</dt><dd>${esc(l.v)}</dd></div>`).join('')}</dl>
  </div>
  <div class="ab-c">
    <h2>${esc(a.eduTitle)}</h2>
    <p>${esc(a.edu)}</p>
  </div>
  <div class="ab-cv">
    ${cvLink(ctx, 'cv-f')}
    <p>${esc(a.cvText)}</p>
  </div>
</section>`;

  return layout(ctx, { title: a.title, description: a.description, body });
}
