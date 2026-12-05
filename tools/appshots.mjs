// Phone-size viewport screenshots of the live side projects, scripted through the DevTools protocol.
// Usage: node tools/appshots.mjs <outDir>   → <outDir>/<name>-<theme>.png at 390×844, 2x
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const outDir = process.argv[2] || 'shots/apps';
const CH = 'https://chisto.zak-sama.workers.dev/';
const RZ = 'https://razgovornik.zak-sama.workers.dev/';
// each step is JS run in the page; click(text) presses the first button/tab whose text starts with it
const onboard = [`click('Дальше')`, `click('После ужина')`, `click('5 минут')`];
const danang = [`click('Поездка')`, `[...document.querySelectorAll('button')].filter(b => /маршрут/i.test(b.textContent))[1].click()`, `wait(600)`,
  `[...document.querySelectorAll('.day-title')].find(e => /Сон Тра/.test(e.textContent)).closest('.day').scrollIntoView({ block: 'start' })`, `wait(600)`];
const SHOTS = [
  { name: 'chisto-intro', url: CH, steps: [] },
  { name: 'chisto-today', url: CH, steps: onboard },
  { name: 'chisto-rhythm', url: CH, steps: [...onboard, `click('Ритм')`] },
  { name: 'chisto-flat', url: CH, steps: [...onboard, `click('Квартира')`] },
  { name: 'chisto-task', url: CH, steps: [...onboard, `clickSel('.task-open')`] },
  { name: 'chisto-run', url: CH, steps: [...onboard, `click('Начать')`, `wait(1500)`] },
  { name: 'chisto-kit', url: CH, steps: [...onboard, `click('Набор')`, `clickSel('.kit-row')`, `[...document.querySelectorAll('.kit-row')][3].click()`, `scrollTo(0, 0)`] },
  { name: 'phrasebook-vi', url: RZ, steps: [`click('Вьетнам')`, `click('Еда и напитки')`] },
  { name: 'phrasebook-ms', url: RZ, steps: [`click('Малайзия')`, `click('Спасибо')`] },
  // the trip guide: only the Da Nang Son Tra day (no hotels, no bars); the city overview shows the hotel, so it is skipped
  { name: 'phrasebook-trip', url: RZ, steps: danang },
  { name: 'phrasebook-list', url: RZ, steps: [] },
  { name: 'phrasebook-show', url: RZ, steps: [`click('Доброе утро')`] },
  { name: 'phrasebook-ai', url: RZ, steps: [`type('Можно столик у окна?')`, `click('Перевести')`, `wait(9000)`] },
];
// Pocket Coach sits behind a login: shoot a local sandbox copy with demo data (PC_URL, PC_NAME, PC_PIN in env)
if (process.env.PC_URL) {
  const PC = process.env.PC_URL, login = `login(${JSON.stringify(process.env.PC_NAME)}, ${JSON.stringify(process.env.PC_PIN)})`;
  SHOTS.push(
    { name: 'coach-today', url: PC, pre: login, steps: [] },
    { name: 'coach-plan', url: PC, pre: login, steps: [`tab('План')`] },
    { name: 'coach-muscles', url: PC, pre: login, steps: [`tab('Прогресс')`] },
    { name: 'coach-library', url: PC, pre: login, steps: [`tab('База')`, `wait(2500)`] },
    { name: 'coach-gym', url: PC, pre: login, steps: [`tab('Профиль')`, `wait(1200)`] },
    { name: 'coach-trend', url: PC, pre: login, steps: [`tab('Прогресс')`, `wait(1200)`, `scrollTo(0, 820)`] },
  );
}
const only = process.env.ONLY ? new RegExp(process.env.ONLY) : null;

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
const port = 9334, profile = join(tmpdir(), 'pf-apps');
rmSync(profile, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
const proc = spawn(exe, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--hide-scrollbars', '--no-first-run', '--lang=ru-RU', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50 && !ws; i++) {
  try { const p = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); if (p) ws = p.webSocketDebuggerUrl; } catch {}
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
const helpers = `
  window.click = t => { const el = [...document.querySelectorAll('button,[role=tab],a,[role=button],label')].find(e => e.offsetParent && e.textContent.trim().startsWith(t)); if (!el) throw new Error('no ' + t); el.click(); };
  window.clickSel = s => { const el = [...document.querySelectorAll(s)].find(e => e.offsetParent && e.getBoundingClientRect().top > 250); el.click(); };
  window.type = v => { const i = document.querySelector('input[type=search],input'); i.focus(); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); };
  window.tab = t => [...document.querySelectorAll('nav button, nav a')].find(e => e.textContent.trim() === t).click();
  window.login = (name, pin) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, pin }) }).then(r => r.status);
  window.wait = ms => new Promise(r => setTimeout(r, ms));`;

await send('Page.enable');
for (const theme of ['light', 'dark']) {
  for (const s of SHOTS) {
    if (only && !only.test(s.name)) continue;
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
    await send('Storage.clearDataForOrigin', { origin: new URL(s.url).origin, storageTypes: 'local_storage,indexeddb,cache_storage,service_workers' });
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: s.url });
    await loaded; await sleep(1200);
    await send('Runtime.evaluate', { expression: helpers });
    if (s.pre) {
      await send('Runtime.evaluate', { expression: s.pre, awaitPromise: true });
      const again = once('Page.loadEventFired'); await send('Page.reload'); await again; await sleep(2000);
      await send('Runtime.evaluate', { expression: helpers });
    }
    for (const step of s.steps) {
      const r = await send('Runtime.evaluate', { expression: step, awaitPromise: true });
      if (r.result?.exceptionDetails) console.log('STEP FAILED', s.name, step, r.result.exceptionDetails.exception?.description);
      await sleep(700);
    }
    await send('Runtime.evaluate', { expression: 'document.activeElement && document.activeElement.blur(); document.fonts.ready.then(()=>1)', awaitPromise: true });
    await sleep(500);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    const f = join(outDir, `${s.name}-${theme}.png`);
    writeFileSync(f, Buffer.from(shot.result.data, 'base64'));
    console.log(f);
  }
}
sock.close(); proc.kill();
