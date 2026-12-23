import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ currentPage, onNavigate }) {
  const [navOpacity, setNavOpacity] = useState(currentPage !== 'home' ? 1 : 0);
  const [showLogo, setShowLogo] = useState(currentPage !== 'home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (currentPage !== 'home') {
        setNavOpacity(1);
        setShowLogo(true);
        return;
      }
      const start = window.innerHeight * 0.12;
      const range = window.innerHeight * 0.22;
      const next = Math.min(Math.max((window.scrollY - start) / range, 0), 1);
      setNavOpacity(next);
      setShowLogo(window.scrollY >= window.innerHeight * 0.34);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const handleNav = (page, hash) => {
    setMenuOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        opacity: navOpacity,
        pointerEvents: navOpacity > 0.1 ? 'auto' : 'none',
        backgroundColor: 'rgba(10, 12, 16, 0.94)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 'clamp(56px, 8vw, 72px)',
        }}
      >
        <button
          onClick={() => handleNav('home', '#hero')}
          style={{
            position: 'relative',
            background: 'none',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontFamily: 'var(--font-primary)',
            fontWeight: 700,
            fontSize: 'clamp(0.95rem, 2.2vw, 1.15rem)',
            letterSpacing: '-0.02em',
            opacity: navOpacity,
            transition: 'opacity 0.2s ease',
          }}
        >
          {new Date() <= new Date('2026-12-27T23:59:59') && (
            <svg
              width="22"
              height="20"
              viewBox="0 0 24 22"
              fill="none"
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-10px',
                left: '-7px',
                transform: 'rotate(-24deg)',
                pointerEvents: 'none',
              }}
            >
              <path d="M4 15C5 7 12 3 19 6C16 9 16 12 17 15H4Z" fill="#d62828" />
              <circle cx="20" cy="6" r="2.5" fill="#ffffff" />
              <rect x="2" y="14" width="16" height="4" rx="2" fill="#ffffff" />
            </svg>
          )}
          JOHNS TOWER
        </button>

        {/* Desktop Nav */}
        <nav
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(1rem, 2.5vw, 2rem)',
            fontSize: 'clamp(0.82rem, 1.2vw, 0.92rem)',
            fontWeight: 500,
          }}
        >
          <button onClick={() => handleNav('home', '#details')} className="nav-link">
            Building
          </button>
          <button onClick={() => handleNav('home', '#clients')} className="nav-link">
            Clients
          </button>
          <button onClick={() => handleNav('home', '#gallery')} className="nav-link">
            Exterior & Interior
          </button>
          <button onClick={() => handleNav('home', '#inauguration')} className="nav-link">
            Inauguration
          </button>
          <button
            onClick={() => handleNav('home', '#contact')}
            style={{
              padding: '0.5rem 1.15rem',
              borderRadius: '999px',
              background: 'var(--accent-gold)',
              color: '#111',
              border: 'none',
              fontFamily: 'var(--font-primary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            Enquire Now
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: 'rgba(15, 17, 21, 0.98)',
            borderBottom: '1px solid var(--border-subtle)',
            padding: '1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          <button onClick={() => handleNav('home', '#details')} className="nav-link" style={{ textAlign: 'left' }}>
            Building Details
          </button>
          <button onClick={() => handleNav('home', '#clients')} className="nav-link" style={{ textAlign: 'left' }}>
            Our Clients
          </button>
          <button onClick={() => handleNav('home', '#gallery')} className="nav-link" style={{ textAlign: 'left' }}>
            Exterior & Interior
          </button>
          <button onClick={() => handleNav('home', '#inauguration')} className="nav-link" style={{ textAlign: 'left' }}>
            Inauguration
          </button>
          <button onClick={() => handleNav('home', '#contact')} className="nav-link" style={{ textAlign: 'left', color: 'var(--accent-gold)' }}>
            Enquire Now
          </button>
        </div>
      )}

      <style>{`
        .nav-link {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          font-family: var(--font-secondary);
          font-size: 0.92rem;
          transition: color 0.2s ease;
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}
