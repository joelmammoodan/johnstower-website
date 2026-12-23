import { useState } from 'react';
import { X } from 'lucide-react';
import DepthCarousel from './reactbits/DepthCarousel';
import FadeInView from './reactbits/FadeInView';

const exteriorItems = [
  { image: './assets/images/exterior/building-new.webp', alt: 'Johns Tower — Main Elevation' },
  { image: './assets/images/exterior/tower-front-1.webp', alt: 'Front View I' },
  { image: './assets/images/exterior/tower-front-2.webp', alt: 'Front View II' },
  { image: './assets/images/exterior/tower-long-1.webp', alt: 'Long View I' },
  { image: './assets/images/exterior/tower-long-2.webp', alt: 'Long View II' },
  { image: './assets/images/exterior/tower-long-3.webp', alt: 'Long View III' },
  { image: './assets/images/exterior/tower-tilted.webp', alt: 'Architectural Angle' },
];

const interiorItems = [
  { image: './assets/images/interior/interior-1.webp', alt: 'Interior Space I' },
  { image: './assets/images/interior/interior-2.webp', alt: 'Interior Space II' },
  { image: './assets/images/interior/interior-3.webp', alt: 'Interior Space III' },
  { image: './assets/images/interior/interior-4.webp', alt: 'Interior Space IV' },
  { image: './assets/images/interior/interior-5.webp', alt: 'Interior Space V' },
  { image: './assets/images/interior/interior-6.webp', alt: 'Interior Space VI' },
];

const inaugurationItems = [
  { image: './assets/images/inauguration/lighting-1.webp', alt: 'Lamp Lighting Ceremony I' },
  { image: './assets/images/inauguration/lighting-2.webp', alt: 'Lamp Lighting Ceremony II' },
  { image: './assets/images/inauguration/lighting-3.webp', alt: 'Lamp Lighting Ceremony III' },
  { image: './assets/images/inauguration/parade.webp', alt: 'Inauguration Parade' },
];

const sections = [
  {
    eyebrow: 'Inauguration',
    title: 'Inaugurated in August 2016',
    description:
      'Johns Tower was officially inaugurated in August 2016 with a grand ceremony—bringing together community leaders, dignitaries, and well-wishers to celebrate a new commercial landmark in Pathanapuram.',
    items: inaugurationItems,
    reverse: false,
  },
  {
    eyebrow: 'Exterior',
    title: 'ACP Cladding & High-Grade Glass Facade',
    description:
      'Finished with modern ACP tiles and high-grade architectural glass, maintained with periodic cleaning to keep the building looking pristine. Prominently located at Pidavoor Junction, opposite Canara Bank.',
    items: exteriorItems,
    reverse: false,
  },
  {
    eyebrow: 'Interior',
    title: '1,500 Sq. Ft. Per Floor',
    description:
      'Each floor spans 1,500 sq. ft. of open, versatile commercial space—featuring clean tiling throughout every floor, bright natural light, and flexible layouts ready for retail or corporate offices.',
    items: interiorItems,
    reverse: true,
  }
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5.5rem' }}>
          {sections.map((sec, idx) => (
            <FadeInView key={sec.eyebrow}>
              <div
                id={sec.eyebrow.toLowerCase()}
                className={`split-row ${idx % 2 === 1 ? 'split-reverse' : ''}`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                  gap: '3rem',
                  alignItems: 'center',
                }}
              >
                <div className="split-text">
                  <span className="gold-pill" style={{ marginBottom: '0.85rem' }}>
                    {sec.eyebrow}
                  </span>
                  <h2
                    style={{
                      fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                      fontWeight: 700,
                      marginBottom: '1rem',
                    }}
                  >
                    {sec.title}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.7 }}>
                    {sec.description}
                  </p>
                </div>

                <div className="split-carousel" style={{ height: '480px', position: 'relative' }}>
                  <DepthCarousel
                    items={sec.items}
                    depth={220}
                    spread={90}
                    tilt={22}
                    tiltDirection="right"
                    perspective={1400}
                    visibleCards={4}
                    falloff={0.2}
                    blur={6}
                    autoplay={false}
                    loop
                    cardWidth={300}
                    cardHeight={380}
                    radius={18}
                    tint="#05060a"
                    duration={700}
                    ease="power3.out"
                    autoplayDelay={3200}
                    showControls
                    showIndicators
                    onItemClick={(item) => setLightbox(item)}
                  />
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .split-reverse .split-text {
            order: 2;
          }
          .split-reverse .split-carousel {
            order: 1;
          }
        }
      `}</style>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: 'relative', maxWidth: '960px', width: '100%' }}
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              style={{
                position: 'absolute',
                top: '-44px',
                right: 0,
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              <X size={28} />
            </button>
            <img
              src={lightbox.image || lightbox.src}
              alt={lightbox.alt || lightbox.title}
              style={{ width: '100%', borderRadius: '14px', maxHeight: '80vh', objectFit: 'cover' }}
            />
            <p
              style={{
                marginTop: '0.75rem',
                fontFamily: 'var(--font-primary)',
                fontSize: '1.05rem',
                textAlign: 'center',
              }}
            >
              {lightbox.alt || lightbox.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
