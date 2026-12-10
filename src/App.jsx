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
      <Navbar currentPage={page} onNavigate={handleNavigate} />
      {page === 'inauguration' ? (
        <Inauguration onBack={() => handleNavigate('home', '#hero')} />
      ) : (
        <main>
          <HeroScroll />
          <BuildingDetails />
          <OwnerSection />
          <ClientsSection />
          <GallerySection />
          <ContactSection />
        </main>
      )}
      <Footer onNavigate={handleNavigate} />
    </>
  );
}
