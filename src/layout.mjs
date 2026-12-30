import { CONTACTS } from './config.mjs';

export const esc = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const arrow = `<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

// A screenshot that opens in the lightbox.
export function shot(ctx, name, alt, { sizes = '(min-width: 1024px) 66vw, 100vw', cls = '', eager = false } = {}) {
  const m = ctx.shots[name];
  const [s1, s2] = m.ws || [1200, 2400];
  const w1 = Math.min(s1, m.w), w2 = Math.min(s2, m.w);
  const h1 = Math.round(m.h * w1 / m.w);
  const base = `${ctx.rel}assets/img/${m.dir || 'studio'}/${name}`;
  const themes = (m.themes || ['light']).slice(0, 1); // the site has one look: the app's own first theme
  const avif = !m.fmt || m.fmt.includes('avif');
  const pic = th => `<picture>` +
    (avif ? `<source type="image/avif" srcset="${base}-${th}-${w1}.avif ${w1}w, ${base}-${th}-${w2}.avif ${w2}w" sizes="${sizes}">` : '') +
    `<source type="image/webp" srcset="${base}-${th}-${w1}.webp ${w1}w, ${base}-${th}-${w2}.webp ${w2}w" sizes="${sizes}">` +
    `<img src="${base}-${th}-${w1}.webp" width="${w1}" height="${h1}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" data-full="${base}-${th}-${w2}"></picture>`;
  return `<button class="shot ${cls}" type="button" aria-label="${esc(ctx.t.ui.openShot)}: ${esc(alt)}">${themes.map(pic).join('')}</button>`;
}

// The CV, downloaded under a readable name.
export const cvLink = (ctx, text, cls = 'u') => `<a class="${cls}" href="${ctx.rel}cv/cv-${ctx.lang}.pdf" download="${ctx.t.ui.cvFile}" type="application/pdf">${esc(text)}</a>`;

// The same CV in Russian.
export const cvRuLink = (ctx, text, cls = 'lk') => `<a class="${cls}" href="${ctx.rel}cv/cv-ru.pdf" download="${ctx.t.ui.cvRuFile}" type="application/pdf" hreflang="ru">${esc(text)}</a>`;

// A heading set as large as it fits: --l is its longest line on a desktop (two lines when the title is long), --w its longest word.
export function big(text, tag = 'h2', { attrs = '', max = 12, inner = '' } = {}) {
  const words = String(text).split(' ');
  const word = Math.max(...words.map(x => x.length));
  let line = text.length;
  if (line > max && words.length > 1) line = Math.min(...words.slice(1).map((_, i) =>
    Math.max(words.slice(0, i + 1).join(' ').length, words.slice(i + 1).join(' ').length)));
  return `<${tag} class="d" style="--l:${line};--w:${word}"${attrs}>${inner || esc(text)}</${tag}>`;
}

// A picture that is not opened in the lightbox.
export function pic(ctx, name, alt, { sizes = '100vw', eager = false } = {}) {
  return shot(ctx, name, alt, { sizes, eager }).replace(/^<button[^>]*>/, '').replace(/<\/button>$/, '');
}

export function bar(ctx, left = '') {
  const { lang, t, page } = ctx;
  const home = page.slug === '' && !page.noindex ? '' : ctx.href(lang, '');
  const cur = id => page.id === id ? ' aria-current="page"' : '';
  return `<header class="hb">
  ${left ? `<span>${esc(left)}</span>` : `<a class="nm" href="${home}">${esc(t.meta.name)}</a>`}
  <nav aria-label="${esc(t.ui.nav.label)}">
    <a class="u" href="${ctx.href(lang, ctx.slugOf('about'))}"${cur('about')}>${esc(t.ui.nav.about)}</a>
    <a class="u" href="${home}#work">${esc(t.ui.nav.work)}</a>
    ${cvLink(ctx, t.ui.nav.cv, 'u o')}
    <a class="u" href="#contact">${esc(t.ui.nav.contact)}</a>
  </nav>
</header>`;
}

export function layout(ctx, { title, description, body, main = '', head = '', og: ogp = null, ownBar = false, header, footer: foot }) {
  const { lang, t, page } = ctx;
  const og = `${ctx.SITE}/assets/og/${ogp ? ogp.file : `og-${lang}.png`}`;
  // The 404 page is served at any depth, so it has no canonical address of its own.
  const seo = page.noindex
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${ctx.abs(lang, page.slug)}">\n<meta property="og:url" content="${ctx.abs(lang, page.slug)}">`;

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
<meta property="og:locale" content="en_US">
<meta name="theme-color" content="${ownBar ? '#F9CAD6' : '#F4F4F2'}">
<link rel="icon" href="${ctx.rel}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@200;400;500;700&display=swap">
<link rel="stylesheet" href="${ctx.rel}assets/css/site.css">
<script src="${ctx.rel}assets/js/site.js" defer></script>${head}
</head>
<body class="${page.id}">
<a class="skip" href="#main">${esc(t.meta.skip)}</a>
${header ?? (ownBar ? '' : bar(ctx))}
<main id="main" tabindex="-1"${main ? ` class="${main}"` : ''}>
${body}
</main>
${foot ?? footer(ctx)}
<dialog class="lb" aria-label="${esc(t.ui.openShot)}"><img alt=""><button class="lb-x" type="button">${esc(t.ui.close)}</button></dialog>
</body>
</html>
`;
}

function footer(ctx) {
  const { t } = ctx, f = t.footer;
  return `<footer class="ct v" id="contact">
  ${big(f.contact)}
  <a class="em" href="mailto:${CONTACTS.email}"><span class="u">${CONTACTS.email}</span></a>
  <div>
    <div class="g"><a href="https://t.me/${CONTACTS.telegram}"><span class="u">Telegram</span></a><a href="https://www.linkedin.com/in/${CONTACTS.linkedin}"><span class="u">LinkedIn</span></a>${cvLink(ctx, `${t.ui.cv}`, 'cvl').replace(/>([^<]+)<\/a>/, '><span class="u">$1</span></a>')}<span>${esc(f.place)}</span></div>
    <small>${esc(f.note)}</small>
  </div>
</footer>`;
}
