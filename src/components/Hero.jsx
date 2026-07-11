import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowDown } from 'lucide-react';
import Waveform from './Waveform';
import { fadeIn, staggerContainer } from '../lib/motion';

// Animated music wave lines for the background
const MusicWavesBackground = () => (
  <div className="absolute inset-y-0 right-0 left-1/4 lg:left-1/3 z-0 pointer-events-none overflow-hidden opacity-25">
    {/* Wave 1 */}
    <svg className="absolute inset-0 w-[150%] h-full animate-wave-slow" viewBox="0 0 1000 800" fill="none" preserveAspectRatio="none">
      <path
        d="M0 400 Q 150 150, 300 400 T 600 400 T 900 400 T 1200 400 T 1500 400"
        stroke="url(#waveGoldGradient)"
        strokeWidth="1.5"
      />
      <defs>
        <linearGradient id="waveGoldGradient" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(200, 162, 83, 0)" />
          <stop offset="30%" stopColor="rgba(200, 162, 83, 0.4)" />
          <stop offset="70%" stopColor="rgba(200, 162, 83, 0.2)" />
          <stop offset="100%" stopColor="rgba(200, 162, 83, 0)" />
        </linearGradient>
      </defs>
    </svg>

    {/* Wave 2 */}
    <svg className="absolute inset-0 w-[150%] h-full animate-wave-medium opacity-70" viewBox="0 0 1000 800" fill="none" preserveAspectRatio="none">
      <path
        d="M0 350 Q 200 600, 400 350 T 800 350 T 1200 350 T 1600 350"
        stroke="url(#waveGoldGradient)"
        strokeWidth="1"
      />
    </svg>

    {/* Wave 3 */}
    <svg className="absolute inset-0 w-[150%] h-full animate-wave-fast opacity-50" viewBox="0 0 1000 800" fill="none" preserveAspectRatio="none">
      <path
        d="M0 450 Q 250 200, 500 450 T 1000 450 T 1500 450"
        stroke="url(#waveGoldGradient)"
        strokeWidth="1.2"
      />
    </svg>
  </div>
);

// Floating musical notes for the background (highly visible gold notes)
const MusicalNotesBackground = () => (
  <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
    {/* Double Eighth Note - Top Right */}
    <div className="absolute top-[22%] right-[18%] animate-float-note1 opacity-60 hidden md:block">
      <svg width="45" height="45" viewBox="0 0 24 24" fill="none" stroke="#C8A253" strokeWidth="1.5" className="filter drop-shadow-[0_0_12px_rgba(200,162,83,0.7)]">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" fill="#C8A253" />
        <circle cx="18" cy="16" r="3" fill="#C8A253" />
      </svg>
    </div>

    {/* Single Quarter Note - Mid Right */}
    <div className="absolute top-[48%] right-[8%] animate-float-note2 opacity-50">
      <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="#C8A253" strokeWidth="1.5" className="filter drop-shadow-[0_0_10px_rgba(200,162,83,0.6)]">
        <path d="M9 18V5h3" />
        <circle cx="6" cy="18" r="3" fill="#C8A253" />
      </svg>
    </div>

    {/* Double Eighth Note - Bottom Right */}
    <div className="absolute top-[72%] right-[25%] animate-float-note1 opacity-55 hidden lg:block">
      <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#C8A253" strokeWidth="1.5" className="filter drop-shadow-[0_0_10px_rgba(200,162,83,0.6)]">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" fill="#C8A253" />
        <circle cx="18" cy="16" r="3" fill="#C8A253" />
      </svg>
    </div>

    {/* Single Quarter Note - Top Left of Wave */}
    <div className="absolute top-[35%] right-[32%] animate-float-note2 opacity-45 hidden md:block">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#C8A253" strokeWidth="1.5" className="filter drop-shadow-[0_0_8px_rgba(200,162,83,0.5)]">
        <path d="M9 18V5h3" />
        <circle cx="6" cy="18" r="3" fill="#C8A253" />
      </svg>
    </div>
  </div>
);

export default function Hero({ isStarted }) {
  const line1 = "Scegli la migliore";
  const line2 = "musica";
  const line3 = "per il tuo evento.";

  return (
    <section className="relative min-h-screen flex items-start justify-start overflow-hidden bg-black">
      {/* Background Graphic Facade */}
      <div className="absolute inset-0 z-0">
        {/* Full-bleed performance background effect: dark vignette, gold glow overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(200,162,83,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-10" />
        
        {/* Abstract background elements representing a concert/stage light glow */}
        <div className="absolute top-1/4 right-[15%] w-96 h-96 rounded-full bg-gold/5 blur-[120px] mix-blend-screen animate-pulse duration-[8000ms]" />
        
        {/* Grain overlay for paper-like high-end feel */}
        <div className="absolute inset-0 bg-grain z-10 pointer-events-none" />

        {/* Animated Gold Music Waves in Background */}
        <MusicWavesBackground />

        {/* Floating Musical Notes in Background */}
        <MusicalNotesBackground />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-[1200px] w-full mx-auto px-6 md:px-8 pt-24 pb-16 flex flex-col justify-start min-h-screen">
        {/* Top brand markup */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isStarted ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.8 }}
          className="flex items-center mt-0"
        >
          <div className="flex flex-col">
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold">QUATTRO QUARTI</span>
            <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-muted">SORRENTO · AMALFI · NAPOLI</span>
          </div>

        </motion.div>



        {/* Text Area */}
        <div className="mt-8 md:mt-12 mb-auto max-w-[800px]">
          <motion.div
            variants={staggerContainer(0.12, 0.1)}
            initial="hidden"
            animate={isStarted ? "show" : "hidden"}
            className="flex flex-col"
          >
            {/* Headline H1 with staggering lines */}
            <h1 className="h1-hero text-ivory font-display tracking-tight font-medium mb-8">
              <span className="block overflow-hidden py-1">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: '100%' },
                    show: { y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } }
                  }}
                >
                  {line1}
                </motion.span>
              </span>
              <span className="block overflow-hidden py-1">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: '100%' },
                    show: { y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } }
                  }}
                >
                  <span className="text-gold italic font-normal font-display">{line2}</span>
                </motion.span>
              </span>

              <span className="block overflow-hidden py-1">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: '100%' },
                    show: { y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } }
                  }}
                >
                  {line3}
                </motion.span>
              </span>
            </h1>

            {/* Subline */}
            <motion.p
              variants={fadeIn('up', 0.4, 0.6)}
              className="font-sans text-muted text-base md:text-lg leading-relaxed max-w-[46ch] mb-10"
            >
              Intrattenimento musicale dal vivo per matrimoni ed eventi di classe, tra Sorrento, la Costiera Amalfitana e Napoli. Band live e DJ set, con un sound su misura.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeIn('up', 0.5, 0.6)}
              className="flex flex-col sm:flex-row gap-4 sm:items-center"
            >
              <a
                href="#contatti"
                className="font-sans text-sm font-semibold uppercase tracking-[0.12em] bg-gold text-black hover:bg-gold-light px-8 py-4 rounded-sm text-center transition-all duration-300"
              >
                Richiedi disponibilità
              </a>
              <a
                href="https://wa.me/393394121973"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm font-semibold uppercase tracking-[0.12em] border border-line hover:border-gold hover:bg-charcoal text-ivory px-8 py-4 rounded-sm text-center flex items-center justify-center gap-2 transition-all duration-300"
              >
                <Phone className="w-4 h-4 text-gold" /> Scrivici su WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer Area with Scroll indicator and Waveform */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isStarted ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex items-center justify-between border-t border-line/50 pt-8 mt-12 w-full text-muted"
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-widest uppercase">SOUND WAVE LIVE</span>
            <Waveform />
          </div>

          <a
            href="#chi-siamo"
            className="flex items-center gap-2 group text-muted hover:text-gold transition-colors duration-300"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase">SCOPRI DI PIÙ</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
