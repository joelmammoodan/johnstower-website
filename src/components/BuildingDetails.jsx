import SpotlightCard from './reactbits/SpotlightCard';

const specs = [
  {
    title: 'Prime Commercial Frontage',
    desc: 'High-visibility facade along Pathanapuram’s main thoroughfare, ideal for showrooms, banks, clinics, and corporate offices.',
  },
  {
    title: 'Flexible Floor Plates',
    desc: 'Spacious, column-optimized commercial units adaptable for retail outlets, supermarkets, or multi-cabin office suites.',
  },
  {
    title: 'Modern Utilities & Lift Access',
    desc: 'High-speed elevator access, 24/7 generator backup, CCTV surveillance, and dedicated visitor parking.',
  },
];

export default function BuildingDetails() {
  return (
    <section id="details" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="gold-pill">The Building</span>
          <h2>Engineered for Modern Commerce</h2>
          <p>
            Every detail of Johns Tower is crafted to elevate your brand presence in Pathanapuram,
            Kollam.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {specs.map((spec) => (
            <SpotlightCard key={spec.title} style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--accent-gold-light)' }}>
                {spec.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>{spec.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
