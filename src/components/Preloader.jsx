import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 6) + 3;
      current = Math.min(100, current + increment);
      setProgress(current);

      if (current === 100) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 800); // Elegant pause at 100%
      }
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Title character array for stagger animation
  const titleText = "QUATTRO QUARTI";
  
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  const letterVars = {
    hidden: { opacity: 0, y: 10 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.215, 0.610, 0.355, 1.000] // easeOutCubic
      } 
    }
  };

  // Determine current wedding phase based on loader quarter progress
  const getLoadingPhase = () => {
    if (progress < 25) return "I / IV — LA CERIMONIA";
    if (progress >= 25 && progress < 50) return "II / IV — L'APERITIVO CHIC";
    if (progress >= 50 && progress < 75) return "III / IV — IL BANCHETTO";
    return "IV / IV — LA FESTA LIVE & DJ SET";
  };

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ 
        y: '-100%',
        transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 bg-black z-[9999] flex flex-col justify-between items-center p-12 md:p-20 select-none pointer-events-auto"
    >
      {/* Top minimal logo mark */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 1 }}
        className="font-mono text-[8px] uppercase tracking-[0.4em] text-ivory"
      >
        SORRENTO · LIVE SHOW DESIGN
      </motion.div>

      {/* Centered Typography Showcase */}
      <div className="flex flex-col items-center justify-center">
        {/* Staggered Serif Brand Name */}
        <motion.h1 
          variants={containerVars}
          initial="hidden"
          animate="show"
          className="font-display font-light text-3xl md:text-5xl lg:text-6xl text-ivory tracking-[0.3em] mb-4 text-center mr-[-0.3em]"
        >
          {titleText.split("").map((char, index) => (
            <motion.span
              key={index}
              variants={letterVars}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Elegant soundwave loader */}
        <div className="flex items-end gap-1.5 h-8 mt-8 justify-center">
          {[...Array(16)].map((_, i) => {
            const threshold = (i / 16) * 100;
            const isActive = progress >= threshold;
            return (
              <motion.div
                key={i}
                animate={{
                  height: isActive ? ["8px", "26px", "8px"] : "6px"
                }}
                transition={{
                  duration: 0.6 + (i % 4) * 0.08,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className={`w-[2.5px] rounded-full transition-all duration-300 ${
                  isActive 
                    ? "bg-gold shadow-[0_0_10px_rgba(200,162,83,0.6)]" 
                    : "bg-gold/15"
                }`}
                style={{ transformOrigin: 'bottom' }}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom info: Roman Quarters and Percentage */}
      <div className="flex flex-col items-center gap-4">
        {/* Concept-driven quarter counter */}
        <motion.div
          key={getLoadingPhase()} // Trigger re-render to fade-in text smoothly
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-[9px] uppercase tracking-[0.3em] text-gold font-medium text-center"
        >
          {getLoadingPhase()}
        </motion.div>

        {/* Tiny clean percentage count */}
        <span className="font-mono text-[10px] text-muted tracking-widest opacity-60">
          CARICAMENTO {progress}%
        </span>
      </div>
    </motion.div>
  );
}
