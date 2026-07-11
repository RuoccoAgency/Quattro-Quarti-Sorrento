import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../lib/motion';
import { Play, ExternalLink, Music } from 'lucide-react';


import { videos } from '../data/videos';

// Custom YouTube logo with red capsule and white play triangle
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837z"
      fill="#FF0000"
    />
    <polygon points="9.545,8.834 15.818,12 9.545,15.166" fill="#FFFFFF" />
  </svg>
);

export default function Showreel({ isStarted }) {
  const [activeVideo, setActiveVideo] = useState({
    id: videos.main.id,
    title: videos.main.title,
    category: videos.main.category,
    duration: videos.main.duration,
  });

  const [subVideos, setSubVideos] = useState(videos.subs);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSwapVideo = (index) => {
    const clickedVideo = subVideos[index];
    const previousActive = { ...activeVideo };

    // Set the clicked sub-video as active
    setActiveVideo({
      id: clickedVideo.id,
      title: clickedVideo.title,
      category: clickedVideo.category,
      duration: clickedVideo.duration,
    });

    // Move the previously active video into the clicked thumbnail slot
    const updatedSubs = [...subVideos];
    updatedSubs[index] = previousActive;
    setSubVideos(updatedSubs);

    // Auto-play the swapped active video
    setIsPlaying(true);
  };

  const zoomIn = {
    hidden: { scale: 0.96, opacity: 0 },
    show: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  };

  return (
    <section id="video" className="relative py-20 bg-black border-b border-line/40">

      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        
        {/* Header (Asymmetric Layout) */}
        <motion.div
          variants={fadeIn('right', 0.1, 0.6)}
          initial="hidden"
          whileInView={isStarted ? "show" : "hidden"}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold mb-4 block">
            GUARDA E ASCOLTA
          </span>
          <h2 className="title-section font-display font-medium text-ivory">
            Il nostro sound, dal vivo
          </h2>
        </motion.div>

        {/* Video Player Box */}
        <motion.div
          variants={zoomIn}
          initial="hidden"
          whileInView={isStarted ? "show" : "hidden"}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-[1000px] mx-auto"
        >

          {/* Main 16:9 Showcase Frame */}
          <div className="relative aspect-[16/9] w-full border border-gold/40 bg-charcoal rounded-sm overflow-hidden shadow-2xl group">
            {isPlaying ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                title={activeVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              // Facade Overlay (Thumb + Play Button Stacking)
              <div 
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 w-full h-full cursor-pointer group"
              >
                {/* Background image from YouTube Thumbnail API */}
                <img
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-[1.02] group-hover:opacity-50 transition-all duration-700 z-0"
                  src={`https://img.youtube.com/vi/${activeVideo.id}/maxresdefault.jpg`}
                  alt={activeVideo.title}
                  onError={(e) => {
                    // Fallback to high quality placeholder if maxres is unavailable
                    e.target.src = `https://img.youtube.com/vi/${activeVideo.id}/hqdefault.jpg`;
                  }}
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />

                {/* Custom Play Button Design (Centered Flex Container) */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-black/60 border border-gold text-gold flex items-center justify-center group-hover:scale-110 group-hover:bg-gold group-hover:text-black transition-all duration-300 shadow-2xl">
                    <Play className="w-6 h-6 fill-current translate-x-[2px]" />
                  </div>
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-ivory bg-black/80 px-3 py-1.5 rounded-sm border border-line">
                    AVVIA PERFORMANCE
                  </span>
                </div>
              </div>
            )}

          </div>

          {/* Sub-thumbnails (2 items row below showcase) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {subVideos.map((vid, idx) => (
              <div
                key={vid.id}
                onClick={() => handleSwapVideo(idx)}
                className="relative aspect-[16/9] border rounded-sm overflow-hidden cursor-pointer group transition-all duration-300 border-line hover:border-gold/60"
              >
                {/* Video Image */}
                <img
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-85 transition-opacity duration-300"
                  src={`https://img.youtube.com/vi/${vid.id}/hqdefault.jpg`}
                  alt={vid.title}
                />

                {/* Left/Bottom title overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent z-10" />
                <div className="absolute bottom-3 left-4 right-4 z-20 flex flex-col">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-gold mb-1">
                    {vid.category}
                  </span>
                  <span className="font-sans text-xs md:text-sm font-medium text-ivory line-clamp-1 group-hover:text-gold transition-colors duration-300">
                    {vid.title}
                  </span>
                </div>

                {/* Duration indicator */}
                <span className="absolute top-2 right-2 bg-black/80 font-mono text-[9px] px-2 py-0.5 rounded-sm border border-line text-muted z-20">
                  {vid.duration}
                </span>

                {/* Tiny Play icon */}
                <div className="absolute top-3 left-3 bg-black/60 border border-gold/40 p-1.5 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Play className="w-3 h-3 text-gold fill-current" />
                </div>
              </div>
            ))}
          </div>

          {/* Call-to-action button to external YouTube channel */}
          <div className="mt-16 flex justify-center">
            <a
              href="https://www.youtube.com/channel/UCUOjOt8XqpbTB2HsTnR6GHw"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs font-semibold uppercase tracking-[0.15em] border border-line hover:border-gold text-ivory px-8 py-4 rounded-sm flex items-center gap-2 hover:bg-charcoal transition-all duration-300"
            >
              Visita il Canale YouTube <YoutubeIcon />
            </a>
          </div>

        </motion.div>

      </div>
    </section>

  );
}
