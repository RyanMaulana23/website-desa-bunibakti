import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, MapPin, Maximize2, Users, X } from 'lucide-react';

const FEATURED_VIDEO = {
  src: '/assets/kegiatan/kerja-bakti-gotong-royong.mp4',
  category: 'Video Dokumentasi',
  title: 'Gotong Royong Pembersihan Saluran Air & Bahu Jalan',
  description:
    'Cuplikan kegiatan kerja bakti warga RW 014 membersihkan saluran air di sekitar jembatan lingkungan serta membabat semak liar di sepanjang bahu jalan demi menjaga kebersihan dan kelancaran drainase.',
};

const GALLERY_ITEMS = [
  {
    id: 'kerja-bakti-lapangan',
    src: '/assets/kegiatan/kerja-bakti-lapangan.jpg',
    orientation: 'landscape',
    category: 'Kerja Bakti',
    title: 'Penataan & Pembersihan Area Terbuka',
    description:
      'Warga dan pengurus RW 014 bersiap melaksanakan kerja bakti pembersihan serta perapihan area terbuka di lingkungan perumahan.',
    focalPoint: 'center 32%',
  },
  {
    id: 'musyawarah-warga',
    src: '/assets/kegiatan/musyawarah-warga.jpg',
    orientation: 'landscape',
    category: 'Koordinasi Warga',
    title: 'Musyawarah & Koordinasi Kegiatan Lingkungan',
    description:
      'Pertemuan warga dan pengurus untuk menyusun rencana kerja bakti serta menjaga kekompakan antarwarga RW 014.',
    focalPoint: 'center 35%',
  },
  {
    id: 'kerja-bakti-lahan',
    src: '/assets/kegiatan/kerja-bakti-lahan.jpg',
    orientation: 'portrait',
    category: 'Kerja Bakti',
    title: 'Pembersihan Semak & Perapihan Lahan',
    description:
      'Gotong royong warga membabat semak belukar dan merapikan tanaman liar agar lingkungan tetap bersih, rapi, dan sehat.',
    focalPoint: 'center 46%',
  },
  {
    id: 'kerja-bakti-saluran',
    src: '/assets/kegiatan/kerja-bakti-saluran.jpg',
    orientation: 'portrait',
    category: 'Kerja Bakti',
    title: 'Pembersihan Saluran Air & Sekitar Pemukiman',
    description:
      'Pembersihan saluran air dan dedaunan di sekitar rumah warga guna memperlancar aliran drainase dan mencegah genangan.',
    focalPoint: 'center 38%',
  },
  {
    id: 'kerja-bakti-bersama-1',
    src: '/assets/kegiatan/kerja-bakti-bersama-1.jpg',
    orientation: 'portrait',
    category: 'Gotong Royong',
    title: 'Kebersamaan Pengurus & Warga Saat Kerja Bakti',
    description:
      'Dokumentasi kebersamaan pengurus dan warga RW 014 Desa Buni Bakti di sela kegiatan kerja bakti lingkungan.',
    focalPoint: 'center 48%',
  },
  {
    id: 'kerja-bakti-bersama-2',
    src: '/assets/kegiatan/kerja-bakti-bersama-2.jpg',
    orientation: 'portrait',
    category: 'Gotong Royong',
    title: 'Gotong Royong Pembersihan Jalan Lingkungan',
    description:
      'Partisipasi aktif warga bersama pengurus membersihkan bahu jalan dan area sekitar pemukiman RW 014.',
    focalPoint: 'center 50%',
  },
];

export default function Activities({ profile }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const activePhoto = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  const openPhoto = (id) => {
    const idx = GALLERY_ITEMS.findIndex((item) => item.id === id);
    if (idx !== -1) setActiveIndex(idx);
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length));
  };

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section
      id="kegiatan"
      className="section section--white"
      aria-labelledby="activities-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Dokumentasi Lingkungan</span>
          <h2 id="activities-heading" className="section-title">
            Kegiatan Kerja Bakti &amp; Gotong Royong Warga
          </h2>
          <p className="section-desc">
            Dokumentasi kebersamaan warga {profile.namaPerumahan} RW {profile.rw} dalam
            menjaga kebersihan, kelancaran saluran air, dan kenyamanan lingkungan bersama.
          </p>
        </div>

        {/* Video Dokumentasi Portrait (9:16) */}
        <article className="activity-video-feature" aria-labelledby="activity-video-title">
          <div className="activity-video-feature__media">
            <video
              className="activity-video-feature__player"
              src={FEATURED_VIDEO.src}
              autoPlay
              loop
              muted
              controls
              playsInline
              preload="auto"
              aria-label={FEATURED_VIDEO.title}
            >
              Browser Anda tidak mendukung pemutaran video HTML5.
            </video>
          </div>

          <div className="activity-video-feature__body">
            <span className="activity-video-feature__eyebrow">
              <Film size={14} strokeWidth={2} aria-hidden="true" />
              {FEATURED_VIDEO.category}
            </span>
            <h3 id="activity-video-title" className="activity-video-feature__title">
              {FEATURED_VIDEO.title}
            </h3>
            <p className="activity-video-feature__desc">{FEATURED_VIDEO.description}</p>

            <ul className="activity-video-feature__meta">
              <li>
                <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                <span>
                  {profile.namaPerumahan}, RW {profile.rw} (RT {profile.rt})
                </span>
              </li>
              <li>
                <Users size={15} strokeWidth={2} aria-hidden="true" />
                <span>Partisipasi pengurus &amp; warga lingkungan setempat</span>
              </li>
            </ul>
          </div>
        </article>

        {/* Grid 2x2 Seimbang: Baris 1 (Landscape 16:10) & Baris 2 (Portrait Lebar 4:3) */}
        <div className="activities-grid">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`activity-card activity-card--${item.orientation}`}
            >
              <button
                type="button"
                className="activity-card__media-btn"
                onClick={() => openPhoto(item.id)}
                aria-label={`Perbesar foto: ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  style={{ objectPosition: item.focalPoint }}
                />
                <span className="activity-card__zoom" aria-hidden="true">
                  <Maximize2 size={14} strokeWidth={2} />
                </span>
              </button>
              <figcaption className="activity-card__caption">
                <span className="activity-card__cat">{item.category}</span>
                <h3 className="activity-card__title">{item.title}</h3>
                <p className="activity-card__desc">{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Pratinjau Foto Penuh */}
      {activePhoto && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            <div className="lightbox-head">
              <div>
                <span className="badge badge--category">{activePhoto.category}</span>
                <h3 id="lightbox-title" className="lightbox-title">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Tutup pratinjau foto"
                onClick={() => setActiveIndex(null)}
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            <div className="lightbox-stage">
              <img src={activePhoto.src} alt={activePhoto.title} />
            </div>

            <div className="lightbox-foot">
              <p className="lightbox-desc">{activePhoto.description}</p>
              <div className="lightbox-nav">
                <span className="lightbox-counter tabular-nums">
                  {activeIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  className="btn btn--subtle"
                  aria-label="Foto sebelumnya"
                  onClick={showPrev}
                >
                  <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  className="btn btn--subtle"
                  aria-label="Foto berikutnya"
                  onClick={showNext}
                >
                  Berikutnya
                  <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
