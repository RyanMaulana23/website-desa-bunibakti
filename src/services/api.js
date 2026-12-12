/**
 * Konfigurasi & Layanan Data Portal RW 014 Taman Flamboyan Indah.
 *
 * - Data Anggaran Warga (TRANSPARAN): dibaca langsung dari Google Sheets publik
 *   (tab "anggaran" & tab "transaksi") menggunakan Google Visualization JSONP
 *   tanpa memerlukan Google Apps Script atau backend tambahan.
 * - Data Warga (PRIVATE): hanya dicantumkan sebagai tautan langsung ke Google
 *   Sheets sehingga proteksi akses sepenuhnya ditangani oleh izin akun Google
 *   pengurus RW 014.
 */

const RAW_LOGO_URL = (import.meta.env.VITE_RW_LOGO_URL || '').trim();
const RAW_HERO_IMAGE_URL = (import.meta.env.VITE_HERO_IMAGE_URL || '').trim();

const BUDGET_SPREADSHEET_ID = '1zGno9FxLILMAksvy5bnep8jimPMXF8G7OfmA6Mu18ig';
const DEFAULT_TIMEOUT_MS = 12000;

/**
 * Mengonversi tautan Google Drive standar (/file/d/ID/view atau ?id=ID)
 * menjadi tautan gambar thumbnail yang stabil untuk elemen <img>.
 */
export function normalizeGoogleDriveImageUrl(url, size = 256) {
  if (!url) return '';
  const trimmed = url.trim();

  const fileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch && fileMatch[1]) {
    return `https://drive.google.com/thumbnail?id=${fileMatch[1]}&sz=w${size}`;
  }

  const ucMatch = trimmed.match(/drive\.google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/);
  if (ucMatch && ucMatch[1]) {
    return `https://drive.google.com/thumbnail?id=${ucMatch[1]}&sz=w${size}`;
  }

  return trimmed;
}

export const API_CONFIG = {
  rwLogoUrl: normalizeGoogleDriveImageUrl(RAW_LOGO_URL, 256),
  heroImageUrl: normalizeGoogleDriveImageUrl(RAW_HERO_IMAGE_URL, 1400),

  // Tautan Spreadsheet Data Warga (PRIVATE — akses diatur oleh Google Sheets untuk pengurus)
  privateWargaSheetUrl:
    'https://docs.google.com/spreadsheets/d/1PN9RRiWoIdaKZkUhCv7NJKgs8ABoH2yugUZ-2BoLzpI/edit?hl=id&gid=0#gid=0',

  // Tautan & ID Spreadsheet Anggaran Warga (TRANSPARAN — dapat dilihat publik)
  publicBudgetSheetId: BUDGET_SPREADSHEET_ID,
  publicBudgetSheetUrl: `https://docs.google.com/spreadsheets/d/${BUDGET_SPREADSHEET_ID}/edit?usp=sharing`,
};

export const DEFAULT_TERRITORY_PROFILE = {
  namaPerumahan: 'Perumahan Taman Flamboyan Indah',
  rw: '014',
  rt: '025 dan 026',
  daftarRt: ['RT 025', 'RT 026'],
  desa: 'Buni Bakti',
  kecamatan: 'Babelan',
  kabupaten: 'Bekasi',
  provinsi: 'Jawa Barat',
  kodePos: '17610',
  alamatLengkap:
    'Perumahan Taman Flamboyan Indah, RW 014 (RT 025 & RT 026), Desa Buni Bakti, Kecamatan Babelan, Kabupaten Bekasi, Jawa Barat 17610',
  mapsUrl: 'https://maps.app.goo.gl/ktQBVbEc9vZB9QU69',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Perumahan+Taman+Flamboyan+Indah,+Buni+Bakti,+Babelan,+Kabupaten+Bekasi&t=&z=16&ie=UTF8&iwloc=&output=embed',
  deskripsi:
    'Perumahan Taman Flamboyan Indah merupakan lingkungan masyarakat yang berada di wilayah RW 014, meliputi RT 025 dan RT 026.',
};

export const DEFAULT_TERRITORY_STATISTICS = {
  jumlahRw: 1,
  jumlahRt: 2,
  jumlahWilayahPerumahan: 1,
};

export class SheetError extends Error {
  constructor(message, code = 'SHEET_ERROR') {
    super(message);
    this.name = 'SheetError';
    this.code = code;
  }
}

let jsonpCounter = 0;

/**
 * Membaca satu tab Google Sheets publik melalui Google Visualization JSONP.
 * Bekerja langsung di browser tanpa CORS error dan tanpa backend/Apps Script.
 */
function fetchPublicGoogleSheetTab(spreadsheetId, sheetName, options = {}) {
  const timeoutMs =
    typeof options === 'number' ? options : (options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const range = typeof options === 'object' && options.range ? String(options.range).trim() : '';
  const headers =
    typeof options === 'object' && options.headers !== undefined ? options.headers : null;

  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      reject(new SheetError('Lingkungan browser tidak tersedia.', 'ENV_ERROR'));
      return;
    }

    jsonpCounter += 1;
    const callbackName = `__rw014GvizCb_${Date.now()}_${jsonpCounter}`;
    const script = document.createElement('script');
    let settled = false;

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      try {
        delete window[callbackName];
      } catch {
        window[callbackName] = undefined;
      }
    };

    const timeoutId = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(
        new SheetError(
          'Waktu koneksi ke Google Sheets habis. Silakan periksa jaringan Anda lalu coba muat ulang.',
          'TIMEOUT'
        )
      );
    }, timeoutMs);

    window[callbackName] = (response) => {
      if (settled) return;
      settled = true;
      cleanup();

      if (!response || response.status === 'error') {
        const msg =
          response?.errors?.[0]?.detailed_message ||
          'Gagal membaca tab spreadsheet anggaran dari Google Sheets.';
        reject(new SheetError(msg, 'GVIZ_ERROR'));
        return;
      }

      resolve(response.table || { cols: [], rows: [] });
    };

    script.onerror = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(
        new SheetError(
          'Tidak dapat terhubung ke Google Sheets. Pastikan koneksi internet aktif dan spreadsheet anggaran tetap dibagikan untuk publik.',
          'NETWORK_ERROR'
        )
      );
    };

    const params = new URLSearchParams({
      sheet: sheetName,
      tqx: `responseHandler:${callbackName}`,
      _t: String(Date.now()),
    });

    if (range) {
      params.set('range', range);
    }

    if (headers !== null) {
      params.set('headers', String(headers));
    }

    script.async = true;
    script.src = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?${params.toString()}`;
    document.head.appendChild(script);
  });
}

function getCellText(row, colIndex) {
  if (!row || !row.c || colIndex < 0 || colIndex >= row.c.length) return '';
  const cell = row.c[colIndex];
  if (!cell) return '';
  if (cell.f !== undefined && cell.f !== null && String(cell.f).trim() !== '') {
    return String(cell.f).trim();
  }
  if (cell.v === undefined || cell.v === null) return '';
  return String(cell.v).trim();
}

function getCellNumber(row, colIndex) {
  if (!row || !row.c || colIndex < 0 || colIndex >= row.c.length) return null;
  const cell = row.c[colIndex];
  if (!cell || cell.v === undefined || cell.v === null || cell.v === '') return null;
  if (typeof cell.v === 'number') {
    return Number.isFinite(cell.v) ? cell.v : null;
  }

  const raw = String(cell.v).trim();
  if (!raw) return null;
  let cleaned = raw.replace(/Rp\.?\s*/gi, '').replace(/\s+/g, '');
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(cleaned)) {
    cleaned = cleaned.replace(/\./g, '').replace(',', '.');
  } else {
    cleaned = cleaned.replace(/,/g, '');
  }
  cleaned = cleaned.replace(/[^\d.-]/g, '');
  if (!cleaned || cleaned === '-' || cleaned === '.') return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

function getColumnIndexById(table, colId) {
  const cols = Array.isArray(table?.cols) ? table.cols : [];
  const target = String(colId).toUpperCase();
  return cols.findIndex((col) => String(col?.id || '').toUpperCase() === target);
}

function findColumnIndexByLabel(table, matcherFn) {
  const cols = Array.isArray(table?.cols) ? table.cols : [];
  return cols.findIndex((col) => {
    const label = String(col?.label || '')
      .trim()
      .toUpperCase();
    return label ? matcherFn(label, col) : false;
  });
}

function getCellDateIso(row, colIndex) {
  if (!row || !row.c || colIndex < 0 || colIndex >= row.c.length) return '';
  const cell = row.c[colIndex];
  if (!cell || cell.v === undefined || cell.v === null || cell.v === '') return '';

  const rawVal = cell.v;
  if (typeof rawVal === 'string') {
    const gvizDateMatch = rawVal.match(/^Date\((\d{4}),(\d{1,2}),(\d{1,2})/);
    if (gvizDateMatch) {
      const year = Number(gvizDateMatch[1]);
      const month = String(Number(gvizDateMatch[2]) + 1).padStart(2, '0');
      const day = String(Number(gvizDateMatch[3])).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
    const parsed = new Date(rawVal);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
    return rawVal.trim();
  }

  if (cell.f) return String(cell.f).trim();
  return '';
}

function toTimestamp(isoOrText) {
  if (!isoOrText) return 0;
  const parsed = new Date(isoOrText);
  return Number.isNaN(parsed.getTime()) ? 0 : parsed.getTime();
}

/**
 * Mem-parse tab "anggaran" dan "transaksi" dari Spreadsheet Anggaran RW 014.
 *
 * Menggunakan label header asli dari `table.cols` (tanpa `headers=0`) sehingga
 * penambahan atau pergeseran kolom (seperti menyisipkan kolom TANGGAL di tab
 * transaksi) selalu terdeteksi secara dinamis dan otomatis.
 */
function parseRw014BudgetTables(anggaranTable, transaksiTable) {
  const pemasukanItems = [];
  const pengeluaranItems = [];

  let sumPemasukanRows = 0;
  let sumPengeluaranRows = 0;

  let monitoringPemasukan = null;
  let monitoringPengeluaran = null;
  let monitoringSaldo = null;

  let latestTime = 0;
  let latestDateIso = '';

  // --- A. Tab "anggaran" (Monitoring Anggaran & Pemasukan/Iuran) ---
  const aRows = Array.isArray(anggaranTable?.rows) ? anggaranTable.rows : [];
  if (aRows.length > 0) {
    // 1) Cari blok MONITORING ANGGARAN (dari label kolom "MONITORING ANGGARAN" atau isi sel)
    const monitorColIdx = findColumnIndexByLabel(anggaranTable, (l) =>
      l.includes('MONITORING ANGGARAN')
    );

    if (monitorColIdx !== -1) {
      for (let mr = 0; mr < Math.min(aRows.length, 10); mr++) {
        const expVal = getCellNumber(aRows[mr], monitorColIdx);
        const incVal = getCellNumber(aRows[mr], monitorColIdx + 1);
        const balVal = getCellNumber(aRows[mr], monitorColIdx + 2);
        if (expVal !== null || incVal !== null || balVal !== null) {
          monitoringPengeluaran = expVal;
          monitoringPemasukan = incVal;
          monitoringSaldo = balVal;
          break;
        }
      }
    }

    if (monitoringPemasukan === null && monitoringPengeluaran === null) {
      for (let mr = 0; mr < Math.min(aRows.length - 1, 20); mr++) {
        const mRow = aRows[mr];
        const cellCount = mRow?.c?.length || 0;
        for (let mc = 0; mc < cellCount; mc++) {
          const label = getCellText(mRow, mc).toUpperCase();
          if (label === 'TOTAL PENGELUARAN') {
            monitoringPengeluaran = getCellNumber(aRows[mr + 1], mc);
            monitoringPemasukan = getCellNumber(aRows[mr + 1], mc + 1);
            monitoringSaldo = getCellNumber(aRows[mr + 1], mc + 2);
          }
        }
      }
    }

    // 2) Petakan kolom tabel pemasukan secara dinamis dari `table.cols`
    const incCols = {
      namaWarga: findColumnIndexByLabel(anggaranTable, (l) => l.includes('NAMA WARGA')),
      iuran: findColumnIndexByLabel(
        anggaranTable,
        (l) => l.includes('IURAN') || l.includes('PATUNGAN')
      ),
      tanggal: findColumnIndexByLabel(anggaranTable, (l) => l.includes('TANGGAL')),
      uangMasuk: findColumnIndexByLabel(
        anggaranTable,
        (l) => l.includes('TOTAL UANG MASUK') || l.includes('UANG MASUK')
      ),
      belumBayar: findColumnIndexByLabel(anggaranTable, (l) => l.includes('BELUM BAYAR')),
      sudahBayar: findColumnIndexByLabel(anggaranTable, (l) => l.includes('SUDAH BAYAR')),
    };

    if (incCols.namaWarga === -1) incCols.namaWarga = getColumnIndexById(anggaranTable, 'D');
    if (incCols.iuran === -1) incCols.iuran = getColumnIndexById(anggaranTable, 'E');
    if (incCols.tanggal === -1) incCols.tanggal = getColumnIndexById(anggaranTable, 'F');
    if (incCols.uangMasuk === -1) incCols.uangMasuk = getColumnIndexById(anggaranTable, 'G');
    if (incCols.belumBayar === -1) incCols.belumBayar = getColumnIndexById(anggaranTable, 'H');
    if (incCols.sudahBayar === -1) incCols.sudahBayar = getColumnIndexById(anggaranTable, 'I');

    for (let r = 0; r < aRows.length; r++) {
      const dRow = aRows[r];
      const namaWarga = getCellText(dRow, incCols.namaWarga);
      if (namaWarga.toUpperCase() === 'NAMA WARGA') continue;

      const iuranRawText = getCellText(dRow, incCols.iuran);
      const iuranNumber = getCellNumber(dRow, incCols.iuran);
      const tanggalIso = getCellDateIso(dRow, incCols.tanggal);
      const uangMasuk = getCellNumber(dRow, incCols.uangMasuk);
      const belumBayarText = getCellText(dRow, incCols.belumBayar);
      const sudahBayarText = getCellText(dRow, incCols.sudahBayar);
      const sudahBayarNum = getCellNumber(dRow, incCols.sudahBayar);

      const nominal =
        uangMasuk !== null && uangMasuk > 0
          ? uangMasuk
          : iuranNumber !== null && iuranNumber > 0
            ? iuranNumber
            : sudahBayarNum || 0;

      if (!namaWarga && nominal <= 0) continue;

      const isPaid =
        sudahBayarText.toUpperCase() === 'LUNAS' ||
        (!belumBayarText && nominal > 0);

      if (isPaid) {
        sumPemasukanRows += nominal;
      }

      const ts = toTimestamp(tanggalIso);
      if (ts > latestTime) {
        latestTime = ts;
        latestDateIso = tanggalIso;
      }

      const isIuranDescriptive = Boolean(iuranRawText) && iuranNumber === null;
      const statusTag = sudahBayarText
        ? ` (${sudahBayarText})`
        : belumBayarText
          ? ` (${belumBayarText})`
          : '';

      const baseTitle = isIuranDescriptive ? iuranRawText : 'Iuran Warga';
      const uraian = namaWarga
        ? `${baseTitle} — ${namaWarga}${statusTag}`
        : `${baseTitle}${statusTag}`;

      pemasukanItems.push({
        id: `MSK-${pemasukanItems.length + 1}`,
        tanggal: tanggalIso,
        keterangan: uraian,
        kategori: 'Iuran / Pemasukan',
        jenis: 'pemasukan',
        nominal,
        _sortTime: ts,
      });
    }
  }

  // --- B. Tab "transaksi" (Anggaran Pengeluaran Warga) ---
  const tRows = Array.isArray(transaksiTable?.rows) ? transaksiTable.rows : [];
  let transaksiSheetTotalPengeluaran = null;

  if (tRows.length > 0) {
    const expCols = {
      namaBarang: findColumnIndexByLabel(
        transaksiTable,
        (l) => l.includes('NAMA BARANG') || l.includes('URAIAN') || l.includes('KETERANGAN')
      ),
      tanggal: findColumnIndexByLabel(transaksiTable, (l) => l.includes('TANGGAL')),
      harga: findColumnIndexByLabel(transaksiTable, (l) => l.includes('HARGA')),
      qty: findColumnIndexByLabel(
        transaksiTable,
        (l) => l === 'QTY' || l.includes('QTY') || l.includes('JUMLAH')
      ),
      total: findColumnIndexByLabel(
        transaksiTable,
        (l) => l === 'TOTAL' || (l.includes('TOTAL') && !l.includes('PENGELUARAN'))
      ),
      totalPengeluaran: findColumnIndexByLabel(transaksiTable, (l) =>
        l.includes('TOTAL PENGELUARAN')
      ),
    };

    if (expCols.totalPengeluaran !== -1) {
      for (let tr = 0; tr < Math.min(tRows.length, 5); tr++) {
        const val = getCellNumber(tRows[tr], expCols.totalPengeluaran);
        if (val !== null) {
          transaksiSheetTotalPengeluaran = val;
          break;
        }
      }
    }

    for (let er = 0; er < tRows.length; er++) {
      const eRow = tRows[er];
      const namaBarang = getCellText(eRow, expCols.namaBarang);
      if (namaBarang.toUpperCase() === 'NAMA BARANG') continue;

      const tanggalIso = expCols.tanggal !== -1 ? getCellDateIso(eRow, expCols.tanggal) : '';
      const harga = expCols.harga !== -1 ? getCellNumber(eRow, expCols.harga) : null;
      const qty = expCols.qty !== -1 ? getCellNumber(eRow, expCols.qty) : null;
      const totalCol = expCols.total !== -1 ? getCellNumber(eRow, expCols.total) : null;

      const computedNominal =
        totalCol !== null && totalCol > 0
          ? totalCol
          : harga !== null && qty !== null
            ? harga * qty
            : harga !== null && harga > 0
              ? harga
              : 0;

      if (!namaBarang && computedNominal <= 0) continue;

      sumPengeluaranRows += computedNominal;

      const ts = toTimestamp(tanggalIso);
      if (ts > latestTime) {
        latestTime = ts;
        latestDateIso = tanggalIso;
      }

      const detailSuffix =
        qty !== null && qty > 0 && harga !== null && harga > 0
          ? ` (${qty} × ${formatRupiah(harga)})`
          : '';

      pengeluaranItems.push({
        id: `KLR-${pengeluaranItems.length + 1}`,
        tanggal: tanggalIso,
        keterangan: `${namaBarang || 'Belanja Lingkungan'}${detailSuffix}`,
        kategori: 'Belanja / Pengeluaran',
        jenis: 'pengeluaran',
        nominal: computedNominal,
        _sortTime: ts,
      });
    }
  }

  // Hitung langsung dari baris aktual tab "transaksi" & "anggaran" agar selalu 100% sinkron
  // dengan setiap input pengeluaran dan pemasukan terbaru
  const totalPemasukan =
    monitoringPemasukan !== null && monitoringPemasukan > 0
      ? monitoringPemasukan
      : sumPemasukanRows;

  const totalPengeluaran =
    sumPengeluaranRows > 0
      ? sumPengeluaranRows
      : transaksiSheetTotalPengeluaran !== null
        ? transaksiSheetTotalPengeluaran
        : monitoringPengeluaran !== null
          ? monitoringPengeluaran
          : 0;

  const saldoKas = totalPemasukan - totalPengeluaran;

  const transaksi = [...pemasukanItems, ...pengeluaranItems]
    .sort((a, b) => b._sortTime - a._sortTime)
    .map(({ _sortTime, ...rest }) => rest);

  return {
    totalPemasukan,
    totalPengeluaran,
    saldoKas,
    periode: 'Realtime dari Google Sheets',
    diperbaruiPada: latestDateIso,
    syncedAt: new Date().toISOString(),
    transaksi,
  };
}

/**
 * Mengambil ringkasan anggaran & rincian transaksi langsung dari Google Sheets
 * transparan RW 014 (tab "anggaran" dan "transaksi").
 */
export async function getBudgetSummary() {
  const [anggaranResult, transaksiResult] = await Promise.allSettled([
    fetchPublicGoogleSheetTab(BUDGET_SPREADSHEET_ID, 'anggaran'),
    fetchPublicGoogleSheetTab(BUDGET_SPREADSHEET_ID, 'transaksi'),
  ]);

  if (anggaranResult.status === 'rejected' && transaksiResult.status === 'rejected') {
    throw anggaranResult.reason;
  }

  const anggaranTable = anggaranResult.status === 'fulfilled' ? anggaranResult.value : null;
  const transaksiTable = transaksiResult.status === 'fulfilled' ? transaksiResult.value : null;

  return parseRw014BudgetTables(anggaranTable, transaksiTable);
}

/**
 * Utilitas pemformatan mata uang Rupiah Indonesia (IDR).
 */
export function formatRupiah(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return '—';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

/**
 * Utilitas pemformatan tanggal ke format Indonesia yang mudah dibaca.
 */
export function formatTanggalIndonesia(dateInput) {
  if (!dateInput) return '';
  const trimmed = String(dateInput).trim();
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return trimmed;
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}
