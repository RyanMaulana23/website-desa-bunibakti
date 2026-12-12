# Struktur Google Sheets — Portal Resmi RW 014 Taman Flamboyan Indah

Portal ini terhubung langsung ke dua Google Sheets tanpa menggunakan Google Apps Script:

---

## 1. Spreadsheet Data Warga (PRIVATE — Khusus Pengurus)

- **Tautan:** `https://docs.google.com/spreadsheets/d/1PN9RRiWoIdaKZkUhCv7NJKgs8ABoH2yugUZ-2BoLzpI/edit?hl=id&gid=0#gid=0`
- **Akses:** Biarkan **Restricted (Private)** di pengaturan berbagi Google Sheets agar hanya akun pengurus RW 014 yang diizinkan yang dapat membukanya.
- **Tampilan di Website:** Dicantumkan sebagai tautan **Buka Spreadsheet Data Warga** pada kartu **Data Warga** (`src/components/Services.jsx`). Website tidak pernah membaca atau menampilkan isi data pribadi warga (NIK, No. KK, alamat rumah, nomor telepon) ke halaman publik.
- **Rekapitulasi Statistik Penduduk (Non-Pribadi):** Website mengindeks ringkasan jumlah penduduk berdasarkan kategori usia & jenis kelamin (`L` dan `P`) pada rentang `U3:AJ5` (`DATA JUMLAH BAYI` di `U:W`, `DATA JUMLAH LANSIA` di `X:Z`, `DATA JUMLAH REMAJA` di `AA:AC`, `DATA JUMLAH DEWASA` di `AD:AF`, serta `JUMLAH TOTAL PENDUDUK` di `AG+`). Untuk sinkronisasi realtime otomatis sembari menjaga sheet utama tetap **Restricted (Private)**, Anda dapat:
  1. Memasang **Google Apps Script** (Web App) yang hanya mengembalikan angka agregat `U5:AG5` lalu mengisi URL `/exec`-nya di `VITE_GAS_API_URL` pada `.env`, **atau**
  2. Membuat 1 spreadsheet publik terpisah dengan formula `=IMPORTRANGE("https://docs.google.com/spreadsheets/d/1PN9RRiWoIdaKZkUhCv7NJKgs8ABoH2yugUZ-2BoLzpI/edit", "'data warga'!U3:AJ5")` lalu mengisi ID spreadsheet tersebut ke `VITE_DEMOGRAPHICS_SHEET_ID` di `.env`.

---

## 2. Spreadsheet Anggaran Warga (TRANSPARAN — Publik)

- **Tautan:** `https://docs.google.com/spreadsheets/d/1zGno9FxLILMAksvy5bnep8jimPMXF8G7OfmA6Mu18ig/edit?usp=sharing`
- **Akses:** **Anyone with the link (Viewer)** agar website dapat membaca data anggaran secara langsung di browser (via Google Visualization JSONP) dan warga dapat memverifikasi dokumen asli.

### Tab `anggaran`
- **Blok `MONITORING ANGGARAN`**: sistem otomatis membaca baris angka di bawah header `TOTAL PENGELUARAN`, `TOTAL PEMASUKAN`, dan `SISA SALDO`.
- **Tabel `ANGGARAN PEMASUKAN BELANJA WARGA`**: membaca kolom `NO`, `NAMA WARGA`, `IURAN/PATUNGAN`, `TANGGAL`, `TOTAL UANG MASUK`, `BELUM BAYAR`, `SUDAH BAYAR`, `TOTAL SALDO`. Baris template kosong otomatis dilewati.

### Tab `transaksi`
- **Tabel `ANGGARAN PENGELUARAN WARGA`**: membaca kolom `NO`, `NAMA BARANG`, `HARGA BARANG`, `QTY`, `TOTAL`, dan `TOTAL PENGELUARAN`. Baris template kosong otomatis dilewati.

Setiap kali bendahara memperbarui angka pada tab `anggaran` atau `transaksi` di Google Sheets, data pada bagian **Transparansi Keuangan Lingkungan** di website otomatis ikut diperbarui.
