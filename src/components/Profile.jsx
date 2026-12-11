export default function Profile({ profile }) {
  const territoryFields = [
    { label: 'Nama Perumahan', value: profile.namaPerumahan },
    { label: 'RW', value: profile.rw },
    { label: 'RT', value: profile.rt },
    { label: 'Desa', value: profile.desa },
    { label: 'Kecamatan', value: profile.kecamatan },
    { label: 'Kabupaten', value: profile.kabupaten },
    { label: 'Provinsi', value: profile.provinsi },
  ];

  return (
    <section id="profil" className="section section--white" aria-labelledby="profile-heading">
      <div className="container profile-grid">
        <div>
          <span className="section-eyebrow">Profil Lingkungan</span>
          <h2 id="profile-heading" className="section-title">
            Mengenal Lingkungan Kami
          </h2>

          <p className="profile-narrative__lead">{profile.deskripsi}</p>

          <p className="profile-narrative__body">
            Portal resmi ini dihadirkan sebagai pusat informasi terbuka bagi seluruh warga agar
            informasi wilayah, susunan kepengurusan, serta laporan kas lingkungan dapat diakses
            secara mudah, jelas, dan dapat dipertanggungjawabkan.
          </p>

          <div className="profile-coverage">
            <h3 className="profile-coverage__title">Cakupan Administrasi Wilayah</h3>
            <p className="profile-coverage__text">
              Seluruh informasi pada halaman ini berlaku bagi warga {profile.namaPerumahan} di
              bawah naungan Pengurus RW {profile.rw} (RT {profile.rt}), Desa {profile.desa},
              Kecamatan {profile.kecamatan}.
            </p>
          </div>
        </div>

        <div className="profile-table-wrap" aria-label="Informasi administratif wilayah">
          <dl className="profile-dl">
            {territoryFields.map((field) => (
              <div key={field.label} className="profile-dl__row">
                <dt className="profile-dl__term">{field.label}</dt>
                <dd className="profile-dl__value">{field.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
