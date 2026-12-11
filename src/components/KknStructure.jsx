const KKN_STRUCTURE = {
  ketua: {
    id: 'kkn-ketua',
    jabatan: 'KETUA',
    nama: 'BINTANG',
  },
  wakilKetua: {
    id: 'kkn-wakil-ketua',
    jabatan: 'WAKIL KETUA',
    nama: 'ANNISA DWI',
  },
  inti: [
    {
      id: 'kkn-sekretaris',
      jabatan: 'SEKRETARIS',
      nama: 'PUPUT',
    },
    {
      id: 'kkn-bendahara',
      jabatan: 'BENDAHARA',
      nama: 'RUBEN',
    },
  ],
  seksi: [
    {
      id: 'kkn-dokumentasi-peralatan',
      jabatan: 'SEKSI DOKUMENTASI & PERALATAN',
      nama: 'APTA',
    },
    {
      id: 'kkn-konsumsi',
      jabatan: 'SEKSI KONSUMSI',
      nama: 'ADILLA & RYAN',
    },
    {
      id: 'kkn-humas',
      jabatan: 'SEKSI HUBUNGAN MASYARAKAT (HUMAS)',
      nama: 'ARIEF & RAMADHANI',
    },
  ],
};

function KknNode({ jabatan, nama, variant = 'default', className = '' }) {
  return (
    <div className={`kkn-node kkn-node--${variant} ${className}`.trim()}>
      <span className="kkn-node__role">{jabatan}</span>
      <span className="kkn-node__name">{nama}</span>
    </div>
  );
}

export default function KknStructure({ profile }) {
  return (
    <section
      id="struktur-kkn"
      className="section section--white"
      aria-labelledby="kkn-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">KKN Kelompok 7 · Ubhara Jaya</span>
          <h2 id="kkn-heading" className="section-title">
            Struktur Organisasi KKN
          </h2>
          <p className="section-desc">
            Susunan kepengurusan KKN Kelompok 7 Universitas Bhayangkara Jakarta Raya di
            lingkungan {profile.namaPerumahan} RW {profile.rw}, Desa {profile.desa}.
          </p>
        </div>

        <div className="kkn-chart-card">
          <div className="kkn-chart-scroll">
            <div
              className="kkn-chart-canvas"
              role="group"
              aria-label="Bagan Struktur Organisasi KKN Kelompok 7 Universitas Bhayangkara Jakarta Raya"
            >
              {/* Tingkat 1: Ketua */}
              <div className="kkn-row kkn-row--single">
                <KknNode
                  jabatan={KKN_STRUCTURE.ketua.jabatan}
                  nama={KKN_STRUCTURE.ketua.nama}
                  variant="leader"
                  className="kkn-slot--center"
                />
              </div>

              {/* Garis Penghubung Tingkat 1 -> Tingkat 2 */}
              <svg
                className="kkn-connector kkn-connector--short"
                viewBox="0 0 960 56"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 480 0 V 56" vectorEffect="non-scaling-stroke" />
              </svg>

              {/* Tingkat 2: Wakil Ketua */}
              <div className="kkn-row kkn-row--single">
                <KknNode
                  jabatan={KKN_STRUCTURE.wakilKetua.jabatan}
                  nama={KKN_STRUCTURE.wakilKetua.nama}
                  variant="vice"
                  className="kkn-slot--center"
                />
              </div>

              {/* Garis Penghubung Tingkat 2 -> Tingkat 3 (Sekretaris & Bendahara) */}
              <svg
                className="kkn-connector kkn-connector--branch"
                viewBox="0 0 960 84"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 480 0 V 42" vectorEffect="non-scaling-stroke" />
                <path d="M 305 84 V 42 H 655 V 84" vectorEffect="non-scaling-stroke" />
              </svg>

              {/* Tingkat 3: Sekretaris & Bendahara */}
              <div className="kkn-row kkn-row--two">
                <KknNode
                  jabatan={KKN_STRUCTURE.inti[0].jabatan}
                  nama={KKN_STRUCTURE.inti[0].nama}
                  className="kkn-slot--left-mid"
                />
                <KknNode
                  jabatan={KKN_STRUCTURE.inti[1].jabatan}
                  nama={KKN_STRUCTURE.inti[1].nama}
                  className="kkn-slot--right-mid"
                />
              </div>

              {/* Garis Penghubung Tingkat 3 -> Tingkat 4 (3 Seksi) */}
              <svg
                className="kkn-connector kkn-connector--branch"
                viewBox="0 0 960 84"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 305 0 V 52" vectorEffect="non-scaling-stroke" />
                <path d="M 655 0 V 52" vectorEffect="non-scaling-stroke" />
                <path d="M 130 84 V 52 H 830 V 84" vectorEffect="non-scaling-stroke" />
                <path d="M 480 52 V 84" vectorEffect="non-scaling-stroke" />
              </svg>

              {/* Tingkat 4: Seksi-seksi */}
              <div className="kkn-row kkn-row--three">
                <KknNode
                  jabatan={KKN_STRUCTURE.seksi[0].jabatan}
                  nama={KKN_STRUCTURE.seksi[0].nama}
                  className="kkn-slot--col-1"
                />
                <KknNode
                  jabatan={KKN_STRUCTURE.seksi[1].jabatan}
                  nama={KKN_STRUCTURE.seksi[1].nama}
                  className="kkn-slot--col-2"
                />
                <KknNode
                  jabatan={KKN_STRUCTURE.seksi[2].jabatan}
                  nama={KKN_STRUCTURE.seksi[2].nama}
                  className="kkn-slot--col-3"
                />
              </div>
            </div>
          </div>

          <p className="kkn-chart-hint" aria-hidden="true">
            Geser ke samping untuk melihat seluruh bagan struktur KKN.
          </p>
        </div>
      </div>
    </section>
  );
}
