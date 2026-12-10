import { Building, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';
import FadeInView from './reactbits/FadeInView';

const floors = [
  {
    floor: 'Ground Floor',
    status: 'Occupied',
    name: 'Vanitham Margin Free Market',
    category: 'Retail & Supermarket',
    image: './assets/images/clients/vanitham-ground-floor.webp',
    zoomOut: true,
    url: 'https://vanitham.com',
  },
  {
    floor: '1st Floor',
    status: 'Occupied',
    name: 'ESAF Co-op',
    category: 'Banking & Financial Services',
    image: './assets/images/clients/esaf-coop-1st-floor.webp',
    zoomOut: false,
    url: 'https://esafcooperative.in',
  },
  {
    floor: '2nd Floor',
    status: 'Available for Rent',
    name: 'Commercial / Office Space',
    category: 'Spacious open floor plate ideal for offices, clinics, or showrooms.',
    image: null,
  },
  {
    floor: '3rd Floor',
    status: 'Available for Rent',
    name: 'Commercial / Office Space',
    category: 'Bright, customizable suite with elevator access and full power backup.',
    image: null,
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
            Explore our current tenants on the Ground and 1st Floors, along with prime commercial
            spaces available for rent on the 2nd and 3rd Floors.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {floors.map((item, idx) => (
            <FadeInView key={item.floor} delay={idx * 80}>
              <SpotlightCard style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                {item.image ? (
                  <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', background: '#111', padding: item.zoomOut ? '0.75rem' : 0 }}>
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
                      aspectRatio: '16 / 10',
                      background:
                        'linear-gradient(135deg, rgba(197,155,72,0.12) 0%, rgba(28,32,41,0.9) 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <Building size={32} color="var(--accent-gold)" />
                    <span
                      style={{
                        fontFamily: 'var(--font-primary)',
                        fontSize: '0.82rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-gold-light)',
                        fontWeight: 600,
                      }}
                    >
                      Available for Rent
                    </span>
                  </div>
                )}

                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.floor}
                    </span>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: item.status === 'Occupied' ? '#86efac' : 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontWeight: 500,
                      }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.35rem' }}>{item.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                    {item.category}
                  </p>

                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        marginTop: '1rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                      }}
                    >
                      Visit Website <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      style={{
                        marginTop: '1rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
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
    </section>
  );
}
