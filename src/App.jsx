import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Formations from './components/Formations';
import Showreel from './components/Showreel';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Areas from './components/Areas';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Prevent scroll during loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-black text-ivory antialiased selection:bg-gold selection:text-black">
      
      {/* Premium Loader Overlay */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Formations />
        <Showreel />
        <Events />
        <Gallery />
        <Areas />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
