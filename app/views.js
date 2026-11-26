// Hearth Ledger — tampilan tiap halaman (hash route).
import { fmtIDR, fmtShort, totalIncome, totalSpent, groupTotals, formatDateID, categoryById, groupById } from "./data.js";
import { drawDonut, drawBars, drawSplitBar } from "./charts.js";

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function progressBar(pct, color) {
  const safe = Math.max(0, Math.min(100, pct));
  return '<div class="bar"><span style="width:' + safe.toFixed(1) + '%;background:' + (color || "#2f7d5b") + '"></span></div>';
}

function statCard(label, value, sub) {
  return '<article class="stat"><p class="stat-label">' + esc(label) + '</p><p class="stat-value">' + esc(value) + '</p><p class="stat-sub">' + esc(sub) + '</p></article>';
}

function groupChip(group) {
  return '<span class="dot" style="background:' + group.color + '"></span>' + esc(group.label);
}

function renderDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const left = income - spent;
  const groups = groupTotals(state);
  const savingsRate = income > 0 ? Math.round((groups.savings.spent / income) * 100) : 0;
  const overdue = state.bills.filter((b) => b.status === "overdue");
  const dueSoon = state.bills.filter((b) => b.status !== "paid" && b.status !== "overdue");
  const topCats = state.categories.slice().sort((a, b) => b.spent - a.spent).slice(0, 5);
  const recent = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  const topGoals = state.goals.slice().sort((a, b) => b.saved / b.target - a.saved / a.target).slice(0, 2);

  let alertHtml = "";
  if (overdue.length > 0) {
    alertHtml = '<div class="alert" role="alert"><strong>' + overdue.length + ' tagihan terlambat:</strong> ' +
      overdue.map((b) => esc(b.label) + " (" + fmtIDR(b.amount) + ")").join(", ") +
      ' — <a href="#/bills">lihat tagihan</a></div>';
  } else if (dueSoon.length > 0) {
    alertHtml = '<div class="alert ok" role="status"><strong>' + dueSoon.length + ' tagihan menunggu dibayar</strong> — <a href="#/bills">lihat tagihan</a></div>';
  }

  const legend = state.groups.map((g) => {
    const t = groups[g.id];
    const pct = spent > 0 ? Math.round((t.spent / spent) * 100) : 0;
    return '<li><span class="dot" style="background:' + g.color + '"></span><span>' + esc(g.label) +
      '</span><strong>' + fmtIDR(t.spent) + '</strong><span class="muted">' + pct + '%</span></li>';
  }).join("");

  const topHtml = topCats.map((c) => {
    const g = groupById(state, c.group);
    const pct = c.budget > 0 ? (c.spent / c.budget) * 100 : 0;
    const over = c.spent > c.budget;
    return '<li class="rowline"><div><strong>' + esc(c.label) + '</strong><span class="muted"> · ' + esc(g ? g.label : "") + '</span></div>' +
      progressBar(pct, over ? "#b3402e" : g ? g.color : "#2f7d5b") +
      '<div class="rowline-num">' + fmtIDR(c.spent) + ' <span class="muted">/ ' + fmtIDR(c.budget) + '</span>' +
      (over ? ' <span class="badge over">lewat ' + fmtIDR(c.spent - c.budget) + '</span>' : "") + '</div></li>';
  }).join("");

  const recentHtml = recent.map((t) => {
    const c = categoryById(state, t.category);
    return '<li class="rowline"><div><strong>' + esc(t.desc) + '</strong><span class="muted"> · ' + esc(c ? c.label : t.category) + '</span></div>' +
      '<div class="rowline-num">' + fmtIDR(t.amount) + '<br><span class="muted">' + formatDateID(t.date) + '</span></div></li>';
  }).join("");

  const goalsHtml = topGoals.map((g) => {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0;
    return '<li class="rowline"><div><strong>' + esc(g.label) + '</strong><span class="muted"> · ' + fmtIDR(g.saved) + ' dari ' + fmtIDR(g.target) + '</span></div>' +
      progressBar(pct, "#3a6ea5") + '<div class="rowline-num">' + pct.toFixed(0) + '%</div></li>';
  }).join("");

  return '' +
    '<section class="hero"><div><p class="eyebrow">' + esc(state.household.name) + ' · ' + esc(state.household.city) + '</p>' +
    '<h1>Anggaran ' + esc(state.household.month) + '</h1>' +
    '<p class="lede">Satu tempat untuk melihat pemasukan, pengeluaran, tagihan, dan tabungan keluarga — semua angka bisa diubah dan tersimpan di browser kamu.</p></div>' +
    '<div class="hero-side"><p class="hero-left-label">Sisa bulan ini</p><p class="hero-left">' + fmtIDR(left) + '</p>' +
    '<p class="muted">dari pemasukan ' + fmtIDR(income) + '</p><a class="btn primary" href="#/planner">Atur anggaran</a></div></section>' +
    alertHtml +
    '<section class="stats">' +
    statCard("Pemasukan", fmtIDR(income), state.income.map((i) => esc(i.label)).join(" + ")) +
    statCard("Pengeluaran", fmtIDR(spent), "termasuk tabungan yang disisihkan") +
    statCard("Sisa", fmtIDR(left), left >= 0 ? "Masih dalam anggaran" : "Melewati pemasukan bulan ini") +
    statCard("Tingkat tabungan", savingsRate + "%", "target 20% dari pemasukan") +
    '</section>' +
    '<section class="grid-2">' +
    '<article class="card"><h2>Pengeluaran per kelompok</h2><canvas id="donutChart" class="chart donut" aria-label="Diagram donat pengeluaran per kelompok"></canvas><ul class="legend">' + legend + '</ul></article>' +
    '<article class="card"><h2>Tren 6 bulan terakhir</h2><p class="muted">Pemasukan (hijau) dibanding pengeluaran (kuning), per bulan.</p><canvas id="trendChart" class="chart bars" aria-label="Grafik batang pemasukan dan pengeluaran 6 bulan"></canvas><ul class="legend"><li><span class="dot" style="background:#2f7d5b"></span><span>Pemasukan</span></li><li><span class="dot" style="background:#d99a2b"></span><span>Pengeluaran</span></li></ul></article>' +
    '</section>' +
    '<section class="grid-2">' +
    '<article class="card"><h2>Kategori terbesar bulan ini</h2><ul class="rows">' + topHtml + '</ul><p><a href="#/expenses">Lihat semua transaksi →</a></p></article>' +
    '<article class="card"><h2>Transaksi terakhir</h2><ul class="rows">' + recentHtml + '</ul><p><a href="#/expenses">Tambah transaksi →</a></p>' +
    '<h2 class="mt">Tujuan tabungan</h2><ul class="rows">' + goalsHtml + '</ul><p><a href="#/goals">Lihat semua tujuan →</a></p></article>' +
    '</section>';
}

function renderPlanner(state) {
  const income = totalIncome(state);
  const groups = groupTotals(state);
  const budgetTotal = state.categories.reduce((s, c) => s + (Number(c.budget) || 0), 0);
  const unallocated = income - budgetTotal;

  const incomeRows = state.income.map((row) =>
    '<label class="field"><span>' + esc(row.label) + '</span><input type="number" min="0" step="50000" data-income-id="' + esc(row.id) + '" value="' + row.amount + '"></label>'
  ).join("");

  const splitParts = state.groups.map((g) => ({ value: groups[g.id].budget, color: g.color }));
  const groupSections = state.groups.map((g) => {
    const t = groups[g.id];
    const target = Math.round((income * g.share) / 100);
    const cats = state.categories.filter((c) => c.group === g.id).map((c) => {
      const pct = c.budget > 0 ? (c.spent / c.budget) * 100 : 0;
      const over = c.spent > c.budget;
      return '<li class="rowline"><div><strong>' + esc(c.label) + '</strong><span class="muted"> · terpakai ' + fmtIDR(c.spent) + '</span></div>' +
        '<label class="budget-input"><span class="sr">Anggaran ' + esc(c.label) + '</span><input type="number" min="0" step="10000" data-category-id="' + esc(c.id) + '" value="' + c.budget + '"></label>' +
        progressBar(pct, over ? "#b3402e" : g.color) +
        '<div class="rowline-num">' + pct.toFixed(0) + '% dipakai' + (over ? ' <span class="badge over">lewat anggaran</span>' : "") + '</div></li>';
    }).join("");
    return '<article class="card"><h2><span class="dot" style="background:' + g.color + '"></span> ' + esc(g.label) + ' — target ' + g.share + '%</h2>' +
      '<p class="muted">' + esc(g.hint) + '</p>' +
      '<p>Anggaran kelompok: <strong>' + fmtIDR(t.budget) + '</strong> · target 50/30/20: <strong>' + fmtIDR(target) + '</strong> · terpakai: <strong>' + fmtIDR(t.spent) + '</strong></p>' +
      '<ul class="rows">' + cats + '</ul></article>';
  }).join("");

  return '' +
    '<section class="page-head"><p class="eyebrow">Perencana Anggaran</p><h1>Atur anggaran 50/30/20</h1>' +
    '<p class="lede">Ubah pemasukan dan anggaran tiap kategori. Angka tersimpan otomatis di browser — grafik dan halaman lain ikut berubah.</p></section>' +
    '<section class="grid-2"><article class="card"><h2>Pemasukan bulanan</h2>' + incomeRows +
    '<form id="addIncomeForm" class="inline-form"><input type="text" name="label" placeholder="Sumber lain, mis. jualan online" required maxlength="60"><input type="number" name="amount" placeholder="Jumlah (Rp)" min="0" step="50000" required><button class="btn" type="submit">Tambah</button></form>' +
    '<p class="total-line">Total pemasukan: <strong>' + fmtIDR(income) + '</strong></p></article>' +
    '<article class="card"><h2>Pembagian 50/30/20</h2><canvas id="plannerSplit" class="splitbar" aria-label="Batang pembagian anggaran"></canvas>' +
    '<ul class="legend">' + state.groups.map((g) => '<li><span class="dot" style="background:' + g.color + '"></span><span>' + esc(g.label) + '</span><strong>' + fmtIDR(groups[g.id].budget) + '</strong><span class="muted">target ' + g.share + '%</span></li>').join("") + '</ul>' +
    '<p class="total-line">Total anggaran: <strong>' + fmtIDR(budgetTotal) + '</strong> · ' + (unallocated >= 0 ? 'Belum dialokasikan: <strong>' + fmtIDR(unallocated) + '</strong>' : '<span class="badge over">Anggaran melebihi pemasukan ' + fmtIDR(-unallocated) + '</span>') + '</p>' +
    '<p class="muted">Aturan 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan. Sesuaikan dengan kondisi keluargamu — yang penting totalnya 100%.</p></article></section>' +
    '<section class="grid-2">' + groupSections + '</section>' +
    '<p><button class="btn danger" id="resetBtn" type="button">Kembalikan ke data contoh</button></p>';
}

function renderExpenses(state, filter, query) {
  const spent = totalSpent(state);
  const txs = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const shown = txs.filter((t) => {
    const c = categoryById(state, t.category);
    if (filter !== "all" && (!c || c.group !== filter)) return false;
    if (query && t.desc.toLowerCase().indexOf(query.toLowerCase()) === -1) return false;
    return true;
  });
  const biggest = state.categories.slice().sort((a, b) => b.spent - a.spent)[0];
  const avgDay = Math.round(spent / 26);

  const catOptions = state.categories.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.label) + ' (' + esc((groupById(state, c.group) || {}).label || "") + ')</option>').join("");
  const rows = shown.map((t) => {
    const c = categoryById(state, t.category);
    return '<tr><td>' + formatDateID(t.date) + '</td><td>' + esc(t.desc) + '</td><td>' + esc(c ? c.label : t.category) + '</td><td class="num">' + fmtIDR(t.amount) + '</td>' +
      '<td><button class="btn small danger" type="button" data-delete-tx="' + esc(t.id) + '">Hapus</button></td></tr>';
  }).join("");
  const table = shown.length > 0
    ? '<table class="table"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>'
    : '<p class="muted">Tidak ada transaksi yang cocok dengan filter ini.</p>';

  return '' +
    '<section class="page-head"><p class="eyebrow">Pengeluaran</p><h1>Semua transaksi November</h1>' +
    '<p class="lede">Catat setiap pengeluaran. Menambah transaksi otomatis menambah realisasi kategorinya.</p></section>' +
    '<section class="stats">' +
    statCard("Total bulan ini", fmtIDR(spent), shown.length + " dari " + txs.length + " transaksi ditampilkan") +
    statCard("Rata-rata per hari", fmtIDR(avgDay), "dihitung dari 26 hari berjalan") +
    statCard("Kategori terbesar", esc(biggest ? biggest.label : "—"), biggest ? fmtIDR(biggest.spent) + " terpakai" : "") +
    '</section>' +
    '<section class="card"><h2>Tambah transaksi</h2>' +
    '<form id="addTxForm" class="form-grid"><label class="field"><span>Tanggal</span><input type="date" name="date" value="2026-11-26" required></label>' +
    '<label class="field"><span>Keterangan</span><input type="text" name="desc" placeholder="mis. Belanja sayur" required maxlength="80"></label>' +
    '<label class="field"><span>Kategori</span><select name="category">' + catOptions + '</select></label>' +
    '<label class="field"><span>Jumlah (Rp)</span><input type="number" name="amount" min="1000" step="1000" placeholder="50000" required></label>' +
    '<button class="btn primary" type="submit">Simpan transaksi</button></form></section>' +
    '<section class="card"><h2>Daftar transaksi</h2>' +
    '<form id="filterForm" class="inline-form"><label class="field"><span>Kelompok</span><select name="filter">' +
    '<option value="all"' + (filter === "all" ? " selected" : "") + '>Semua kelompok</option>' +
    state.groups.map((g) => '<option value="' + g.id + '"' + (filter === g.id ? " selected" : "") + '>' + esc(g.label) + '</option>').join("") +
    '</select></label><label class="field"><span>Cari</span><input type="search" name="query" placeholder="cari keterangan…" value="' + esc(query || "") + '"></label>' +
    '<button class="btn" type="submit">Terapkan</button></form>' + table + '</section>';
}

function renderGoals(state) {
  const cards = state.goals.map((g) => {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0;
    const remaining = Math.max(0, g.target - g.saved);
    const monthsLeft = g.monthly > 0 ? Math.ceil(remaining / g.monthly) : 0;
    return '<article class="card"><h2>' + esc(g.label) + '</h2><p class="muted">' + esc(g.note) + '</p>' +
      '<p class="big-num">' + fmtIDR(g.saved) + ' <span class="muted">dari ' + fmtIDR(g.target) + '</span></p>' +
      progressBar(pct, "#3a6ea5") +
      '<p>' + pct.toFixed(0) + '% tercapai · sisa ' + fmtIDR(remaining) + (monthsLeft > 0 ? ' · sekitar ' + monthsLeft + ' bulan lagi dengan setoran ' + fmtIDR(g.monthly) + '/bulan' : ' · tercapai!') + '</p>' +
      '<form class="inline-form" data-goal-form="' + esc(g.id) + '"><input type="number" name="amount" min="10000" step="10000" placeholder="Tambah Rp" required><button class="btn" type="submit">Tambah tabungan</button></form></article>';
  }).join("");

  return '' +
    '<section class="page-head"><p class="eyebrow">Tujuan Tabungan</p><h1>Menabung dengan target jelas</h1>' +
    '<p class="lede">Setiap tujuan punya target, progres, dan setoran bulanan. Tambah tabungan kapan saja — progres langsung berubah.</p></section>' +
    '<section class="grid-2">' + cards + '</section>' +
    '<section class="grid-2"><article class="card"><h2>Tambah tujuan baru</h2>' +
    '<form id="addGoalForm" class="form-grid"><label class="field"><span>Nama tujuan</span><input type="text" name="label" placeholder="mis. Umroh keluarga" required maxlength="60"></label>' +
    '<label class="field"><span>Target (Rp)</span><input type="number" name="target" min="100000" step="50000" required></label>' +
    '<label class="field"><span>Setoran per bulan (Rp)</span><input type="number" name="monthly" min="0" step="50000" required></label>' +
    '<label class="field"><span>Sudah terkumpul (Rp)</span><input type="number" name="saved" min="0" step="50000" value="0"></label>' +
    '<button class="btn primary" type="submit">Simpan tujuan</button></form></article>' +
    '<article class="card"><h2>Kalkulator: berapa per bulan?</h2><p class="muted">Masukkan target dan tenggat, kalkulator menghitung setoran bulanan yang dibutuhkan.</p>' +
    '<form id="calcForm" class="form-grid"><label class="field"><span>Target (Rp)</span><input type="number" id="calcTarget" min="0" step="50000" value="10000000" required></label>' +
    '<label class="field"><span>Sudah terkumpul (Rp)</span><input type="number" id="calcSaved" min="0" step="50000" value="2000000"></label>' +
    '<label class="field"><span>Jangka waktu (bulan)</span><input type="number" id="calcMonths" min="1" max="120" step="1" value="12" required></label></form>' +
    '<p class="calc-result" id="calcResult">Setoran yang dibutuhkan: <strong>Rp 666.667/bulan</strong></p>' +
    '<p class="muted">Rumusnya sederhana: (target − sudah terkumpul) ÷ jumlah bulan. Tanpa bunga, tanpa biaya tersembunyi.</p></article></section>';
}

function renderBills(state) {
  const total = state.bills.reduce((s, b) => s + b.amount, 0);
  const paid = state.bills.filter((b) => b.status === "paid").reduce((s, b) => s + b.amount, 0);
  const unpaid = state.bills.filter((b) => b.status !== "paid");
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const statusLabel = { paid: "Lunas", pending: "Menunggu", overdue: "Terlambat" };
  const rows = state.bills.slice().sort((a, b) => a.day - b.day).map((b) => {
    const isPaid = b.status === "paid";
    return '<li class="rowline bill' + (b.status === "overdue" ? " overdue" : "") + '"><div><strong>' + esc(b.label) + '</strong>' +
      '<span class="muted"> · jatuh tempo tiap tanggal ' + b.day + ' · ' + esc(b.note) + '</span></div>' +
      '<span class="badge ' + b.status + '">' + statusLabel[b.status] + '</span>' +
      '<div class="rowline-num">' + fmtIDR(b.amount) + '<br><button class="btn small" type="button" data-toggle-bill="' + esc(b.id) + '">' + (isPaid ? "Batalkan lunas" : "Tandai lunas") + '</button></div></li>';
  }).join("");

  return '' +
    '<section class="page-head"><p class="eyebrow">Tagihan</p><h1>Jadwal tagihan bulanan</h1>' +
    '<p class="lede">Semua tagihan rutin keluarga dalam satu daftar. Tandai lunas begitu dibayar supaya tidak ada yang terlewat.</p></section>' +
    '<section class="stats">' +
    statCard("Total tagihan", fmtIDR(total), state.bills.length + " tagihan rutin per bulan") +
    statCard("Sudah dibayar", fmtIDR(paid), state.bills.filter((b) => b.status === "paid").length + " dari " + state.bills.length + " tagihan") +
    statCard("Belum dibayar", fmtIDR(unpaidTotal), unpaid.length + " tagihan menunggu") +
    '</section>' +
    '<section class="card"><h2>Daftar tagihan — November 2026</h2><ul class="rows">' + rows + '</ul></section>' +
    '<section class="card"><h2>Tambah tagihan</h2>' +
    '<form id="addBillForm" class="form-grid"><label class="field"><span>Nama tagihan</span><input type="text" name="label" placeholder="mis. Iuran RT" required maxlength="60"></label>' +
    '<label class="field"><span>Jumlah (Rp)</span><input type="number" name="amount" min="1000" step="1000" required></label>' +
    '<label class="field"><span>Jatuh tempo (tanggal)</span><input type="number" name="day" min="1" max="31" step="1" value="1" required></label>' +
    '<button class="btn primary" type="submit">Simpan tagihan</button></form></section>';
}

function renderGuide(state) {
  const steps = [
    { n: "1", title: "Catat pemasukan", body: "Tulis semua pemasukan keluarga: gaji, usaha, dan penghasilan lain. Ini angka dasar semua perhitungan." },
    { n: "2", title: "Daftar semua pengeluaran", body: "Satu bulan penuh, catat semua yang keluar — dari sewa rumah sampai jajan Rp 5 ribu. Yang kecil justru sering luput." },
    { n: "3", title: "Kelompokkan 50/30/20", body: "Pisahkan kebutuhan, keinginan, dan tabungan. Kebutuhan 50%, keinginan 30%, tabungan 20% adalah titik awal, bukan hukum." },
    { n: "4", title: "Beri setiap rupiah tugas", body: "Di halaman Perencana, alokasikan seluruh pemasukan ke kategori sampai sisanya nol. Uang tanpa tugas akan habis sendiri." },
    { n: "5", title: "Cek tiap minggu", body: "Luangkan 10 menit tiap Minggu malam: bandingkan realisasi dengan anggaran, dan geser anggaran yang meleset." },
    { n: "6", title: "Perbaiki bulan depan", body: "Anggaran bukan vonis. Kalau belanja dapur selalu lewat, naikkan anggarannya dan kurangi keinginan — bukan sebaliknya." },
  ];
  const stepsHtml = steps.map((s) => '<li><span class="step-n">' + s.n + '</span><div><strong>' + esc(s.title) + '</strong><p>' + esc(s.body) + '</p></div></li>').join("");
  const tipsHtml = state.tips.map((t) => '<article class="card"><h2>' + esc(t.title) + '</h2><p>' + esc(t.body) + '</p></article>').join("");
  const faqHtml = state.faq.map((f) => '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>').join("");

  return '' +
    '<section class="page-head"><p class="eyebrow">Panduan</p><h1>Memulai anggaran keluarga</h1>' +
    '<p class="lede">Anggaran yang bagus bukan yang paling ketat, tapi yang paling bisa dijalani. Ikuti enam langkah ini.</p></section>' +
    '<section class="card"><h2>Aturan 50/30/20 dalam satu gambar</h2>' +
    '<canvas id="guideSplit" class="splitbar" aria-label="Batang pembagian 50 30 20"></canvas>' +
    '<ul class="legend"><li><span class="dot" style="background:#2f7d5b"></span><span><strong>50% Kebutuhan</strong> — sewa, listrik, dapur, sekolah, transport.</span></li>' +
    '<li><span class="dot" style="background:#d99a2b"></span><span><strong>30% Keinginan</strong> — makan di luar, hiburan, jajan, hobi.</span></li>' +
    '<li><span class="dot" style="background:#3a6ea5"></span><span><strong>20% Tabungan</strong> — dana darurat, pendidikan, liburan, tujuan lain.</span></li></ul>' +
    '<p>Contoh: dari pemasukan ' + fmtIDR(totalIncome(state)) + ', kebutuhan ' + fmtIDR(totalIncome(state) * 0.5) + ', keinginan ' + fmtIDR(totalIncome(state) * 0.3) + ', tabungan ' + fmtIDR(totalIncome(state) * 0.2) + '.</p></section>' +
    '<section class="card"><h2>Enam langkah memulai</h2><ol class="steps">' + stepsHtml + '</ol></section>' +
    '<section><h2 class="section-title">Tips yang langsung bisa dipakai</h2><div class="grid-2">' + tipsHtml + '</div></section>' +
    '<section class="card"><h2>Pertanyaan yang sering ditanyakan</h2>' + faqHtml + '</section>' +
    '<section class="card"><h2>Tentang data di situs ini</h2><p>Keluarga Mahesa adalah keluarga fiktif dengan angka contoh. Semua perubahan yang kamu buat — transaksi baru, anggaran yang diubah, tagihan yang ditandai lunas — hanya tersimpan di browser perangkatmu sendiri dan tidak dikirim ke mana pun. Gunakan tombol “Kembalikan ke data contoh” di halaman Perencana untuk mengulang dari awal.</p>' +
    '<p><a href="#/planner">Buka Perencana →</a></p></section>';
}

export function renderPage(route, state, ui) {
  if (route === "planner") return renderPlanner(state);
  if (route === "expenses") return renderExpenses(state, ui.filter, ui.query);
  if (route === "goals") return renderGoals(state);
  if (route === "bills") return renderBills(state);
  if (route === "guide") return renderGuide(state);
  return renderDashboard(state);
}

export function drawPageCharts(route, state) {
  if (route === "planner") {
    const el = document.getElementById("plannerSplit");
    if (el) {
      const groups = groupTotals(state);
      drawSplitBar(el, state.groups.map((g) => ({ value: groups[g.id].budget, color: g.color })));
    }
    return;
  }
  if (route === "guide") {
    const el = document.getElementById("guideSplit");
    if (el) drawSplitBar(el, [
      { value: 50, color: "#2f7d5b" },
      { value: 30, color: "#d99a2b" },
      { value: 20, color: "#3a6ea5" },
    ]);
    return;
  }
  if (route === "dashboard" || route === "") {
    const donut = document.getElementById("donutChart");
    if (donut) {
      const groups = groupTotals(state);
      const spent = totalSpent(state);
      drawDonut(donut, state.groups.map((g) => ({ value: groups[g.id].spent, color: g.color, label: g.label })), "terpakai", fmtShort(spent));
    }
    const bars = document.getElementById("trendChart");
    if (bars) {
      drawBars(bars, state.history.map((h) => ({ label: h.month.split(" ")[0], a: h.income, b: h.spent })));
    }
  }
}
