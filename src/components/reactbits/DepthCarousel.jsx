import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function DepthCarousel({
  items = [],
  depth = 220,
  spread = 90,
  tilt = 22,
  tiltDirection = 'right',
  perspective = 1400,
  visibleCards = 4,
  falloff = 0.2,
  blur = 6,
  autoplay = false,
  loop = true,
  cardWidth = 300,
  cardHeight = 380,
  radius = 18,
  tint = '#05060a',
  duration = 700,
  autoplayDelay = 3200,
  showControls = true,
  showIndicators = true,
  onItemClick,
}) {
  const [active, setActive] = useState(0);
  const dragStartX = useRef(null);
  const didDrag = useRef(false);

  useEffect(() => {
    if (!autoplay || items.length <= 1) return;
    const timer = setInterval(() => {
      setActive((i) => (loop ? (i + 1) % items.length : Math.min(i + 1, items.length - 1)));
    }, autoplayDelay);
    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, items.length, loop]);

  if (!items.length) return null;

  const prev = () =>
    setActive((i) => (loop ? (i - 1 + items.length) % items.length : Math.max(i - 1, 0)));
  const next = () =>
    setActive((i) => (loop ? (i + 1) % items.length : Math.min(i + 1, items.length - 1)));

  const getOffset = (idx) => {
    let diff = idx - active;
    if (loop) {
      if (diff > items.length / 2) diff -= items.length;
      if (diff < -items.length / 2) diff += items.length;
    }
    return diff;
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
    didDrag.current = false;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 35) {
      didDrag.current = true;
      if (diff < 0) next();
      else prev();
    }
  };

  const tiltSign = tiltDirection === 'left' ? 1 : -1;
  const maxSide = Math.min(visibleCards, Math.floor((items.length - 1) / 2) || 1);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', userSelect: 'none' }}>
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{
          position: 'relative',
          width: '100%',
          height: `${cardHeight + 40}px`,
          perspective: `${perspective}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          cursor: 'grab',
          touchAction: 'pan-y',
        }}
      >
        {items.map((item, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const isVisible = abs <= maxSide;
          const isCenter = offset === 0;

          const translateX = offset * spread;
          const translateZ = -abs * depth;
          const rotateY = offset * tilt * tiltSign;
          const scale = Math.max(0.55, 1 - abs * falloff);
          const opacity = !isVisible ? 0 : isCenter ? 1 : Math.max(0.25, 1 - abs * falloff * 1.4);
          const cardBlur = isCenter ? 0 : Math.min(blur, abs * (blur * 0.5));
          const imgSrc = item.image || item.src;
          const imgAlt = item.alt || item.title || 'Johns Tower';

          return (
            <div
              key={imgSrc + idx}
              onClick={() => {
                if (didDrag.current) return;
                if (isCenter && onItemClick) {
                  onItemClick(item);
                } else {
                  setActive(idx);
                }
              }}
              style={{
                position: 'absolute',
                width: `${cardWidth}px`,
                maxWidth: '78vw',
                height: `${cardHeight}px`,
                borderRadius: `${radius}px`,
                overflow: 'hidden',
                cursor: 'pointer',
                backgroundColor: tint,
                border: isCenter
                  ? '1px solid rgba(197, 155, 72, 0.55)'
                  : '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: isCenter
                  ? '0 24px 60px rgba(0, 0, 0, 0.65)'
                  : '0 12px 30px rgba(0, 0, 0, 0.4)',
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                filter: cardBlur > 0 ? `blur(${cardBlur}px)` : 'none',
                zIndex: 20 - abs,
                transition: `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${duration}ms ease, filter ${duration}ms ease`,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
            >
              <img
                src={imgSrc}
                alt={imgAlt}
                loading="lazy"
                draggable={false}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', pointerEvents: 'none' }}
              />
            </div>
          );
        })}
      </div>

      {(showControls || showIndicators) && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.85rem',
            marginTop: '0.75rem',
          }}
        >
          {showControls && (
            <button
              onClick={prev}
              aria-label="Previous photo"
              style={{
                width: '36px',
                height: '36px',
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
              <ChevronLeft size={17} />
            </button>
          )}

          {showIndicators && (
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {items.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActive(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  style={{
                    width: idx === active ? '20px' : '7px',
                    height: '7px',
                    borderRadius: '999px',
                    border: 'none',
                    background: idx === active ? 'var(--accent-gold)' : 'rgba(255,255,255,0.22)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>
          )}

          {showControls && (
            <button
              onClick={next}
              aria-label="Next photo"
              style={{
                width: '36px',
                height: '36px',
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
              <ChevronRight size={17} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
