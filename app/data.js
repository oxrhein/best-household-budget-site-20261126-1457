// Hearth Ledger — data contoh keluarga fiktif + penyimpanan lokal.
// Semua nama, angka, dan transaksi di file ini karangan sendiri untuk demo.
export const STORAGE_KEY = "hearth-ledger-v1";

export const SAMPLE = {
  household: {
    name: "Keluarga Mahesa",
    city: "Yogyakarta",
    month: "November 2026",
    members: [
      { name: "Bimo Mahesa", role: "Ayah · karyawan swasta" },
      { name: "Sari Mahesa", role: "Ibu · usaha katering rumahan" },
      { name: "Dimas Mahesa", role: "Anak · 12 tahun, kelas 7" },
      { name: "Kirana Mahesa", role: "Anak · 8 tahun, kelas 3" },
    ],
  },
  income: [
    { id: "gaji", label: "Gaji Bimo", amount: 9000000 },
    { id: "usaha", label: "Usaha katering Sari", amount: 3500000 },
  ],
  // budget = rencana, spent = realisasi bulan berjalan.
  categories: [
    { id: "sewa", group: "needs", label: "Sewa Rumah", budget: 2000000, spent: 2000000 },
    { id: "listrik", group: "needs", label: "Listrik & Air", budget: 450000, spent: 412000 },
    { id: "internet", group: "needs", label: "Internet & Pulsa", budget: 350000, spent: 350000 },
    { id: "dapur", group: "needs", label: "Belanja Dapur", budget: 1800000, spent: 1675000 },
    { id: "transport", group: "needs", label: "Transport & Bensin", budget: 800000, spent: 745000 },
    { id: "sekolah", group: "needs", label: "Sekolah Anak", budget: 850000, spent: 850000 },
    { id: "makan-luar", group: "wants", label: "Makan di Luar", budget: 600000, spent: 540000 },
    { id: "hiburan", group: "wants", label: "Hiburan & Streaming", budget: 550000, spent: 499000 },
    { id: "jajan", group: "wants", label: "Jajan & Ngopi", budget: 300000, spent: 285000 },
    { id: "pakaian", group: "wants", label: "Pakaian", budget: 500000, spent: 320000 },
    { id: "hobi", group: "wants", label: "Hobi & Olahraga", budget: 450000, spent: 380000 },
    { id: "kado", group: "wants", label: "Kado & Sosial", budget: 350000, spent: 210000 },
    { id: "perawatan", group: "wants", label: "Perawatan Diri", budget: 300000, spent: 275000 },
    { id: "buku", group: "wants", label: "Buku & Mainan Anak", budget: 250000, spent: 180000 },
    { id: "lain", group: "wants", label: "Lain-lain", budget: 450000, spent: 295000 },
    { id: "darurat", group: "savings", label: "Dana Darurat", budget: 1200000, spent: 1200000 },
    { id: "pendidikan", group: "savings", label: "Tabungan Pendidikan", budget: 800000, spent: 800000 },
    { id: "liburan", group: "savings", label: "Tabungan Liburan", budget: 500000, spent: 500000 },
  ],
  groups: [
    { id: "needs", label: "Kebutuhan", share: 50, color: "#2f7d5b", hint: "Sewa, listrik, dapur, sekolah, transport." },
    { id: "wants", label: "Keinginan", share: 30, color: "#d99a2b", hint: "Makan di luar, hiburan, jajan, hobi." },
    { id: "savings", label: "Tabungan", share: 20, color: "#3a6ea5", hint: "Dana darurat, pendidikan, liburan." },
  ],
  transactions: [
    { id: "t01", date: "2026-11-01", desc: "Sewa rumah November", category: "sewa", amount: 2000000 },
    { id: "t02", date: "2026-11-02", desc: "Belanja pasar pagi", category: "dapur", amount: 385000 },
    { id: "t03", date: "2026-11-03", desc: "Tagihan listrik PLN", category: "listrik", amount: 212000 },
    { id: "t04", date: "2026-11-04", desc: "Bensin motor", category: "transport", amount: 60000 },
    { id: "t05", date: "2026-11-05", desc: "SPP Dimas bulan November", category: "sekolah", amount: 450000 },
    { id: "t06", date: "2026-11-06", desc: "Makan malam di warung Bu Tini", category: "makan-luar", amount: 125000 },
    { id: "t07", date: "2026-11-08", desc: "Belanja mingguan supermarket", category: "dapur", amount: 420000 },
    { id: "t08", date: "2026-11-10", desc: "Paket internet rumah", category: "internet", amount: 250000 },
    { id: "t09", date: "2026-11-12", desc: "Langganan streaming film", category: "hiburan", amount: 149000 },
    { id: "t10", date: "2026-11-14", desc: "Jajan sekolah anak-anak", category: "jajan", amount: 85000 },
    { id: "t11", date: "2026-11-15", desc: "Transfer ke dana darurat", category: "darurat", amount: 1200000 },
    { id: "t12", date: "2026-11-18", desc: "Belanja dapur tengah bulan", category: "dapur", amount: 380000 },
    { id: "t13", date: "2026-11-20", desc: "Bensin motor", category: "transport", amount: 65000 },
    { id: "t14", date: "2026-11-22", desc: "Potong rambut Bimo & Dimas", category: "perawatan", amount: 120000 },
    { id: "t15", date: "2026-11-24", desc: "Buku cerita Kirana", category: "buku", amount: 180000 },
    { id: "t16", date: "2026-11-26", desc: "Makan siang keluarga", category: "makan-luar", amount: 140000 },
  ],
  bills: [
    { id: "b1", label: "Sewa Rumah", amount: 2000000, day: 1, status: "paid", note: "Transfer ke pemilik rumah" },
    { id: "b2", label: "Listrik PLN", amount: 212000, day: 5, status: "paid", note: "Bayar via m-banking" },
    { id: "b3", label: "SPP Dimas", amount: 450000, day: 7, status: "paid", note: "SPP kelas 7" },
    { id: "b4", label: "Internet Rumah", amount: 250000, day: 10, status: "paid", note: "Paket 50 Mbps" },
    { id: "b5", label: "Air PDAM", amount: 200000, day: 12, status: "overdue", note: "Belum dibayar — jatuh tempo 12 Nov" },
    { id: "b6", label: "Asuransi Kesehatan", amount: 380000, day: 15, status: "paid", note: "Premi keluarga" },
    { id: "b7", label: "Langganan Streaming", amount: 149000, day: 20, status: "paid", note: "Paket keluarga" },
    { id: "b8", label: "Cicilan Motor", amount: 650000, day: 25, status: "paid", note: "Cicilan ke-14 dari 35" },
  ],
  goals: [
    { id: "g1", label: "Dana Darurat", target: 30000000, saved: 18400000, monthly: 1200000, note: "Target 6x pengeluaran bulanan" },
    { id: "g2", label: "Liburan Keluarga ke Bali", target: 8000000, saved: 5200000, monthly: 500000, note: "Berangkat libur sekolah Juni" },
    { id: "g3", label: "DP Rumah Sendiri", target: 75000000, saved: 12000000, monthly: 800000, note: "Target 3 tahun lagi" },
    { id: "g4", label: "Laptop untuk Dimas", target: 7500000, saved: 3750000, monthly: 400000, note: "Untuk belajar coding" },
  ],
  history: [
    { month: "Jun 2026", income: 12000000, spent: 11200000 },
    { month: "Jul 2026", income: 12300000, spent: 11850000 },
    { month: "Agu 2026", income: 12500000, spent: 11400000 },
    { month: "Sep 2026", income: 12500000, spent: 12050000 },
    { month: "Okt 2026", income: 12500000, spent: 11700000 },
    { month: "Nov 2026", income: 12500000, spent: 11516000 },
  ],
  tips: [
    { title: "Bayar diri sendiri dulu", body: "Begitu gaji masuk, pindahkan jatah tabungan ke rekening terpisah sebelum belanja apa pun. Keluarga Mahesa memindahkan Rp 2,5 juta di tanggal 1." },
    { title: "Satu rekening, satu tugas", body: "Pisahkan rekening harian, tagihan, dan tabungan. Kalau tercampur, uang tagihan gampang terpakai untuk jajan." },
    { title: "Belanja pakai daftar", body: "Tulis daftar belanja dapur sebelum ke pasar. Belanja tanpa daftar rata-rata menghabiskan 15–20% lebih banyak." },
    { title: "Aturan tunggu 24 jam", body: "Untuk keinginan di atas Rp 300 ribu, tunggu sehari sebelum membeli. Separuh keinginan biasanya hilang sendiri." },
    { title: "Cek tagihan tiap tanggal 1", body: "Luangkan 10 menit di awal bulan: cek semua tagihan, tandai yang sudah lunas, dan catat yang jatuh tempo minggu itu." },
    { title: "Rayakan kemajuan kecil", body: "Setiap tujuan yang naik 10%, rayakan dengan cara murah — masak favorit keluarga di rumah, bukan makan di luar." },
  ],
  faq: [
    { q: "Berapa persen penghasilan yang ideal ditabung?", a: "Aturan 50/30/20 menyarankan 20% untuk tabungan dan pelunasan utang. Kalau penghasilan masih mepet, mulai dari 10% dulu — yang penting rutin setiap bulan." },
    { q: "Apa itu dana darurat dan berapa besarnya?", a: "Dana darurat adalah tabungan untuk kejadian tak terduga: sakit, motor rusak, atau penghasilan berhenti. Idealnya 3–6 kali pengeluaran bulanan keluarga." },
    { q: "Bagaimana kalau pengeluaran kebutuhan sudah di atas 50%?", a: "Itu wajar untuk banyak keluarga. Jangan paksakan 50/30/20 persis — geser dulu ke 60/25/15, lalu turunkan kebutuhan pelan-pelan, misalnya dengan negosiasi paket internet atau belanja lebih terencana." },
    { q: "Apakah situs ini menyimpan dataku di internet?", a: "Tidak. Semua perubahan yang kamu buat hanya tersimpan di browser perangkatmu sendiri (localStorage). Tidak ada data yang dikirim ke mana pun." },
  ],
};

export function cloneSample() {
  return JSON.parse(JSON.stringify(SAMPLE));
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneSample();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.categories)) return cloneSample();
    return parsed;
  } catch (err) {
    return cloneSample();
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    // Penyimpanan penuh atau dimatikan: situs tetap jalan tanpa menyimpan.
  }
}

export function resetState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    // Abaikan.
  }
  return cloneSample();
}

export function fmtIDR(n) {
  const v = Math.round(Number(n) || 0);
  return "Rp " + v.toLocaleString("id-ID");
}

export function fmtShort(n) {
  const v = Number(n) || 0;
  if (Math.abs(v) >= 1000000) return "Rp " + (v / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
  if (Math.abs(v) >= 1000) return "Rp " + Math.round(v / 1000) + " rb";
  return fmtIDR(v);
}

export function totalIncome(state) {
  return state.income.reduce((s, row) => s + (Number(row.amount) || 0), 0);
}

export function groupTotals(state) {
  const out = {};
  for (const g of state.groups) out[g.id] = { budget: 0, spent: 0 };
  for (const c of state.categories) {
    if (!out[c.group]) out[c.group] = { budget: 0, spent: 0 };
    out[c.group].budget += Number(c.budget) || 0;
    out[c.group].spent += Number(c.spent) || 0;
  }
  return out;
}

export function totalSpent(state) {
  return state.categories.reduce((s, c) => s + (Number(c.spent) || 0), 0);
}

export function totalBudget(state) {
  return state.categories.reduce((s, c) => s + (Number(c.budget) || 0), 0);
}

export function categoryById(state, id) {
  return state.categories.find((c) => c.id === id) || null;
}

export function groupById(state, id) {
  return state.groups.find((g) => g.id === id) || null;
}

export function formatDateID(iso) {
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const parts = String(iso).split("-");
  if (parts.length !== 3) return String(iso);
  const day = Number(parts[2]);
  const month = months[Number(parts[1]) - 1] || "";
  return day + " " + month + " " + parts[0];
}
