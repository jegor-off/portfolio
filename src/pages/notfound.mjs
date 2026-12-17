import { layout, esc, arrow } from '../layout.mjs';

// 404. GitHub Pages serves the root 404.html for any missing address, so the English page
// sends a missing /ru/… address on to the Russian one, and every link is absolute.
export function render(ctx) {
  const { t, lang } = ctx;
  const n = t.notFound;
  const toRu = lang === 'en'
    ? `<script>if(location.pathname.indexOf(${JSON.stringify(ctx.base + 'ru/')})===0)location.replace(${JSON.stringify(ctx.base + 'ru/404.html')});</script>`
    : '';
  const body = `${toRu}
<header class="ch wrap nf">
  <h1>${esc(n.h1)}</h1>
  <p class="lead">${esc(n.lead)}</p>
  <p class="nf-a"><a href="${ctx.href(lang, '')}">${esc(n.home)}${arrow}</a></p>
</header>`;
  return layout(ctx, { title: n.title, description: n.description, body });
}
