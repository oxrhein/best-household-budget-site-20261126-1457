// Hearth Ledger — chart builders and money formatting.
// Charts are plain inline SVG drawn from the numbers, so the site needs no
// chart library and no network request.

export function money(amount) {
  const n = Number(amount) || 0;
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(amount) {
  const n = Number(amount) || 0;
  if (Math.abs(n) >= 1000) return "$" + Math.round(n / 100) / 10 + "k";
  return "$" + Math.round(n);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

// A donut chart of category shares. Returns an SVG string with a hole in the
// middle that shows the total in the centre.
export function donutChart(slices, total, size = 190) {
  const radius = size / 2;
  const thickness = 30;
  const r = radius - thickness / 2;
  const cx = radius;
  const cy = radius;
  let offset = 0;
  let arcs = "";
  for (const slice of slices) {
    const share = total > 0 ? slice.value / total : 0;
    const length = share * 2 * Math.PI * r;
    const gap = share > 0 ? 2 : 0;
    arcs += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${slice.color}" stroke-width="${thickness}" stroke-dasharray="${Math.max(length - gap, 0)} ${2 * Math.PI * r}" stroke-dashoffset="${-offset}" />`;
    offset += length;
  }
  const centre = `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#0c3a1f" font-family="Georgia, serif">${moneyShort(total)}</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5b6b62">spent</text>`;
  return `<svg class="donut" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending breakdown donut chart">${arcs}${centre}</svg>`;
}

// A vertical bar chart. Each entry: { label, value, color, note }.
// Values are scaled to the tallest bar; zero values still get a 3px stub.
export function barChart(entries, height = 170) {
  const max = Math.max(...entries.map((e) => e.value), 1);
  const cols = entries.map((e) => {
    const h = Math.max(Math.round((e.value / max) * (height - 34)), 3);
    return `<div class="bar-col"><span class="bar-value">${moneyShort(e.value)}</span>`
      + `<div class="bar" style="height:${h}px;background:${e.color}"></div>`
      + `<span class="bar-label">${e.label}</span></div>`;
  }).join("");
  return `<div class="bars" style="height:${height}px">${cols}</div>`;
}

// A simple horizontal progress meter, 0..100, with a colour class.
export function meter(percentValue, tone = "") {
  const p = Math.max(0, Math.min(100, percentValue));
  return `<div class="meter ${tone}" role="img" aria-label="${Math.round(p)} percent"><span style="width:${p}%"></span></div>`;
}
