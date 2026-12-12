import {
  ArrowRight,
  Building2,
  ExternalLink,
  Landmark,
  Lock,
} from 'lucide-react';
import { API_CONFIG } from '../services/api';

const RT_LOGOS = [
  {
    src: '/assets/logo-rt025.png',
    alt: 'Logo RT 025 RW 014 Taman Flamboyan Indah',
    title: 'RT 025 / RW 014',
  },
  {
    src: '/assets/logo-rt026.png',
    alt: 'Logo RT 026 RW 014 Taman Flamboyan Indah',
    title: 'RT 026 / RW 014',
  },
];

export default function Services({ profile }) {
  return (
    <section
      id="informasi"
      className="section section--white"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Informasi &amp; Layanan</span>
          <h2 id="services-heading" className="section-title">
            Layanan Informasi Publik Warga
          </h2>
          <p className="section-desc">
            Akses informasi lingkungan yang disediakan bagi warga {profile.namaPerumahan}{' '}
            dengan tetap menjaga kerahasiaan data pribadi.
          </p>
        </div>

        <div className="services-grid">
          {/* 1. Data Warga (Spreadsheet Private Khusus Pengurus) */}
          <article className="service-item">
            <div>
              <div className="service-item__logos" role="group" aria-label="Logo RT 025 dan RT 026">
                {RT_LOGOS.map((logo) => (
                  <img
                    key={logo.src}
                    src={logo.src}
                    alt={logo.alt}
                    title={logo.title}
                    className="service-item__logo"
                    width={44}
                    height={44}
                    loading="lazy"
                  />
                ))}
              </div>
              <h3 className="service-item__title">Data Warga</h3>
              <p className="service-item__desc">
                Dokumen pendataan kependudukan wilayah RW {profile.rw} (RT {profile.rt}) yang
                dikelola melalui Google Sheets resmi pengurus lingkungan.
              </p>
              <p className="service-item__note">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontWeight: 600,
                  }}
                >
                  <Lock size={13} strokeWidth={2} aria-hidden="true" />
                  Akses Private (Khusus Pengurus)
                </span>
                <br />
                Spreadsheet ini dibatasi hanya untuk akun pengurus RW {profile.rw} yang
                berwenang. Data pribadi warga tidak ditampilkan secara terbuka di halaman ini.
              </p>
            </div>
            <a
              href={API_CONFIG.privateWargaSheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="service-item__link"
            >
              Buka Spreadsheet Data Warga
              <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          </article>

          {/* 2. Transparansi Keuangan */}
          <article className="service-item">
            <div>
              <div className="service-item__icon" aria-hidden="true">
                <Landmark size={20} strokeWidth={2} />
              </div>
              <h3 className="service-item__title">Transparansi Keuangan</h3>
              <p className="service-item__desc">
                Menampilkan ringkasan total pemasukan, total pengeluaran, saldo kas lingkungan,
                serta rincian transaksi secara transparan langsung dari Google Sheets anggaran.
              </p>
            </div>
            <a href="#transparansi-anggaran" className="service-item__link">
              Lihat Laporan Keuangan
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </article>

          {/* 3. Struktur & Kepengurusan Wilayah */}
          <article className="service-item">
            <div>
              <div className="service-item__icon" aria-hidden="true">
                <Building2 size={20} strokeWidth={2} />
              </div>
              <h3 className="service-item__title">Struktur Kepengurusan</h3>
              <p className="service-item__desc">
                Menampilkan bagan organisasi serta profil pengurus RW {profile.rw} dan wilayah
                RT {profile.rt} untuk memudahkan koordinasi warga.
              </p>
            </div>
            <a href="#struktur-organisasi" className="service-item__link">
              Lihat Struktur Pengurus
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
