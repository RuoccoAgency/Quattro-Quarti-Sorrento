import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../lib/motion';


export default function Events({ isStarted }) {
  const eventTypes = [
    {
      id: 1,
      title: "Matrimoni",
      image: "/images/wedding.png",
      description: "La colonna sonora perfetta, dalla cerimonia all'ultimo ballo.",
      // Abstract SVG representing ceremony/reception (rings/chords)
      svgBg: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="65" r="25" stroke="#C8A253" strokeWidth="0.5" strokeOpacity="0.2" />
          <circle cx="50" cy="65" r="35" stroke="#C8A253" strokeWidth="0.5" strokeOpacity="0.1" />
          <path d="M10 120 Q 50 140 90 120" stroke="#C8A253" strokeWidth="0.5" strokeOpacity="0.3" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Eventi Privati",
      image: "/images/private.png",
      description: "Anniversari, feste e ricorrenze, con la giusta atmosfera.",
      // Abstract SVG representing celebration/beats
      svgBg: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="20" y1="30" x2="20" y2="120" stroke="#C8A253" strokeWidth="0.25" strokeOpacity="0.15" />
          <line x1="50" y1="20" x2="50" y2="130" stroke="#C8A253" strokeWidth="0.25" strokeOpacity="0.15" />
          <line x1="80" y1="40" x2="80" y2="110" stroke="#C8A253" strokeWidth="0.25" strokeOpacity="0.15" />
          <circle cx="20" cy="80" r="4" fill="#C8A253" fillOpacity="0.2" />
          <circle cx="50" cy="50" r="5" fill="#C8A253" fillOpacity="0.3" />
          <circle cx="80" cy="95" r="3" fill="#C8A253" fillOpacity="0.2" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Eventi Aziendali & di Classe",
      image: "/images/corporate.png",
      description: "Gala ed eventi esclusivi, con un intrattenimento impeccabile.",
      // Abstract SVG representing corporate/gala (clean structures/arches)
      svgBg: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 40 L70 40 L70 120 L30 120 Z" stroke="#C8A253" strokeWidth="0.5" strokeOpacity="0.15" />
          <path d="M20 50 L80 50 L80 120 L20 120 Z" stroke="#C8A253" strokeWidth="0.5" strokeOpacity="0.1" />
          <path d="M40 20 L60 20 L60 120 L40 120 Z" stroke="#C8A253" strokeWidth="0.5" strokeOpacity="0.2" />
        </svg>
      )
    }
  ];

  return (
    <section id="eventi" className="relative py-20 bg-black border-b border-line/40">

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
            TIPOLOGIE DI EVENTO
          </span>
          <h2 className="title-section font-display font-medium text-ivory">
            Matrimoni e performance di classe
          </h2>
        </motion.div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {eventTypes.map((item, idx) => {
            const cardVariants = 
              idx === 0 ? fadeIn('right', 0.1, 0.8) :
              idx === 1 ? {
                hidden: { scale: 0.95, opacity: 0, y: 20 },
                show: { scale: 1, opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
              } :
              fadeIn('left', 0.1, 0.8);
            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                initial="hidden"
                whileInView={isStarted ? "show" : "hidden"}
                viewport={{ once: true, margin: "-50px" }}
                className="relative aspect-[3/4] border border-line bg-charcoal rounded-sm overflow-hidden group flex flex-col justify-end p-8 cursor-pointer hover:border-gold/50 transition-all duration-500 shadow-xl"
              >
              {/* Graphic background */}
              <div className="absolute inset-0 z-0 bg-black/30 group-hover:scale-105 transition-all duration-750">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-500"
                />
                {/* Subtle SVG overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {item.svgBg}
                </div>
              </div>

              {/* Top tiny label */}
              <div className="absolute top-6 left-6 z-10 flex items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-display italic text-lg text-gold/75">{item.id}.</span>
              </div>


              {/* Gradient shadow for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />


              {/* Card content */}
              <div className="relative z-20">
                {/* Gold line that slides up on hover */}
                <div className="w-10 h-[1.5px] bg-gold mb-4 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
                
                {/* Title */}
                <h3 className="font-display text-2xl font-medium text-ivory mb-2 group-hover:text-gold transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs md:text-sm text-muted leading-relaxed group-hover:text-ivory transition-colors duration-500">
                  {item.description}
                </p>
              </div>


            </motion.div>
          );})}

        </div>

      </div>
    </section>
  );
}
