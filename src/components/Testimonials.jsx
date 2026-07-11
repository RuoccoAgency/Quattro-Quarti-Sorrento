import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../lib/motion';
import { Star } from 'lucide-react';

import { reviews } from '../data/reviews';

// Google "G" official colored logo
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);


export default function Testimonials({ isStarted }) {
  // Quadruple the reviews to ensure we have a seamless infinite scroll loop
  const duplicatedReviews = [...reviews, ...reviews, ...reviews, ...reviews];

  return (
    <section className="relative py-20 bg-black border-b border-line/40 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 mb-12">
        {/* Header section (Asymmetric) */}
        <motion.div
          variants={fadeIn('up', 0.1, 0.6)}
          initial="hidden"
          whileInView={isStarted ? "show" : "hidden"}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold mb-4 block">
              DICONO DI NOI
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-ivory font-medium">
              Recensioni dei nostri sposi
            </h2>
          </div>

          {/* Trust Eyebrow badge */}
          <div className="flex items-center gap-2 border border-line bg-charcoal px-4 py-2 rounded-sm">
            <GoogleIcon />
            <span className="font-sans text-[11px] font-medium uppercase tracking-wider text-gold">
              Valutazione 5.0 / 5 su Google
            </span>
          </div>
        </motion.div>
      </div>

      {/* Infinite Horizontal Marquee Container */}
      <motion.div
        variants={fadeIn('up', 0.2, 0.6)}
        initial="hidden"
        whileInView={isStarted ? "show" : "hidden"}
        viewport={{ once: true, margin: "-50px" }}
        className="relative w-full overflow-hidden py-4 mask-gradient"
      >
        {/* Soft edge masking for smooth fade-in/fade-out layout */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

        <div className="animate-marquee flex gap-6">
          {duplicatedReviews.map((rev, idx) => (
            <div
              key={`${rev.id}-${idx}`}
              className="group w-[320px] md:w-[360px] bg-charcoal border border-line hover:border-gold/30 rounded-sm p-6 flex flex-col justify-between shrink-0 transition-all duration-300 shadow-md relative"
            >
              {/* Header: Google branding & stars */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col">
                  <span className="font-sans text-xs font-semibold text-ivory uppercase tracking-wider">
                    {rev.author}
                  </span>
                  <span className="font-sans text-[10px] text-muted mt-0.5">
                    {rev.role}
                  </span>
                </div>
                
                {/* Google logo watermark */}
                <GoogleIcon />
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
                <span className="font-sans text-[9px] text-gold uppercase tracking-widest ml-2">
                  Google Review
                </span>
              </div>

              {/* Body message */}
              <p className="font-sans text-xs md:text-sm text-muted leading-relaxed group-hover:text-ivory transition-colors duration-300">
                "{rev.text}"
              </p>

              {/* Small verified tag */}
              <div className="mt-6 pt-4 border-t border-line/40 flex justify-between items-center text-[9px] font-sans text-muted">
                <span>RECENSIONE VERIFICATA</span>
                <span>2 mesi fa</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
