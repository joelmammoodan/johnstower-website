import { Quote } from 'lucide-react';
import FadeInView from './reactbits/FadeInView';
import BlurText from './reactbits/BlurText';

export default function OwnerSection() {
  return (
    <section
      id="owner"
      className="section-padding"
      style={{
        background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
          }}
        >
          {/* Portrait */}
          <FadeInView>
            <div
              style={{
                position: 'relative',
                maxWidth: '420px',
                margin: '0 auto',
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid rgba(197, 155, 72, 0.28)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
              }}
            >
              <img
                src="./assets/images/owner/owner.webp"
                alt="Founder & Owner of Johns Tower"
                loading="lazy"
                style={{
                  width: '100%',
                  aspectRatio: '3 / 4',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 60%, rgba(15, 17, 21, 0.85) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </FadeInView>

          {/* Vision & Quote */}
          <FadeInView delay={150}>
            <span className="gold-pill" style={{ marginBottom: '1rem' }}>
              The Visionary
            </span>
            <h2
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                marginBottom: '1.5rem',
              }}
            >
              <BlurText text="A Dream Built in Honor of my Father" />
            </h2>

            <blockquote
              style={{
                position: 'relative',
                paddingLeft: '1.5rem',
                borderLeft: '2px solid var(--accent-gold)',
                marginBottom: '1.75rem',
              }}
            >
              <Quote
                size={28}
                color="var(--accent-gold)"
                style={{ opacity: 0.45, marginBottom: '0.5rem' }}
              />
              <p
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
                  lineHeight: 1.55,
                  color: 'var(--text-primary)',
                  fontWeight: 500,
                }}
              >
                “Naming this tower after my father is my way of keeping his values of integrity and
                service alive. It was always my dream to build something lasting for Pathanapuram—a
                landmark that brings modern commerce, opportunity, and pride to the very place we
                call home.”
              </p>
            </blockquote>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '1.25rem' }}>
              Envisioned as more than just a commercial complex, Johns Tower reflects a lifelong
              commitment to developing Pathanapuram’s local economy—creating a space where
              businesses thrive and the community grows together.
            </p>

            <div
              style={{
                fontFamily: 'var(--font-primary)',
                fontWeight: 600,
                color: 'var(--accent-gold-light)',
                fontSize: '0.95rem',
                letterSpacing: '0.02em',
              }}
            >
              Founder &amp; Managing Director — Johns Tower
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
