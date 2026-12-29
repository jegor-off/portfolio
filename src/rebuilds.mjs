// Interface rebuilds for the work cases, drawn in HTML instead of screenshots.
// Sample data throughout. Flat panels on the case's own colour (body class sets it in site.css); where the rebuild is about colour
// itself (the knowledge base design system) the swatches keep their own values as data.
// Studio keeps its real screenshots and is not drawn here.
import { esc } from './layout.mjs';

const I = {
  doc: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 1.75h6l3 3v9.5h-9z M9.5 1.75v3h3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  up: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7h2.5v6.5H2.5zM5 7l2.5-5c1 0 1.75.75 1.5 2L8.5 6h4a1 1 0 0 1 1 1.2l-1 5.3a1.2 1.2 0 0 1-1.2 1H5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
};
const e = esc;
const pick = (T, lang) => T[lang] || T.en;

// ---------- Trainee programme: Dispatch builds the day's plan for the chat ----------
const DISPATCH = {
  en: { sheet: 'Training plan · December', path: ['Extensions', 'Dispatch'], ready: 'Ready text for the chat', planFor: 'Plan for 08.12, Tuesday',
    tr: 'Trainings', calls: 'Calls', trainees: 'Trainees', date: 'Date', today: 'Today', tomorrow: 'Tomorrow', copy: 'Copy text for the chat', close: 'Close',
    items: [['A', 'Irina K.', 'Refunds: hard cases', 'Lev M., Eva P.'], ['B', 'Pyotr L.', 'Integrations: statuses', 'Nina G.'], ['A', 'Irina K.', 'Exam, day 3', '']],
    callList: [['11:00', '1:1', 'Dina V.', 'Artyom S.'], ['15:30', 'corrective', 'Oleg N.', 'Lev M.']] },
};
function dispatch(lang) {
  const t = pick(DISPATCH, lang);
  const q = '“”';
  return `<div class="rb-g rb-2">
    <div class="rb-p">
      <p class="rb-top"><b>Dispatch</b><span>${e(t.sheet)}</span></p>
      <p class="rb-n">08.12</p>
      <p class="rb-seg"><span>${e(t.today)}</span><span class="on">${e(t.tomorrow)}</span></p>
      <p class="rb-l">${e(t.tr)}</p>
      <ul class="rb-rows">${t.items.map(([trk, who, what, tn]) => `<li><i>${trk}</i><b>${e(what)}</b><span>${e(who)}${tn ? ' · ' + e(tn) : ''}</span></li>`).join('')}</ul>
      <p class="rb-l">${e(t.calls)}</p>
      <ul class="rb-rows wide">${t.callList.map(([tm, k, a, b]) => `<li><i>${tm}</i><b>${e(a)} → ${e(b)}</b><span>${e(k)}</span></li>`).join('')}</ul>
      <span class="rb-btn">${e(t.copy)}</span>
    </div>
    <div class="rb-p dk ds-msg">
      <p class="rb-top"><b>${e(t.ready)}</b></p>
      <div>
        <p><b>${e(t.planFor)}</b></p>
        <p>${e(t.tr)}</p>
        <ol>${t.items.map(([trk, who, what, tn]) => `<li>${trk} · ${e(who)}, ${q[0]}${e(what)}${q[1]}${tn ? `<br>${e(t.trainees)}: ${e(tn)}` : ''}</li>`).join('')}</ol>
        <p>${e(t.calls)}</p>
        <ul>${t.callList.map(([tm, k, a, b]) => `<li>${tm} ${e(a)} → ${e(b)} (${e(k)})</li>`).join('')}</ul>
      </div>
    </div>
  </div>`;
}

// ---------- Knowledge base: the design system in both themes ----------
const DS = {
  en: { typo: 'Typography', body: 'Manrope — body text, 16/1.55', roles: 'Headings · lead · subhead · captions 11px', cl: 'Colours · light theme', cd: 'Colours · dark theme',
    badgesT: 'Type badges', badges: ['Article', 'Table', 'Hub', 'Course', 'In progress'], badgeNote: 'One meaning, one colour. A new type gets an unused colour.',
    dark: 'Dark theme', same: 'The same tokens', host: 'The theme comes from the host page', hostNote: 'data-color-mode attribute + MutationObserver', iconNote: 'Icons recolour through currentColor',
    tiles: 'Tile', tile1: 'Refund handling', region: 'Region 1', table: 'Content table', th: ['Status', 'Action'], rows: [['Pending', 'Check the amount in the report'], ['Declined', 'Tell the agent the reason']] },
};
// The text the specimen fonts must cover, so the page loads only those glyphs
export const dsGlyphs = lang => { const t = pick(DS, lang), r = pick(REPORT, lang); return 'Unbounded 700' + t.same + t.body + t.host + r.h1 + r.h2 + '+18%'; };
function designSystem(lang) {
  const t = pick(DS, lang);
  const side = dark => `<div class="dsy ${dark ? 'dsy-d' : 'dsy-l'}">
      <p class="dsy-k">${e(dark ? t.dark : t.typo)}</p>
      <p class="dsy-big">${dark ? e(t.same) : 'Unbounded 700'}</p>
      <p class="dsy-sub">${e(dark ? t.host : t.body)}</p>
      <p class="dsy-note">${e(dark ? t.hostNote : t.roles)}</p>
      <p class="dsy-k">${e(dark ? t.cd : t.cl)}</p>
      <ul class="dsy-sw">${(dark ? ['#B6C2CF', '#579DFF', '#22272B', '#1D2125'] : ['#172B4D', '#0052CC', '#F7F8FA', '#DFE1E6']).map((c, i) => `<li style="--c:${c}" class="${i > 1 ? 'lt' : ''}">${c}</li>`).join('')}</ul>
      <p class="dsy-k">${e(t.badgesT)}</p>
      <p class="dsy-bd">${t.badges.map((b, i) => `<span class="b${i}">${e(b)}</span>`).join('')}</p>
      <p class="dsy-note">${e(dark ? t.iconNote : t.badgeNote)}</p>
      <p class="dsy-k">${e(t.tiles)}</p>
      <div class="dsy-tiles"><div>${I.doc}<span class="b0">${e(t.badges[0])}</span><b>${e(t.tile1)}</b></div><div${dark ? ' class="on"' : ''}><i>R1</i><span class="b2">${e(t.badges[2])}</span><b>R1</b><small>${e(t.region)}</small></div></div>
      <p class="dsy-k">${e(t.table)}</p>
      <table class="dsy-tb"><thead><tr><th>${e(t.th[0])}</th><th>${e(t.th[1])}</th></tr></thead><tbody>${t.rows.map(([a, b]) => `<tr><td><code>${a}</code></td><td>${e(b)}</td></tr>`).join('')}</tbody></table>
    </div>`;
  return `<div class="rb-dsy">${side(false)}${side(true)}</div>`;
}

// ---------- Knowledge base: report slides, a load heatmap and the block library ----------
// The annual report keeps its own deck design (white slides, navy, Unbounded), the same in both site themes
const REPORT = {
  en: { k1: 'Section 03 · Load', h1: 'Peak: Friday evening and weekends', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], note: 'A native table: cell colours change right in the slide editor',
    k2: 'Appendix · block library', h2: 'Blocks for building slides', b: ['KPI with a delta', 'Current / target', 'Before / after', 'Framed screenshot', 'Section takeaway', 'Quarter MVP'], takeaway: 'One idea, one fact' },
};
const LOAD = {
  week: [4, 4, 6, 12, 26, 38, 46, 55, 62, 66, 63, 58],
  end: [5, 10, 20, 31, 45, 60, 72, 82, 95, 98, 98, 96],
};
function report(lang) {
  const t = pick(REPORT, lang);
  const hours = Array.from({ length: 12 }, (_, i) => String(i * 2).padStart(2, '0'));
  const rows = t.days.map((d, i) => `<tr><th scope="row">${e(d)}</th>${(i < 4 ? LOAD.week : LOAD.end).map(v => `<td style="--v:${v}%"></td>`).join('')}</tr>`).join('');
  return `<div class="rb-rp">
    <div class="rp-s">
      <p class="rp-k">${e(t.k1)}</p><p class="rp-t">${e(t.h1)}</p>
      <table class="rp-hm" aria-label="${e(t.h1)}"><thead><tr><td></td>${hours.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>
      <p class="rp-n">${e(t.note)}</p>
    </div>
    <div class="rp-s">
      <p class="rp-k">${e(t.k2)}</p><p class="rp-t">${e(t.h2)}</p>
      <ul class="rp-lib">
        <li><span>${e(t.b[0])}</span><b class="rp-kpi">+18%<i class="up" aria-hidden="true"></i></b></li>
        <li><span>${e(t.b[1])}</span><i class="rp-bar" aria-hidden="true"><i></i></i></li>
        <li><span>${e(t.b[2])}</span><i class="rp-ba" aria-hidden="true"><i></i><i></i></i></li>
        <li><span>${e(t.b[3])}</span><i class="rp-frame" aria-hidden="true"></i></li>
        <li><span>${e(t.b[4])}</span><em class="rp-take">${e(t.takeaway)}</em></li>
        <li class="on"><span>${e(t.b[5])}</span><i class="rp-mvp" aria-hidden="true"></i></li>
      </ul>
    </div>
  </div>`;
}

// ---------- Support tools: the Q&A bot in a work chat, the log sheet, the architecture ----------
const BOT = {
  en: { chat: 'Questions · support chat', online: 'bot online', helped: 'Helped?',
    msgs: [
      ['u', 'Artyom S.', '<b class="tag">#DEP</b> Payment status: money debited, deposit not credited. TID 48213'],
      ['b', 'Q&A Bot', 'Logged the question · topic “Payment status”. A similar answer from the FAQ: check the amount in the reconciliation report and update the status.', 'rate'],
      ['u', 'Nina G.', 'payout status isn’t changing, what do I do'],
      ['b', 'Q&A Bot', 'Add a tag at the start: <b class="tag">#DEP</b>, <b class="tag">#WD</b> or <b class="tag">#ESC</b>. You can edit the message, the bot will read it again.'],
      ['r', 'Dina V. · senior', 'We need a statement from the agent; without it the ticket goes back to the queue.', 'Artyom S.: #DEP Payment status: money debited…'],
      ['b', 'Q&A Bot · 21:40', 'Night mode: a senior will answer in the morning. Leave a comment in the ticket <code>// waiting for senior</code>.'],
    ],
    sheet: 'Question log · #DEP tab', th: ['Date', 'Time', 'Author', 'Question', 'Topic', 'Answered', 'Answer'],
    rows: [['04.12', '14:20', 'Eva P.', 'TID 48213: a repeat question', 'Payment status', '—', '—', 'rep'], ['04.12', '14:02', 'Artyom S.', 'Money debited, deposit not credited. TID 48213', 'Payment status', 'Dina V.', '14:11', 'note'], ['04.12', '13:47', 'Lev M.', 'How to refund to a closed card', 'Refunds', 'Q&A Bot (FAQ)', '13:47', ''], ['04.12', '13:15', 'Nina G.', 'No receipt from the agent', 'Other', 'Oleg N.', '13:29', 'note']],
    arch: 'Serverless architecture', flow: ['Messenger · webhook', 'Relay script · queue', 'Sheet script · every minute', 'Tabs by tag'],
    when: [['By day', 'reminds seniors after 20 minutes without an answer'], ['At night', 'links an article, sends a morning list of open questions'], ['Monday', 'a weekly digest for leads']] },
};
function bot(lang) {
  const t = pick(BOT, lang);
  const msg = ([k, who, html, extra]) => `<li class="bt-${k}"><b>${e(who)}</b>${k === 'r' ? `<q>${e(extra)}</q>` : ''}<p>${html}</p>${extra === 'rate' ? `<p class="bt-rate">${e(t.helped)} <span>${I.up}</span><span class="dn">${I.up}</span></p>` : ''}</li>`;
  const [, tm, au, qu, tp, an] = t.th;
  return `<div class="rb-g bt">
    <div class="rb-p">
      <p class="rb-top"><b>${e(t.chat)}</b><span>${e(t.online)}</span></p>
      <ul class="bt-ms">${t.msgs.map(msg).join('')}</ul>
    </div>
    <div class="rb-g">
      <div class="rb-p">
        <p class="rb-top"><b>${e(t.sheet)}</b></p>
        <table class="rb-tb bt-tb"><thead><tr>${[tm, au, qu, tp, an].map(h => `<th scope="col">${e(h)}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map(([, time, a, qq, topic, ans, at, f]) => `<tr${f === 'rep' ? ' class="hl"' : ''}><td>${time}</td><td>${e(a)}</td><td>${e(qq)}</td><td>${e(topic)}</td><td>${ans === '—' ? '—' : `${e(ans)}, ${at}`}</td></tr>`).join('')}</tbody></table>
      </div>
      <div class="rb-p dk">
        <p class="rb-top"><b>${e(t.arch)}</b></p>
        <ol class="bt-flow">${t.flow.map((f, i) => { const [a, b] = f.split(' · '); return `<li><i>${i + 1}</i><b>${e(a)}</b>${b ? `<span>${e(b)}</span>` : ''}</li>`; }).join('')}</ol>
        <dl class="bt-when">${t.when.map(([k, v]) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>
      </div>
    </div>
  </div>`;
}

// ---------- KPI: the policy in edit mode, a live calculator, the places a value is used ----------
const KPI = {
  en: { title: 'KPI policy', edit: 'Edit mode', changed: 'Changed', values: 'values', code: 'Code for the wiki',
    nav: ['General', 'Period', 'Block A · Discipline', 'Block B · Tickets', 'Block C · Growth', 'Block D · Collaboration', 'Leave', 'Extra bonus'],
    kick: 'Block B', h: 'Tickets: volume and quality', lead: ['The level has two parts: monthly volume, weight ', ', error rate, weight ', '.'],
    calc: 'Calculator', tickets: 'Tickets this month', norm: 'norm', errors: 'Errors', level: 'block B level', bonus: 'block bonus',
    scale: 'Quality scale', sh: ['Error rate', 'Level', 'Bonus'], upto: 'up to', over: 'over',
    pop: 'Ticket norm', apply: 'Apply', applied: 'Applied', where: 'Will change in 4 places:',
    places: [['§4', 'Block B text'], ['§4', 'Calculator: the norm hint'], ['§7', 'Norm during leave (pro rata)'], ['§8', 'Extra bonus threshold · 1,950 → 2,110']] },
};
// error-rate ceilings (%) → level, bonus; the calculator in rebuilds.js reads the same rows from the table
const SCALE = [[0.3, '+3', '25%'], [0.8, '+2', '18%'], [1.5, '+1', '10%'], [2.5, '0', '0%'], [Infinity, '−1', '−5%']];
function kpi(lang) {
  const t = pick(KPI, lang);
  const n = v => v.toLocaleString('en-US');
  const range = (i) => {
    const lo = i ? SCALE[i - 1][0] : 0, hi = SCALE[i][0];
    const f = x => String(x);
    return i === 0 ? `${t.upto} ${f(hi)}%` : hi === Infinity ? `${t.over} ${f(lo)}%` : `${f(lo)}–${f(hi)}%`;
  };
  return `<div class="rb-g kp" data-kpi data-lang="${lang}">
    <div class="rb-p kp-hd">
      <p class="rb-top"><b>${e(t.title)}</b><span>${e(t.edit)}. ${e(t.changed)}: <span data-chg>3</span> ${e(t.values)}</span></p>
      <p class="rb-h">${e(t.h)}</p>
      <p class="kp-lead">${e(t.lead[0])}<mark>60%</mark>${e(t.lead[1])}<mark>40%</mark>${e(t.lead[2])}</p>
    </div>
    <div class="rb-p dk kp-calc">
      <p class="rb-top"><b>${e(t.calc)}</b></p>
      <p class="kp-res" aria-live="polite"><b class="rb-n" data-level>+2</b><span>${e(t.level)}<br>${e(t.bonus)}: <span data-bonus>18%</span></span></p>
      <div class="kp-in"><label for="kp-t-${lang}">${e(t.tickets)}</label><input id="kp-t-${lang}" type="number" inputmode="numeric" min="0" value="1450" data-tickets><span>${e(t.norm)} <span data-norm>${n(1200)}</span></span></div>
      <div class="kp-in"><label for="kp-e-${lang}">${e(t.errors)}</label><input id="kp-e-${lang}" type="number" inputmode="numeric" min="0" value="9" data-errors></div>
    </div>
    <div class="rb-p">
      <p class="rb-top"><b>${e(t.scale)}</b></p>
      <table class="rb-tb kp-tb"><thead><tr>${t.sh.map(h => `<th scope="col">${e(h)}</th>`).join('')}</tr></thead>
      <tbody>${SCALE.map(([max, lv, b], i) => `<tr data-max="${max}" data-lv="${lv}" data-b="${b}"${i === 1 ? ' class="hl"' : ''}><td>${range(i)}</td><td>${lv}</td><td>${b}</td></tr>`).join('')}</tbody></table>
    </div>
    <div class="rb-p kp-pop">
      <p class="rb-top"><b>${e(t.pop)}</b></p>
      <p class="kp-ch"><s>${n(1200)}</s> ${n(1300)}</p>
      <p class="rb-l">${e(t.where)}</p>
      <ul class="rb-rows">${t.places.map(([k, x]) => `<li><i>${k}</i><b>${e(x)}</b></li>`).join('')}</ul>
      <button type="button" class="rb-btn" data-apply data-done="${e(t.applied)}">${e(t.apply)}</button>
    </div>
  </div>`;
}

// ---------- Writing standard: an announcement before and after, the rules, the formats ----------
const WR = {
  en: { kick: 'Working text standard', h: 'A process change announcement: before and after', before: 'Before', after: 'After',
    beforeHtml: 'Dear colleagues! <s>We would like to inform you that in order to optimise</s> the <s>process an</s> article <s>improvement was carried out</s>. <s>An error is observed</s> when correcting an order; <s>in connection with this,</s> in the article <s>“Status processing”</s> in the Final 1 block, via multiexcerpt, <s>there was added</s> a new section that is also pulled into related articles…',
    err: 'Error “Could not move to status Success”', errT: 'If the order has already been processed by the agent, the correction ends with an error.',
    todo: 'What to do:', steps: ['Open the <b>Deposit recalculation</b> report.', 'Compare <code>Actual amount</code> with the amount in the transaction.', 'Fix the amount and refresh the page.'], more: 'Details in the article “Order corrections”.',
    rules: [['Genre decides', 'An instruction is imperative, with no emotion. An announcement has an author’s voice.'], ['Verb, not noun', '“check”, not “perform a check”.'], ['Condition before action', '“If the fields are filled, press Send.”'], ['One object, one term', 'No synonyms: “withdrawal”, not “request / application / transaction”.'], ['Numbers only for steps', 'Lists get bullets.'], ['Formatting by meaning', 'Bold for interface elements, monospace for data to copy.'], ['Only what the reader needs', 'Specialists get what changed and where to read. Not how the articles are built.'], ['A check before sending', 'Can it be read another way? Can it be shorter? Is the next step clear?']],
    fm: [['A system of regular formats', 'Channels split by audience: specialists get what changed and where to read; the team gets digests and case reviews.'], ['Tuesday', '“Top cases”: an unexpected question of the week or a wave of similar ones'], ['Friday', 'Weekly digest: process changes and article updates'], ['First working day', 'Monthly digest, checked by a senior before publishing']] },
};
function writing(lang) {
  const t = pick(WR, lang);
  return `<div class="wr">
    <div class="rb-g rb-2">
      <div class="rb-p wr-b"><p class="rb-top"><b>${e(t.before)}</b></p><p class="wr-old">${t.beforeHtml}</p></div>
      <div class="rb-p dk wr-a"><p class="rb-top"><b>${e(t.after)}</b></p>
        <p class="rb-h">${e(t.err)}</p><p>${e(t.errT)}</p>
        <p class="rb-l">${e(t.todo)}</p><ol>${t.steps.map(x => `<li>${x}</li>`).join('')}</ol>
        <p class="wr-more">${e(t.more)}</p></div>
    </div>
    <ol class="wr-rules">${t.rules.map(([b, x]) => `<li><b>${e(b)}</b><span>${e(x)}</span></li>`).join('')}</ol>
    <div class="rb-p wr-fm"><div><p class="rb-h">${e(t.fm[0][0])}</p><p>${e(t.fm[0][1])}</p></div>
      <ul class="rb-rows">${t.fm.slice(1).map(([b, x]) => `<li><b>${e(b)}</b><span>${e(x)}</span></li>`).join('')}</ul></div>
  </div>`;
}

// ---------- One-to-ones: the Pulse call window ----------
const PULSE = {
  en: { sub: 'Regular 1:1 call', who: 'Dina V. holds a call with Artyom S.', period: 'Period · November', kpi: 'KPI for the month', good: 'Excellent', last: 'last month 9.1',
    bands: ['Critical', 'Attention', 'Standard', 'Good', 'Excellent'], params: 'Parameters · last month is the mark',
    p: [['Tickets', 78, 64, '+3.2'], ['Quality', 66, 70, '+2.1'], ['Chat questions', 52, 40, '+1.4'], ['Discipline', 90, 88, '+2.0'], ['Growth', 44, 30, '+0.9'], ['Collaboration', 60, 62, '+2.8']],
    fb: 'Feedback for the employee', fbT: 'Processing got faster, no errors in refunds. Next step: work through hard cases with a mentor and take on one trainee session.',
    cm: 'Comment for seniors', cmT: 'Ready for a wider area of responsibility from January.',
    hist: 'Call history', h: [['October', 'training on the new process'], ['September', 'corrective call: refunds'], ['August', 'regular call']],
    prev: 'Last month · October', prevT: 'Tickets below the norm in the first week, then steady. Errors: 2, both reviewed.', draft: 'Save draft', finish: 'Finish the call' },
};
function pulse(lang) {
  const t = pick(PULSE, lang);
  const val = '12.4';
  // five bands of equal width; the top one runs from 10.2 to 20, so 12.4 stands at 22% of it
  const mark = 80 + (12.4 - 10.2) / 9.8 * 20;
  return `<div class="rb-g pl">
    <div class="rb-p dk pl-kpi">
      <p class="rb-top"><b>Pulse</b><span>${e(t.period)}</span></p>
      <p class="rb-n">${val}</p>
      <p class="rb-h">${e(t.good)}</p><p>${e(t.kpi)}, ${e(t.last)}</p>
      <div class="pl-scale" aria-hidden="true">${t.bands.map((b, i) => `<span class="${i === 4 ? 'on' : ''}"><i></i>${e(b)}</span>`).join('')}<b style="left:${mark.toFixed(1)}%"></b></div>
    </div>
    <div class="rb-p">
      <p class="rb-top"><b>${e(t.params)}</b></p>
      <ul class="pl-p">${t.p.map(([k, a, b, d]) => `<li><span>${e(k)}</span><b>${d}</b><i aria-hidden="true"><i style="width:${a}%"></i><i style="left:${b}%"></i></i></li>`).join('')}</ul>
    </div>
    <div class="rb-p pl-talk">
      <div><p class="rb-top"><b>${e(t.sub)}</b></p><p>${e(t.who)}</p></div>
      <div><p class="rb-l">${e(t.fb)}</p><p class="pl-f">${e(t.fbT)}</p><p class="rb-l">${e(t.cm)}</p><p>${e(t.cmT)}</p></div>
      <div><p class="rb-l">${e(t.hist)}</p><ul class="rb-rows">${t.h.map(([m, x]) => `<li><b>${e(m)}</b><span>${e(x)}</span></li>`).join('')}</ul></div>
      <div><p class="rb-l">${e(t.prev)}</p><p>${e(t.prevT)}</p><p class="pl-act"><span class="rb-btn">${e(t.finish)}</span></p></div>
    </div>
  </div>`;
}

const REBUILDS = { 'work-dispatch': dispatch, 'work-design-system': designSystem, 'work-report': report, 'work-bot': bot, 'work-kpi': kpi, 'work-writing': writing, 'work-pulse': pulse };
export const hasRebuild = name => name in REBUILDS;
export const rebuild = (name, lang) => REBUILDS[name](lang);
