import { ExternalLink } from 'lucide-react';
import { BrandLogo, NAV_ITEMS } from './Navbar';

export default function Footer({ profile, logoUrl }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <BrandLogo logoUrl={logoUrl} variant="footer" />
              <div>
                <div className="footer__brand-name">Taman Flamboyan Indah</div>
                <div className="footer__brand-sub">Portal Informasi Warga RW {profile.rw}</div>
              </div>
            </div>
            <p className="footer__desc">
              Website informasi resmi lingkungan {profile.namaPerumahan} untuk mendukung
              keterbukaan informasi, kegiatan kemasyarakatan, dan transparansi pengelolaan
              lingkungan.
            </p>
          </div>

          <div>
            <h2 className="footer__heading">Informasi Wilayah</h2>
            <p className="footer__territory">
              {profile.namaPerumahan}
              <br />
              RW {profile.rw} · RT {profile.rt}
              <br />
              Desa {profile.desa}, Kecamatan {profile.kecamatan}
              <br />
              Kabupaten {profile.kabupaten}, {profile.provinsi} {profile.kodePos}
            </p>
            <a
              href={profile.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__map-link"
            >
              Lihat Lokasi di Google Maps
              <ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <div>
            <h2 className="footer__heading">Navigasi</h2>
            <ul className="footer__nav">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div>
            &copy; {currentYear} Pengurus RW {profile.rw} Taman Flamboyan Indah. Seluruh hak
            cipta dilindungi.
          </div>
          <div className="footer__credit">
            Dibuat oleh KKN Kelompok 7 Universitas Bhayangkara Jakarta Raya
          </div>
        </div>
      </div>
    </footer>
  );
}
