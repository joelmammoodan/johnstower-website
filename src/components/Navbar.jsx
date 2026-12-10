import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ currentPage, onNavigate }) {
  const [visible, setVisible] = useState(currentPage !== 'home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (currentPage !== 'home') {
        setVisible(true);
        return;
      }
      setVisible(window.scrollY > window.innerHeight * 0.35);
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
        zIndex: 50,
        transition: 'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        pointerEvents: visible ? 'auto' : 'none',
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
          height: '72px',
        }}
      >
        <button
          onClick={() => handleNav('home', '#hero')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            background: 'none',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontFamily: 'var(--font-primary)',
            fontWeight: 700,
            fontSize: '1.15rem',
          }}
        >
          <span>JOHNS TOWER</span>
        </button>

        {/* Desktop Nav */}
        <nav
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            fontSize: '0.92rem',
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
          <button
            onClick={() => handleNav('inauguration')}
            className="nav-link"
            style={{
              color: currentPage === 'inauguration' ? 'var(--accent-gold-light)' : undefined,
            }}
          >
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
          <button onClick={() => handleNav('inauguration')} className="nav-link" style={{ textAlign: 'left' }}>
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
