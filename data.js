/* ==========================================================================
   TUNTAS — data.js
   Seluruh data simulasi (dummy) aplikasi. Tidak ada koneksi API/database nyata.
   ========================================================================== */

// ---- Profil pengguna (fake login) ------------------------------------------
const USER_PROFILE = {
  nama: "Yayat Supriatna",
  nim: "202310002", // NIM genap → fokus tampilan mobile
  email: "yayat.supriatna@kampus.ac.id",
  avatarInisial: "YS",
};

// ---- Bank untuk Virtual Account ---------------------------------------------
const BANK_LIST = [
  { kode: "BCA", nama: "Bank BCA", prefix: "39012" },
  { kode: "MANDIRI", nama: "Bank Mandiri", prefix: "88908" },
  { kode: "BNI", nama: "Bank BNI", prefix: "98800" },
  { kode: "BRI", nama: "Bank BRI", prefix: "26215" },
];

// ---- Lokasi teller / kasir simulasi -----------------------------------------
const TELLER_LOCATIONS = [
  { nama: "Indomaret Point Serpong", alamat: "Jl. BSD Raya No. 8, Tangerang Selatan" },
  { nama: "Alfamart Ciputat Baru", alamat: "Jl. Ir. H. Juanda No. 45, Tangerang Selatan" },
  { nama: "Kantor Pos Tangerang", alamat: "Jl. KH. Hasyim Ashari No. 2, Tangerang" },
];

// ---- Data tagihan (PLN, PDAM, Internet, Seminar) ----------------------------
const billData = {
  pln: {
    "112233445566": { nama: "Yayat Supriatna", info: "Jl. Merdeka No. 12, Tangerang · Daya 1300VA", periode: "Juni 2026", pokok: 245000, denda: 0, jatuhTempo: "20 Jul 2026" },
    "223344556677": { nama: "Dewi Anggraini", info: "Jl. Kenanga No. 3, Serpong · Daya 900VA", periode: "Juni 2026", pokok: 178500, denda: 15000, jatuhTempo: "20 Jul 2026" },
    "334455667788": { nama: "Budi Santoso", info: "Jl. Diponegoro No. 21, Tangerang · Daya 2200VA", periode: "Juni 2026", pokok: 412000, denda: 0, jatuhTempo: "20 Jul 2026" },
    "445566778899": { nama: "Siti Rahmawati", info: "Jl. Sudirman No. 9, Tangerang · Daya 1300VA", periode: "Juni 2026", pokok: 256750, denda: 22000, jatuhTempo: "20 Jul 2026" },
    "556677889900": { nama: "Ahmad Fauzan", info: "Jl. Gatot Subroto No. 5, Serpong · Daya 4400VA", periode: "Juni 2026", pokok: 589000, denda: 0, jatuhTempo: "20 Jul 2026" },
  },
  pdam: {
    "PD10023344": { nama: "Yayat Supriatna", info: "Perumda Air Minum Tangerang · Meter 002114", periode: "Juni 2026", pokok: 87500, denda: 0, jatuhTempo: "15 Jul 2026" },
    "PD10045566": { nama: "Rina Marlina", info: "Perumda Air Minum Tangerang · Meter 004432", periode: "Juni 2026", pokok: 102300, denda: 8500, jatuhTempo: "15 Jul 2026" },
    "PD10078899": { nama: "Hendra Wijaya", info: "Perumda Air Minum Tangerang · Meter 007821", periode: "Juni 2026", pokok: 65000, denda: 0, jatuhTempo: "15 Jul 2026" },
  },
  internet: {
    "IN88001122": { nama: "Yayat Supriatna", info: "IndiHome 30 Mbps · Jl. Merdeka No. 12", periode: "Juli 2026", pokok: 335000, denda: 0, jatuhTempo: "5 Jul 2026" },
    "IN88003344": { nama: "Putri Handayani", info: "Biznet Home 50 Mbps · Jl. Kenanga No. 3", periode: "Juli 2026", pokok: 425000, denda: 25000, jatuhTempo: "5 Jul 2026" },
    "IN88005566": { nama: "Fajar Nugraha", info: "MyRepublic 100 Mbps · Jl. Diponegoro No. 21", periode: "Juli 2026", pokok: 460000, denda: 0, jatuhTempo: "5 Jul 2026" },
  },
  seminar: {
    "SEM2026A1": { nama: "Seminar Nasional Teknologi Digital 2026", info: "Auditorium Kampus · 12 Agustus 2026", periode: "Gelombang 2", pokok: 150000, denda: 0, jatuhTempo: "1 Agu 2026" },
    "SEM2026B2": { nama: "Workshop UI/UX Design Intensive", info: "Lab Komputer 3 · 20 Agustus 2026", periode: "Gelombang 1", pokok: 225000, denda: 0, jatuhTempo: "10 Agu 2026" },
  },
};

const BILL_CATEGORY_META = {
  pln: { label: "Listrik (PLN)", icon: "bolt", contoh: "Contoh: 112233445566", digitInfo: "12 digit angka" },
  pdam: { label: "PDAM / Air", icon: "droplet", contoh: "Contoh: PD10023344", digitInfo: "10 karakter" },
  internet: { label: "Internet", icon: "wifi", contoh: "Contoh: IN88001122", digitInfo: "10 karakter" },
  seminar: { label: "Seminar / Event", icon: "ticket", contoh: "Contoh: SEM2026A1", digitInfo: "8-10 karakter" },
};

// ---- Data SPP / cicilan biaya kuliah ----------------------------------------
const sppData = {
  "202310002": { // NIM genap milik Yayat Supriatna
    mahasiswa: "Yayat Supriatna",
    prodi: "Sistem Informasi",
    semester: "Ganjil 2025/2026",
    cicilan: [
      { id: "9862489624861", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-1", jumlah: 2500000, status: "lunas", detail: "Tagihan UTS · Semester 20251" },
      { id: "9862489624862", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-2", jumlah: 2500000, status: "lunas", detail: "Tagihan UAS · Semester 20251" },
      { id: "9862489624863", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-1", jumlah: 2500000, status: "belum_lunas", detail: "Tagihan UTS · Semester 20252" },
      { id: "9862489624864", desc: "SPP Semester Genap 2025/2026 - Cicilan ke-2", jumlah: 2500000, status: "belum_lunas", detail: "Tagihan UAS · Semester 20252" },
      { id: "9862489624865", desc: "Uang Praktikum Basis Data", jumlah: 450000, status: "belum_lunas", detail: "Lab Komputer · Semester 20252" },
      { id: "9862489624866", desc: "Uang Praktikum Jaringan Komputer", jumlah: 450000, status: "belum_lunas", detail: "Lab Komputer · Semester 20252" },
      { id: "9862489624867", desc: "Dana Kemahasiswaan & Almamater", jumlah: 300000, status: "belum_lunas", detail: "BEM/UKM · Semester 20252" },
    ],
  },
  "202310001": {
    mahasiswa: "Dewi Anggraini",
    prodi: "Teknik Informatika",
    semester: "Ganjil 2025/2026",
    cicilan: [
      { id: "9862489611001", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-1", jumlah: 2750000, status: "lunas", detail: "Tagihan UTS · Semester 20251" },
      { id: "9862489611002", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-2", jumlah: 2750000, status: "belum_lunas", detail: "Tagihan UAS · Semester 20251" },
      { id: "9862489611003", desc: "Uang Praktikum Pemrograman Web", jumlah: 400000, status: "belum_lunas", detail: "Lab Komputer · Semester 20251" },
      { id: "9862489611004", desc: "Uang Praktikum Struktur Data", jumlah: 400000, status: "belum_lunas", detail: "Lab Komputer · Semester 20251" },
      { id: "9862489611005", desc: "Dana Kemahasiswaan & Almamater", jumlah: 300000, status: "lunas", detail: "BEM/UKM · Semester 20251" },
      { id: "9862489611006", desc: "Asuransi Kesehatan Mahasiswa", jumlah: 150000, status: "belum_lunas", detail: "Semester 20251" },
    ],
  },
  "202310003": {
    mahasiswa: "Budi Santoso",
    prodi: "Manajemen Informatika",
    semester: "Ganjil 2025/2026",
    cicilan: [
      { id: "9862489630001", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-1", jumlah: 2200000, status: "belum_lunas", detail: "Tagihan UTS · Semester 20251" },
      { id: "9862489630002", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-2", jumlah: 2200000, status: "belum_lunas", detail: "Tagihan UAS · Semester 20251" },
      { id: "9862489630003", desc: "Uang Praktikum Statistik", jumlah: 350000, status: "belum_lunas", detail: "Lab Komputer · Semester 20251" },
      { id: "9862489630004", desc: "Dana Kemahasiswaan & Almamater", jumlah: 300000, status: "belum_lunas", detail: "BEM/UKM · Semester 20251" },
      { id: "9862489630005", desc: "Asuransi Kesehatan Mahasiswa", jumlah: 150000, status: "lunas", detail: "Semester 20251" },
      { id: "9862489630006", desc: "Wisuda & Legalisir Ijazah", jumlah: 750000, status: "belum_lunas", detail: "Semester 20251" },
    ],
  },
};

// ---- Provider pulsa & mapping prefix nomor HP -------------------------------
// Catatan logo: taruh file logo resmi masing-masing provider (koleksi kamu
// sendiri, mis. untuk keperluan tugas kuliah) di folder assets/logos/ dengan
// nama file sesuai field "logo" di bawah. Jika file belum ada / gagal dimuat,
// tampilan otomatis fallback ke bulatan warna + inisial (lihat app.js).
const PULSA_PROVIDERS = [
  { kode: "telkomsel", nama: "Telkomsel", warna: "#E1000F", logo: "assets/logos/telkomsel.png", prefiks: ["0811","0812","0813","0821","0822","0823","0852","0853"] },
  { kode: "indosat", nama: "Indosat Ooredoo", warna: "#FDB913", logo: "assets/logos/indosat.png", prefiks: ["0814","0815","0816","0855","0856","0857","0858"] },
  { kode: "xl", nama: "XL Axiata", warna: "#1268B3", logo: "assets/logos/xl.png", prefiks: ["0817","0818","0819","0859","0877","0878"] },
  { kode: "tri", nama: "Tri (3)", warna: "#8B2E8B", logo: "assets/logos/tri.png", prefiks: ["0895","0896","0897","0898","0899"] },
  { kode: "smartfren", nama: "Smartfren", warna: "#E4032E", logo: "assets/logos/smartfren.png", prefiks: ["0881","0882","0883","0884","0885","0886","0887","0888"] },
  { kode: "axis", nama: "Axis", warna: "#7B2D8E", logo: "assets/logos/axis.png", prefiks: ["0831","0832","0833","0838"] },
];

const PULSA_NOMINAL = [10000, 25000, 50000, 100000, 200000];

const PAKET_DATA = [
  { nama: "Paket Harian 1GB", masaAktif: "1 hari", harga: 5000 },
  { nama: "Paket Mingguan 5GB", masaAktif: "7 hari", harga: 25000 },
  { nama: "Paket Bulanan 15GB", masaAktif: "30 hari", harga: 65000 },
  { nama: "Paket Bulanan 30GB", masaAktif: "30 hari", harga: 100000 },
];

// ---- Nominal top up saldo ----------------------------------------------------
const TOPUP_NOMINAL = [10000, 25000, 50000, 100000, 200000, 500000];

// ---- Promo dashboard ---------------------------------------------------------
const PROMO_LIST = [
  { judul: "Cashback 10% Isi Pulsa", sub: "Berlaku untuk semua provider, maks. Rp5.000", warna: "promo-1" },
  { judul: "Bebas Biaya Admin PLN", sub: "Bayar listrik tanpa biaya admin bulan ini", warna: "promo-2" },
  { judul: "Top Up Saldo Bonus 2%", sub: "Isi saldo minimal Rp100.000 dapat bonus", warna: "promo-3" },
];
