import { MapPin, ArrowUpRight, Phone, Mail } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '2rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '20px',
              padding: 'clamp(1rem, 4vw, 2.5rem)',
              alignItems: 'center',
            }}
          >
            <div>
              <span className="gold-pill" style={{ marginBottom: '1rem' }}>
                <MapPin size={14} /> Location &amp; Leasing
              </span>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>
                Visit Johns Tower, Pathanapuram
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Pidavoor P.O., Pathanapuram, Kollam District, Kerala. Reach out to schedule a site
                visit or inquire about available commercial spaces.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <a
                  href="tel:+96594064571"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.35rem',
                    borderRadius: '999px',
                    background: 'var(--accent-gold)',
                    color: '#111',
                    fontFamily: 'var(--font-primary)',
                    fontWeight: 600,
                    fontSize: '0.92rem',
                  }}
                >
                  <Phone size={16} /> +965 94064571
                </a>
                <a
                  href="tel:+918086137286"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.35rem',
                    borderRadius: '999px',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-primary)',
                    fontWeight: 500,
                    fontSize: '0.92rem',
                  }}
                >
                  <Phone size={16} /> +91 8086137286
                </a>
                <a
                  href="mailto:mj.binoy@gmail.com"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.35rem',
                    borderRadius: '999px',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-primary)',
                    fontWeight: 500,
                    fontSize: '0.92rem',
                  }}
                >
                  <Mail size={16} /> mj.binoy@gmail.com
                </a>
              </div>
            </div>

            <div
              style={{
                width: '100%',
                minWidth: 0,
                borderRadius: '14px',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                background: 'rgba(15,17,21,0.6)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '240px' }}>
                <iframe
                  title="Johns Tower — Pidavoor P.O., Pathanapuram"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.864796687314!2d76.8567829!3d9.0760797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06731bbd7e4f69%3A0x3547ab737db700c0!2sJohn%27s%20Tower!5e0!3m2!1sen!2sin!4v1796791380874!5m2!1sen!2sin"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div
                style={{
                  padding: '0.85rem 1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Pidavoor P.O., Pathanapuram
                </span>
                <a
                  href="https://maps.google.com/?q=Pidavoor+P.O.,+Pathanapuram,+Kollam,+Kerala"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    color: 'var(--accent-gold-light)',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                  }}
                >
                  Open in Google Maps <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
}
