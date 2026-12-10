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
          gap: '1rem',
        }}
      >
        <div>
          <strong style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-primary)' }}>
            JOHNS TOWER
          </strong>{' '}
          — Pathanapuram, Kollam, Kerala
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
            onClick={() => onNavigate('inauguration')}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
          >
            Inauguration
          </button>
        </div>
      </div>
    </footer>
  );
}
