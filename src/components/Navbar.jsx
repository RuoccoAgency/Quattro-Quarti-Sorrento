import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Chi siamo', href: '#chi-siamo' },
    { name: 'Formazioni', href: '#formazioni' },
    { name: 'Video', href: '#video' },
    { name: 'Eventi', href: '#eventi' },
    { name: 'Contatti', href: '#contatti' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-md border-b border-gold-deep/30 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex flex-col select-none">
              <span className="font-display text-lg tracking-wide text-ivory group-hover:text-gold transition-colors duration-300">
                QUATTRO QUARTI
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold">
                Wedding & Events
              </span>
            </div>
          </a>


          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-[0.8125rem] font-medium uppercase tracking-[0.15em] text-muted hover:text-gold transition-colors duration-300 hover-sweep pb-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://wa.me/393394121973"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-gold transition-colors duration-300"
              aria-label="Contattaci su WhatsApp"
            >
              <Phone className="w-4 h-4 stroke-[1.5]" />
            </a>
            <a
              href="#contatti"
              className="font-sans text-[0.8125rem] font-medium uppercase tracking-[0.12em] bg-gold text-black hover:bg-gold-light px-5 py-2.5 rounded-sm transition-all duration-300"
            >
              Richiedi disponibilità
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <a
              href="https://wa.me/393394121973"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[0.8125rem] font-medium uppercase tracking-[0.12em] bg-gold text-black p-2 rounded-sm"
              aria-label="Contattaci su WhatsApp"
            >
              <Phone className="w-4 h-4 stroke-[2]" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ivory hover:text-gold transition-colors duration-300 p-1"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-10%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-10%' }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-black z-[100] flex flex-col justify-center px-8 md:px-16 overflow-hidden"
          >
            {/* Close Button inside Full-Screen Overlay */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-muted hover:text-gold transition-colors duration-300 p-2 bg-charcoal/80 rounded border border-line"
              aria-label="Chiudi Menu"
            >
              <X className="w-6 h-6" />
            </button>



            {/* Mobile Nav Links */}
            <nav className="flex flex-col gap-8 relative z-10">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-2 block">
                Navigazione
              </span>
              {navLinks.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  key={link.name}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-display text-4xl font-medium tracking-wide text-ivory hover:text-gold transition-colors duration-300 block"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                className="mt-8 flex flex-col gap-4 max-w-xs"
              >
                <a
                  href="#contatti"
                  onClick={() => setIsOpen(false)}
                  className="font-sans text-[0.875rem] text-center font-semibold uppercase tracking-[0.12em] bg-gold text-black hover:bg-gold-light py-3.5 rounded-sm transition-all duration-300"
                >
                  Richiedi disponibilità
                </a>
                <a
                  href="https://wa.me/393394121973"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[0.875rem] text-center font-semibold uppercase tracking-[0.12em] border border-line text-ivory py-3.5 rounded-sm flex items-center justify-center gap-2 hover:bg-charcoal transition-all duration-300"
                >
                  <Phone className="w-4 h-4" /> Scrivici su WhatsApp
                </a>
              </motion.div>
            </nav>

            {/* Bottom info inside overlay */}
            <div className="absolute bottom-10 left-8 right-8 flex justify-between items-center text-muted font-mono text-[10px] tracking-wider border-t border-line pt-4">
              <span>SORRENTO / AMALFI / NAPOLI</span>
              <span>© 2026 QUATTRO QUARTI</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
