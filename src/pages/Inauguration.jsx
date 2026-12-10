import { Calendar, MapPin, Sparkles, ArrowLeft } from 'lucide-react';
import BlurText from '../components/reactbits/BlurText';
import SpotlightCard from '../components/reactbits/SpotlightCard';
import DepthCarousel from '../components/reactbits/DepthCarousel';

const inaugurationPhotos = [
  {
    title: 'Lamp Lighting Ceremony I',
    src: './assets/images/inauguration/lighting-1.webp',
  },
  {
    title: 'Lamp Lighting Ceremony II',
    src: './assets/images/inauguration/lighting-2.webp',
  },
  {
    title: 'Lamp Lighting Ceremony III',
    src: './assets/images/inauguration/lighting-3.jpeg',
  },
  {
    title: 'Inauguration Parade',
    src: './assets/images/inauguration/parade.webp',
  },
];

export default function Inauguration({ onBack }) {
  return (
    <main style={{ paddingTop: '110px', paddingBottom: '5rem', minHeight: '100vh' }}>
      <div className="container">
        <button
          onClick={onBack}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'none',
            border: 'none',
            color: 'var(--accent-gold-light)',
            cursor: 'pointer',
            fontFamily: 'var(--font-primary)',
            fontSize: '0.92rem',
            marginBottom: '2rem',
          }}
        >
          <ArrowLeft size={16} /> Back to Johns Tower
        </button>

        <div style={{ marginBottom: '3.5rem' }}>
          <span className="gold-pill" style={{ marginBottom: '1rem' }}>
            <Sparkles size={14} /> Grand Opening
          </span>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 800, marginBottom: '1rem' }}>
            <BlurText text="The Inauguration of Johns Tower" />
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', fontSize: '1.08rem' }}>
            Celebrating a new chapter for commerce in Pathanapuram, Kollam—bringing together
            business leaders, dignitaries, and the local community.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
            marginBottom: '4rem',
          }}
        >
          <SpotlightCard style={{ padding: '1.75rem' }}>
            <Calendar size={22} color="var(--accent-gold)" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>Ceremony Milestone</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Official ribbon-cutting, traditional lamp lighting, and keynote address.
            </p>
          </SpotlightCard>

          <SpotlightCard style={{ padding: '1.75rem' }}>
            <MapPin size={22} color="var(--accent-gold)" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>Venue</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Johns Tower Courtyard, Pathanapuram, Kollam, Kerala.
            </p>
          </SpotlightCard>
        </div>

        <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Event Highlights</h2>
        <DepthCarousel items={inaugurationPhotos} />
      </div>
    </main>
  );
}
