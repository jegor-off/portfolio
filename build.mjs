// Static site build: templates in src/, texts in i18n/*.json, output in dist/.
// No dependencies. Run: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, LANGS, PAGES } from './src/config.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
const dict = Object.fromEntries(LANGS.map(l => [l, JSON.parse(readFileSync(join(root, 'i18n', `${l}.json`), 'utf8'))]));
const readShots = d => JSON.parse(readFileSync(join(root, `assets/img/${d}/manifest.json`), 'utf8'));
const shots = { ...readShots('studio'), ...readShots('apps'), ...readShots('work'), ...readShots('mvp'), ...readShots('home') };

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'assets'), join(out, 'assets'), { recursive: true });
if (existsSync(join(root, 'cv'))) cpSync(join(root, 'cv'), join(out, 'cv'), { recursive: true });

// The Studio app: copied as is, its ?v=dev replaced with a hash of the whole folder.
{
  const from = join(root, 'studio-app'), to = join(out, 'studio/app');
  const files = readdirSync(from, { recursive: true, withFileTypes: true }).filter(f => f.isFile() && f.name !== 'README.md')
    .map(f => join(f.parentPath, f.name)).sort();
  const h = createHash('sha256');
  files.forEach(f => h.update(readFileSync(f)));
  const v = h.digest('hex').slice(0, 8);
  for (const f of files) {
    const dest = join(to, f.slice(from.length));
    mkdirSync(dirname(dest), { recursive: true });
    if (f.endsWith('.html')) writeFileSync(dest, readFileSync(f, 'utf8').replaceAll('?v=dev', `?v=${v}`));
    else cpSync(f, dest);
  }
}

// Styles and scripts carry a hash of their content (site.css?v=1a2b3c4d), so after an update
// a browser never shows a new page with the old styles from its cache.
const hashes = {};
const versioned = html => html.replace(/(assets\/(?:css|js)\/[\w.-]+\.(?:css|js))(?=")/g, (m, f) =>
  `${f}?v=${hashes[f] ??= createHash('sha256').update(readFileSync(join(root, f))).digest('hex').slice(0, 8)}`);

const urlFor = (lang, slug) => (lang === 'en' ? '' : `${lang}/`) + slug;
const sitemap = [];

for (const page of PAGES) {
  const { render } = await import(`./src/pages/${page.tpl || page.id}.mjs`);
  for (const lang of LANGS) {
    const path = urlFor(lang, page.slug);
    const depth = path.split('/').filter(Boolean).length;
    const ctx = {
      lang, t: dict[lang], page, path, shots, SITE, LANGS,
      rel: depth ? '../'.repeat(depth) : './',
      href: (l, slug) => (depth ? '../'.repeat(depth) : './') + urlFor(l, slug),
      abs: (l, slug) => `${SITE}/${urlFor(l, slug)}`,
      has: id => PAGES.some(p => p.id === id),
      slugOf: id => PAGES.find(p => p.id === id)?.slug,
    };
    const dir = join(out, path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), versioned(render(ctx)));
    sitemap.push(ctx.abs(lang, page.slug));
  }
}

// Old Russian addresses: /ru/<slug> sends the visitor to the same English page, the #anchor kept.
for (const { slug } of PAGES) {
  const dir = join(out, 'ru', slug), to = `${SITE}/${slug}`, rel = '../'.repeat(slug.split('/').length) + slug;
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Egor Dziuban</title>
<link rel="canonical" href="${to}">
<script>location.replace('${rel}' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${rel}">
</head>
<body><a href="${rel}">egor.fyi/${slug}</a></body>
</html>
`);
}

// 404: outside the sitemap. GitHub Pages serves it at any depth,
// so its links are absolute (from the site's base path).
{
  const base = new URL(SITE).pathname.replace(/\/?$/, '/');
  const { render } = await import('./src/pages/notfound.mjs');
  const page = { id: 'notfound', slug: '', noindex: true };
  for (const lang of LANGS) {
    const ctx = {
      lang, t: dict[lang], page, path: '', shots, SITE, LANGS, base, rel: base,
      href: (l, slug) => base + urlFor(l, slug),
      abs: (l, slug) => `${SITE}/${urlFor(l, slug)}`,
      has: id => PAGES.some(p => p.id === id),
      slugOf: id => PAGES.find(p => p.id === id)?.slug,
    };
    writeFileSync(join(out, urlFor(lang, '404.html')), versioned(render(ctx)));
  }
}

writeFileSync(join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(join(out, '.nojekyll'), '');
console.log(`Built ${sitemap.length} pages into dist/`);
