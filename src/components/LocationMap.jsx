import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';

export default function LocationMap({ profile }) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(profile.alamatLengkap);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="lokasi" className="section section--tinted" aria-labelledby="location-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Lokasi &amp; Peta Wilayah</span>
          <h2 id="location-heading" className="section-title">
            Alamat &amp; Peta Lingkungan RW {profile.rw}
          </h2>
          <p className="section-desc">
            Panduan lokasi resmi {profile.namaPerumahan} untuk memudahkan kunjungan warga, tamu,
            maupun koordinasi administrasi lingkungan.
          </p>
        </div>

        <div className="location-grid">
          <div className="location-card">
            <div className="location-card__header">
              <div className="location-card__icon" aria-hidden="true">
                <MapPin size={20} strokeWidth={2} />
              </div>
              <div>
                <h3 className="location-card__title">{profile.namaPerumahan}</h3>
                <p className="location-card__sub">
                  Wilayah Administrasi RW {profile.rw} (RT {profile.rt})
                </p>
              </div>
            </div>

            <address className="location-address">
              <p className="location-address__line">{profile.namaPerumahan}</p>
              <p className="location-address__line">
                RW {profile.rw}, RT {profile.rt}
              </p>
              <p className="location-address__line">
                Desa {profile.desa}, Kecamatan {profile.kecamatan}
              </p>
              <p className="location-address__line">
                Kabupaten {profile.kabupaten}, {profile.provinsi} {profile.kodePos}
              </p>
            </address>

            <div className="location-actions">
              <a
                href={profile.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <Navigation size={16} strokeWidth={2} aria-hidden="true" />
                Buka di Google Maps
                <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn btn--secondary"
                onClick={handleCopyAddress}
              >
                {copied ? (
                  <>
                    <Check size={16} strokeWidth={2} aria-hidden="true" />
                    Alamat Tersalin
                  </>
                ) : (
                  <>
                    <Copy size={16} strokeWidth={2} aria-hidden="true" />
                    Salin Alamat
                  </>
                )}
              </button>
            </div>

            <div className="location-meta">
              <span>Tautan peta resmi:</span>{' '}
              <a
                href={profile.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location-meta__link"
              >
                {profile.mapsUrl}
              </a>
            </div>
          </div>

          <figure className="location-map-frame">
            <div className="location-map-embed">
              <iframe
                title={`Peta lokasi ${profile.namaPerumahan} RW ${profile.rw}`}
                src={profile.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <figcaption className="location-map-caption">
              <span>
                Peta Lokasi · {profile.namaPerumahan}, Desa {profile.desa}
              </span>
              <a
                href={profile.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="location-map-caption__link"
              >
                Petunjuk Arah
                <ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
