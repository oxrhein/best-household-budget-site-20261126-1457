// Hearth Ledger — grafik kanvas tanpa library: donat dan batang.
export function setupCanvas(canvas, cssWidth, cssHeight) {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(cssWidth * ratio);
  canvas.height = Math.round(cssHeight * ratio);
  canvas.style.width = cssWidth + "px";
  canvas.style.height = cssHeight + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

export function drawDonut(canvas, slices, centerLabel, centerValue) {
  const width = canvas.clientWidth || 320;
  const height = canvas.clientHeight || 260;
  const ctx = setupCanvas(canvas, width, height);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 14;
  const inner = outer * 0.62;
  const total = slices.reduce((s, x) => s + Math.max(0, x.value), 0);
  ctx.clearRect(0, 0, width, height);
  if (total <= 0) {
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Belum ada data", cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const frac = Math.max(0, slice.value) / total;
    const sweep = frac * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  }
  // Lubang tengah.
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#1e293b";
  ctx.font = "700 20px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(centerValue, cx, cy - 10);
  ctx.fillStyle = "#64748b";
  ctx.font = "500 12px system-ui, sans-serif";
  ctx.fillText(centerLabel, cx, cy + 12);
}

export function drawBars(canvas, rows, opts) {
  const options = opts || {};
  const width = canvas.clientWidth || 640;
  const height = canvas.clientHeight || 280;
  const ctx = setupCanvas(canvas, width, height);
  ctx.clearRect(0, 0, width, height);
  const padLeft = 78;
  const padRight = 12;
  const padTop = 14;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const max = Math.max.apply(null, rows.map((r) => Math.max(r.a, r.b || 0)).concat([1]));
  const niceMax = Math.ceil(max / 5000000) * 5000000;
  // Garis grid + label sumbu.
  ctx.strokeStyle = "#e2e8f0";
  ctx.fillStyle = "#64748b";
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const y = padTop + plotH - (plotH * i) / steps;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - padRight, y);
    ctx.stroke();
    const val = (niceMax * i) / steps;
    ctx.fillText(val >= 1000000 ? "Rp " + (val / 1000000) + " jt" : "Rp " + Math.round(val / 1000) + " rb", padLeft - 8, y);
  }
  const slot = plotW / rows.length;
  const barW = Math.min(26, slot * 0.32);
  rows.forEach((row, i) => {
    const cx = padLeft + slot * i + slot / 2;
    const hA = (plotH * row.a) / niceMax;
    const hB = (plotH * (row.b || 0)) / niceMax;
    ctx.fillStyle = options.colorA || "#2f7d5b";
    ctx.fillRect(cx - barW - 3, padTop + plotH - hA, barW, hA);
    if (row.b !== undefined && row.b !== null) {
      ctx.fillStyle = options.colorB || "#d99a2b";
      ctx.fillRect(cx + 3, padTop + plotH - hB, barW, hB);
    }
    ctx.fillStyle = "#334155";
    ctx.font = "600 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(row.label, cx, padTop + plotH + 8);
  });
}

export function drawSplitBar(canvas, parts) {
  const width = canvas.clientWidth || 640;
  const height = canvas.clientHeight || 28;
  const ctx = setupCanvas(canvas, width, height);
  ctx.clearRect(0, 0, width, height);
  const total = parts.reduce((s, p) => s + Math.max(0, p.value), 0);
  if (total <= 0) return;
  let x = 0;
  parts.forEach((part, i) => {
    const w = (width * Math.max(0, part.value)) / total;
    ctx.fillStyle = part.color;
    const r = 8;
    ctx.beginPath();
    if (i === 0) {
      ctx.moveTo(x + r, 0);
      ctx.arcTo(x + w, 0, x + w, height, 0);
      ctx.arcTo(x + w, height, x, height, 0);
      ctx.arcTo(x, height, x, 0, r);
      ctx.arcTo(x, 0, x + r, 0, r);
    } else if (i === parts.length - 1) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x + w - r, 0);
      ctx.arcTo(x + w, 0, x + w, height, r);
      ctx.lineTo(x + w, height - r);
      ctx.arcTo(x + w, height, x + w - r, height, r);
      ctx.lineTo(x, height);
      ctx.closePath();
    } else {
      ctx.rect(x, 0, w, height);
    }
    ctx.fill();
    x += w;
  });
}
