/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function StickyNavigation({ onBookClick }: { onBookClick: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'HOME', href: '#home' },
    { label: 'SERVICES', href: '#services' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'CARE', href: '#care' },
    { label: 'REVIEWS', href: '#reviews' },
    { label: 'ABOUT', href: '#about' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 border-b ${
        scrolled
          ? 'bg-linen/95 backdrop-blur-md py-3 shadow-md border-divider'
          : 'bg-linen py-5 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
        {/* Logo Left */}
        <a id="logo-anchor" href="#home" className="flex items-baseline space-x-1 hover:opacity-90 transition-opacity">
          <span className="font-serif font-semibold text-2xl md:text-3xl text-espresso tracking-normal">
            ChristChurch
          </span>
          <span className="font-serif italic text-rose font-light text-lg md:text-xl ml-1.5">
            Nails & Spa
          </span>
        </a>

        {/* Nav Center - Desktop */}
        <div id="desktop-links" className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {menuItems.map((item) => (
            <a
              id={`nav-${item.label.toLowerCase()}`}
              key={item.label}
              href={item.href}
              className="font-sans text-xs font-semibold tracking-[0.16em] text-espresso hover:text-rose transition-colors duration-250 cursor-pointer"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA Right - Desktop */}
        <div id="desktop-cta" className="hidden md:block">
          <button
            id="desktop-book-btn"
            onClick={onBookClick}
            className="inline-flex items-center space-x-2 bg-sage hover:bg-sage/90 text-white font-sans text-xs font-bold tracking-[0.15em] px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 hover:shadow-md cursor-pointer"
          >
            <Phone size={13} className="mr-1" />
            <span>BOOK NOW</span>
          </button>
        </div>

        {/* Mobile Hamburger Menu Trigger */}
        <button
          id="mobile-menu-trigger"
          onClick={() => setIsOpen(true)}
          className="md:hidden p-2 text-espresso focus:outline-none cursor-pointer"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Full-Screen Overlay Menu */}
      <div
        id="mobile-overlay"
        className={`fixed inset-0 bg-linen z-50 flex flex-col justify-between p-6 transition-all duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex items-center justify-between border-b border-divider pb-4">
          <a id="mobile-logo" href="#home" onClick={() => setIsOpen(false)} className="flex items-baseline space-x-1">
            <span className="font-serif font-semibold text-2xl text-espresso">
              ChristChurch
            </span>
            <span className="font-serif italic text-rose text-lg ml-1">
              Nails & Spa
            </span>
          </a>
          <button
            id="mobile-menu-close"
            onClick={() => setIsOpen(false)}
            className="p-2 text-espresso focus:outline-none cursor-pointer"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Centered links */}
        <div id="mobile-links" className="flex flex-col items-center justify-center space-y-8 my-auto">
          {menuItems.map((item, idx) => (
            <a
              id={`mobile-nav-${item.label.toLowerCase()}`}
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="font-sans text-lg font-bold tracking-[0.2em] text-espresso hover:text-rose transition-colors duration-200"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Book Now at bottom */}
        <div id="mobile-cta-bottom" className="w-full pb-8">
          <button
            id="mobile-book-btn"
            onClick={() => {
              setIsOpen(false);
              onBookClick();
            }}
            className="block w-full text-center bg-sage hover:bg-sage/90 text-white font-sans text-sm font-bold tracking-[0.15em] py-4 rounded-full transition-all duration-200 hover:shadow-lg cursor-pointer"
          >
            BOOK NOW — 07455 749669
          </button>
        </div>
      </div>
    </nav>
  );
}
