/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Sparkles, ShieldAlert, BadgeCheck, CheckCircle } from 'lucide-react';
import { differencesData } from '../data';

export default function WhyUs() {
  return (
    <section
      id="about"
      className="bg-linen py-20 border-b border-divider scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Why Us Header */}
        <div id="why-us-header" className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="why-us-section-tag"
            className="font-sans text-[11px] font-bold tracking-[0.18em] text-rose uppercase inline-block mb-3"
          >
            ✦ THE CHRISTCHURCH DIFFERENCE
          </span>
          <h2
            id="why-us-heading"
            className="font-serif text-4xl md:text-5xl lg:text-[52px] text-espresso leading-tight tracking-tight mb-4"
          >
            A salon that genuinely cares.
          </h2>
          <p
            id="why-us-subtext"
            className="font-sans text-muted text-[15px] leading-relaxed"
          >
            We believe some things are worth doing properly. Our community trusts us because we don't rush, we don't cut corners, and we treatment you like family.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div
          id="why-us-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 text-left"
        >
          {differencesData.map((item) => {
            return (
              <div
                id={`difference-card-${item.id}`}
                key={item.id}
                className="bg-cream rounded-[20px] p-8 shadow-[0_4px_28_percent_rgba(0,0,0,0.06)] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col items-start"
              >
                {/* Custom Icon Container */}
                <div className="w-14 h-14 rounded-full bg-linen flex items-center justify-center text-rose mb-6 shadow-sm border border-divider">
                  {item.iconName === 'fuss' && <Heart size={24} className="stroke-[1.5]" />}
                  {item.iconName === 'premium' && <Sparkles size={24} className="stroke-[1.5]" />}
                  {item.iconName === 'clean' && <CheckCircle size={24} className="stroke-[1.5]" />}
                </div>

                {/* Card Heading */}
                <h3 className="font-serif font-bold text-xl md:text-2xl text-espresso tracking-tight mb-3">
                  {item.heading}
                </h3>

                {/* Copy Text */}
                <p className="font-sans text-muted text-sm leading-relaxed font-light">
                  {item.copy}
                </p>
              </div>
            );
          })}
        </div>

        {/* Extra aesthetic badge for warmth */}
        <div id="difference-quote-box" className="mt-16 text-center">
          <p className="font-serif italic text-rose text-base md:text-lg max-w-xl mx-auto">
            "We treat your hands with the same care and precision we would expect on our very own. We use only high-end, damage-free removal techniques so that your nails grow healthier with each visit."
          </p>
          <span className="font-sans text-[10px] tracking-wider text-muted uppercase block mt-2 font-medium">
            — THE CHRISTCHURCH SALON GUARANTEE
          </span>
        </div>

      </div>
    </section>
  );
}
