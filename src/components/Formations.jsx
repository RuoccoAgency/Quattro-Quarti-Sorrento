import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../lib/motion';
import { formations } from '../data/formations';

export default function Formations({ isStarted }) {
  return (
    <section id="formazioni" className="relative py-20 bg-black border-b border-line/40">

      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        
        {/* Header section (Asymmetric) */}
        <motion.div
          variants={fadeIn('up', 0.1, 0.6)}
          initial="hidden"
          whileInView={isStarted ? "show" : "hidden"}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold mb-4 block">
              FORMAZIONI MUSICALI
            </span>
            <h2 className="title-section font-display font-medium text-ivory">
              L'evoluzione del sound
            </h2>
          </div>
        </motion.div>

        {/* Setlist Timeline List */}
        <div className="border-t border-line">
          {formations.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={fadeIn('left', 0.05 * idx, 0.5)}
              initial="hidden"
              whileInView={isStarted ? "show" : "hidden"}
              viewport={{ once: true, margin: "-20px" }}
              className="group relative border-b border-line py-8 transition-all duration-300 hover:bg-charcoal/30 px-4 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >

              {/* Row hover sweep line (bottom) */}
              <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
              
              {/* Left Column: Number, Phase & Tag */}
              <div className="flex flex-col gap-1 md:w-[30%]">
                <div className="flex items-center gap-4">
                  <span className="font-display italic text-lg text-gold/60 group-hover:text-gold transition-colors duration-300">
                    {item.id}.
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-medium text-ivory group-hover:translate-x-1 transition-transform duration-300">
                    {item.phase}
                  </h3>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-gold/60 ml-9 block">
                  {item.tag}
                </span>
              </div>

              {/* Center Column: Description */}
              <div className="md:w-[45%] md:pl-4">
                <p className="font-sans text-sm md:text-base text-muted group-hover:text-ivory transition-colors duration-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
              {/* Right Column: Setup details */}
              <div className="md:w-[25%] text-left md:text-right">
                <span className="font-display italic text-base md:text-lg text-gold/80 group-hover:text-gold transition-colors duration-300">
                  {item.setup}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footnote statement */}
        <div className="mt-16 text-right">
          <p className="font-sans text-xs text-muted italic">
            * I tempi e la scaletta delle formazioni sono flessibili e personalizzati in base alle vostre esigenze.
          </p>
        </div>

      </div>
    </section>
  );
}

