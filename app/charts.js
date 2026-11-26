// Charts: small inline-SVG builders. No libraries, no network — the SVG is
// written straight into the page, so the figures are always the live ones.
import { money } from './store.js';

export function donut(rows, size = 180) {
  const total = rows.reduce((sum, r) => sum + r.amount, 0);
  if (total <= 0) return '<p class="empty">No spending yet this month.</p>';
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 14;
  const inner = radius - 26;
  let angle = -Math.PI / 2;
  let arcs = '';
  for (const row of rows) {
    const sweep = (row.amount / total) * Math.PI * 2;
    const large = sweep > Math.PI ? 1 : 0;
    const x1 = cx + radius * Math.cos(angle);
    const y1 = cy + radius * Math.sin(angle);
    const x2 = cx + radius * Math.cos(angle + sweep);
    const y2 = cy + radius * Math.sin(angle + sweep);
    const ix1 = cx + inner * Math.cos(angle);
    const iy1 = cy + inner * Math.sin(angle);
    const ix2 = cx + inner * Math.cos(angle + sweep);
    const iy2 = cy + inner * Math.sin(angle + sweep);
    arcs += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix1.toFixed(1)} ${iy1.toFixed(1)} Z" fill="${row.color}"><title>${row.label}: ${money(row.amount)}</title></path>`;
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total ${money(total)}">${arcs}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#24312a">${money(total)}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5b6a60">spent</text></svg>`;
}

export function monthBars(months, height = 150) {
  // months: [{ label, income, spending }] — paired bars, income green, spending amber.
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.spending]));
  const barW = 26;
  const gap = 8;
  const groupW = barW * 2 + gap + 34;
  const width = months.length * groupW + 20;
  const base = height - 26;
  let bars = '';
  months.forEach((m, i) => {
    const x = 14 + i * groupW;
    const ih = Math.max(2, Math.round((m.income / max) * (height - 46)));
    const sh = Math.max(2, Math.round((m.spending / max) * (height - 46)));
    bars += `<rect x="${x}" y="${base - ih}" width="${barW}" height="${ih}" rx="3" fill="#1e5c46"><title>${m.label} income ${money(m.income)}</title></rect>`;
    bars += `<rect x="${x + barW + gap}" y="${base - sh}" width="${barW}" height="${sh}" rx="3" fill="#d98e1f"><title>${m.label} spending ${money(m.spending)}</title></rect>`;
    bars += `<text x="${x + barW}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5b6a60">${m.label}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Income versus spending by month">${bars}<line x1="10" y1="${base}" x2="${width - 6}" y2="${base}" stroke="#e4dccb" stroke-width="1"/></svg>
  <p class="muted" style="font-size:.85rem"><span class="dot" style="background:#1e5c46"></span> Income &nbsp; <span class="dot" style="background:#d98e1f"></span> Spending</p>`;
}
