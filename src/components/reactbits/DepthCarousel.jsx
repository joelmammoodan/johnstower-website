import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

/**
 * React Bits-style DepthCarousel:
 * 3D perspective carousel with depth scaling, rotation, and smooth transitions.
 */
export default function DepthCarousel({ items = [], onItemClick }) {
  const [active, setActive] = useState(0);

  if (!items.length) return null;

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const next = () => setActive((i) => (i + 1) % items.length);

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > items.length / 2) diff -= items.length;
    if (diff < -items.length / 2) diff += items.length;
    return diff;
  };

  return (
    <div style={{ position: 'relative', width: '100%', padding: '1rem 0 2.5rem' }}>
      <div
        style={{
          position: 'relative',
          height: 'clamp(280px, 46vw, 440px)',
          perspective: '1200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {items.map((item, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const maxVisible = items.length <= 4 ? 1 : 2;
          const isVisible = abs <= maxVisible;
          const isCenter = offset === 0;

          const translateX = offset * 52;
          const translateZ = -abs * 140;
          const rotateY = offset * -14;
          const scale = isCenter ? 1 : Math.max(0.72, 1 - abs * 0.14);
          const opacity = !isVisible ? 0 : isCenter ? 1 : Math.max(0.35, 1 - abs * 0.32);

          return (
            <div
              key={item.id || item.src || idx}
              onClick={() => {
                if (isCenter && onItemClick) {
                  onItemClick(item);
                } else {
                  setActive(idx);
                }
              }}
              style={{
                position: 'absolute',
                width: 'min(72vw, 580px)',
                height: '100%',
                borderRadius: '18px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: isCenter
                  ? '1px solid rgba(197, 155, 72, 0.5)'
                  : '1px solid var(--border-subtle)',
                boxShadow: isCenter
                  ? '0 24px 60px rgba(0, 0, 0, 0.6)'
                  : '0 12px 30px rgba(0, 0, 0, 0.35)',
                transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 10 - abs,
                transition:
                  'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, border-color 0.3s ease',
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
            >
              <img
                src={item.src}
                alt={item.title || 'Johns Tower'}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 50%, rgba(15, 17, 21, 0.9) 100%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  padding: '1.25rem 1.5rem',
                }}
              >
                <div>
                  {item.type && (
                    <span
                      style={{
                        fontSize: '0.72rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--accent-gold-light)',
                        fontFamily: 'var(--font-primary)',
                        fontWeight: 600,
                      }}
                    >
                      {item.type}
                    </span>
                  )}
                  <h3 style={{ fontSize: '1.08rem', marginTop: '0.15rem' }}>{item.title}</h3>
                </div>
                {isCenter && onItemClick && <Maximize2 size={18} color="var(--text-primary)" />}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          marginTop: '1.25rem',
        }}
      >
        <button
          onClick={prev}
          aria-label="Previous photo"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '999px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <ChevronLeft size={18} />
        </button>

        <div style={{ display: 'flex', gap: '0.45rem' }}>
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: idx === active ? '22px' : '8px',
                height: '8px',
                borderRadius: '999px',
                border: 'none',
                background: idx === active ? 'var(--accent-gold)' : 'rgba(255,255,255,0.22)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next photo"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '999px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
