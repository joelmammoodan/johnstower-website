import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroScroll from './components/HeroScroll';
import BuildingDetails from './components/BuildingDetails';
import OwnerSection from './components/OwnerSection';
import ClientsSection from './components/ClientsSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Inauguration from './pages/Inauguration';
import Footer from './components/Footer';
import Snowfall from './components/Snowfall';
import SnowBorder from './components/SnowBorder';

const isChristmasActive = () => new Date() <= new Date('2026-12-27T23:59:59');

export default function App() {
  const [page, setPage] = useState(() =>
    window.location.pathname.includes('inauguration') ? 'inauguration' : 'home'
  );

  useEffect(() => {
    const onPopState = () => {
      setPage(window.location.pathname.includes('inauguration') ? 'inauguration' : 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (targetPage, hash) => {
    setPage(targetPage);
    if (targetPage === 'inauguration') {
      window.history.pushState({}, '', '/inauguration');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.pushState({}, '', '/');
      if (hash) {
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {isChristmasActive() && <Snowfall />}
      <Navbar currentPage={page} onNavigate={handleNavigate} />
      {page === 'inauguration' ? (
        <Inauguration onBack={() => handleNavigate('home', '#hero')} />
      ) : (
        <main>
          <HeroScroll />
          {isChristmasActive() && <SnowBorder seed={1} />}
          <BuildingDetails />
          {isChristmasActive() && <SnowBorder seed={2} />}
          <OwnerSection />
          {isChristmasActive() && <SnowBorder seed={3} />}
          <ClientsSection />
          {isChristmasActive() && <SnowBorder seed={4} />}
          <GallerySection />
          {isChristmasActive() && <SnowBorder seed={5} />}
          <ContactSection />
        </main>
      )}
      <Footer onNavigate={handleNavigate} />
    </>
  );
}
