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
    <div className="relative min-h-screen bg-black text-ivory antialiased selection:bg-gold selection:text-black overflow-x-hidden w-full">
      
      {/* Premium Loader Overlay */}
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <Navbar />
      <main>
        <Hero isStarted={!loading} />
        <About isStarted={!loading} />
        <Formations isStarted={!loading} />
        <Showreel isStarted={!loading} />
        <Events isStarted={!loading} />
        <Gallery isStarted={!loading} />
        <Areas isStarted={!loading} />
        <Testimonials isStarted={!loading} />
        <Contact isStarted={!loading} />
      </main>
      <Footer />
    </div>
  );
}
