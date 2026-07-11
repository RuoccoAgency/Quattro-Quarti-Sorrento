import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../lib/motion';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';


export default function Contact({ isStarted }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Matrimonio',
    date: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission success
    setSubmitted(true);
    // TODO: Send form data to /api/contact
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section id="contatti" className="relative py-20 bg-black overflow-hidden">

      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        
        {/* Asymmetric 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start mb-20">
          
          {/* Left Column (Info) */}
          <motion.div
            variants={fadeIn('right', 0.1, 0.6)}
            initial="hidden"
            whileInView={isStarted ? "show" : "hidden"}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 flex flex-col justify-start"
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold mb-6 block">
              PRENOTAZIONI
            </span>
            <h2 className="title-section font-display font-medium text-ivory mb-6 leading-tight">
              Prenota la musica del tuo evento
            </h2>
            <p className="font-sans text-muted text-base leading-relaxed mb-8">
              Raccontaci evento e data: ti diciamo subito la disponibilità e ti prepariamo una proposta su misura.
            </p>

            {/* Huge WhatsApp button */}
            <a
              href="https://wa.me/393394121973"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm font-semibold uppercase tracking-[0.12em] bg-gold text-black hover:bg-gold-light py-4 px-6 rounded-sm flex items-center justify-center gap-3 transition-all duration-300 w-full mb-10 shadow-lg"
            >
              <Phone className="w-5 h-5 fill-current" /> Scrivici su WhatsApp
            </a>

            {/* Structured details in Monospace */}
            <div className="space-y-6 pt-6 border-t border-line/60">
              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-gold mt-1 shrink-0" />
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-muted">SEDE PRINCIPALE</span>
                  <span className="font-mono text-xs text-ivory">Corso Italia 281, 80067 Sorrento (NA)</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-4 h-4 text-gold mt-1 shrink-0" />
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-muted">EMAIL DI CONTATTO</span>
                  <a href="mailto:quattroquartisorrento@gmail.com" className="font-mono text-xs text-ivory hover:text-gold transition-colors">
                    quattroquartisorrento@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Instagram className="w-4 h-4 text-gold mt-1 shrink-0" />
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-muted">SOCIAL MEDIA</span>
                  <div className="flex items-center gap-4 mt-1">
                    <a
                      href="https://www.instagram.com/quattroquartisorrento"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-ivory hover:text-gold transition-colors flex items-center gap-1.5"
                    >
                      Instagram
                    </a>
                    <span className="text-line text-xs">|</span>
                    <a
                      href="https://www.facebook.com/QuattroQuartiSorrento"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-ivory hover:text-gold transition-colors flex items-center gap-1.5"
                    >
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Form) */}
          <motion.div
            variants={fadeIn('left', 0.2, 0.6)}
            initial="hidden"
            whileInView={isStarted ? "show" : "hidden"}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7"
          >
            <div className="bg-charcoal border border-line rounded-sm p-6 md:p-10 shadow-2xl relative">
              {submitted ? (
                <div className="py-16 text-center">
                  <div className="flex flex-col justify-center items-center border border-gold w-14 h-14 rounded bg-black/50 select-none mb-6 mx-auto">
                    <span className="font-mono text-base font-bold text-gold leading-none">4</span>
                    <span className="w-8 h-[1px] bg-gold my-[2px]"></span>
                    <span className="font-mono text-base font-bold text-gold leading-none">4</span>
                  </div>
                  <h3 className="font-display text-2xl text-ivory mb-2">Grazie!</h3>
                  <p className="font-sans text-muted">Ti risponderemo al più presto.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Surname */}
                  <div className="flex flex-col">
                    <label htmlFor="name" className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted mb-2">
                      Nome e cognome *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-black/60 border border-line text-ivory focus:border-gold rounded-sm px-4 py-3 text-sm focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  {/* Contact Row (Email and Phone) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="email" className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-black/60 border border-line text-ivory focus:border-gold rounded-sm px-4 py-3 text-sm focus:outline-none transition-colors duration-300"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="phone" className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted mb-2">
                        Telefono *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="bg-black/60 border border-line text-ivory focus:border-gold rounded-sm px-4 py-3 text-sm focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Dropdown & Date Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label htmlFor="eventType" className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted mb-2">
                        Tipo di evento
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className="bg-black/60 border border-line text-ivory focus:border-gold rounded-sm px-4 py-3.5 text-sm focus:outline-none transition-colors duration-300 appearance-none"
                      >
                        <option value="Matrimonio">Matrimonio</option>
                        <option value="Evento privato">Evento privato</option>
                        <option value="Evento aziendale">Evento aziendale</option>
                        <option value="Altro">Altro</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="date" className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted mb-2">
                        Data evento *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="bg-black/60 border border-line text-ivory focus:border-gold rounded-sm px-4 py-3.5 text-sm focus:outline-none transition-colors duration-300 color-scheme-dark"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col">
                    <label htmlFor="message" className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted mb-2">
                      Messaggio
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-black/60 border border-line text-ivory focus:border-gold rounded-sm px-4 py-3 text-sm focus:outline-none transition-colors duration-300 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="font-sans text-xs font-semibold uppercase tracking-[0.12em] bg-gold text-black hover:bg-gold-light py-4 px-8 rounded-sm w-full transition-all duration-300"
                  >
                    Invia richiesta
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>

        {/* Map Embed (Sleek dark color-filtered map) */}
        <motion.div
          variants={fadeIn('up', 0.3, 0.6)}
          initial="hidden"
          whileInView={isStarted ? "show" : "hidden"}
          viewport={{ once: true }}
          className="w-full aspect-[21/9] min-h-[300px] border border-line rounded-sm overflow-hidden relative shadow-lg"
        >
          <iframe
            src="https://maps.google.com/maps?q=Corso%20Italia%20281,%20Sorrento&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ filter: "invert(90%) contrast(90%) hue-rotate(180deg) brightness(85%)", border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Mappa di Sorrento Corso Italia 281"
          />
        </motion.div>


      </div>
    </section>
  );
}
