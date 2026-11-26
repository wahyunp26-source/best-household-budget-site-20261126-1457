// charts.js — hand-rolled SVG charts (no libraries): the cash-flow bars,
// the spending donut and the goal rings the site draws.

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Grouped income/expense bars for a series of {month, income, expenses}.
export function cashflowChart(series, width = 640, height = 250) {
  const padL = 8, padR = 8, padT = 18, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const max = Math.max(...series.map((s) => Math.max(s.income, s.expenses))) * 1.12;
  const groupW = plotW / series.length;
  const barW = Math.min(30, groupW / 3.4);
  let out = `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Monthly cash flow chart">`;
  series.forEach((s, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const ih = (s.income / max) * plotH;
    const eh = (s.expenses / max) * plotH;
    const base = padT + plotH;
    out += `<rect x="${(gx - barW - 3).toFixed(1)}" y="${(base - ih).toFixed(1)}" width="${barW}" height="${ih.toFixed(1)}" rx="4" fill="#0e7c66"/>`;
    out += `<rect x="${(gx + 3).toFixed(1)}" y="${(base - eh).toFixed(1)}" width="${barW}" height="${eh.toFixed(1)}" rx="4" fill="#e8a13a"/>`;
    out += `<text x="${gx}" y="${base + 20}" text-anchor="middle" class="chart-label">${esc(s.month)}</text>`;
  });
  out += `<line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="#d8dee6" stroke-width="1"/>`;
  out += '</svg>';
  return out;
}

// Donut of {label, value, color} slices with a hole label in the middle.
export function donutChart(slices, centerTop, centerBottom, size = 230) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const r = size / 2 - 6;
  const cx = size / 2, cy = size / 2;
  const inner = r * 0.62;
  let angle = -Math.PI / 2;
  let out = `<svg viewBox="0 0 ${size} ${size}" class="chart" role="img" aria-label="Spending by category chart">`;
  for (const s of slices) {
    const sweep = (s.value / total) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    angle = a1;
    if (s.value <= 0) continue;
    const large = sweep > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    out += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${s.color}"/>`;
  }
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-top">${esc(centerTop)}</text>`;
  out += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-bottom">${esc(centerBottom)}</text>`;
  out += '</svg>';
  return out;
}

// A circular progress ring for a savings goal, 0..1 filled.
export function progressRing(ratio, color, size = 92, label = '') {
  const stroke = 9;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const filled = Math.max(0, Math.min(1, ratio)) * c;
  return `<svg viewBox="0 0 ${size} ${size}" class="ring" role="img" aria-label="${esc(label)}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#e6ebef" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"
      stroke-dasharray="${filled.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    <text x="${size / 2}" y="${size / 2 + 6}" text-anchor="middle" class="ring-label">${esc(label)}</text>
  </svg>`;
}

// A horizontal budget bar: spent against budget, red past 100%.
export function budgetBar(ratio, color) {
  const pct = Math.max(0, Math.min(1, ratio)) * 100;
  const barColor = ratio > 1 ? '#c0392b' : color;
  const over = ratio > 1 ? `<span class="bar-over" style="width:${Math.min(8, (ratio - 1) * 100)}%"></span>` : '';
  return `<span class="bar"><span class="bar-fill" style="width:${pct}%;background:${barColor}"></span>${over}</span>`;
}
