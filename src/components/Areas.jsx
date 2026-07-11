import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../lib/motion';
import { MapPin } from 'lucide-react';


export default function Areas({ isStarted }) {
  const cities = [
    { 
      name: "Sorrento", 
      details: "Penisola Sorrentina & Capri",
      image: "/images/sorrento.png",
      desc: "Eventi esclusivi nelle cornici storiche e a picco sul mare della costa sorrentina."
    },
    { 
      name: "Costiera Amalfitana", 
      details: "Positano, Amalfi & Ravello",
      image: "/images/amalfi.png",
      desc: "Matrimoni da favola tra le terrazze panoramiche e i borghi più celebri al mondo."
    },
    { 
      name: "Napoli", 
      details: "Vesuvio & Area Metropolitana",
      image: "/images/naples.png",
      desc: "Ricevimenti di prestigio in ville patrizie, castelli e dimore storiche nel golfo."
    }
  ];

  return (
    <section className="relative py-24 bg-black border-b border-line/40 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <motion.div
          variants={fadeIn('up', 0.1, 0.6)}
          initial="hidden"
          whileInView={isStarted ? "show" : "hidden"}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold mb-4 block">
            DOVE OPERIAMO
          </span>
          <h2 className="font-display text-2xl md:text-3xl text-ivory font-medium">
            Le nostre location principali
          </h2>
        </motion.div>

        {/* Modern Asymmetric / Elegant Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {cities.map((city, idx) => (
            <motion.div 
              key={city.name}
              variants={fadeIn('up', 0.15 * idx, 0.6)}
              initial="hidden"
              whileInView={isStarted ? "show" : "hidden"}
              viewport={{ once: true, margin: "-50px" }}
              className="group relative bg-charcoal border border-line hover:border-gold/50 rounded-sm p-8 transition-all duration-500 flex flex-col justify-between aspect-[3/4] shadow-lg hover:-translate-y-1 overflow-hidden"
            >
              {/* City photo background */}
              <div className="absolute inset-0 z-0 bg-black/30 group-hover:scale-105 transition-all duration-750">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
              </div>

              {/* Pin Icon and Step */}
              <div className="relative z-20 flex justify-between items-start">
                <div className="w-10 h-10 rounded-full border border-line bg-black/50 flex items-center justify-center group-hover:border-gold/30 group-hover:bg-gold/5 transition-all duration-500">
                  <MapPin className="w-4 h-4 text-gold/70 group-hover:text-gold transition-colors duration-500" />
                </div>
                <span className="font-display italic text-lg text-gold/30 group-hover:text-gold/50 transition-colors">
                  0{idx + 1}.
                </span>
              </div>

              {/* Text content */}
              <div className="relative z-20 mt-8">
                <span className="font-sans text-[10px] uppercase tracking-wider text-muted mb-1 block">
                  {city.details}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-medium text-ivory mb-3 group-hover:text-gold transition-colors duration-500">
                  {city.name}
                </h3>
                <p className="font-sans text-xs md:text-sm text-muted group-hover:text-ivory transition-colors duration-500 leading-relaxed">
                  {city.desc}
                </p>
              </div>

              {/* Subtle accent line at the bottom */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-line group-hover:bg-gold/40 transition-colors duration-500 z-20" />
            </motion.div>
          ))}
        </div>


        {/* Bottom Editorial Callout */}
        <div className="mt-16 pt-8 border-t border-line/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <p className="font-sans text-sm md:text-base text-muted leading-relaxed max-w-[650px]">
            …e in tutta Italia, ovunque desideriate portare un intrattenimento indimenticabile.
          </p>

          <div className="flex items-center gap-3">
            <span className="font-sans text-[10px] text-muted tracking-widest uppercase">DISPONIBILITÀ TRASFERTE</span>
            <div className="flex items-center -space-x-1" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-gold border border-black animate-ping" />
              <span className="w-2 h-2 rounded-full bg-gold border border-black" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
