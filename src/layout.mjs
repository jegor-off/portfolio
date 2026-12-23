import { CONTACTS } from './config.mjs';

export const esc = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const arrow = `<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

// A screenshot: one <picture> per theme, the inactive one is hidden by CSS (and, being lazy, never fetched).
// An app that has a single theme gets one picture that shows in both.
export function shot(ctx, name, alt, { sizes = '(min-width: 1024px) 66vw, 100vw', cls = '', eager = false } = {}) {
  const m = ctx.shots[name];
  const [s1, s2] = m.ws || [1200, 2400];
  const w1 = Math.min(s1, m.w), w2 = Math.min(s2, m.w);
  const h1 = Math.round(m.h * w1 / m.w);
  const base = `${ctx.rel}assets/img/${m.dir || 'studio'}/${name}`;
  const themes = m.themes || ['light', 'dark'];
  const avif = !m.fmt || m.fmt.includes('avif');
  const pic = th => `<picture${themes.length > 1 ? ` class="th-${th}"` : ''}>` +
    (avif ? `<source type="image/avif" srcset="${base}-${th}-${w1}.avif ${w1}w, ${base}-${th}-${w2}.avif ${w2}w" sizes="${sizes}">` : '') +
    `<source type="image/webp" srcset="${base}-${th}-${w1}.webp ${w1}w, ${base}-${th}-${w2}.webp ${w2}w" sizes="${sizes}">` +
    `<img src="${base}-${th}-${w1}.webp" width="${w1}" height="${h1}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" data-full="${base}-${th}-${w2}"></picture>`;
  return `<button class="shot ${cls}" type="button" aria-label="${esc(ctx.t.ui.openShot)}: ${esc(alt)}">${themes.map(pic).join('')}</button>`;
}

const themeIcon = `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 3.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor"/></svg>`;

const dlIcon = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.5v9M6 9l4 4 4-4M4.5 16.5h11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

// The CV in the page's language, downloaded under a readable name.
export const cvLink = (ctx, cls) => `<a class="${cls}" href="${ctx.rel}cv/cv-${ctx.lang}.pdf" download="${ctx.t.ui.cvFile}" type="application/pdf">${dlIcon}<span>${esc(ctx.t.ui.cv)}</span></a>`;

export function layout(ctx, { title, description, body, main = '', head = '', og: ogp = null }) {
  const { lang, t, page, LANGS } = ctx;
  const alt = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${ctx.abs(l, page.slug)}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${ctx.abs('en', page.slug)}">`;
  const isRoot = lang === 'en' && page.slug === '' && !page.noindex;
  const og = `${ctx.SITE}/assets/og/${ogp ? ogp.file : `og-${lang}.png`}`;
  // The 404 page is served at any depth, so it has no canonical address of its own.
  const seo = page.noindex
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${ctx.abs(lang, page.slug)}">\n${alt}\n<meta property="og:url" content="${ctx.abs(lang, page.slug)}">`;
  const homeHref = ctx.href(lang, '');
  const langLinks = LANGS.map(l => `<a href="${ctx.href(l, page.slug)}" hreflang="${l}" lang="${l}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}<span class="vh"> — ${l === 'en' ? 'English' : 'Русский'}</span></a>`).join('');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${seo}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(t.meta.name)}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogp ? ogp.alt : t.meta.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_US'}">
<meta name="theme-color" content="#F2EFE8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#141312" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${ctx.rel}assets/favicon.svg" type="image/svg+xml">
<script>
(function(){var d=document.documentElement,s=null;try{s=localStorage.getItem('theme')}catch(e){}
d.dataset.theme=s||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');${isRoot ? `
var l=null;try{l=localStorage.getItem('lang')}catch(e){}
if(l==='ru'||(!l&&/^ru\\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||'')))location.replace('ru/'+location.search+location.hash);` : ''}})();
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Inter:wght@400;500;600${page.id === 'home' || page.id === 'studio' ? '&family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@500' : ''}&display=swap">
<link rel="stylesheet" href="${ctx.rel}assets/css/site.css">
<script src="${ctx.rel}assets/js/site.js" defer></script>${head}
</head>
<body class="${page.id}">
<a class="skip" href="#main">${esc(t.meta.skip)}</a>
<header class="hd wrap">
  <a class="nm" href="${homeHref}"${page.slug === '' ? ' aria-current="page"' : ''}>${esc(t.meta.name)}</a>
  <nav class="nav" aria-label="${esc(t.ui.nav.label)}">
    <a href="${ctx.href(lang, ctx.slugOf('studio'))}"${page.id === 'studio' ? ' aria-current="page"' : ''}>${esc(t.ui.nav.studio)}</a>
    <a href="${ctx.has('ai') ? ctx.href(lang, ctx.slugOf('ai')) : homeHref + '#ai'}"${page.id === 'ai' ? ' aria-current="page"' : ''}>${esc(t.ui.nav.ai)}</a>
    <a href="${homeHref}#work"${page.tpl === 'case' || page.id === 'mvp' ? ' aria-current="true"' : ''}>${esc(t.ui.nav.work)}</a>
    <a href="${ctx.has('about') ? ctx.href(lang, ctx.slugOf('about')) : homeHref + '#about'}"${page.id === 'about' ? ' aria-current="page"' : ''}>${esc(t.ui.nav.about)}</a>
  </nav>
  <div class="ctl">
    ${cvLink(ctx, 'cv-h')}
    <nav class="seg" aria-label="${esc(t.ui.lang)}" data-active="${lang}">${langLinks}</nav>
    <button class="tg" type="button" aria-pressed="false" data-theme-toggle><span class="vh">${esc(t.ui.theme)}</span>${themeIcon}</button>
  </div>
</header>
<main id="main" tabindex="-1"${main ? ` class="${main}"` : ''}>
${body}
</main>
${footer(ctx)}
<dialog class="lb" aria-label="${esc(t.ui.openShot)}"><img alt=""><button class="lb-x" type="button">${esc(t.ui.close)}</button></dialog>
</body>
</html>
`;
}

function footer(ctx) {
  const { t } = ctx;
  return `<footer class="ft wrap" id="contact">
  <h2 class="ft-h">${esc(t.footer.contact)}</h2>
  <p class="ft-l">${esc(t.footer.line)}</p>
  <a class="ft-mail" href="mailto:${CONTACTS.email}">${CONTACTS.email}</a>
  ${cvLink(ctx, 'cv-f')}
  <ul class="ft-links">
    <li><a href="https://t.me/${CONTACTS.telegram}">${esc(t.footer.telegram)} <span>@${CONTACTS.telegram}</span></a></li>
    <li><a href="https://www.linkedin.com/in/${CONTACTS.linkedin}">${esc(t.footer.linkedin)} <span>in/${CONTACTS.linkedin}</span></a></li>
  </ul>
  <p class="ft-n"><span>© ${new Date().getFullYear()} ${esc(t.meta.name)}</span><span>${esc(t.footer.note)}</span></p>
</footer>`;
}
