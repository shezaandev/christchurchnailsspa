/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

export default function Footer({ onBookClick }: { onBookClick: () => void }) {
  const currentYear = 2025; // As explicitly specified in the requested footer specs: "© 2025 ChristChurch Nails & Spa"

  return (
    <footer
      id="main-footer"
      className="bg-class-custom bg-sage text-linen pt-16 pb-12 transition-colors duration-250 select-none"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* 4-Column Responsive Grid */}
        <div id="footer-top-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-linen/10 text-left">
          
          {/* Column 1 - Brand */}
          <div id="footer-col-brand" className="space-y-4">
            <a id="footer-logo" href="#home" className="flex items-baseline space-x-1.5">
              <span className="font-serif font-semibold text-2xl text-cream tracking-normal">
                ChristChurch
              </span>
              <span className="font-serif italic text-rose font-light text-lg ml-0.5">
                Nails & Spa
              </span>
            </a>
            <p className="font-sans text-linen/75 text-[14px] leading-relaxed max-w-[260px] font-light">
              Where every visit feels like a treat, and every set tells your story.
            </p>
            
            {/* Visual Instagram Link Block */}
            <div className="pt-2">
              <a
                id="footer-insta-link"
                href="https://www.instagram.com/christchurchnailsspa/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-semibold tracking-wider hover:text-rose transition-colors uppercase text-cream/90"
                referrerPolicy="no-referrer"
              >
                <Instagram size={14} className="text-rose animate-pulse" />
                <span>@CHRISTCHURCHNAILSSPA</span>
              </a>
            </div>
          </div>

          {/* Column 2 - Navigate */}
          <div id="footer-col-navigate" className="flex flex-col space-y-3">
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-rose uppercase mb-2">
              NAVIGATE
            </h4>
            {['Home', 'Services', 'Gallery', 'Care', 'Reviews', 'About', 'Contact'].map((section) => (
              <a
                id={`footer-nav-${section.toLowerCase()}`}
                key={section}
                href={`#${section.toLowerCase()}`}
                className="font-sans text-xs tracking-wide text-linen/80 hover:text-rose transition-colors max-w-max"
              >
                {section}
              </a>
            ))}
          </div>

          {/* Column 3 - Services quick link list */}
          <div id="footer-col-services" className="flex flex-col space-y-2.5">
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-rose uppercase mb-2.5">
              SERVICES
            </h4>
            {[
              'Ombre Powder',
              'Builder Gel',
              'Acrylic Set',
              'SNS Dipping',
              'Spa Manicure',
              'Spa Pedicure',
              'Bespoke Nail Art',
              'Gift Vouchers',
            ].map((service) => (
              <a
                id={`footer-service-${service.toLowerCase().replace(/\s+/g, '-')}`}
                key={service}
                href="#services"
                className="font-sans text-xs tracking-wide text-linen/75 hover:text-rose transition-colors max-w-max"
              >
                {service}
              </a>
            ))}
          </div>

          {/* Column 4 - Visit Us */}
          <div id="footer-col-visit" className="space-y-4">
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.16em] text-rose uppercase mb-2">
              VISIT US & CONTACT
            </h4>
            <div className="space-y-3 text-xs text-linen/80 leading-relaxed font-sans font-light">
              
              <a
                id="footer-address"
                href="https://maps.app.goo.gl/awRy7HiBR3kow6PV7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-2.5 hover:text-cream transition-colors"
                referrerPolicy="no-referrer"
              >
                <MapPin size={13} className="text-rose shrink-0 mt-0.5" />
                <span>46 High St, Christchurch, Dorset, BH23 1BN</span>
              </a>

              <a id="footer-phone" href="tel:07455749669" className="flex items-center space-x-2.5 hover:text-cream transition-colors">
                <Phone size={13} className="text-rose shrink-0" />
                <span>07455 749669</span>
              </a>

              <div className="flex items-center space-x-2.5">
                <Clock size={13} className="text-rose shrink-0" />
                <span>Mon–Sat 9am–6pm</span>
              </div>

              {/* Extra warm line */}
              <div className="pt-2 border-t border-linen/10 font-sans text-[11px] uppercase tracking-wider text-rose font-medium">
                ✦ WALK-INS & BOOKINGS WELCOME
              </div>

            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div id="footer-bottom-bar" className="pt-8 flex flex-col sm:flex-row items-center justify-between font-sans text-[11px] text-linen/60 tracking-wider">
          <p id="footer-copyright-text">
            © {currentYear} ChristChurch Nails & Spa · All rights reserved.
          </p>
          <p id="footer-signature-text" className="flex items-center justify-center mt-2 sm:mt-0">
            <span>Designed with</span>
            <Heart size={10} className="mx-1 text-rose fill-rose animate-pulse" />
            <span>in Christchurch, Dorset</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
