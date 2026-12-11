import { useState } from 'react';
import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { API_CONFIG } from '../services/api';

const FALLBACK_HERO_ASSET = '/assets/hero-lingkungan.svg';

export default function Hero({ profile }) {
  const configuredHeroUrl = API_CONFIG.heroImageUrl;
  const [useFallback, setUseFallback] = useState(!configuredHeroUrl);

  const imageSrc = useFallback ? FALLBACK_HERO_ASSET : configuredHeroUrl;

  return (
    <section id="beranda" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div>
          <div className="hero__kicker">
            <span>Portal Informasi Warga RW {profile.rw}</span>
          </div>

          <h1 id="hero-heading" className="hero__title">
            Selamat Datang di Lingkungan RW {profile.rw}
          </h1>

          <p className="hero__subtitle">
            Portal informasi resmi {profile.namaPerumahan}. Menghubungkan warga dengan
            informasi lingkungan, kegiatan masyarakat, transparansi keuangan, dan layanan
            administrasi dalam satu platform.
          </p>

          <div className="hero__actions">
            <a href="#informasi" className="btn btn--primary">
              Jelajahi Informasi
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </a>
            <a href="#profil" className="btn btn--secondary">
              Tentang Lingkungan
            </a>
          </div>

          <div className="hero__meta-strip">
            <span className="hero__meta-item">
              <MapPin size={15} strokeWidth={2} aria-hidden="true" />
              Desa {profile.desa}, Kec. {profile.kecamatan}, Kab. {profile.kabupaten}
            </span>
            <span className="hero__meta-item">
              <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
              Mencakup RT {profile.rt}
            </span>
          </div>
        </div>

        <figure className="hero__figure">
          <div className="hero__image-wrap">
            <img
              src={imageSrc}
              alt={`Lingkungan ${profile.namaPerumahan} RW ${profile.rw}`}
              className="hero__image"
              referrerPolicy="no-referrer"
              onError={() => {
                if (!useFallback) setUseFallback(true);
              }}
            />
          </div>
          <figcaption className="hero__caption">
            <span className="hero__caption-title">{profile.namaPerumahan}</span>
            <span className="hero__caption-loc">
              RW {profile.rw} · RT {profile.rt}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
