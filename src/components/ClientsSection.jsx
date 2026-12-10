import { Building, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import FadeInView from './reactbits/FadeInView';

// Ordered top-to-bottom like a physical building elevation
const floors = [
  {
    level: '03',
    floor: '3rd Floor',
    status: 'Available for Rent',
    name: 'Commercial / Office Space',
    category: '4,200 sq. ft. — Bright, customizable suite with elevator access and full power backup.',
    image: null,
    zoomOut: false,
    url: null,
  },
  {
    level: '02',
    floor: '2nd Floor',
    status: 'Available for Rent',
    name: 'Commercial / Office Space',
    category: '4,200 sq. ft. — Spacious open floor plate ideal for offices, clinics, or showrooms.',
    image: null,
    zoomOut: false,
    url: null,
  },
  {
    level: '01',
    floor: '1st Floor',
    status: 'Occupied',
    name: 'ESAF Co-op',
    category: 'Banking & Financial Services',
    image: './assets/images/clients/esaf-coop-1st-floor.webp',
    zoomOut: false,
    url: 'https://esafcooperative.in',
  },
  {
    level: 'G',
    floor: 'Gnd Floor',
    status: 'Occupied',
    name: 'Vanitham Margin Free Market',
    category: 'Retail & Supermarket',
    image: './assets/images/clients/vanitham-ground-floor.webp',
    zoomOut: true,
    url: 'https://vanitham.com',
  },
];

export default function ClientsSection() {
  return (
    <section id="clients" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="gold-pill">Floor Directory &amp; Clients</span>
          <h2>Building Directory</h2>
          <p>
            A floor-by-floor view of Johns Tower—featuring our anchor tenants on the Ground and
            1st Floors, and 4,200 sq. ft. commercial spaces available for rent on the 2nd and 3rd
            Floors.
          </p>
        </div>

        {/* Architectural Building Stack */}
        <div
          style={{
            maxWidth: '920px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: '16px 16px 6px 6px',
            overflow: 'hidden',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          }}
        >
          {floors.map((item, idx) => (
            <FadeInView key={item.floor} delay={idx * 70}>
              <SpotlightCard
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  alignItems: 'center',
                  gap: '1.5rem',
                  padding: '1.35rem 1.75rem',
                  borderRadius: 0,
                  border: 'none',
                  borderBottom:
                    idx < floors.length - 1
                      ? '2px solid rgba(255, 255, 255, 0.08)'
                      : '4px solid rgba(255, 255, 255, 0.16)',
                }}
                className="floor-row"
              >
                {/* Floor Level Indicator */}
                <div
                  style={{
                    width: '96px',
                    textAlign: 'center',
                    borderRight: '1px solid var(--border-subtle)',
                    paddingRight: '1.25rem',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-primary)',
                      fontSize: '1.55rem',
                      fontWeight: 800,
                      color: item.image ? 'var(--text-primary)' : 'var(--accent-gold-light)',
                      lineHeight: 1,
                    }}
                  >
                    {item.level}
                  </div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--text-secondary)',
                      marginTop: '0.35rem',
                      fontFamily: 'var(--font-primary)',
                    }}
                  >
                    {item.floor}
                  </div>
                </div>

                {/* Tenant / Space Info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', minWidth: 0 }}>
                  {item.image ? (
                    <div
                      style={{
                        width: '110px',
                        height: '68px',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        background: '#111',
                        padding: item.zoomOut ? '0.4rem' : 0,
                        flexShrink: 0,
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={`${item.name} — ${item.floor}`}
                        loading="lazy"
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: item.zoomOut ? 'contain' : 'cover',
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        width: '110px',
                        height: '68px',
                        borderRadius: '10px',
                        background:
                          'linear-gradient(135deg, rgba(197,155,72,0.14) 0%, rgba(28,32,41,0.9) 100%)',
                        border: '1px dashed rgba(197,155,72,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Building size={24} color="var(--accent-gold)" />
                    </div>
                  )}

                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: item.status === 'Occupied' ? '#86efac' : 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.2rem',
                      }}
                    >
                      {item.status}
                    </div>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>{item.name}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      {item.category}
                    </p>
                  </div>
                </div>

                {/* Action Link */}
                <div>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Visit Website <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Enquire for Lease <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </FadeInView>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .floor-row {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .floor-row > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid var(--border-subtle);
            padding-right: 0 !important;
            padding-bottom: 0.75rem;
            text-align: left !important;
            display: flex;
            align-items: baseline;
            gap: 0.75rem;
          }
        }
      `}</style>
    </section>
  );
}
