export default function Statistics({ statistics, profile }) {
  const items = [
    {
      value: statistics.jumlahRw,
      label: 'RW',
      detail: `Rukun Warga ${profile.rw} Desa ${profile.desa}`,
    },
    {
      value: statistics.jumlahRt,
      label: 'RT',
      detail: `Mencakup wilayah RT ${profile.rt}`,
    },
    {
      value: statistics.jumlahWilayahPerumahan,
      label: 'Wilayah Perumahan',
      detail: profile.namaPerumahan,
    },
  ];

  return (
    <section className="stats-band" aria-label="Statistik wilayah lingkungan">
      <div className="container">
        <div className="stats-grid">
          {items.map((item) => (
            <div key={item.label} className="stat-cell">
              <div className="stat-cell__value tabular-nums">{item.value}</div>
              <div className="stat-cell__label">{item.label}</div>
              <div className="stat-cell__detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
