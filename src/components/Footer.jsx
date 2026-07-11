import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black border-t border-gold-deep/30 py-20 overflow-hidden">


      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-8">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-16 items-start">
          
          {/* Logo & Tagline (5/12) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-3">
              <div className="flex flex-col select-none">
                <span className="font-display text-xl tracking-wide text-ivory">
                  QUATTRO QUARTI
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold">
                  Wedding & Events
                </span>
              </div>
            </a>

            
            <p className="font-sans text-sm text-muted max-w-[320px] leading-relaxed italic">
              Raffinatezza, stile, versatilità e innovazione.
            </p>
          </div>

          {/* Nav Links (3/12) */}
          <div className="lg:col-span-3">
            <span className="font-mono text-[9px] uppercase tracking-widest text-gold block mb-6">
              NAVIGAZIONE
            </span>
            <nav className="flex flex-col gap-3.5">
              <a href="#chi-siamo" className="font-sans text-xs uppercase tracking-wider text-muted hover:text-gold transition-colors w-fit">
                Chi siamo
              </a>
              <a href="#formazioni" className="font-sans text-xs uppercase tracking-wider text-muted hover:text-gold transition-colors w-fit">
                Formazioni
              </a>
              <a href="#video" className="font-sans text-xs uppercase tracking-wider text-muted hover:text-gold transition-colors w-fit">
                Video
              </a>
              <a href="#eventi" className="font-sans text-xs uppercase tracking-wider text-muted hover:text-gold transition-colors w-fit">
                Eventi
              </a>
              <a href="#gallery" className="font-sans text-xs uppercase tracking-wider text-muted hover:text-gold transition-colors w-fit">
                Gallery
              </a>
              <a href="#contatti" className="font-sans text-xs uppercase tracking-wider text-muted hover:text-gold transition-colors w-fit">
                Contatti
              </a>
            </nav>
          </div>

          {/* Social connections (4/12) */}
          <div className="lg:col-span-4">
            <span className="font-mono text-[9px] uppercase tracking-widest text-gold block mb-6">
              SEGUICI ONLINE
            </span>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.instagram.com/quattroquartisorrento"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-line bg-charcoal/50 text-muted hover:text-gold hover:border-gold rounded flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/QuattroQuartiSorrento"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-line bg-charcoal/50 text-muted hover:text-gold hover:border-gold rounded flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCUOjOt8XqpbTB2HsTnR6GHw"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-line bg-charcoal/50 text-muted hover:text-gold hover:border-gold rounded flex items-center justify-center transition-all duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
            <p className="font-mono text-[10px] text-muted">
              P. IVA: 00000000000 <br />
              Corso Italia 281, Sorrento (NA)
            </p>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="border-t border-line/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-sans text-[11px] text-muted">
            © {currentYear} Quattro Quarti Wedding & Events. Tutti i diritti riservati.
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
            Sito realizzato da{' '}
            <a
              href="https://ruoccoagency.it"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors"
            >
              RuoccoAgency
            </a>
            .
          </span>
        </div>

      </div>
    </footer>
  );
}
