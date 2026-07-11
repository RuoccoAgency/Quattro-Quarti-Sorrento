import React from 'react';
import { motion } from 'framer-motion';
import { Music } from 'lucide-react';
import { fadeIn } from '../lib/motion';

export default function About({ isStarted }) {
  return (
    <section id="chi-siamo" className="relative py-20 bg-black border-b border-line/40 overflow-hidden">

      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        {/* Asymmetric 5/7 Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Column (5/12) */}
          <motion.div
            variants={fadeIn('right', 0.1, 0.7)}
            initial="hidden"
            whileInView={isStarted ? "show" : "hidden"}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 flex flex-col justify-start"
          >
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold mb-6 block">
              CHI SIAMO
            </span>
            <h2 className="quote-large font-display italic font-normal text-ivory leading-snug">
              "La musica giusta trasforma un evento in un ricordo che resta."
            </h2>
            
            {/* Voce Femminile Photo Card */}
            <div className="mt-12 relative w-full aspect-[4/3] bg-charcoal border border-line rounded-sm overflow-hidden group">
              {/* Photo background */}
              <img
                src="/images/chi siamo/unnamed (25).webp"
                alt="Quattro Quarti Voce Femminile"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-750 z-0"
              />
              
              {/* Overlay shading */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />
              
              {/* Photo Caption */}
              <span className="absolute bottom-4 left-4 z-20 font-mono text-[9px] uppercase tracking-wider text-muted group-hover:text-gold transition-colors duration-300">
                Quattro Quarti — Voce Femminile
              </span>
            </div>
          </motion.div>

          {/* Right Column (7/12) */}
          <motion.div
            variants={fadeIn('left', 0.2, 0.7)}
            initial="hidden"
            whileInView={isStarted ? "show" : "hidden"}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col justify-start pt-2 lg:pt-12"
          >
            <div className="font-sans text-muted text-base md:text-lg leading-relaxed space-y-8 max-w-[620px]">
              <p>
                Quattro Quarti nasce dalla passione per la musica dal vivo, al servizio degli eventi più eleganti. Uniamo band e DJ set per accompagnare ogni momento del vostro giorno, dalla cerimonia alla festa.
              </p>
              <p>
                Un sound curato, coinvolgente e costruito su misura per voi. La nostra filosofia si basa sul ritmo (i quattro quarti della misura musicale) che scandisce ogni istante del ricevimento, creando la giusta atmosfera in totale armonia con le vostre preferenze.
              </p>
            </div>

            {/* Feature Tags list */}
            <div className="mt-12 pt-8 border-t border-line/60">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted block mb-6">
                SOUND DESIGN SYSTEM
              </span>
              <div className="flex flex-wrap gap-3">
                <span className="font-mono text-xs text-gold border border-gold-deep/40 px-4 py-2 bg-charcoal/50 rounded-sm">
                  BAND LIVE + DJ
                </span>
                <span className="font-mono text-xs text-gold border border-gold-deep/40 px-4 py-2 bg-charcoal/50 rounded-sm">
                  SOUND SU MISURA
                </span>
                <span className="font-mono text-xs text-gold border border-gold-deep/40 px-4 py-2 bg-charcoal/50 rounded-sm">
                  SORRENTO · AMALFI · NAPOLI
                </span>
              </div>
            </div>

            {/* Full Band Photo Card */}
            <div className="mt-12 md:mt-16 w-full lg:w-[85%] self-end relative aspect-[16/10] bg-charcoal border border-line rounded-sm overflow-hidden group">
              {/* Photo background */}
              <img
                src="/images/chi siamo/unnamed (24).webp"
                alt="Quattro Quarti Live Band"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-750 z-0"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />

              <span className="absolute bottom-4 right-4 z-20 font-mono text-[9px] uppercase tracking-wider text-muted group-hover:text-gold transition-colors duration-300">
                Quattro Quarti — Live Performance
              </span>
            </div>

          </motion.div>


        </div>
      </div>
    </section>
  );
}
