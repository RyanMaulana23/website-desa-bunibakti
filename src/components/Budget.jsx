import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  ExternalLink,
  FileSpreadsheet,
  RefreshCw,
  Wallet,
} from 'lucide-react';
import { API_CONFIG, formatRupiah, formatTanggalIndonesia } from '../services/api';

const TRANSACTION_FILTERS = [
  { id: 'semua', label: 'Semua' },
  { id: 'pemasukan', label: 'Pemasukan' },
  { id: 'pengeluaran', label: 'Pengeluaran' },
];

export default function Budget({ budget, loading, refreshing, error, onRetry }) {
  const [filterType, setFilterType] = useState('semua');

  const syncedClock = useMemo(() => {
    if (!budget?.syncedAt) return '';
    const d = new Date(budget.syncedAt);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(d);
  }, [budget?.syncedAt]);

  const filteredTransactions = useMemo(() => {
    const items = budget?.transaksi || [];
    if (filterType === 'semua') return items;
    return items.filter((item) => item.jenis === filterType);
  }, [budget, filterType]);

  const hasBudgetNumbers =
    budget &&
    (budget.totalPemasukan !== null ||
      budget.totalPengeluaran !== null ||
      budget.saldoKas !== null);

  return (
    <section
      id="transparansi-anggaran"
      className="section section--tinted"
      aria-labelledby="budget-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-eyebrow">Transparansi Anggaran</span>
            <h2 id="budget-heading" className="section-title">
              Transparansi Keuangan Lingkungan
            </h2>
              <p className="section-desc">
              Ringkasan pengelolaan kas lingkungan RW 014 yang tersinkronisasi secara transparan
              langsung dari Google Sheets anggaran warga.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '0.55rem',
            }}
          >
            {budget && !loading && !error && (
              <div style={{ fontSize: '0.82rem', color: 'var(--color-muted)', textAlign: 'right' }}>
                <div style={{ fontWeight: 600, color: 'var(--color-primary-dark)' }}>
                  {refreshing ? 'Menyinkronkan data terbaru...' : 'Sinkron otomatis aktif (10 dtk)'}
                </div>
                {syncedClock && (
                  <div className="tabular-nums">Pembaruan terakhir: {syncedClock} WIB</div>
                )}
              </div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                type="button"
                className="btn btn--subtle"
                onClick={onRetry}
                disabled={loading || refreshing}
              >
                <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
                {refreshing ? 'Memperbarui...' : 'Muat Ulang'}
              </button>
              <a
                href={API_CONFIG.publicBudgetSheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--subtle"
              >
                <FileSpreadsheet size={15} strokeWidth={2} aria-hidden="true" />
                Lihat Spreadsheet Anggaran
                <ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="budget-summary" aria-busy="true" aria-label="Memuat data keuangan">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="budget-metric">
                <div className="skeleton-line skeleton-line--sm" style={{ width: '130px' }} />
                <div
                  className="skeleton-line skeleton-line--lg"
                  style={{ width: '190px', marginTop: '0.85rem' }}
                />
                <div
                  className="skeleton-line skeleton-line--sm"
                  style={{ width: '150px', marginTop: '0.55rem' }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="state-panel state-panel--notice" role="status">
            <div className="state-panel__content">
              <AlertCircle
                size={20}
                strokeWidth={2}
                className="state-panel__icon"
                aria-hidden="true"
              />
              <div>
                <h3 className="state-panel__title">
                  Data transparansi keuangan belum dapat dimuat
                </h3>
                <p className="state-panel__text">{error.message}</p>
              </div>
            </div>
            <button type="button" className="btn btn--subtle" onClick={onRetry}>
              <RefreshCw size={15} strokeWidth={2} aria-hidden="true" />
              Muat Ulang
            </button>
          </div>
        )}

        {/* Empty State (Terkoneksi tetapi belum ada data keuangan) */}
        {!loading && !error && !hasBudgetNumbers && (
          <div className="state-panel">
            <div className="state-panel__content">
              <FileSpreadsheet
                size={20}
                strokeWidth={2}
                className="state-panel__icon"
                aria-hidden="true"
              />
              <div>
                <h3 className="state-panel__title">Belum ada laporan kas yang dipublikasikan</h3>
                <p className="state-panel__text">
                  Data ringkasan pemasukan, pengeluaran, dan saldo kas lingkungan akan segera
                  ditampilkan setelah pengurus mempublikasikan laporan periode berjalan.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Data Keuangan Tersedia */}
        {!loading && !error && hasBudgetNumbers && (
          <>
            <div className="budget-summary">
              <div className="budget-metric">
                <div className="budget-metric__label">
                  <ArrowDownLeft size={16} strokeWidth={2} aria-hidden="true" />
                  Total Pemasukan
                </div>
                <div className="budget-metric__value budget-metric__value--income tabular-nums">
                  {formatRupiah(budget.totalPemasukan)}
                </div>
                <div className="budget-metric__sub">Akumulasi penerimaan kas lingkungan</div>
              </div>

              <div className="budget-metric">
                <div className="budget-metric__label">
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  Total Pengeluaran
                </div>
                <div className="budget-metric__value budget-metric__value--expense tabular-nums">
                  {formatRupiah(budget.totalPengeluaran)}
                </div>
                <div className="budget-metric__sub">Akumulasi realisasi belanja lingkungan</div>
              </div>

              <div className="budget-metric">
                <div className="budget-metric__label">
                  <Wallet size={16} strokeWidth={2} aria-hidden="true" />
                  Saldo Kas
                </div>
                <div className="budget-metric__value budget-metric__value--balance tabular-nums">
                  {formatRupiah(budget.saldoKas)}
                </div>
                <div className="budget-metric__sub">Posisi kas bersih tersedia</div>
              </div>
            </div>

            {budget.catatan && (
              <p
                style={{
                  marginTop: '0.9rem',
                  fontSize: '0.85rem',
                  color: 'var(--color-muted)',
                }}
              >
                Catatan bendahara: {budget.catatan}
              </p>
            )}

            {/* Ringkasan Transaksi Publik */}
            <div className="budget-ledger">
              <div className="budget-ledger__bar">
                <h3 className="budget-ledger__title">Ringkasan Transaksi Publik</h3>
                {budget.transaksi.length > 0 && (
                  <div className="filter-group" role="group" aria-label="Filter jenis transaksi">
                    {TRANSACTION_FILTERS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`filter-btn ${
                          filterType === opt.id ? 'filter-btn--active' : ''
                        }`}
                        aria-pressed={filterType === opt.id}
                        onClick={() => setFilterType(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {budget.transaksi.length === 0 ? (
                <div className="state-panel">
                  <div className="state-panel__content">
                    <FileSpreadsheet
                      size={20}
                      strokeWidth={2}
                      className="state-panel__icon"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="state-panel__title">
                        Belum ada rincian transaksi yang tercatat
                      </h4>
                      <p className="state-panel__text">
                        Spreadsheet anggaran sudah terhubung, namun belum ada baris pemasukan
                        (tab anggaran) maupun pengeluaran (tab transaksi) yang diisi oleh
                        bendahara.
                      </p>
                    </div>
                  </div>
                </div>
              ) : filteredTransactions.length === 0 ? (
                <div className="state-panel">
                  <div className="state-panel__content">
                    <div>
                      <h4 className="state-panel__title">Tidak ada transaksi pada filter ini</h4>
                      <p className="state-panel__text">
                        Belum terdapat catatan transaksi publik untuk kategori yang dipilih.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Tanggal</th>
                        <th>Uraian Transaksi</th>
                        <th>Kategori</th>
                        <th>Jenis</th>
                        <th className="col-amount">Nominal (IDR)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.map((trx) => {
                        const isIncome = trx.jenis === 'pemasukan';
                        return (
                          <tr key={trx.id}>
                            <td className="tabular-nums" style={{ whiteSpace: 'nowrap' }}>
                              {formatTanggalIndonesia(trx.tanggal) || '—'}
                            </td>
                            <td>{trx.keterangan}</td>
                            <td>{trx.kategori}</td>
                            <td>
                              <span
                                className={`badge ${
                                  isIncome ? 'badge--income' : 'badge--expense'
                                }`}
                              >
                                {isIncome ? 'Pemasukan' : 'Pengeluaran'}
                              </span>
                            </td>
                            <td
                              className="col-amount tabular-nums"
                              style={{
                                color: isIncome
                                  ? 'var(--color-income-text)'
                                  : 'var(--color-expense-text)',
                              }}
                            >
                              {isIncome ? '+ ' : '- '}
                              {formatRupiah(trx.nominal)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
