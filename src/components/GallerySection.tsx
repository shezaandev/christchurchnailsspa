/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, Eye } from 'lucide-react';
import { galleryData } from '../data';

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="bg-linen py-20 border-b border-divider scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Gallery Header */}
        <div id="gallery-header" className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="gallery-section-tag"
            className="font-sans text-[11px] font-bold tracking-[0.18em] text-rose uppercase inline-block mb-3"
          >
            ✦ FOLLOW OUR WORK
          </span>
          <h2
            id="gallery-heading"
            className="font-serif text-4xl md:text-5xl lg:text-[52px] text-espresso leading-tight tracking-tight mb-4"
          >
            See what's <span className="text-rose italic font-normal">blooming</span> in the salon
          </h2>
          <p
            id="gallery-subtext"
            className="font-sans text-muted text-[15px] leading-relaxed"
          >
            Every photo is a real client, a real set, done right here in Christchurch. Follow along for new designs, live availability, and a daily dose of nail inspiration.
          </p>
        </div>

        {/* Pinterest Masonry Grid using system cols */}
        <div
          id="gallery-pinterest-masonry"
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance]"
        >
          {galleryData.map((item) => (
            <div
              id={`gallery-item-${item.id}`}
              key={item.id}
              className={`break-inside-avoid relative overflow-hidden rounded-2xl shadow-sm bg-cream group cursor-pointer border-4 border-cream`}
            >
              {/* Image & Aspect-Ratio wrapper */}
              <div className={`${item.aspectRatio} w-full overflow-hidden relative`}>
                <img
                  id={`gallery-img-${item.id}`}
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transform duration-500 transition-transform group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro hover overlay */}
                <div
                  id={`gallery-overlay-${item.id}`}
                  className="absolute inset-0 bg-espresso/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                >
                  <div className="bg-cream/95 text-espresso p-3.5 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <Eye size={18} className="text-espresso" />
                  </div>
                </div>
              </div>
              
              {/* Optional tiny elegant label for captioning */}
              <div className="p-4 bg-cream flex justify-between items-center">
                <span className="font-sans text-xs text-espresso font-semibold uppercase tracking-wider">
                  ✦ Client Set
                </span>
                <span className="font-sans text-[10px] text-muted italic">
                  Dorset, UK
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Centered below grid: Instagram pill Button */}
        <div id="gallery-instagram-btn-container" className="text-center mt-12">
          <a
            id="gallery-instagram-pill"
            href="https://www.instagram.com/christchurchnailsspa/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-sage hover:bg-sage/90 text-white font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-4 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            referrerPolicy="no-referrer"
          >
            <Instagram size={15} />
            <span>@CHRISTCHURCHNAILSSPA</span>
          </a>
        </div>

      </div>
    </section>
  );
}
