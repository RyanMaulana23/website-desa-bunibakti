# Panduan Instalasi & Deployment Portal RW 014

Website ini adalah aplikasi **React + Vite** statis murni yang langsung membaca Google Sheets Anggaran publik di browser dan menautkan Spreadsheet Data Warga (private) khusus untuk pengurus, tanpa memerlukan Google Apps Script atau server backend tambahan.

---

## 1. Instalasi & Menjalankan Secara Lokal

### Prasyarat
- Node.js versi 18 ke atas (`node -v`)
- npm versi 9 ke atas (`npm -v`)

### Langkah-langkah
1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Jalankan server pengembangan Vite:
   ```bash
   npm run dev
   ```
3. Buka alamat yang ditampilkan di terminal (umumnya `http://localhost:5173`).

Data anggaran dari tab `anggaran` dan `transaksi` pada Google Sheets anggaran akan langsung tersinkronisasi tanpa perlu konfigurasi `.env`.

---

## 2. Memperbarui Struktur Kepengurusan

Daftar nama dan jabatan pengurus RW 014, RT 025, dan RT 026 tersimpan di `src/components/Organization.jsx` (`RW_014_DATA`, `RT_025_DATA`, `RT_026_DATA`) dan dapat diperbarui kapan saja sesuai SK kepengurusan terbaru.

---

## 3. Build & Deployment ke Produksi (Gratis)

1. Jalankan build produksi untuk memastikan tidak ada error:
   ```bash
   npm run build
   ```
   Hasil siap tayang berada di folder `dist/`.
2. Deploy folder `dist/` ke platform hosting statis gratis pilihan Anda:
   - **Vercel** (`Build command: npm run build`, `Output directory: dist`)
   - **Netlify** (`Build command: npm run build`, `Publish directory: dist`)
   - **Cloudflare Pages** (`Build command: npm run build`, `Build output directory: dist`)
   - **GitHub Pages**
