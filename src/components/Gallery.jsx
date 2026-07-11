import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { fadeIn } from '../lib/motion';
import { galleryItems } from '../data/gallery';


export default function Gallery({ isStarted }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  // Prevent background scroll when lightbox is open
  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  // Slice the gallery items to show only the first 6 initially
  const displayedItems = showAll ? galleryItems : galleryItems.slice(0, 6);

  return (
    <section id="gallery" className="relative py-20 bg-black border-b border-line/40">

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
            GALLERY FOTOGRAFICA
          </span>
          <h2 className="title-section font-display font-medium text-ivory">
            Sul palco
          </h2>
        </motion.div>

        {/* Editorial Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance] box-border">
          {displayedItems.map((item, idx) => {
            const cardVariants = {
              hidden: { scale: 0.94, opacity: 0 },
              show: { 
                scale: 1, 
                opacity: 1, 
                transition: { 
                  duration: 0.6, 
                  delay: 0.05 * idx, 
                  ease: [0.25, 0.46, 0.45, 0.94] 
                } 
              }
            };
            return (
              <motion.div
                key={item.id}
                onClick={() => setSelectedIndex(galleryItems.findIndex(g => g.id === item.id))}
                variants={cardVariants}
                initial="hidden"
                whileInView={isStarted ? "show" : "hidden"}
                viewport={{ once: true, margin: "-50px" }}
                className="break-inside-avoid mb-4 group relative w-full overflow-hidden border border-line hover:border-gold bg-charcoal rounded-sm cursor-pointer transition-all duration-500 shadow-lg hover:shadow-[0_0_35px_5px_rgba(200,162,83,0.65)] hover:-translate-y-1 hover:scale-[1.01] z-20"
              >


              {/* Image Container */}
              <div className={`w-full ${item.aspect} relative overflow-hidden`}>
                <img
                  src={item.src}
                  alt={item.caption}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700 z-0"
                />
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
              </div>

              {/* Hover Dark Overlay and Caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-15 flex flex-col justify-end p-6">
                <span className="font-mono text-[9px] uppercase tracking-wider text-gold mb-1">
                  DETTAGLIO PERFORMANCE
                </span>
                <span className="font-display text-lg text-ivory font-medium">
                  {item.caption}
                </span>
                <span className="font-sans text-[11px] text-muted mt-1 uppercase tracking-wide">
                  Clicca per ingrandire
                </span>
              </div>

            </motion.div>
          );})}
        </div>

        {/* See All Photos Toggle Button */}
        {galleryItems.length > 6 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="font-sans text-xs font-semibold uppercase tracking-[0.15em] border border-line hover:border-gold text-ivory px-8 py-4 rounded-sm flex items-center gap-2 hover:bg-charcoal transition-all duration-300"
            >
              {showAll ? "Mostra meno foto" : "Vedi tutte le foto"}
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 text-muted hover:text-gold transition-colors duration-300 z-55 p-2 bg-charcoal/80 rounded border border-line"
              aria-label="Chiudi Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 text-muted hover:text-gold transition-colors duration-300 z-55 p-3 bg-charcoal/50 hover:bg-charcoal border border-line rounded-sm"
              aria-label="Immagine precedente"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 text-muted hover:text-gold transition-colors duration-300 z-55 p-3 bg-charcoal/50 hover:bg-charcoal border border-line rounded-sm"
              aria-label="Immagine successiva"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content Card */}
            <div className="max-w-4xl w-full flex flex-col items-center justify-center">
              
              {/* Main Visual Display */}
              <div className="relative aspect-[4/3] max-h-[70vh] w-full border border-gold/30 bg-charcoal rounded-sm overflow-hidden flex items-center justify-center">
                <img
                  src={galleryItems[selectedIndex].src}
                  alt={galleryItems[selectedIndex].caption}
                  className="w-full h-full object-contain z-10"
                />
                <div className="absolute inset-0 bg-black/50 z-0" />
              </div>

              {/* Description bar */}
              <div className="w-full text-center mt-6">
                <p className="font-mono text-[10px] text-gold uppercase tracking-widest">
                  FOTOGRAFIA DI SCENA (SLOT {selectedIndex + 1} DI {galleryItems.length})
                </p>
                <h3 className="font-display text-xl text-ivory mt-1">
                  {galleryItems[selectedIndex].caption}
                </h3>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
