/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Compass, Instagram, MapPin, Sparkles, Star } from 'lucide-react';

export default function HeroSection({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section
      id="home"
      className="relative pt-24 md:pt-32 pb-16 overflow-hidden bg-linen"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Copy and Actions */}
          <motion.div
            id="hero-left-content"
            className="md:col-span-7 flex flex-col items-start text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Small pill badge */}
            <div
              id="hero-badge"
              className="inline-flex items-center space-x-1.5 border border-rose bg-linen text-rose font-sans text-[11px] font-bold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full mb-6 shadow-sm"
            >
              <Sparkles size={11} className="text-rose animate-pulse" />
              <span>CHRISTCHURCH'S FAVOURITE NAIL SPA</span>
            </div>

            {/* Hero Headline */}
            <h1
              id="hero-title"
              className="font-serif font-light text-espresso text-5xl sm:text-6xl md:text-7xl lg:text-[76px] leading-[1.06] tracking-tight mb-8"
            >
              Where every visit<br />
              feels like a treat,<br />
              and <span className="text-rose italic font-normal">every set tells</span><br />
              <span className="text-rose italic font-normal">your story.</span>
            </h1>

            {/* Body Copy */}
            <p
              id="hero-body-paragraph"
              className="font-sans text-muted text-base md:text-[17px] leading-relaxed max-w-[480px] mb-8"
            >
              We're the salon people find once — and never leave. Come for the nails, stay for the warmth, the care, and the feeling that someone here is genuinely delighted to see you.
            </p>

            {/* CTA Row */}
            <div id="hero-cta-buttons" className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                id="hero-primary-cta"
                onClick={onBookClick}
                className="bg-sage hover:bg-[#4A6358]/90 text-white font-sans text-xs font-bold tracking-[0.15em] px-8 py-4 rounded-full text-center hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                BOOK YOUR APPOINTMENT
              </button>
              <a
                id="hero-secondary-cta"
                href="#services"
                className="border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso/5 font-sans text-xs font-bold tracking-[0.15em] px-8 py-4 rounded-full text-center transition-all duration-200 cursor-pointer"
              >
                EXPLORE SERVICES
              </a>
            </div>
          </motion.div>          {/* Right Column - Beautiful Arched Image Stack */}
          <motion.div
            id="hero-right-visuals"
            className="md:col-span-12 lg:col-span-5 relative mt-6 lg:mt-0 px-4 md:px-0 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          >
            {/* Large arched image frame */}
            <div id="hero-main-arch" className="relative w-full max-w-[390px] md:max-w-[420px] z-0">
              <div className="arched-frame overflow-hidden aspect-[4/5.4] shadow-2xl border-4 border-cream bg-cream relative">
                {/* Image */}
                <img
                  id="hero-arch-img"
                  src="/images/hero-main.jpg"
                  alt="Elegant manicure close up work"
                  className="w-full h-full object-cover hover:scale-105 duration-700 transition-transform origin-bottom"
                  referrerPolicy="no-referrer"
                />

                {/* Aesthetic radial points grid overlay from Artistic Flair design theme */}
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none" 
                  style={{
                    backgroundImage: 'radial-gradient(circle at 50% 50%, #C9897A 1px, transparent 1px)',
                    backgroundSize: '12px 12px'
                  }}
                />

                {/* Delicate Artistic Flair labels inside the arch */}
                <div className="absolute bottom-6 left-6 right-6 z-10 text-left bg-gradient-to-t from-espresso/80 via-espresso/40 to-transparent p-5 rounded-b-lg">
                  <div className="flex space-x-1.5 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cream opacity-50"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cream opacity-50"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cream opacity-50"></div>
                  </div>
                  <h3 className="font-serif text-2xl italic text-white leading-tight font-light">
                    Artistry in<br />every detail.
                  </h3>
                </div>
              </div>

              {/* Small floating circular portrait photo at the top-right corner of the arch */}
              <div
                id="hero-floating-stylist"
                className="absolute top-10 -right-4 md:-right-8 w-28 h-28 rounded-full bg-cream p-1 shadow-lg border border-divider overflow-hidden z-20"
              >
                <img
                  id="hero-stylist-portrait"
                  src="/images/hero-stylist.jpg"
                  alt="Boutique nail therapist clinician portrait"
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating review card in Sage Green overlapping bottom-left */}
              <div
                id="hero-floating-review"
                className="absolute -bottom-8 -left-4 md:-bottom-10 md:-left-8 bg-sage text-white p-6 rounded-[20px] shadow-2xl max-w-[270px] z-10 transition-transform duration-300 hover:-translate-y-1"
              >
                <div id="hero-review-stars" className="flex items-center space-x-0.5 text-xs mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="#C9897A" stroke="#C9897A" className="text-rose" />
                  ))}
                </div>
                <p id="hero-review-text" className="font-serif italic text-white text-[13.5px] leading-relaxed mb-3">
                  "I've been coming since the day they opened and haven't gone anywhere else since."
                </p>
                <span id="hero-review-attrib" className="font-sans text-[10px] tracking-wider text-linen/80 block uppercase font-medium">
                  — Ebony · Google Review
                </span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Hero bottom info strip */}
        <div
          id="hero-bottom-strip"
          className="border-t border-divider mt-20 md:mt-24 pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-left"
        >
          {/* Col 1 */}
          <div id="info-strip-col1" className="flex items-start space-x-3">
            <div className="p-2.5 bg-cream rounded-full text-rose shadow-sm">
              <MapPin size={16} />
            </div>
            <div>
              <h5 className="font-sans text-[11px] font-bold tracking-[0.15em] text-rose uppercase mb-1">
                FIND US
              </h5>
              <a
                href="https://maps.app.goo.gl/awRy7HiBR3kow6PV7"
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif font-semibold text-lg text-espresso hover:text-rose transition-colors"
                referrerPolicy="no-referrer"
              >
                46 High St, Christchurch
              </a>
              <p className="font-sans text-xs text-muted mt-0.5">Dorset, BH23 1BN, UK</p>
            </div>
          </div>

          {/* Col 2 */}
          <div id="info-strip-col2" className="flex items-start space-x-3 border-t md:border-t-0 md:border-l border-divider pt-6 md:pt-0 md:pl-8">
            <div className="p-2.5 bg-cream rounded-full text-rose shadow-sm">
              <Instagram size={16} />
            </div>
            <div>
              <h5 className="font-sans text-[11px] font-bold tracking-[0.15em] text-rose uppercase mb-1">
                FOLLOW OUR WORK
              </h5>
              <a
                href="https://www.instagram.com/christchurchnailsspa/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif font-semibold text-lg text-espresso hover:text-rose transition-colors"
                referrerPolicy="no-referrer"
              >
                @christchurchnailsspa
              </a>
              <p className="font-sans text-xs text-muted mt-0.5">Inspo & live availability</p>
            </div>
          </div>

          {/* Col 3 */}
          <div id="info-strip-col3" className="flex items-start space-x-3 border-t md:border-t-0 md:border-l border-divider pt-6 md:pt-0 md:pl-8">
            <div className="p-2.5 bg-cream rounded-full text-rose shadow-sm">
              <Compass size={16} />
            </div>
            <div>
              <h5 className="font-sans text-[11px] font-bold tracking-[0.15em] text-rose uppercase mb-1">
                YOU'RE ALWAYS WELCOME
              </h5>
              <span className="font-serif font-semibold text-lg text-espresso block">
                Walk-ins & Bookings
              </span>
              <p className="font-sans text-xs text-muted mt-0.5">Open Mon–Sat 9am–6pm</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
