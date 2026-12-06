// Diagrams for the work cases, drawn as inline SVG so they take the page's colours in both themes
// (classes are styled in site.css under "work cases"). Wide diagrams come in two drawings:
// .dg-w for tablets and up, .dg-n for phones; CSS shows one.
import { esc } from './layout.mjs';

// Greedy word wrap; widths are estimated from the character count (Inter, ~0.55em per glyph).
function wrap(text, maxChars) {
  const lines = [];
  let cur = '';
  for (const w of String(text).split(' ')) {
    if (cur && (cur + ' ' + w).length > maxChars) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
}
const tx = (x, y, text, cls, max = 999, lh = 1.4) => {
  const lines = wrap(text, max);
  return `<text x="${x}" y="${y}" class="${cls}">${lines.map((l, i) => `<tspan x="${x}"${i ? ` dy="${lh}em"` : ''}>${esc(l)}</tspan>`).join('')}</text>`;
};
const svg = (w, h, inner, cls, label) =>
  `<svg class="dg ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMinYMin meet">${inner}</svg>`;
const both = (wide, narrow) => `<div class="dgw">${wide}${narrow}</div>`;
const arrowHead = (x, y, dir = 'r') => {
  const d = { r: `M${x - 9} ${y - 6}L${x} ${y}L${x - 9} ${y + 6}`, d: `M${x - 6} ${y - 9}L${x} ${y}L${x + 6} ${y - 9}` }[dir];
  return `<path d="${d}" class="sk" fill="none"/>`;
};

// ---------- Trainee path: five stages on one line, the numbers on a bracket over it ----------
export function traineePath(d) {
  const steps = d.steps;
  const head = (x, y, anchorEnd) => `<text x="${x}" y="${y}" class="lbl"${anchorEnd ? ' text-anchor="end"' : ''}><tspan class="big">22</tspan><tspan dx="10">${esc(d.flows)}</tspan><tspan dx="28" class="big">77</tspan><tspan dx="10">${esc(d.trained)}</tspan></text>`;
  const node = (cx, cy, i) => {
    const gate = i === 3, last = i === steps.length - 1;
    return `<circle cx="${cx}" cy="${cy}" r="${gate ? 13 : 10}" class="${gate ? 'acc' : last ? 'ink' : 'pap sk'}"/>` +
      (gate ? `<circle cx="${cx}" cy="${cy}" r="21" class="ska" fill="none"/>` : '');
  };

  // wide: 1200 × 290
  const W = 1200, col = 236, y0 = 150;
  let w = head(0, 40);
  w += `<path d="M2 84V70H${W - 2}V84" class="sk" fill="none"/>`;
  w += `<path d="M10 ${y0}H${W - 4}" class="sk2" fill="none"/>${arrowHead(W - 2, y0)}`;
  steps.forEach((s, i) => {
    const x = 10 + i * col;
    w += node(x, y0, i);
    w += `<text x="${x - 10}" y="${y0 + 52}" class="num">0${i + 1}</text>`;
    w += tx(x - 10, y0 + 80, s.b, 'tt', 24);
    w += tx(x - 10, y0 + 106, s.s, 'ts', 27);
  });
  const wide = svg(W, 300, w, 'dg-w', d.label);

  // narrow: 360 wide, a vertical line
  let n = `<text x="0" y="34" class="lbl"><tspan class="big">22</tspan><tspan dx="8">${esc(d.flows)}</tspan></text>`;
  n += `<text x="0" y="78" class="lbl"><tspan class="big">77</tspan><tspan dx="8">${esc(d.trained)}</tspan></text>`;
  const top = 128, step = 100;
  n += `<path d="M14 ${top}V${top + step * (steps.length - 1) + 30}" class="sk2" fill="none"/>${arrowHead(14, top + step * (steps.length - 1) + 34, 'd')}`;
  steps.forEach((s, i) => {
    const y = top + i * step;
    n += node(14, y, i);
    n += tx(50, y + 6, s.b, 'tt', 30);
    n += tx(50, y + 32, s.s, 'ts', 34);
  });
  const narrow = svg(360, top + step * (steps.length - 1) + 60, n, 'dg-n', d.label);
  return both(wide, narrow);
}

// ---------- Knowledge base: before and after ----------
// A page shape: a rectangle with a header bar and text lines.
const page = (x, y, w, h, { cls = 'pap sk', bar = 'f2', lines = 3, tilt = 0, dash = false } = {}) => {
  let s = `<g${tilt ? ` transform="rotate(${tilt} ${x + w / 2} ${y + h / 2})"` : ''}>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="${cls}"${dash ? ' stroke-dasharray="4 4"' : ''}/>`;
  if (bar) s += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${Math.min(14, h / 4)}" rx="3" class="${bar}"/>`;
  for (let i = 0; i < lines; i++) {
    const ly = y + 24 + i * 11;
    if (ly > y + h - 8) break;
    s += `<rect x="${x + 8}" y="${ly}" width="${(w - 16) * (i % 2 ? .62 : .86)}" height="4" rx="2" class="ln"/>`;
  }
  return s + '</g>';
};

function kbBefore(d, x0, y0, w) {
  let s = `<text x="${x0}" y="${y0}" class="kk">${esc(d.before)}</text>`;
  s += tx(x0, y0 + 30, d.beforeT, 'tt', Math.floor(w / 9.5));
  const cy = y0 + 76, cw = (w - 32) / 3;
  // three teams, three habits: different widths, offsets, a dashed one, a tilted one
  const looks = [
    [{ dx: 0, dy: 0, w: .9, h: 70 }, { dx: .1, dy: 82, w: .7, h: 54, tilt: -3 }, { dx: 0, dy: 148, w: .8, h: 40 }],
    [{ dx: .05, dy: 10, w: .7, h: 88, dash: true }, { dx: .25, dy: 110, w: .75, h: 64, bar: '' }],
    [{ dx: 0, dy: 0, w: .55, h: 50 }, { dx: .45, dy: 30, w: .55, h: 50, tilt: 4 }, { dx: .1, dy: 96, w: .85, h: 82, bar: 'acc2' }],
  ];
  looks.forEach((pp, t) => {
    const cx = x0 + t * (cw + 16);
    pp.forEach(p => { s += page(cx + p.dx * cw, cy + p.dy, cw * p.w, p.h, { tilt: p.tilt, dash: p.dash, bar: p.bar === undefined ? 'f2' : p.bar, lines: 4 }); });
    s += `<text x="${cx}" y="${cy + 214}" class="ts">${esc(d.team)} ${t + 1}</text>`;
  });
  s += `<text x="${x0}" y="${cy + 246}" class="ts mut">${esc(d.move)}</text>`;
  return s;
}

function kbAfter(d, x0, y0, w) {
  let s = `<text x="${x0}" y="${y0}" class="kk acct">${esc(d.after)}</text>`;
  s += tx(x0, y0 + 30, d.afterT, 'tt', Math.floor(w / 9.5));
  const cy = y0 + 76;
  const side = w >= 400 ? 96 : 0;          // the ready-blocks palette sits on the right when there is room
  const iw = w - side - (side ? 20 : 0);
  const hw = (iw - 24) / 3;
  s += `<text x="${x0}" y="${cy - 8}" class="ts">${esc(d.hubs)}</text>`;
  for (let i = 0; i < 3; i++) s += page(x0 + i * (hw + 12), cy, hw, 62, { bar: 'acc', lines: 3 });
  s += `<text x="${x0}" y="${cy + 92}" class="ts">${esc(d.articles)}</text>`;
  for (let i = 0; i < 4; i++) {
    const aw = (iw - 36) / 4;
    s += page(x0 + i * (aw + 12), cy + 100, aw, 70, { bar: 'f2', lines: 4 });
  }
  s += `<rect x="${x0}" y="${cy + 186}" width="${iw}" height="30" rx="4" class="ink"/>`;
  s += `<text x="${x0 + 12}" y="${cy + 206}" class="ts inv">${esc(d.css)}</text>`;
  const bx = side ? x0 + iw + 20 : x0, by = side ? cy - 8 : cy + 250;
  s += `<text x="${bx}" y="${by}" class="ts">${esc(d.blocks)}</text>`;
  const shapes = side
    ? [[0, 8, 96, 22], [0, 38, 44, 44], [52, 38, 44, 44], [0, 90, 96, 14], [0, 112, 96, 14], [0, 134, 70, 36]]
    : [[0, 10, 60, 30], [68, 10, 30, 30], [106, 10, 80, 14], [106, 28, 80, 12], [194, 10, 50, 30]];
  shapes.forEach(([x, y, ww, hh], i) => { s += `<rect x="${bx + x}" y="${by + y}" width="${ww}" height="${hh}" rx="3" class="${i === 0 ? 'acc' : 'pap sk'}"/>`; });
  return s;
}

export function kbBeforeAfter(d) {
  const wide = svg(1200, 360,
    kbBefore(d, 0, 24, 470) +
    `<path d="M520 190H640" class="sk2" fill="none"/>${arrowHead(642, 190)}` +
    kbAfter(d, 690, 24, 510), 'dg-w', d.label);
  const narrow = svg(360, 820,
    kbBefore(d, 0, 24, 360) +
    `<path d="M180 370V408" class="sk2" fill="none"/>${arrowHead(180, 410, 'd')}` +
    kbAfter(d, 0, 450, 360), 'dg-n', d.label);
  return both(wide, narrow);
}

// ---------- Tools: a sketch of a ticket page with the seven places marked ----------
export function ticketSketch(d) {
  const mark = (x, y, n) => `<g class="mk"><circle cx="${x}" cy="${y}" r="13" class="acc"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="mkn">${n}</text></g>`;
  const bar = (x, y, w, cls = 'ln') => `<rect x="${x}" y="${y}" width="${w}" height="6" rx="3" class="${cls}"/>`;
  let s = '';
  // window
  s += `<rect x="1" y="1" width="478" height="518" rx="10" class="pap sk"/>`;
  s += `<path d="M1 11a10 10 0 0 1 10-10h458a10 10 0 0 1 10 10v27H1z" class="f2"/><path d="M1 38H479" class="sk" fill="none"/>`;
  [16, 32, 48].forEach(x => { s += `<circle cx="${x}" cy="19" r="4.5" class="ln"/>`; });
  // 6: the page theme
  s += `<circle cx="412" cy="19" r="8" class="sk" fill="none"/><path d="M412 11a8 8 0 0 1 0 16z" class="ink"/>`;
  s += mark(446, 19, 6);
  // 1: filters with dates
  s += `<text x="16" y="66" class="ts">${esc(d.filters)}</text>`;
  s += `<rect x="16" y="76" width="112" height="28" rx="4" class="pap sk"/><text x="26" y="95" class="mono">01.10.2026</text>`;
  s += `<rect x="136" y="76" width="112" height="28" rx="4" class="pap sk"/><text x="146" y="95" class="mono">31.10.2026</text>`;
  s += mark(268, 90, 1);
  // left column: the ticket
  s += `<text x="16" y="134" class="ts">${esc(d.ticket)}</text>`;
  s += `<rect x="16" y="142" width="268" height="92" rx="4" class="pap sk"/>`;
  s += bar(28, 156, 220) + `<rect x="26" y="168" width="200" height="12" rx="2" class="hl"/>` + bar(28, 171, 196) + bar(28, 188, 236) + `<rect x="26" y="200" width="160" height="12" rx="2" class="hl"/>` + bar(28, 203, 156);
  s += `<text x="276" y="226" text-anchor="end" class="mono mut">142</text>`;
  s += mark(296, 156, 2);
  // 7: attachments
  s += `<text x="16" y="262" class="ts">${esc(d.files)}</text>`;
  [16, 72, 128].forEach((x, i) => { s += `<rect x="${x}" y="270" width="48" height="40" rx="4" class="${i === 1 ? 'f2 ska' : 'f2'}"/>`; });
  s += `<circle cx="96" cy="288" r="7" class="sk" fill="none"/><path d="M101 293l6 6" class="sk" fill="none"/>`;
  s += mark(196, 290, 7);
  // 5: history with an admin login and the name on hover
  s += `<text x="16" y="338" class="ts">${esc(d.history)}</text>`;
  [346, 370, 394].forEach((y, i) => {
    s += `<rect x="16" y="${y}" width="268" height="20" rx="3" class="${i === 1 ? 'f2' : 'pap'}"/>`;
    s += `<text x="24" y="${y + 14}" class="mono${i === 1 ? '' : ' mut'}">${esc(d.admin)}_${[12, 47, 9][i]}</text>` + (i === 1 ? '' : bar(150, y + 7, 110 - i * 20));
  });
  s += `<rect x="150" y="371" width="104" height="18" rx="3" class="ink"/><text x="160" y="384" class="mono inv">${esc(d.name)}</text>`;
  s += mark(296, 380, 5);
  // 3: close and template comment
  s += `<rect x="16" y="436" width="100" height="34" rx="6" class="pap sk"/><text x="30" y="458" class="ts">${esc(d.template)}</text>`;
  s += `<rect x="126" y="436" width="96" height="34" rx="6" class="ink"/><text x="140" y="458" class="ts inv">${esc(d.close)}</text>`;
  s += mark(240, 453, 3);
  // 4: back office panel with limits
  s += `<rect x="316" y="128" width="148" height="342" rx="6" class="f2"/>`;
  s += `<text x="326" y="150" class="ts">${esc(d.office)}</text>`;
  [168, 186, 204].forEach(y => { s += bar(326, y, 110); });
  s += `<rect x="322" y="222" width="136" height="22" rx="3" class="hl"/><text x="328" y="237" class="mono">${esc(d.method)}</text>`;
  s += `<rect x="322" y="252" width="136" height="58" rx="4" class="pap ska"/><text x="330" y="270" class="ts">${esc(d.limits)}</text>` + bar(330, 280, 60) + bar(330, 294, 44);
  [330, 348, 366].forEach(y => { s += bar(326, y, 100); });
  s += mark(446, 146, 4);
  return svg(480, 520, s, 'dg-t', d.label);
}

// ---------- KPI: blocks of points → a level scale → a bonus table ----------
function kpiBlocks(d, x0, y0, w) {
  let s = tx(x0, y0, d.blocks, 'tt', 40);
  const bw = (w - 36) / 4;
  for (let b = 0; b < 4; b++) {
    const bx = x0 + b * (bw + 12);
    s += `<rect x="${bx}" y="${y0 + 22}" width="${bw}" height="${bw}" rx="6" class="pap sk"/>`;
    s += `<text x="${bx + 10}" y="${y0 + 42}" class="num">${b + 1}</text>`;
    const r = Math.min(7, bw / 14);
    for (let p = 0; p < 5; p++) s += `<circle cx="${bx + bw * (p + 1) / 6}" cy="${y0 + 22 + bw * .62}" r="${r}" class="${b === 0 ? 'acc' : 'ink'}"/>`;
  }
  return s;
}
function kpiScale(d, x0, y0, w, h) {
  let s = tx(x0, y0, d.scale, 'tt', 40);
  s += `<path d="M${x0} ${y0 + 22 + h}L${x0 + w} ${y0 + 22}V${y0 + 22 + h}z" class="f2"/>`;
  s += `<path d="M${x0} ${y0 + 22 + h}L${x0 + w} ${y0 + 22}" class="ska" fill="none"/>`;
  s += `<path d="M${x0} ${y0 + 22 + h}H${x0 + w}" class="sk" fill="none"/>`;
  s += `<text x="${x0}" y="${y0 + 44 + h}" class="ts mut">${esc(d.low)}</text><text x="${x0 + w}" y="${y0 + 44 + h}" text-anchor="end" class="ts mut">${esc(d.high)}</text>`;
  return s;
}
function kpiBonus(d, x0, y0, w, h) {
  let s = tx(x0, y0, d.bonus, 'tt', 40);
  const rows = 5, rh = h / rows;
  s += `<rect x="${x0}" y="${y0 + 22}" width="${w}" height="${h}" rx="6" class="pap sk"/>`;
  s += `<path d="M${x0 + 1} ${y0 + 28}a5 5 0 0 1 5 -5h${w - 12}a5 5 0 0 1 5 5v${rh - 7}H${x0 + 1}z" class="ink"/>`;
  for (let r = 2; r < rows; r++) s += `<path d="M${x0} ${y0 + 22 + r * rh}H${x0 + w}" class="sk" fill="none"/>`;
  s += `<path d="M${x0 + w * .42} ${y0 + 22 + rh}V${y0 + 22 + h}" class="sk" fill="none"/>`;
  for (let r = 1; r < rows; r++) s += `<rect x="${x0 + 10}" y="${y0 + 22 + r * rh + rh / 2 - 3}" width="${w * .42 - 24}" height="6" rx="3" class="ln"/><rect x="${x0 + w * .42 + 10}" y="${y0 + 22 + r * rh + rh / 2 - 3}" width="${(w * .58 - 24) * (.4 + r * .15)}" height="6" rx="3" class="${r === rows - 1 ? 'acc' : 'ln'}"/>`;
  return s;
}
export function kpiFlow(d) {
  const wide = svg(1200, 230,
    kpiBlocks(d, 0, 24, 440) +
    `<path d="M466 130H530" class="sk2" fill="none"/>${arrowHead(532, 130)}` +
    kpiScale(d, 560, 24, 260, 140) +
    `<path d="M846 130H910" class="sk2" fill="none"/>${arrowHead(912, 130)}` +
    kpiBonus(d, 940, 24, 260, 140), 'dg-w', d.label);
  const narrow = svg(360, 640,
    kpiBlocks(d, 0, 24, 360) +
    `<path d="M180 150V196" class="sk2" fill="none"/>${arrowHead(180, 198, 'd')}` +
    kpiScale(d, 0, 236, 360, 120) +
    `<path d="M180 418V454" class="sk2" fill="none"/>${arrowHead(180, 456, 'd')}` +
    kpiBonus(d, 0, 486, 360, 130), 'dg-n', d.label);
  return both(wide, narrow);
}
