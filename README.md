[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/oxrhein/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/oxrhein/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Hearth Ledger — Anggaran Keluarga

Situs anggaran rumah tangga yang berjalan penuh di browser, tanpa koneksi jaringan. Dibangun untuk lomba make.fun **“Make the best household budget site”** (best-household-budget-site-20261126-1457).

Keluarga contohnya fiktif — **Keluarga Mahesa** dari Yogyakarta, pemasukan Rp 12,5 juta/bulan — dan semua angka, nama, serta transaksi di situs ini adalah karangan untuk demo. Semua yang kamu ubah tersimpan hanya di browser perangkatmu (localStorage).

## Yang ada di situs ini

- **Dashboard** — ringkasan bulan berjalan: pemasukan, pengeluaran, sisa, tingkat tabungan; diagram donat pengeluaran per kelompok; tren pemasukan vs pengeluaran 6 bulan; kategori terbesar; transaksi terakhir; progres tujuan tabungan.
- **Perencana (50/30/20)** — ubah pemasukan dan anggaran tiap kategori, lihat pembagian 50/30/20 secara langsung, lengkap dengan peringatan kalau anggaran melebihi pemasukan.
- **Pengeluaran** — tambah transaksi (otomatis menambah realisasi kategorinya), hapus transaksi, filter per kelompok, dan cari berdasarkan keterangan.
- **Tujuan** — empat tujuan tabungan dengan progres dan estimasi bulan tersisa; tambah tabungan ke tujuan mana pun; kalkulator “berapa per bulan?” untuk target dan tenggat apa pun; tambah tujuan baru.
- **Tagihan** — delapan tagihan rutin dengan tanggal jatuh tempo dan status lunas/menunggu/terlambat; tandai lunas dengan satu klik; tambah tagihan baru.
- **Panduan** — aturan 50/30/20, enam langkah memulai anggaran keluarga, enam tips hemat, dan jawaban atas pertanyaan yang sering ditanyakan.

## Menjalankan lokal

```sh
node serve.ts
# buka http://localhost:8080/
```

## Menyerahkan (program entri)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

## Struktur

```
main.ts                  program penyerahan (Node 22, standard library)
serve.ts                 server statis untuk pengembangan lokal
app/
  index.html             kerangka situs + navigasi hash
  style.css              gaya: hijau pinus, kuning madu, biru danau
  data.js                data contoh keluarga fiktif + localStorage
  charts.js              grafik kanvas tanpa library (donat, batang)
  views.js               tampilan enam halaman
  main.js                router hash + semua interaksi
screenshots/             4 tangkapan layar situs (3 desktop + 1 ponsel)
vendor/
  makefun-frontend.ts    pustaka dossier dari kit (tidak diubah)
```

## Lisensi

MIT — lihat `LICENSE`.
