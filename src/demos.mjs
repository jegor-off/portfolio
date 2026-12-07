// Hands-on rebuilds of the six support extensions (sample data). The markup carries every text;
// assets/js/demos.js only switches states. Each demo works with the extension on and off.
import { esc } from './layout.mjs';

const ic = {
  file: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.75h6.5L15 6.25v11H5z M11.5 2.75v3.5H15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M7.5 11.5l2 2 3.5-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  prev: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  next: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  rot: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M15.5 9.5a5.5 5.5 0 1 1-2-4.25" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14 2.5v3.5h-3.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  zin: `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.75" cy="8.75" r="5.25" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12.75 12.75l4 4M6.25 8.75h5M8.75 6.25v5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  zout: `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.75" cy="8.75" r="5.25" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12.75 12.75l4 4M6.25 8.75h5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  x: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
};

// Sample receipts for the file viewer
const RECEIPTS = [['07.12', '14:20', '120.00'], ['07.12', '14:26', '75.50'], ['06.12', '22:05', '300.00']];
const receipt = (d, [day, time, sum], n) => `<div class="rc rc-${n}"><b>${esc(d.receipt)}</b><span>${day} · ${time}</span><i></i><i></i><i></i><strong>${sum}</strong></div>`;

export function demos(c, w) {
  const d = c.demo;
  const names = c.ext.map(e => e.b);
  const card = (id, n, body, msg, extra = '') => `
  <article class="dm" data-dm="${id}" data-on="1" data-msg="${esc(JSON.stringify(msg))}"${extra}>
    <header class="dm-h">
      <span class="dm-n" aria-hidden="true">${n}</span>
      <h3 id="dm-${id}">${esc(names[n - 1])}</h3>
      <button type="button" class="sw" role="switch" aria-checked="true" aria-label="${esc(names[n - 1])}: ${esc(d.sw.toLowerCase())}" data-on-t="${esc(d.on)}" data-off-t="${esc(d.off)}"><span aria-hidden="true">${esc(d.sw)}</span><i aria-hidden="true"></i><b aria-hidden="true">${esc(d.on)}</b></button>
    </header>
    <p class="dm-hint">${esc(d[id].hint)}</p>
    <div class="dm-s">${body}</div>
    <p class="dm-st" aria-live="polite"></p>
  </article>`;

  const date = `
      <div class="ui-row"><span class="ui-k">${esc(d.date.filter)}</span><span class="ui-f">${esc(d.date.filterV)}</span></div>
      <div class="ui-row"><span class="ui-k" id="dm-mine">${esc(d.date.mine)}</span><span><button type="button" class="ui-tg" role="switch" aria-checked="false" aria-labelledby="dm-mine" data-mine><i></i></button></span></div>
      <div class="ui-row"><span class="ui-k">${esc(d.date.field)}</span><output class="ui-f ui-date empty" data-date data-empty="${esc(d.date.empty)}">${esc(d.date.empty)}</output></div>
      <div class="ui-acts"><button type="button" class="ui-b pri" data-apply>${esc(d.date.apply)}</button></div>`;

  const e = d.edit;
  const edit = `
      <dl class="ui-tk">
        <div><dt class="ui-k">${esc(e.ticket)}</dt><dd>10482</dd></div>
        <div><dt class="ui-k">${esc(e.amount)}</dt><dd>120.00</dd></div>
        <div><dt class="ui-k">${esc(e.statusK)}</dt><dd><span class="ui-badge" data-state>${esc(e.msg.open)}</span></dd></div>
      </dl>
      <div class="ui-acts"><button type="button" class="ui-b" data-copy>${esc(e.copy)}</button><button type="button" class="ui-b pri" data-close>${esc(e.close)}</button></div>
      <div class="ui-pop ui-cf" role="group" aria-labelledby="dm-ask" hidden data-panel>
        <p class="ui-t" id="dm-ask">${esc(e.ask)}</p>
        <fieldset><legend class="ui-k">${esc(e.pick)}</legend>
          <div class="ui-chs">${e.tpl.map(([l, t], i) => `<label class="ui-ch"><input type="radio" name="dm-tpl" value="${i}" data-text="${esc(t)}"${i === 0 ? ' checked' : ''}>${esc(l)}</label>`).join('')}</div>
        </fieldset>
        <p class="ui-k ui-pvk">${esc(e.final)}</p>
        <p class="ui-pv" data-pv></p>
        <div class="ui-acts"><button type="button" class="ui-b" data-cancel>${esc(e.cancel)}</button><button type="button" class="ui-b pri" data-confirm>${esc(e.confirm)}</button></div>
      </div>
      <p class="ui-toast" hidden data-toast>${esc(e.toast)}</p>`;

  const l = d.limits;
  const limits = `
      <p class="ui-k ui-cap">${esc(l.office)}</p>
      <div class="ui-row"><span class="ui-k">${esc(l.methodK)}</span><span><span class="ui-sel" role="button" tabindex="0" data-pick>${esc(l.method)}</span></span></div>
      <div class="ui-row"><span class="ui-k">${esc(l.amountK)}</span><span class="ui-v">120.00</span></div>
      <div class="ui-pop ui-lim" role="group" aria-labelledby="dm-lim" hidden data-panel>
        <div class="ui-pop-h"><div><p class="ui-k">${esc(l.src)}</p><p class="ui-t" id="dm-lim">${esc(l.section)}</p></div><button type="button" class="ui-ic" aria-label="${esc(l.x)}" data-x>${ic.x}</button></div>
        <table>
          <tbody>${l.rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
          <tr class="old"><th scope="row"><s>${esc(l.old[0])}</s> <small>${esc(l.oldNote)}</small></th><td><s>${esc(l.old[1])}</s></td></tr></tbody>
        </table>
      </div>`;

  const a = d.admin;
  const admin = `
      <p class="ui-k ui-cap">${esc(a.history)}</p>
      <ol class="ui-hist">${a.rows.map(([t, lg, nm, act]) => `<li><span class="ui-time">${esc(t)}</span><button type="button" class="ui-lg" data-name="${esc(nm)}">${esc(lg)}</button><span class="ui-act">${esc(act)}</span></li>`).join('')}</ol>
      <span class="ui-tip" hidden data-tip></span>`;

  const p = d.theme.page;
  const theme = `
      <div class="ui-site" aria-hidden="true">
        <div class="us-bar"><i></i><i></i><i></i></div>
        <div class="us-in">
          <div class="us-row"><b>${esc(p[0])}</b><span class="us-badge">${esc(p[1])}</span></div>
          <p class="us-t">${esc(p[2])}</p>
          <div class="us-cols"><div><p class="us-k">${esc(p[3])}</p><i></i><i></i><i></i></div><div><p class="us-k">${esc(p[4])}</p><i></i><i></i></div></div>
        </div>
      </div>`;

  const f = d.files;
  const files = `
      <p class="ui-k ui-cap">${esc(f.list)}</p>
      <ul class="ui-files">${RECEIPTS.map((r, i) => `<li><button type="button" class="ui-file" data-file="${i}">${ic.file}<span>receipt_0${i + 1}.jpg</span></button><template>${receipt(f, r, i)}</template></li>`).join('')}</ul>
      <div class="ui-pp" hidden data-pop aria-hidden="true"></div>
      <div class="ui-vw" role="dialog" aria-label="${esc(f.receipt)}" hidden data-vw>
        <div class="vw-a" data-area><div class="vw-i" data-img></div></div>
        <div class="vw-b">
          <button type="button" class="ui-ic" aria-label="${esc(f.prev)}" data-a="prev">${ic.prev}</button>
          <span class="vw-c" data-cnt></span>
          <button type="button" class="ui-ic" aria-label="${esc(f.next)}" data-a="next">${ic.next}</button>
          <span class="vw-sp"></span>
          <button type="button" class="ui-ic" aria-label="${esc(f.rot)}" data-a="rot">${ic.rot}</button>
          <button type="button" class="ui-ic" aria-label="${esc(f.zout)}" data-a="zout">${ic.zout}</button>
          <button type="button" class="ui-ic" aria-label="${esc(f.zin)}" data-a="zin">${ic.zin}</button>
          <button type="button" class="ui-ic" aria-label="${esc(f.xv)}" data-a="close">${ic.x}</button>
        </div>
        <p class="vw-h">${esc(f.help)}</p>
      </div>`;

  return `
<section class="sec wrap dms" aria-labelledby="try">
  <div class="sh"><div class="sh-h"><p class="kick">${esc(d.kick)}</p><h2 id="try">${esc(d.title)}</h2></div><p>${esc(d.intro)}</p></div>
  <div class="dm-g">
    ${card('date', 1, date, d.date.msg)}
    ${card('edit', 2, edit, e.msg)}
    ${card('limits', 3, limits, l.msg)}
    ${card('admin', 4, admin, a.msg)}
    ${card('theme', 5, theme, d.theme.msg)}
    ${card('files', 6, files, f.msg)}
  </div>
  <p class="dm-cap">${esc(w.rebuild)}</p>
</section>`;
}
