// Full-page screenshots through headless Edge/Chrome over the DevTools protocol (no dependencies).
// Usage: node tools/shoot.mjs <outDir> <url> [<url> ...]
// Each URL is shot at 375 and 1440 px wide, light and dark. File: <slug>-<width>-<theme>.png
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [outDir, ...urls] = process.argv.slice(2);
const browsers = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const exe = browsers.find(existsSync);
const port = 9333;
mkdirSync(outDir, { recursive: true });
const proc = spawn(exe, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmpdir(), 'pf-shoot')}`, '--hide-scrollbars', '--no-first-run', '--lang=en-US', '--accept-lang=en-US,en', 'about:blank'], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50 && !ws; i++) {
  try { const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const p = list.find(t => t.type === 'page'); if (p) ws = p.webSocketDebuggerUrl; } catch {}
  if (!ws) await sleep(200);
}
const sock = new WebSocket(ws);
await new Promise(r => sock.addEventListener('open', r));
let id = 0; const pending = new Map(); const waiters = [];
sock.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  else if (m.method) waiters.filter(w => w.ev === m.method).forEach(w => { w.fn(m.params); waiters.splice(waiters.indexOf(w), 1); });
});
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); });
const once = ev => new Promise(fn => waiters.push({ ev, fn }));

await send('Page.enable');
for (const url of urls) {
  const u = new URL(url);
  const path = u.pathname.replace(/^\/|\/$/g, '').replace(/\//g, '_');
  const local = /^(localhost|127\.0\.0\.1)$/.test(u.hostname);
  const slug = local ? (path || 'en') : [u.hostname.split('.')[0], path].filter(Boolean).join('_');
  for (const theme of ['light', 'dark']) {
    for (const [w, mobile] of [[375, true], [1440, false]]) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: mobile ? 812 : 900, deviceScaleFactor: 1, mobile });
      await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
      await send('Emulation.setLocaleOverride', { locale: slug.startsWith('ru') ? 'ru-RU' : 'en-US' }).catch(() => {});
      await send('Runtime.evaluate', { expression: 'try{localStorage.clear()}catch(e){}' });
      const loaded = once('Page.loadEventFired');
      await send('Page.navigate', { url });
      await loaded; await sleep(900);
      // load every lazy image so the full-page capture is complete
      await send('Runtime.evaluate', { expression: `document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'); document.fonts.ready.then(()=>1)`, awaitPromise: true });
      await send("Runtime.evaluate", { expression: "Promise.race([Promise.all([...document.images].filter(i=>i.offsetParent).map(i=>i.decode().catch(()=>0))), new Promise(r=>setTimeout(r,4000))])", awaitPromise: true }); await sleep(600);
      const { result } = await send('Runtime.evaluate', { expression: 'JSON.stringify([document.documentElement.scrollWidth, document.documentElement.scrollHeight, innerWidth])', returnByValue: true }).then(m => m.result);
      const [sw, sh, iw] = JSON.parse(result.value);
      if (sw > iw) console.log(`OVERFLOW ${slug} ${w}: scrollWidth ${sw} > ${iw}`);
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: sh, scale: 1 } });
      const f = join(outDir, `${slug}-${w}-${theme}.png`);
      writeFileSync(f, Buffer.from(shot.result.data, 'base64'));
      console.log(f, sh + 'px');
      // BANDS=1: also one viewport frame per [data-pj] band, after its palette has faded in
      if (process.env.BANDS) {
        const n = (await send('Runtime.evaluate', { expression: 'document.querySelectorAll("main [data-pj]").length', returnByValue: true })).result.result.value;
        await send('Emulation.setDeviceMetricsOverride', { width: w, height: mobile ? 812 : 900, deviceScaleFactor: 1, mobile });
        await send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' }); await sleep(400);
        for (let b = 0; b < n; b++) {
          await send('Runtime.evaluate', { expression: `document.querySelectorAll("main [data-pj]")[${b}].scrollIntoView({block: ${b ? '"start"' : '"center"'}}); window.scrollBy(0, ${b ? -24 : 0})` });
          await sleep(1500);
          const v = await send('Page.captureScreenshot', { format: 'png' });
          writeFileSync(join(outDir, `${slug}-${w}-${theme}-band${b}.png`), Buffer.from(v.result.data, 'base64'));
        }
      }
    }
  }
}
sock.close(); proc.kill();
