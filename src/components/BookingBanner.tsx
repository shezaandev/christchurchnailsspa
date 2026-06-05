/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Mail, MapPin, Calendar, HelpCircle } from 'lucide-react';

export default function BookingBanner({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section
      id="contact"
      className="relative bg-linen py-24 overflow-hidden border-b border-divider scroll-mt-16"
    >
      {/* Absolute background floral/dot pattern overlay */}
      <div className="absolute inset-0 floral-dots-pattern pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-5 md:px-8 text-center z-10 flex flex-col items-center">
        
        {/* Banner Label */}
        <span
          id="booking-banner-label"
          className="font-sans text-[11px] font-bold tracking-[0.18em] text-rose uppercase inline-block mb-4"
        >
          ✦ READY WHEN YOU ARE
        </span>

        {/* Cormorant Garamond display title */}
        <h2
          id="booking-banner-title"
          className="font-serif text-4xl sm:text-5xl md:text-[58px] text-espresso leading-tight tracking-tight max-w-3xl mb-6"
        >
          "Life's too short for nails you don't love."
        </h2>

        {/* Warm body caption */}
        <p
          id="booking-banner-body"
          className="font-sans text-muted text-base md:text-[17px] leading-relaxed max-w-2xl mb-10 font-light"
        >
          Pop in, call ahead, or book online. We welcome walk-ins and appointments alike — and we promise you'll leave happier than when you arrived.
        </p>

        {/* Dynamic call to action buttons row */}
        <div
          id="booking-action-buttons"
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14"
        >
          <button
            id="book-appointment-btn"
            onClick={onBookClick}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-sage hover:bg-sage/90 text-white font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-4.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <Calendar size={14} />
            <span>BOOK AN APPOINTMENT</span>
          </button>
          <a
            id="call-us-now-btn"
            href="tel:07455749669"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 border border-espresso/30 text-espresso hover:border-espresso hover:bg-espresso/5 font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-4.5 rounded-full transition-all duration-200 cursor-pointer"
          >
            <Phone size={14} />
            <span>CALL US NOW</span>
          </a>
        </div>

        {/* Divider */}
        <div className="w-full max-w-xs border-t border-divider mb-10" />

        {/* High contrast structured address bar */}
        <div
          id="booking-contact-strip"
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-sm text-espresso font-medium font-sans text-center md:text-left"
        >
          {/* Location link */}
          <a
            id="contact-strip-location"
            href="https://maps.app.goo.gl/awRy7HiBR3kow6PV7"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2.5 hover:text-rose transition-colors"
            referrerPolicy="no-referrer"
          >
            <MapPin size={16} className="text-rose shrink-0" />
            <span className="tracking-wide">46 High St, Christchurch, BH23 1BN</span>
          </a>

          {/* Bullet dot */}
          <span className="hidden md:inline text-rose/50">•</span>

          {/* Telephone link */}
          <a
            id="contact-strip-phone"
            href="tel:07455749669"
            className="flex items-center space-x-2.5 hover:text-rose transition-colors"
          >
            <Phone size={16} className="text-rose shrink-0" />
            <span className="tracking-wide">07455 749669</span>
          </a>

          {/* Bullet dot */}
          <span className="hidden md:inline text-rose/50">•</span>

          {/* Email link */}
          <a
            id="contact-strip-email"
            href="mailto:christchurchnailsspa@gmail.com"
            className="flex items-center space-x-2.5 hover:text-rose transition-colors"
          >
            <Mail size={16} className="text-rose shrink-0" />
            <span className="tracking-wide">christchurchnailsspa@gmail.com</span>
          </a>
        </div>

      </div>
    </section>
  );
}
