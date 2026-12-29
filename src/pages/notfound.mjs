import { layout, big, esc } from '../layout.mjs';

// 404. GitHub Pages serves the root 404.html for any missing address,
// so every link is absolute.
export function render(ctx) {
  const { t, lang } = ctx;
  const n = t.notFound;
  const body = `
<header class="ph" style="padding-bottom:clamp(90px,10vw,190px)">
  ${big('404', 'h1')}
  <div class="g"><div class="say"><p>${esc(n.lead)}</p><a class="lk" style="font-size:17px;letter-spacing:0" href="${ctx.href(lang, '')}">${esc(n.home)}</a></div></div>
</header>`;
  return layout(ctx, { title: n.title, description: n.description, body });
}
