# Portal Informasi Resmi Warga RW 014 — Taman Flamboyan Indah

Website resmi lingkungan **Perumahan Taman Flamboyan Indah RW 014** (mencakup **RT 025** dan **RT 026**), Desa Buni Bakti, Kecamatan Babelan, Kabupaten Bekasi, Jawa Barat.

Dibangun menggunakan **React + Vite** tanpa backend tambahan maupun Google Apps Script — langsung terhubung ke Google Sheets resmi lingkungan.

---

## Fitur Utama Portal

- **Navigasi Sticky Minimalis & Responsif** — Menggunakan logo resmi RW 014, tanpa tombol login pengurus, dan dilengkapi menu hamburger untuk perangkat seluler.
- **Beranda, Statistik & Profil Wilayah** — Identitas resmi lingkungan RW 014 (RT 025 & RT 026, Desa Buni Bakti, Kecamatan Babelan, Kabupaten Bekasi, Jawa Barat).
- **Struktur Organisasi RW 014, RT 025 & RT 026** — Bagan kepengurusan resmi lengkap untuk tingkat RW 014, RT 025, dan RT 026 (Masa Bakti 2026–2029) dengan filter tab per wilayah.
- **Informasi & Layanan Warga:**
  - **Data Warga (Private)** — Tautan langsung ke Google Sheets pendataan warga (akses dibatasi secara native oleh Google Sheets khusus akun pengurus RW 014).
  - **Transparansi Keuangan** — Terhubung langsung ke Google Sheets anggaran warga (tab `anggaran` & `transaksi`) secara real-time di browser.
  - **Struktur Kepengurusan** — Akses cepat ke susunan organisasi RW 014.
- **Transparansi Keuangan Lingkungan** — Menampilkan Total Pemasukan, Total Pengeluaran, Saldo Kas dalam format Rupiah (`IDR`), tabel Ringkasan Transaksi Publik dengan filter jenis transaksi, dan tombol langsung ke Spreadsheet Anggaran.
- **Alamat & Peta Wilayah** — Alamat lengkap, tombol salin alamat, tautan langsung Google Maps, dan peta interaktif.

---

## Struktur Proyek

```text
├── docs/
│   ├── DEPLOYMENT_GUIDE.md            # Panduan instalasi & deployment
│   └── GOOGLE_SHEETS_STRUCTURE.md     # Struktur tab Google Sheets anggaran & warga
├── public/
│   └── assets/
│       ├── hero-lingkungan.svg        # Ilustrasi arsitektural bawaan Hero Section
│       └── logo-rw014.jpg             # Logo resmi RW 014 Taman Flamboyan Indah
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Statistics.jsx
│   │   ├── Profile.jsx
│   │   ├── Organization.jsx
│   │   ├── Services.jsx
│   │   ├── Budget.jsx
│   │   ├── LocationMap.jsx
│   │   └── Footer.jsx
│   ├── services/
│   │   └── api.js                     # Pembaca langsung Google Sheets publik (JSONP)
│   ├── hooks/
│   │   └── usePublicData.js           # Custom hook data anggaran & profil
│   ├── styles/
│   │   └── global.css                 # Sistem desain editorial & responsif
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## Mulai Cepat

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan mode pengembangan (langsung terhubung ke Google Sheets)
npm run dev

# 3. Build untuk produksi
npm run build
```

Lihat panduan lengkap di:
- [docs/GOOGLE_SHEETS_STRUCTURE.md](docs/GOOGLE_SHEETS_STRUCTURE.md)
- [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md)

---

*Dibuat oleh KKN Kelompok 7 Universitas Bhayangkara Jakarta Raya.*
