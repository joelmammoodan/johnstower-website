export default function Footer({ onNavigate }) {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '3rem 0',
        background: 'var(--bg-primary)',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <div>
            <strong style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-primary)' }}>
              JOHNS TOWER
            </strong>{' '}
            — Pidavoor P.O., Pathanapuram, Kollam, Kerala
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.85rem' }}>
            <span>
              Phone:{' '}
              <a href="tel:+918086137286" style={{ color: 'var(--accent-gold-light)' }}>
                +91 8086137286
              </a>{' '}
              /{' '}
              <a href="tel:+96566260430" style={{ color: 'var(--accent-gold-light)' }}>
                +965 66260430
              </a>
            </span>
            <span>•</span>
            <span>
              Email:{' '}
              <a href="mailto:mj.binoy@gmail.com" style={{ color: 'var(--accent-gold-light)' }}>
                mj.binoy@gmail.com
              </a>
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <button
            onClick={() => onNavigate('home', '#details')}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
          >
            Building
          </button>
          <button
            onClick={() => onNavigate('home', '#clients')}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
          >
            Clients
          </button>
          <button
            onClick={() => onNavigate('home', '#inauguration')}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
          >
            Inauguration
          </button>
        </div>
      </div>
    </footer>
  );
}
