import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'profil', label: 'Profil' },
  { id: 'struktur-organisasi', label: 'Pengurus' },
  { id: 'informasi', label: 'Informasi' },
  { id: 'transparansi-anggaran', label: 'Transparansi Anggaran' },
  { id: 'kegiatan', label: 'Kegiatan' },
  { id: 'lokasi', label: 'Lokasi' },
  { id: 'struktur-kkn', label: 'Struktur KKN' },
];

const LOCAL_RW_LOGO = '/assets/logo-rw014.jpg';

/**
 * Logo resmi RW 014 Taman Flamboyan Indah.
 * Menggunakan aset logo resmi RW 014 (/assets/logo-rw014.jpg) secara default,
 * serta tetap mendukung override URL Google Drive (VITE_RW_LOGO_URL atau
 * field logo_url dari Apps Script) dengan fallback otomatis ke logo lokal.
 */
export function BrandLogo({ logoUrl, variant = 'navbar' }) {
  const [useLocalFallback, setUseLocalFallback] = useState(false);

  useEffect(() => {
    setUseLocalFallback(false);
  }, [logoUrl]);

  const resolvedSrc = !useLocalFallback && logoUrl ? logoUrl : LOCAL_RW_LOGO;

  return (
    <div
      className={`brand-logo ${variant === 'footer' ? 'brand-logo--footer' : ''}`}
      aria-hidden="true"
    >
      <img
        src={resolvedSrc}
        alt="Logo RW 014 Taman Flamboyan Indah"
        loading="eager"
        referrerPolicy="no-referrer"
        onError={() => {
          if (!useLocalFallback && logoUrl) {
            setUseLocalFallback(true);
          }
        }}
      />
    </div>
  );
}

export default function Navbar({ logoUrl }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('beranda');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a
          href="#beranda"
          className="navbar__brand"
          onClick={() => handleNavClick('beranda')}
        >
          <BrandLogo logoUrl={logoUrl} variant="navbar" />
          <div className="navbar__brand-text">
            <span className="navbar__brand-name">Taman Flamboyan Indah</span>
            <span className="navbar__brand-sub">Website Warga RW 014</span>
          </div>
        </a>

        <nav className="navbar__nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__link ${activeId === item.id ? 'navbar__link--active' : ''}`}
              aria-current={activeId === item.id ? 'page' : undefined}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}
        aria-label="Navigasi seluler"
      >
        <ul className="navbar__mobile-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`navbar__mobile-link ${
                  activeId === item.id ? 'navbar__mobile-link--active' : ''
                }`}
                aria-current={activeId === item.id ? 'page' : undefined}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
