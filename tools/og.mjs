// Share images (og:image) for both languages: assets/og/og-en.png and og-ru.png, 1200×630.
// Texts come from i18n/*.json, the look from the home page hero. Needs Chrome or Edge.
// Run from the repository root: node tools/og.mjs
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets/og');
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/opt/pw-browsers/chromium', '/usr/bin/google-chrome']
  .find(p => p && existsSync(p));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

mkdirSync(out, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'og-'));

for (const lang of ['en', 'ru']) {
  const t = JSON.parse(readFileSync(join(root, `i18n/${lang}.json`), 'utf8'));
  const nums = t.home.nums.filter(n => ['100+', '70+', '3'].includes(n.n));
  const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;500&family=Inter:wght@400;500&display=block">
<style>
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:#F2EFE8;color:#161513;font-family:Inter,sans-serif;padding:64px 72px;display:grid;grid-template-rows:auto 1fr auto}
.top{display:flex;justify-content:space-between;align-items:baseline;font:500 22px/1 'Inter Tight',sans-serif;letter-spacing:-.01em}
.top span{font:400 18px/1 Inter,sans-serif;color:#6F6A62}
h1{align-self:center;font:300 ${lang === 'ru' ? 58 : 64}px/1.02 'Inter Tight',sans-serif;letter-spacing:-.045em;max-width:1000px}
h1 i{font-style:normal;color:#6F6A62}
.nums{display:flex;gap:48px;border-top:1.5px solid #161513;padding-top:20px}
.nums div{font-size:17px;line-height:1.3;color:#57534C;max-width:300px}
.nums b{display:block;font:500 40px/1.1 'Inter Tight',sans-serif;color:#161513;letter-spacing:-.03em;margin-bottom:4px}
.nums div:first-child b{color:#E23428}
</style>
<div class="top">${esc(t.meta.name)}<span>${esc(t.meta.role)}</span></div>
<h1>${esc(t.home.h1a)} <i>${esc(t.home.h1b)}</i></h1>
<div class="nums">${nums.map(n => `<div><b>${esc(n.n)}</b>${esc(n.t)}</div>`).join('')}</div>
</html>`;
  const file = join(tmp, `og-${lang}.html`);
  writeFileSync(file, html);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--virtual-time-budget=10000', `--screenshot=${join(out, `og-${lang}.png`)}`, pathToFileURL(file).href]);
  console.log(`assets/og/og-${lang}.png`);
}
rmSync(tmp, { recursive: true, force: true });
