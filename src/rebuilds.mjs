// Interface rebuilds for the work cases, drawn in HTML in both languages instead of screenshots.
// Sample data throughout. They take the site's colours and themes; where the rebuild is about colour
// itself (the knowledge base design system) the swatches keep their own values as data.
// Studio keeps its real screenshots and is not drawn here.
import { esc } from './layout.mjs';

const I = {
  doc: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 1.75h6l3 3v9.5h-9z M9.5 1.75v3h3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  out: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  note: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2.5h7l3 3V13.5H3z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.5 7h5M5.5 9.5h3.5" stroke="currentColor" stroke-width="1.2"/></svg>`,
  rep: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7a5 5 0 0 1 9-3M13.5 9a5 5 0 0 1-9 3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M11.5 1.5V4H9M4.5 14.5V12H7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  up: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 7h2.5v6.5H2.5zM5 7l2.5-5c1 0 1.75.75 1.5 2L8.5 6h4a1 1 0 0 1 1 1.2l-1 5.3a1.2 1.2 0 0 1-1.2 1H5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  warn: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.75l6.5 12H1.5z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 6.25v3.5M8 11.25v1" stroke="currentColor" stroke-width="1.4"/></svg>`,
  arrow: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h10M9 4.5L12.5 8 9 11.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  pulse: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 8.5h3l1.5-4 3 8 1.5-4h4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  grid: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 6.5h12M2 10h12M6 2.5v11" stroke="currentColor" stroke-width="1.2"/></svg>`,
  cal: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 6.5h12M5 1.5v3M11 1.5v3" stroke="currentColor" stroke-width="1.2"/></svg>`,
  cap: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 6L8 3l6.5 3L8 9z M4.5 7.5v3c1 1.25 2.25 1.75 3.5 1.75s2.5-.5 3.5-1.75v-3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
  phone: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h2.5l1 3-1.5 1a7 7 0 0 0 3.5 3.5l1-1.5 3 1V12a1.5 1.5 0 0 1-1.5 1.5A10.5 10.5 0 0 1 2.5 3.5 1.5 1.5 0 0 1 4 2z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
};
const e = esc;
const pick = (T, lang) => T[lang] || T.en;

// ---------- Trainee programme: Dispatch builds the day's plan for the chat ----------
const DISPATCH = {
  en: { sheet: 'Training plan · December', path: ['Extensions', 'Dispatch'], ready: 'Ready text for the chat', planFor: 'Plan for 08.12, Tuesday',
    tr: 'Trainings', calls: 'Calls', trainees: 'Trainees', date: 'Date', today: 'Today', tomorrow: 'Tomorrow', copy: 'Copy text for the chat', close: 'Close',
    items: [['A', 'Irina K.', 'Refunds: hard cases', 'Lev M., Eva P.'], ['B', 'Pyotr L.', 'Integrations: statuses', 'Nina G.'], ['A', 'Irina K.', 'Exam, day 3', '']],
    callList: [['11:00', '1:1', 'Dina V.', 'Artyom S.'], ['15:30', 'corrective', 'Oleg N.', 'Lev M.']] },
  ru: { sheet: 'План обучения · Декабрь', path: ['Расширения', 'Dispatch'], ready: 'Готовый текст для чата', planFor: 'План на 08.12, вторник',
    tr: 'Обучения', calls: 'Звонки', trainees: 'Стажёры', date: 'Дата', today: 'Сегодня', tomorrow: 'Завтра', copy: 'Скопировать текст для чата', close: 'Закрыть',
    items: [['A', 'Ирина К.', 'Возвраты: сложные случаи', 'Лев М., Ева П.'], ['B', 'Пётр Л.', 'Интеграции: статусы', 'Нина Г.'], ['A', 'Ирина К.', 'Экзамен, день 3', '']],
    callList: [['11:00', '1:1', 'Дина В.', 'Артём С.'], ['15:30', 'корректирующий', 'Олег Н.', 'Лев М.']] },
};
function dispatch(lang) {
  const t = pick(DISPATCH, lang);
  const q = lang === 'ru' ? '«»' : '“”';
  const text = `<p class="ds-h">${I.cal}${e(t.planFor)}</p>
    <p class="ds-h">${I.cap}${e(t.tr)}</p>
    <ol class="ds-ol">${t.items.map(([trk, who, what, tn]) => `<li>${trk} · ${e(who)} — ${q[0]}${e(what)}${q[1]}${tn ? `<br>${e(t.trainees)}: ${e(tn)}` : ''}</li>`).join('')}</ol>
    <p class="ds-h">${I.phone}${e(t.calls)}</p>
    <ul class="ds-ul">${t.callList.map(([tm, k, a, b]) => `<li>${tm} ${e(a)} → ${e(b)} (${e(k)})</li>`).join('')}</ul>`;
  return `<div class="rb-ds">
    <div class="rb-w ds-sheet">
      <div class="rb-bar">${I.grid}<b>${e(t.sheet)}</b><span class="rb-path">${e(t.path[0])} → <b>${e(t.path[1])}</b></span></div>
      <div class="ds-cells">
        <div class="rb-card ds-text"><p class="rb-k">${e(t.ready)}</p>${text}</div>
      </div>
    </div>
    <aside class="rb-w ds-side">
      <div class="rb-bar"><span class="ds-logo">${I.arrow}</span><b>Dispatch</b><span class="rb-x" aria-hidden="true">×</span></div>
      <div class="ds-in">
        <p class="rb-k">${e(t.date)}</p>
        <div class="rb-chips"><span>${e(t.today)}</span><span class="on">${e(t.tomorrow)}</span><span>08.12.2026</span></div>
        <p class="rb-k">${e(t.tr)} · ${t.items.length}</p>
        <ul class="ds-list">${t.items.map(([trk, who, what, tn], i) => `<li><span class="ds-trk t-${trk}">${trk}</span><b>${i + 1}. ${e(what)}</b><span>${e(who)}${tn ? ' · ' + e(tn) : ''}</span></li>`).join('')}</ul>
        <p class="rb-k">${e(t.calls)} · ${t.callList.length}</p>
        <ul class="ds-list">${t.callList.map(([tm, k, a, b]) => `<li><b>${tm} · ${e(k)}</b><span>${e(a)} → ${e(b)}</span></li>`).join('')}</ul>
        <span class="rb-btn pri ds-copy">${e(t.copy)}</span>
      </div>
    </aside>
  </div>`;
}

// ---------- Knowledge base: the design system in both themes ----------
const DS = {
  en: { typo: 'Typography', body: 'Manrope — body text, 16/1.55', roles: 'Headings · lead · subhead · captions 11px', cl: 'Colours · light theme', cd: 'Colours · dark theme',
    badgesT: 'Type badges', badges: ['Article', 'Table', 'Hub', 'Course', 'In progress'], badgeNote: 'One meaning, one colour. A new type gets an unused colour.',
    dark: 'Dark theme', same: 'The same tokens', host: 'The theme comes from the host page', hostNote: 'data-color-mode attribute + MutationObserver', iconNote: 'Icons recolour through currentColor',
    tiles: 'Tile', tile1: 'Refund handling', region: 'Region 1', table: 'Content table', th: ['Status', 'Action'], rows: [['Pending', 'Check the amount in the report'], ['Declined', 'Tell the agent the reason']] },
  ru: { typo: 'Типографика', body: 'Manrope — основной текст, 16/1.55', roles: 'Заголовки · лид · подстрочник · подписи 11px', cl: 'Цвета · светлая тема', cd: 'Цвета · тёмная тема',
    badgesT: 'Бейджи типов', badges: ['Статья', 'Таблица', 'Хаб', 'Курс', 'В работе'], badgeNote: 'Один смысл — один цвет. Новый тип получает незанятый цвет.',
    dark: 'Тёмная тема', same: 'Те же токены', host: 'Тема берётся со страницы-хоста', hostNote: 'атрибут data-color-mode + MutationObserver', iconNote: 'Иконки перекрашиваются через currentColor',
    tiles: 'Плитка', tile1: 'Обработка возвратов', region: 'Регион 1', table: 'Таблица контента', th: ['Статус', 'Действие'], rows: [['Pending', 'Проверить сумму в отчёте'], ['Declined', 'Сообщить агенту причину']] },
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
  ru: { k1: 'Раздел 03 · Нагрузка', h1: 'Пик — вечер пятницы и выходные', days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], note: 'Нативная таблица: цвет ячеек меняется прямо в редакторе слайдов',
    k2: 'Приложение · библиотека блоков', h2: 'Блоки для сборки слайдов', b: ['KPI с дельтой', 'Текущее / цель', 'До / после', 'Скриншот в рамке', 'Вывод раздела', 'MVP квартала'], takeaway: 'Одна мысль, один факт' },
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
  ru: { chat: 'Вопросы · чат поддержки', online: 'бот онлайн', helped: 'Помогло?',
    msgs: [
      ['u', 'Артём С.', '<b class="tag">#DEP</b> Статус платежа — деньги списаны, депозит не зачислен. TID 48213'],
      ['b', 'Q&A Bot', 'Записал вопрос · тема «Статус платежа». Похожий ответ из FAQ: проверьте сумму в отчёте сверки и обновите статус.', 'rate'],
      ['u', 'Нина Г.', 'статус payout не меняется, что делать'],
      ['b', 'Q&A Bot', 'Добавьте тег в начало: <b class="tag">#DEP</b>, <b class="tag">#WD</b> или <b class="tag">#ESC</b>. Сообщение можно отредактировать — бот перечитает.'],
      ['r', 'Дина В. · старший', 'Нужна выписка от агента, без неё возвращаем в очередь.', 'Артём С.: #DEP Статус платежа — деньги списаны…'],
      ['b', 'Q&A Bot · 21:40', 'Ночной режим: ответ старшего будет утром. Оставьте комментарий в тикете <code>// waiting for senior</code>.'],
    ],
    sheet: 'Учёт вопросов · лист #DEP', th: ['Дата', 'Время', 'Автор', 'Вопрос', 'Тема', 'Ответил', 'Ответ'],
    rows: [['04.12', '14:20', 'Ева П.', 'TID 48213 — повторный вопрос', 'Статус платежа', '—', '—', 'rep'], ['04.12', '14:02', 'Артём С.', 'Деньги списаны, депозит не зачислен. TID 48213', 'Статус платежа', 'Дина В.', '14:11', 'note'], ['04.12', '13:47', 'Лев М.', 'Как вернуть деньги на закрытую карту', 'Возвраты', 'Q&A Bot (FAQ)', '13:47', ''], ['04.12', '13:15', 'Нина Г.', 'Нет чека у агента', 'Прочее', 'Олег Н.', '13:29', 'note']],
    arch: 'Архитектура без сервера', flow: ['Мессенджер · вебхук', 'Relay-скрипт · очередь', 'Скрипт таблицы · раз в минуту', 'Листы по тегам'],
    when: [['Днём', 'напоминание старшим, если нет ответа 20 минут'], ['Ночью', 'ссылка на статью, утром — сводка неотвеченных'], ['Понедельник', 'недельный дайджест для лидов']] },
};
function bot(lang) {
  const t = pick(BOT, lang);
  const msg = ([k, who, html, extra]) => `<li class="bt-m bt-${k}">${k === 'r' ? `<q>${e(extra)}</q>` : ''}<b>${e(who)}</b><p>${html}</p>${extra === 'rate' ? `<p class="bt-rate">${e(t.helped)} <span>${I.up}</span><span class="dn">${I.up}</span></p>` : ''}</li>`;
  return `<div class="rb-bt">
    <div class="rb-w bt-chat">
      <div class="rb-bar"><span class="bt-av">Q</span><b>${e(t.chat)}</b><span class="rb-path">${e(t.online)}</span></div>
      <ul class="bt-ms">${t.msgs.map(msg).join('')}</ul>
    </div>
    <div class="bt-side">
      <div class="rb-w bt-sheet">
        <div class="rb-bar"><b>${e(t.sheet)}</b></div>
        <div class="rb-scroll"><table class="rb-tb"><thead><tr>${t.th.map(h => `<th scope="col">${e(h)}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map(([d, tm, a, q, tp, ans, at, f]) => `<tr${f === 'rep' ? ' class="hl"' : ''}><td>${d}</td><td>${tm}</td><td>${e(a)}</td><td>${e(q)} <span class="rb-i${f === 'rep' ? ' acc' : ''}">${f === 'rep' ? I.rep : I.out}</span></td><td>${e(tp)}</td><td>${e(ans)}${f === 'note' ? ` <span class="rb-i">${I.note}</span>` : ''}</td><td>${at}</td></tr>`).join('')}</tbody></table></div>
      </div>
      <div class="rb-w bt-arch">
        <p class="rp-h">${e(t.arch)}</p>
        <ol class="bt-flow">${t.flow.map((f, i) => `<li>${i ? '<i aria-hidden="true">→</i>' : ''}<span>${e(f)}</span></li>`).join('')}</ol>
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
  ru: { title: 'Регламент KPI', edit: 'Режим редактирования', changed: 'Изменено', values: 'значения', code: 'Код для вики',
    nav: ['Общие положения', 'Расчётный период', 'Блок A · Дисциплина', 'Блок B · Тикеты', 'Блок C · Развитие', 'Блок D · Взаимодействие', 'Учёт отпусков', 'Доп. бонус'],
    kick: 'Блок B', h: 'Тикеты: объём и качество', lead: ['Уровень складывается из двух частей: объём за месяц — вес ', ', доля ошибок — вес ', '.'],
    calc: 'Калькулятор', tickets: 'Тикетов за месяц', norm: 'норма', errors: 'Ошибок', level: 'уровень блока B', bonus: 'премия по блоку',
    scale: 'Шкала качества', sh: ['Доля ошибок', 'Уровень', 'Премия'], upto: 'до', over: 'больше',
    pop: 'Норма тикетов', apply: 'Применить', applied: 'Применено', where: 'Изменится в 4 местах:',
    places: [['§4', 'Текст блока B'], ['§4', 'Калькулятор: подсказка нормы'], ['§7', 'Норма при отпуске (пропорция)'], ['§8', 'Порог доп. бонуса · 1 950 → 2 110']] },
};
// error-rate ceilings (%) → level, bonus; the calculator in rebuilds.js reads the same rows from the table
const SCALE = [[0.3, '+3', '25%'], [0.8, '+2', '18%'], [1.5, '+1', '10%'], [2.5, '0', '0%'], [Infinity, '−1', '−5%']];
function kpi(lang) {
  const t = pick(KPI, lang);
  const n = v => lang === 'ru' ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : v.toLocaleString('en-US');
  const range = (i) => {
    const lo = i ? SCALE[i - 1][0] : 0, hi = SCALE[i][0];
    const f = x => lang === 'ru' ? String(x).replace('.', ',') : String(x);
    return i === 0 ? `${t.upto} ${f(hi)}%` : hi === Infinity ? `${t.over} ${f(lo)}%` : `${f(lo)}–${f(hi)}%`;
  };
  return `<div class="rb-kp" data-kpi data-lang="${lang}">
    <div class="rb-w">
      <div class="kp-top"><b>${e(t.title)}</b><span class="kp-mode">${e(t.edit)}</span><span class="kp-ch">${e(t.changed)}: <b data-chg>3</b> ${e(t.values)}</span><span class="rb-btn pri">${e(t.code)}</span></div>
      <div class="kp-b">
        <ol class="kp-nav">${t.nav.map((x, i) => `<li${i === 3 ? ' class="on"' : ''}>${i + 1}. ${e(x)}</li>`).join('')}</ol>
        <div class="kp-main">
          <p class="rb-k acc">${e(t.kick)}</p>
          <p class="kp-h">${e(t.h)}</p>
          <p class="kp-lead">${e(t.lead[0])}<mark>60%</mark>${e(t.lead[1])}<mark>40%</mark>${e(t.lead[2])}</p>
          <div class="kp-g">
            <div class="kp-calc">
              <p class="rp-h">${e(t.calc)}</p>
              <label class="rb-k" for="kp-t-${lang}">${e(t.tickets)}</label>
              <div class="kp-in"><input id="kp-t-${lang}" type="number" inputmode="numeric" min="0" value="1450" data-tickets><span class="kp-norm">${e(t.norm)} <mark data-norm>${n(1200)}</mark></span></div>
              <label class="rb-k" for="kp-e-${lang}">${e(t.errors)}</label>
              <div class="kp-in"><input id="kp-e-${lang}" type="number" inputmode="numeric" min="0" value="9" data-errors></div>
              <p class="kp-res" aria-live="polite"><b data-level>+2</b><span>${e(t.level)}<small>${e(t.bonus)}: <span data-bonus>18%</span></small></span></p>
            </div>
            <div class="kp-scale">
              <p class="rp-h">${e(t.scale)}</p>
              <table class="rb-tb"><thead><tr>${t.sh.map(h => `<th scope="col">${e(h)}</th>`).join('')}</tr></thead>
              <tbody>${SCALE.map(([max, lv, b], i) => `<tr data-max="${max}" data-lv="${lv}" data-b="${b}"${i === 1 ? ' class="hl"' : ''}><td>${range(i)}</td><td>${lv}</td><td>${b}</td></tr>`).join('')}</tbody></table>
            </div>
          </div>
          <div class="kp-pop">
            <p class="rb-k">${e(t.pop)}</p>
            <div class="kp-pin"><span>${n(1200)} → ${n(1300)}</span><button type="button" class="rb-btn pri" data-apply data-done="${e(t.applied)}">${e(t.apply)}</button></div>
            <p class="kp-where">${e(t.where)}</p>
            <ul>${t.places.map(([s, x]) => `<li><span>${s}</span>${e(x)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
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
  ru: { kick: 'Стандарт рабочего текста', h: 'Анонс изменения процесса: до и после', before: 'До', after: 'После',
    beforeHtml: 'Уважаемые коллеги! <s>Доводим до вашего сведения, что в целях оптимизации</s> процесса <s>была произведена</s> доработка статьи. <s>Наблюдается</s> ошибка при корректировке ордера, <s>в связи с чем</s> в статье <s>«Обработка статуса»</s> в блоке Финал 1 через multiexcerpt <s>был добавлен</s> новый раздел, который также подтягивается в связанные статьи…',
    err: 'Ошибка «Не удалось перевести в статус Успех»', errT: 'Если ордер уже обработан агентом, корректировка завершается ошибкой.',
    todo: 'Что делать:', steps: ['Откройте отчёт <b>Пересчёт депозитов</b>.', 'Сверьте <code>Факт-сумму</code> с суммой в транзакции.', 'Исправьте сумму и обновите страницу.'], more: 'Подробно — в статье «Корректировка ордеров».',
    rules: [['Жанр решает', 'Инструкция — повелительное наклонение без эмоций. Анонс — авторский голос.'], ['Глагол, не существительное', '«проверить», а не «произвести проверку».'], ['Условие до действия', '«Если поля заполнены, нажмите Отправить».'], ['Один объект — один термин', 'Без синонимов: «вывод», а не «заявка / запрос / транзакция».'], ['Нумерация — только шаги', 'Перечисления — маркерами.'], ['Оформление по смыслу', 'Жирный — элементы интерфейса, моноширинный — данные для копирования.'], ['Читателю — только нужное', 'Операторам — что изменилось и где читать. Без устройства статей.'], ['Проверка перед отправкой', 'Можно ли понять иначе? Можно ли короче? Ясен ли следующий шаг?']],
    fm: [['Система регулярных форматов', 'Каналы разделены по аудитории: специалистам — что изменилось и где читать, команде — дайджесты и разборы.'], ['Вторник', '«Топ прецедентов»: неожиданный вопрос недели или волна похожих вопросов'], ['Пятница', 'Недельный дайджест: изменения процессов и обновления статей'], ['1-й рабочий день', 'Месячный дайджест, проверка старшим до публикации']] },
};
function writing(lang) {
  const t = pick(WR, lang);
  return `<div class="rb-wr">
    <div class="wr-hd"><p class="rb-k acc">${e(t.kick)}</p><p class="kp-h">${e(t.h)}</p></div>
    <div class="wr-ba">
      <div class="rb-w wr-b"><p class="wr-t"><i></i>${e(t.before)}</p><p class="wr-old">${t.beforeHtml}</p></div>
      <div class="rb-w wr-a"><p class="wr-t"><i></i>${e(t.after)}</p>
        <p class="wr-err">${I.warn}<b>${e(t.err)}</b></p><p>${e(t.errT)}</p>
        <p class="wr-todo">${e(t.todo)}</p><ol>${t.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        <p class="wr-more">${I.arrow}${e(t.more)}</p></div>
    </div>
    <ol class="wr-rules">${t.rules.map(([b, x]) => `<li><b>${e(b)}</b><span>${e(x)}</span></li>`).join('')}</ol>
    <ul class="wr-fm">${t.fm.map(([b, x], i) => `<li${i ? '' : ' class="on"'}><b>${e(b)}</b><span>${e(x)}</span></li>`).join('')}</ul>
  </div>`;
}

// ---------- One-to-ones: the Pulse call window ----------
const PULSE = {
  en: { sub: 'Regular 1:1 call', who: 'Dina V. holds a call with Artyom S.', period: 'Period · November', kpi: 'KPI for the month', good: 'Good', last: 'last month 9.1',
    bands: ['Critical', 'Attention', 'Standard', 'Good', 'Excellent'], params: 'Parameters · this month / last month',
    p: [['Tickets', 78, 64, '+3.2'], ['Quality', 66, 70, '+2.1'], ['Chat questions', 52, 40, '+1.4'], ['Discipline', 90, 88, '+2.0'], ['Growth', 44, 30, '+0.9'], ['Collaboration', 60, 62, '+2.8']],
    fb: 'Feedback for the employee', fbT: 'Processing got faster, no errors in refunds. Next step: work through hard cases with a mentor and take on one trainee session.',
    cm: 'Comment for seniors', cmT: 'Ready for a wider area of responsibility from January.',
    hist: 'Call history', h: [['October', 'training on the new process'], ['September', 'corrective call: refunds'], ['August', 'regular call']],
    prev: 'Last month · October', prevT: 'Tickets below the norm in the first week, then steady. Errors: 2, both reviewed.', draft: 'Save draft', finish: 'Finish the call' },
  ru: { sub: 'Регулярный звонок 1:1', who: 'Дина В. проводит звонок с Артёмом С.', period: 'Период · Ноябрь', kpi: 'KPI за месяц', good: 'Хорошо', last: 'прошлый месяц 9,1',
    bands: ['Критично', 'Внимание', 'Стандарт', 'Хорошо', 'Отлично'], params: 'Параметры · текущий / прошлый месяц',
    p: [['Тикеты', 78, 64, '+3,2'], ['Качество', 66, 70, '+2,1'], ['Вопросы в чатах', 52, 40, '+1,4'], ['Дисциплина', 90, 88, '+2,0'], ['Развитие', 44, 30, '+0,9'], ['Взаимодействие', 60, 62, '+2,8']],
    fb: 'Обратная связь для сотрудника', fbT: 'Скорость обработки выросла, ошибок в возвратах нет. Следующий шаг — разобрать сложные кейсы с наставником и взять одно обучение стажёров.',
    cm: 'Комментарий для старших', cmT: 'Готов к расширению зоны ответственности с января.',
    hist: 'История звонков', h: [['Октябрь', 'обучение по новому процессу'], ['Сентябрь', 'корректирующий звонок: возвраты'], ['Август', 'регулярный звонок']],
    prev: 'Прошлый месяц · Октябрь', prevT: 'Тикеты ниже нормы в первую неделю, затем стабильно. Ошибки — 2, обе разобраны.', draft: 'Сохранить черновик', finish: 'Завершить звонок' },
};
function pulse(lang) {
  const t = pick(PULSE, lang);
  const val = lang === 'ru' ? '12,4' : '12.4';
  // the scale runs from −9 to 20; 12.4 sits at (12.4 + 9) / 29
  return `<div class="rb-pl"><div class="rb-w">
    <div class="pl-top"><span class="pl-logo">${I.pulse}</span><div><b class="pl-name">Pulse</b><span>${e(t.sub)}</span><span>${e(t.who)}</span></div><span class="rb-path">${e(t.period)}</span></div>
    <div class="pl-g">
      <div class="pl-l">
        <div class="rb-card">
          <p class="rb-k">${e(t.kpi)}</p>
          <p class="pl-kpi"><b>${val}</b><span>${e(t.good)}</span><small>${e(t.last)} ↑</small></p>
          <div class="pl-scale" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><b style="left:${((12.4 + 9) / 29 * 100).toFixed(1)}%"></b></div>
          <p class="pl-bands"><span>−9 ${e(t.bands[0])}</span>${t.bands.slice(1).map(b => `<span>${e(b)}</span>`).join('')}<span>20</span></p>
        </div>
        <div class="rb-card">
          <p class="rb-k">${e(t.params)}</p>
          <ul class="pl-p">${t.p.map(([k, a, b, d]) => `<li><span>${e(k)}</span><i aria-hidden="true"><i style="width:${a}%"></i><i style="width:${b}%"></i></i><b>${d}</b></li>`).join('')}</ul>
        </div>
      </div>
      <div class="pl-r">
        <p class="rb-k">${e(t.fb)}</p><p class="pl-f">${e(t.fbT)}</p>
        <p class="rb-k">${e(t.cm)}</p><p class="pl-f">${e(t.cmT)}</p>
        <p class="rb-k">${e(t.hist)}</p><ul class="pl-f pl-h">${t.h.map(([m, x]) => `<li><b>${e(m)}</b> · ${e(x)}</li>`).join('')}</ul>
        <p class="rb-k">${e(t.prev)}</p><p class="pl-prev">${e(t.prevT)}</p>
      </div>
    </div>
    <div class="pl-act"><span class="rb-btn">${e(t.draft)}</span><span class="rb-btn pri">${e(t.finish)}</span></div>
  </div></div>`;
}

const REBUILDS = { 'work-dispatch': dispatch, 'work-design-system': designSystem, 'work-report': report, 'work-bot': bot, 'work-kpi': kpi, 'work-writing': writing, 'work-pulse': pulse };
export const hasRebuild = name => name in REBUILDS;
export const rebuild = (name, lang) => REBUILDS[name](lang);
