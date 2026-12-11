import { useState } from 'react';

const UNIT_TABS = [
  { id: 'semua', label: 'Semua' },
  { id: 'rw014', label: 'RW 014' },
  { id: 'rt025', label: 'RT 025' },
  { id: 'rt026', label: 'RT 026' },
];

const RW_014_DATA = {
  title: 'Struktur Kepengurusan RW 014',
  subtitle: 'Perumahan Taman Flamboyan Indah',
  ketua: { role: 'Ketua RW 014', name: 'Novi Oktavianus Lado' },
  wakil: { role: 'Wakil Ketua RW', name: 'Ibrahim' },
  harian: [
    { role: 'Sekretaris RW', name: 'Akhlik' },
    { role: 'Bendahara RW', name: 'Wakiman' },
  ],
};

const RT_025_DATA = {
  title: 'Struktur Kepengurusan RT 025',
  subtitle: 'Wilayah RT 025 / RW 014 · Perumahan Taman Flamboyan Indah',
  penasehat: { role: 'Penasehat', name: 'Lilik S.' },
  ketua: { role: 'Ketua RT 025', name: 'Ahmad Muhsaid' },
  wakil: { role: 'Wakil Ketua RT', name: 'Wahyu' },
  harian: [
    { role: 'Sekretaris', name: 'Astomo' },
    { role: 'Bendahara 1', name: 'Hery' },
    { role: 'Bendahara 2', name: 'Dian Putri' },
  ],
  seksi: [
    {
      role: 'Humas',
      members: ['Riyanto'],
    },
    {
      role: 'Keamanan',
      members: ['Solihin', 'Muslim', 'Rohim'],
      numbered: true,
    },
    {
      role: 'Pengelolaan Sampah',
      members: ['Ucok CS'],
    },
  ],
};

const RT_026_DATA = {
  title: 'Struktur Kepengurusan RT 026',
  subtitle: 'Masa Bakti Tahun 2026 – 2029 · Perumahan Taman Flamboyan Indah',
  atas: [
    { role: 'Pelindung', name: 'Kepala Desa Buni Bakti' },
    { role: 'Penasehat', name: 'Ketua RW 014' },
  ],
  ketua: { role: 'Ketua RT 026', name: 'Ngatini' },
  wakil: { role: 'Wakil Ketua RT', name: 'Sudianto' },
  harian: [
    {
      role: 'Sekretaris',
      members: ['Desy Linawati', 'Yulius Rahman'],
      numbered: true,
    },
    {
      role: 'Bendahara',
      members: ['Rusdiyanto'],
    },
  ],
  seksi: [
    {
      role: 'Koordinator Lingkungan & Keamanan',
      name: 'Dodo Rosada',
    },
    {
      role: 'Seksi Sarana & Prasarana',
      name: 'Ferinaldi',
    },
  ],
  humasBlok: [
    { blok: 'Blok C5', name: 'Paryanti' },
    { blok: 'Blok C6', name: 'Anita Tri Purnamasari' },
    { blok: 'Blok K1', name: 'Khoirudin' },
    { blok: 'Blok K2', name: 'Lian Aprilianti' },
    { blok: 'Blok K3', name: 'Nanang Romdani' },
    { blok: 'Blok K4', name: 'Syamsul M. Khoirul Affandi' },
    { blok: 'Blok L', name: 'Wika Kesumawati' },
    { blok: 'Blok M', name: 'Adam Aulia' },
    { blok: 'Blok N', name: 'Muslim Ashari' },
  ],
};

export default function Organization({ profile }) {
  const [activeTab, setActiveTab] = useState('semua');

  const showRw = activeTab === 'semua' || activeTab === 'rw014';
  const showRt25 = activeTab === 'semua' || activeTab === 'rt025';
  const showRt26 = activeTab === 'semua' || activeTab === 'rt026';

  return (
    <section
      id="struktur-organisasi"
      className="section section--tinted"
      aria-labelledby="org-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-eyebrow">Kepengurusan Wilayah</span>
            <h2 id="org-heading" className="section-title">
              Struktur Organisasi RW {profile.rw} &amp; RT {profile.rt}
            </h2>
            <p className="section-desc">
              Susunan resmi pengurus lingkungan {profile.namaPerumahan} tingkat RW {profile.rw},
              RT 025, dan RT 026.
            </p>
          </div>

          <div className="filter-group" role="tablist" aria-label="Pilih wilayah kepengurusan">
            {UNIT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`filter-btn ${activeTab === tab.id ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="org-stack">
          {/* 1. STRUKTUR KEPENGURUSAN RW 014 */}
          {showRw && (
            <article className="org-panel" aria-labelledby="org-rw014-title">
              <div className="org-panel__head">
                <div>
                  <span className="org-panel__tag">Tingkat RW</span>
                  <h3 id="org-rw014-title" className="org-panel__title">
                    {RW_014_DATA.title}
                  </h3>
                  <p className="org-panel__sub">{RW_014_DATA.subtitle}</p>
                </div>
              </div>

              <div className="org-chart">
                <div className="org-tier org-tier--single">
                  <div className="org-box org-box--lead">
                    <span className="org-box__role">{RW_014_DATA.ketua.role}</span>
                    <span className="org-box__name">{RW_014_DATA.ketua.name}</span>
                  </div>
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--single">
                  <div className="org-box">
                    <span className="org-box__role">{RW_014_DATA.wakil.role}</span>
                    <span className="org-box__name">{RW_014_DATA.wakil.name}</span>
                  </div>
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--two">
                  {RW_014_DATA.harian.map((item) => (
                    <div key={item.role} className="org-box">
                      <span className="org-box__role">{item.role}</span>
                      <span className="org-box__name">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* 2. STRUKTUR KEPENGURUSAN RT 025 */}
          {showRt25 && (
            <article className="org-panel" aria-labelledby="org-rt025-title">
              <div className="org-panel__head">
                <div>
                  <span className="org-panel__tag">Tingkat RT</span>
                  <h3 id="org-rt025-title" className="org-panel__title">
                    {RT_025_DATA.title}
                  </h3>
                  <p className="org-panel__sub">{RT_025_DATA.subtitle}</p>
                </div>
              </div>

              <div className="org-chart">
                <div className="org-tier org-tier--single">
                  <div className="org-box org-box--advisory">
                    <span className="org-box__role">{RT_025_DATA.penasehat.role}</span>
                    <span className="org-box__name">{RT_025_DATA.penasehat.name}</span>
                  </div>
                </div>

                <div className="org-connector-v org-connector-v--dashed" aria-hidden="true" />

                <div className="org-tier org-tier--single">
                  <div className="org-box org-box--lead">
                    <span className="org-box__role">{RT_025_DATA.ketua.role}</span>
                    <span className="org-box__name">{RT_025_DATA.ketua.name}</span>
                  </div>
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--single">
                  <div className="org-box">
                    <span className="org-box__role">{RT_025_DATA.wakil.role}</span>
                    <span className="org-box__name">{RT_025_DATA.wakil.name}</span>
                  </div>
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--three">
                  {RT_025_DATA.harian.map((item) => (
                    <div key={item.role} className="org-box">
                      <span className="org-box__role">{item.role}</span>
                      <span className="org-box__name">{item.name}</span>
                    </div>
                  ))}
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--three">
                  {RT_025_DATA.seksi.map((item) => (
                    <div key={item.role} className="org-box org-box--section">
                      <span className="org-box__role">{item.role}</span>
                      {item.numbered ? (
                        <ol className="org-box__list">
                          {item.members.map((member) => (
                            <li key={member}>{member}</li>
                          ))}
                        </ol>
                      ) : (
                        <span className="org-box__name">{item.members[0]}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* 3. STRUKTUR KEPENGURUSAN RT 026 */}
          {showRt26 && (
            <article className="org-panel" aria-labelledby="org-rt026-title">
              <div className="org-panel__head">
                <div>
                  <span className="org-panel__tag">Tingkat RT · Masa Bakti 2026 – 2029</span>
                  <h3 id="org-rt026-title" className="org-panel__title">
                    {RT_026_DATA.title}
                  </h3>
                  <p className="org-panel__sub">{RT_026_DATA.subtitle}</p>
                </div>
              </div>

              <div className="org-chart">
                <div className="org-tier org-tier--two">
                  {RT_026_DATA.atas.map((item) => (
                    <div key={item.role} className="org-box org-box--advisory">
                      <span className="org-box__role">{item.role}</span>
                      <span className="org-box__name">{item.name}</span>
                    </div>
                  ))}
                </div>

                <div className="org-connector-v org-connector-v--dashed" aria-hidden="true" />

                <div className="org-tier org-tier--single">
                  <div className="org-box org-box--lead">
                    <span className="org-box__role">{RT_026_DATA.ketua.role}</span>
                    <span className="org-box__name">{RT_026_DATA.ketua.name}</span>
                  </div>
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--single">
                  <div className="org-box">
                    <span className="org-box__role">{RT_026_DATA.wakil.role}</span>
                    <span className="org-box__name">{RT_026_DATA.wakil.name}</span>
                  </div>
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--two">
                  {RT_026_DATA.harian.map((item) => (
                    <div key={item.role} className="org-box">
                      <span className="org-box__role">{item.role}</span>
                      {item.numbered ? (
                        <ol className="org-box__list">
                          {item.members.map((member) => (
                            <li key={member}>{member}</li>
                          ))}
                        </ol>
                      ) : (
                        <span className="org-box__name">{item.members[0]}</span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="org-connector-v" aria-hidden="true" />

                <div className="org-tier org-tier--rt26-bottom">
                  {RT_026_DATA.seksi.map((item) => (
                    <div key={item.role} className="org-box org-box--section">
                      <span className="org-box__role">{item.role}</span>
                      <span className="org-box__name">{item.name}</span>
                    </div>
                  ))}

                  <div className="org-box org-box--section org-box--blocks">
                    <span className="org-box__role">Seksi Humas (Koordinator Per Blok)</span>
                    <dl className="org-blocks-list">
                      {RT_026_DATA.humasBlok.map((entry) => (
                        <div key={entry.blok} className="org-blocks-list__row">
                          <dt>{entry.blok}</dt>
                          <dd>{entry.name}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
