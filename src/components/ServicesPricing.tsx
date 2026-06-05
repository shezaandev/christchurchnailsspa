/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Clock, HelpCircle, ArrowRight } from 'lucide-react';
import { servicesData } from '../data';

export default function ServicesPricing({ onBookClick }: { onBookClick: (id: string) => void }) {
  return (
    <section
      id="services"
      className="bg-linen py-20 border-b border-divider scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Section Header */}
        <div id="services-header" className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="services-section-tag"
            className="font-sans text-[11px] font-bold tracking-[0.18em] text-rose uppercase inline-block mb-3"
          >
            ✦ WHAT WE OFFER
          </span>
          <h2
            id="services-heading"
            className="font-serif text-4xl md:text-5xl lg:text-[52px] text-espresso leading-tight tracking-tight mb-4"
          >
            Nail Services <span className="text-rose italic font-normal">crafted around you</span>
          </h2>
          <p
            id="services-subtext"
            className="font-sans text-muted text-[15px] leading-relaxed"
          >
            Whether you're after a fresh set, a seasonal redesign, or just a long-overdue treat — we have the service, the skill, and the time to do it properly.
          </p>
        </div>

        {/* Subsection label */}
        <div id="services-subsection-badge" className="mb-8 text-left">
          <span className="font-sans text-[11px] font-bold tracking-[0.18em] text-rose uppercase border-b border-rose/30 pb-1.5 inline-block">
            ✦ CORE SERVICES — EXTENSIONS, GELS & MANICURES
          </span>
        </div>

        {/* 2-Column Responsive Card Grid */}
        <div
          id="services-card-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 text-left"
        >
          {servicesData.map((service) => {
            const isSignature = service.tag === 'SIGNATURE';
            const isPopular = service.tag === 'MOST POPULAR';
            const isGift = service.tag === 'GIFT IDEA';

            // Custom styling based on pills
            let pillColorClasses = 'bg-linen text-rose border border-rose/30';
            if (isSignature) {
              pillColorClasses = 'bg-rose text-white border border-rose';
            } else if (isPopular) {
              pillColorClasses = 'bg-sage text-white border border-sage';
            } else if (isGift) {
              pillColorClasses = 'bg-espresso text-linen border border-espresso';
            }

            return (
              <div
                id={`service-card-${service.id}`}
                key={service.id}
                className="bg-cream rounded-[20px] p-6 md:p-8 flex flex-col justify-between shadow-[0_4px_28px_rgba(0,0,0,0.06)] hover:shadow-xl hover:-translate-y-[5px] transition-all duration-200 ease-out group"
              >
                <div>
                  {/* Title and Price */}
                  <div className="flex justify-between items-baseline gap-4 mb-2">
                    <h3 className="font-serif font-bold text-xl md:text-2xl text-espresso tracking-tight group-hover:text-rose transition-colors duration-250">
                      {service.name}
                    </h3>
                    <span className="font-serif font-bold text-xl text-rose whitespace-nowrap">
                      {service.price}
                    </span>
                  </div>

                  {/* Duration and Pill Tag */}
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="flex items-center text-muted font-sans text-xs tracking-wider font-medium uppercase">
                      <Clock size={12} className="mr-1 text-muted/80" />
                      {service.duration}
                    </span>
                    <span className="text-[10px] font-semibold">·</span>
                    <span
                      className={`font-sans text-[9px] font-bold tracking-[0.12em] uppercase px-2.5 py-0.5 rounded-full inline-block ${pillColorClasses}`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  {/* Warm description */}
                  <p className="font-sans text-espresso/80 text-[14px] leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                {/* Card Footer row */}
                <div className="border-t border-divider pt-4 mt-auto flex justify-between items-center">
                  <span className="flex items-center text-[11px] font-sans text-muted tracking-wider uppercase font-semibold">
                    <HelpCircle size={11} className="mr-1 text-muted/70" />
                    Includes consultation
                  </span>
                  <button
                    onClick={() => onBookClick(service.id)}
                    className="font-sans text-[11px] font-bold tracking-[0.15em] text-rose uppercase inline-flex items-center group-hover:text-[#4A6358] transition-colors duration-200 cursor-pointer"
                  >
                    <span>BOOK NOW</span>
                    <ArrowRight size={13} className="ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
