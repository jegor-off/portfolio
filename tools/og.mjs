// The share image (og:image): assets/og/og-en.png, 1200×630.
// Taken from the first screen of the built home page, without the menu. Needs Chrome or Edge.
// Run from the repository root: node build.mjs && node tools/og.mjs && node build.mjs
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/opt/pw-browsers/chromium', '/usr/bin/google-chrome']
  .find(p => p && existsSync(p));
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
for (const lang of ['en']) {
  const dir = join(root, 'dist');
  const html = readFileSync(join(dir, 'index.html'), 'utf8')
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace('<head>', `<head><base href="${pathToFileURL(dir).href}/">`)
    .replace('</head>', `<style>html,body{height:630px;overflow:hidden}*{animation:none!important}.hero{height:630px!important;min-height:0!important}.hb nav{display:none!important}.hb{font-size:20px}.fig{height:500px!important}.hero .a{font-size:27px!important;width:330px!important}.hero .b{font-size:18px}</style></head>`);
  const f = join(tmp, `${lang}.html`);
  writeFileSync(f, html);
  execFileSync(chrome, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1200,630', '--virtual-time-budget=6000', `--user-data-dir=${join(tmp, 'p')}`, `--screenshot=${join(root, `assets/og/og-${lang}.png`)}`, pathToFileURL(f).href], { stdio: 'ignore' });
}
rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
