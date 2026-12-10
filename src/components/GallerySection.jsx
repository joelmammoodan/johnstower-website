import { useState } from 'react';
import { X } from 'lucide-react';
import DepthCarousel from './reactbits/DepthCarousel';
import FadeInView from './reactbits/FadeInView';

const exteriorItems = [
  { id: 1, type: 'exterior', title: 'Johns Tower — Main Elevation', src: './assets/images/exterior/building-new.jpg' },
  { id: 2, type: 'exterior', title: 'Front View I', src: './assets/images/exterior/tower-front-1.jpg' },
  { id: 3, type: 'exterior', title: 'Front View II', src: './assets/images/exterior/tower-front-2.jpg' },
  { id: 4, type: 'exterior', title: 'Long View I', src: './assets/images/exterior/tower-long-1.jpg' },
  { id: 5, type: 'exterior', title: 'Long View II', src: './assets/images/exterior/tower-long-2.jpg' },
  { id: 6, type: 'exterior', title: 'Long View III', src: './assets/images/exterior/tower-long-3.jpg' },
  { id: 7, type: 'exterior', title: 'Architectural Angle', src: './assets/images/exterior/tower-tilted.jpg' },
];

const interiorItems = [
  { id: 8, type: 'interior', title: 'Interior Space I', src: './assets/images/interior/interior-1.jpg' },
  { id: 9, type: 'interior', title: 'Interior Space II', src: './assets/images/interior/interior-2.jpg' },
  { id: 10, type: 'interior', title: 'Interior Space III', src: './assets/images/interior/interior-3.jpg' },
  { id: 11, type: 'interior', title: 'Interior Space IV', src: './assets/images/interior/interior-4.jpg' },
  { id: 12, type: 'interior', title: 'Interior Space V', src: './assets/images/interior/interior-5.jpg' },
  { id: 13, type: 'interior', title: 'Interior Space VI', src: './assets/images/interior/interior-6.jpg' },
];

const inaugurationItems = [
  { id: 14, type: 'inauguration', title: 'Lamp Lighting Ceremony I', src: './assets/images/inauguration/lighting-1.jpg' },
  { id: 15, type: 'inauguration', title: 'Lamp Lighting Ceremony II', src: './assets/images/inauguration/lighting-2.jpg' },
  { id: 16, type: 'inauguration', title: 'Lamp Lighting Ceremony III', src: './assets/images/inauguration/lighting-3.jpeg' },
  { id: 17, type: 'inauguration', title: 'Inauguration Parade', src: './assets/images/inauguration/parade.jpg' },
];

const sections = [
  { label: 'Exterior', subtitle: 'Architectural facade, road frontage, and evening views', items: exteriorItems },
  { label: 'Interior', subtitle: 'Spacious commercial floor plates and modern interiors', items: interiorItems },
  { label: 'Inauguration', subtitle: 'Memorable moments from the grand opening ceremony', items: inaugurationItems },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header">
          <span className="gold-pill">Gallery</span>
          <h2>Exterior, Interior &amp; Inauguration</h2>
          <p>
            Explore the architecture, commercial interiors, and grand opening highlights of Johns
            Tower. Click any center photo to view it full-size.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem' }}>
          {sections.map((sec) => (
            <FadeInView key={sec.label}>
              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  {sec.label}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {sec.subtitle}
                </p>
              </div>
              <DepthCarousel items={sec.items} onItemClick={(item) => setLightbox(item)} />
            </FadeInView>
          ))}
        </div>
      </div>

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
              src={lightbox.src}
              alt={lightbox.title}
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
              {lightbox.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
