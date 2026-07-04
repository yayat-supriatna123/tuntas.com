# Tuntas — Bayar Tagihan & Isi Saldo

Aplikasi web frontend (client-side, tanpa backend) untuk simulasi pembayaran
tagihan (PLN, PDAM, Internet, Seminar), cicilan SPP, isi pulsa/paket data,
dan **isi saldo** dengan pilihan nominal.

NIM genap → tampilan dirancang mobile-first (lebar 390–440px), dan di layar
desktop ditampilkan sebagai bingkai perangkat agar tetap fokus ke pengalaman mobile.

## Cara menjalankan
Cukup buka `index.html` langsung di browser (Chrome/Edge/Firefox). Tidak
perlu server atau instalasi apa pun.

## Profil simulasi
- Nama: **Yayat Supriatna**
- NIM: **202310002** (gunakan ini di menu SPP untuk melihat data cicilan)

## Fitur yang sudah diimplementasikan
- **Dashboard**: kartu saldo (tap untuk isi saldo), akses cepat kategori,
  promo banner, 3 transaksi terakhir.
- **Isi Saldo**: pilih nominal (Rp10rb–Rp500rb) atau custom, lalu bayar via
  salah satu dari 3 metode; saldo otomatis bertambah setelah sukses.
- **Bayar Tagihan**: kategori PLN / PDAM / Internet / Seminar, validasi nomor
  pelanggan, cek tagihan (loading simulasi), detail tagihan, deteksi tagihan
  yang sudah lunas.
- **SPP**: input NIM → daftar 6–8 cicilan per semester, checkbox multi-pilih,
  total otomatis, cicilan yang sudah lunas otomatis tercentang & terkunci.
- **Isi Pulsa & Paket Data**: input nomor HP dengan deteksi otomatis provider
  dari prefix, pilih nominal pulsa atau paket data, preview sebelum bayar.
- **3 Metode Pembayaran** (dipakai di semua fitur di atas): Virtual Account
  (generate nomor VA per bank), QRIS (kode simulasi + countdown 5 menit),
  Bayar di Teller/Kasir (kode + daftar lokasi).
- **Riwayat Transaksi**: tersimpan di localStorage, filter per kategori,
  detail struk per transaksi, hapus semua riwayat (dengan konfirmasi).
- **Struk pembayaran**: bisa dicetak via `window.print()`.
- **Ekstra**: mode gelap, sembunyikan/tampilkan saldo, halaman profil,
  halaman bantuan/FAQ, toast notifikasi, validasi form real-time.

## Menambahkan logo provider asli (opsional)
Secara default provider pulsa ditampilkan sebagai bulatan warna + inisial.
Kalau ingin pakai logo resmi masing-masing provider, taruh file gambar di
folder `assets/logos/` dengan nama sesuai daftar di `assets/logos/README.txt`
(mis. `telkomsel.png`, `xl.png`, dst). Aplikasi otomatis memakainya begitu
file tersedia, dan tetap fallback ke inisial kalau file belum ada — jadi
aman untuk dikumpulkan meski logonya belum kamu pasang.

## Struktur proyek
```
index.html   → struktur halaman & semua view (SPA style, tab/section)
style.css    → seluruh styling (token warna, tipografi, komponen, dark mode)
data.js      → data dummy (tagihan, SPP, provider pulsa, dll — mudah diubah)
app.js       → seluruh logika: navigasi, validasi, alur pembayaran, localStorage
```

## Teknologi
HTML5, CSS3 (custom properties, Grid/Flexbox, tanpa framework), Vanilla
JavaScript ES6+. Tidak ada dependensi eksternal/CDN.

## Catatan
Semua transaksi adalah simulasi. Tidak ada uang sungguhan atau koneksi ke
server/API nyata. Data tersimpan hanya di localStorage browser perangkat ini.
