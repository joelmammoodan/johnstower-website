import { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Layers, Car, ShieldCheck } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import ShinyText from './reactbits/ShinyText';
import DriftWall from './reactbits/DriftWall';

const driftImages = [
  './assets/images/hero/johns-tower-hero.webp',
  './assets/images/exterior/building-new.webp',
  './assets/images/interior/interior-1.webp',
  './assets/images/inauguration/lighting-3.webp',
  './assets/images/interior/interior-2.webp',
  './assets/images/inauguration/parade.webp',
  './assets/images/interior/interior-3.webp',
];

export default function HeroScroll() {
  const wrapperRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const current = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      setProgress(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Derived animation values from scroll progress (0 -> 1)
  // Phase 1 fades out smoothly in place by 0.32, leaving a clean gap (0.32 -> 0.48) before Phase 2 appears
  const subOpacity = Math.max(1 - progress * 3.2, 0);
  const titleOpacity = Math.max(1 - progress * 3.2, 0);
  const overlayOpacity = 0.45 + progress * 0.3;
  const revealOpacity = Math.min(Math.max((progress - 0.48) * 3.2, 0), 1);
  const revealTranslateY = (1 - revealOpacity) * 40;

  return (
    <section
      id="hero"
      ref={wrapperRef}
      style={{
        position: 'relative',
        height: '220vh',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* DriftWall Cinematic Background */}
        <DriftWall images={driftImages} opacity={Math.max(0.55 - progress * 0.2, 0.28)} />

        {/* Dynamic Dark Gradient Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(180deg, rgba(15,17,21,${overlayOpacity}) 0%, rgba(15,17,21,${Math.min(
              overlayOpacity + 0.2,
              0.96
            )}) 0%)`,
          }}
        />

        {/* Phase 1: Initial Hero Title (Moves to top-left app bar) */}
        <div
          className="container"
          style={{
            position: 'relative',
            zIndex: 60,
            textAlign: 'center',
            opacity: titleOpacity,
            visibility: titleOpacity <= 0.02 ? 'hidden' : 'visible',
            pointerEvents: titleOpacity < 0.1 ? 'none' : 'auto',
          }}
        >
          <div className="hero-startup">
            <div className="gold-pill" style={{ marginBottom: '1.25rem', opacity: subOpacity }}>
              <MapPin size={14} />
              <span>Pathanapuram, Kollam, Kerala</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.4rem, 6.5vw, 5.2rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                marginBottom: '1.35rem',
                backgroundImage: 'url("./assets/images/hero/johns-tower-hero.webp")',
                backgroundSize: 'cover',
                backgroundPosition: 'center 42%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255, 255, 255, 0.22)',
                filter: 'brightness(0.95) contrast(1.02) drop-shadow(0 10px 28px rgba(0,0,0,0.85))',
                textTransform: 'uppercase',
              }}
            >
              <span style={{ position: 'relative', display: 'inline-block' }}>
                {new Date() <= new Date('2026-12-27T23:59:59') && (
                  <svg
                    viewBox="0 0 24 22"
                    fill="none"
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      width: '1.15em',
                      height: '1.05em',
                      top: '-0.46em',
                      left: '-0.22em',
                      transform: 'rotate(-24deg)',
                      pointerEvents: 'none',
                      zIndex: 3,
                      filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.55))',
                    }}
                  >
                    <path d="M4 15C5 7 12 3 19 6C16 9 16 12 17 15H4Z" fill="#d62828" />
                    <circle cx="20" cy="6" r="2.5" fill="#ffffff" />
                    <rect x="2" y="14" width="16" height="4" rx="2" fill="#ffffff" />
                  </svg>
                )}
                J
              </span>
              ohns Tower
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.05rem, 2vw, 1.35rem)',
                color: 'var(--text-secondary)',
                maxWidth: '640px',
                margin: '0 auto 2.5rem',
                opacity: subOpacity,
              }}
            >
              A landmark commercial destination in the heart of Pathanapuram — designed for{' '}
              <ShinyText text="modern enterprise & retail excellence" />.
            </p>

            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.4rem',
                color: 'var(--accent-gold-light)',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-primary)',
                opacity: subOpacity,
              }}
            >
              <span>Scroll to explore the building</span>
              <ChevronDown size={20} style={{ animation: 'bounce 2s infinite' }} />
            </div>
          </div>
        </div>

        {/* Phase 2: Scroll-Revealed Building Details */}
        <div
          className="container"
          style={{
            position: 'absolute',
            zIndex: 3,
            paddingTop: '5.5rem',
            opacity: revealOpacity,
            visibility: revealOpacity <= 0.02 ? 'hidden' : 'visible',
            transform: `translateY(${revealTranslateY}px)`,
            pointerEvents: revealOpacity < 0.2 ? 'none' : 'auto',
          }}
        >
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <span className="gold-pill" style={{ marginBottom: '1rem' }}>
              Architectural Overview
            </span>
            <h2
              style={{
                fontSize: 'clamp(1.5rem, 3.8vw, 3.2rem)',
                fontWeight: 700,
                marginBottom: '0.75rem',
              }}
            >
              Built for Visibility, Scale &amp; Convenience
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: 'clamp(0.88rem, 1.5vw, 1.05rem)',
                maxWidth: '680px',
                margin: '0 auto clamp(1.25rem, 3vw, 2.5rem)',
              }}
            >
              Strategically positioned on the main commercial corridor of Pathanapuram, Johns Tower
              combines contemporary glass-and-concrete architecture with effortless access for
              customers and businesses across Kollam district.
            </p>

            <div
              className="hero-cards-grid"
              style={{
                display: 'grid',
                gap: 'clamp(0.5rem, 1.5vw, 1.25rem)',
                textAlign: 'left',
              }}
            >
              {[
                { icon: Layers, label: 'Multi-Floor', value: 'Retail & Office Suites' },
                { icon: Car, label: 'Dedicated', value: 'Ample Customer Parking' },
                { icon: ShieldCheck, label: '24/7 Power', value: 'Backup & Security' },
                { icon: MapPin, label: 'Prime Hub', value: 'Pathanapuram Town' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      background: 'rgba(28, 32, 41, 0.78)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(197, 155, 72, 0.28)',
                      borderRadius: '14px',
                      padding: 'clamp(0.75rem, 1.6vw, 1.25rem)',
                    }}
                  >
                    <Icon size={20} color="var(--accent-gold)" style={{ marginBottom: '0.6rem' }} />
                    <div
                      style={{
                        fontFamily: 'var(--font-primary)',
                        fontWeight: 700,
                        fontSize: '1.05rem',
                      }}
                    >
                      {item.label}
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
        @keyframes heroStartup {
          0% {
            opacity: 0;
            transform: translateY(28px) scale(0.96);
            filter: blur(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        .hero-startup {
          animation: heroStartup 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .hero-cards-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        @media (min-width: 768px) {
          .hero-cards-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
}
