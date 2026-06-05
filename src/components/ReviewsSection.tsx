/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star } from 'lucide-react';
import { reviewsData } from '../data';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-linen py-20 border-b border-divider scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        
        {/* Reviews Header */}
        <div id="reviews-header" className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="reviews-section-tag"
            className="font-sans text-[11px] font-bold tracking-[0.18em] text-rose uppercase inline-block mb-3"
          >
            ✦ WHAT OUR CLIENTS SAY
          </span>
          <h2
            id="reviews-heading"
            className="font-serif text-3xl md:text-5xl lg:text-[48px] text-espresso leading-tight tracking-tight mb-4"
          >
            "Words that mean more than any advert."
          </h2>
          <p
            id="reviews-subtext"
            className="font-sans text-muted text-[15px] leading-relaxed"
          >
            Don't just take our word for it. Here is the feedback that makes us smile, from the wonderful people who support our local Christchurch boutique.
          </p>
        </div>

        {/* 4 Cards Grid - Sage Background, White Text */}
        <div
          id="reviews-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-left"
        >
          {reviewsData.map((review) => {
            return (
              <div
                id={`customer-review-${review.id}`}
                key={review.id}
                className="bg-sage text-white p-6 md:p-7 rounded-2xl shadow-md hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars - utilizing high contrast rose/gold stars */}
                  <div className="flex items-center space-x-0.5 text-xs mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={13} fill="#C9897A" stroke="#C9897A" className="text-rose" />
                    ))}
                  </div>

                  {/* Verbatim quote text */}
                  <p className="font-serif italic text-white/95 text-[14px] leading-relaxed font-light mb-6">
                    "{review.text}"
                  </p>
                </div>

                {/* Author attribution info */}
                <div className="border-t border-white/10 pt-4 mt-auto">
                  <span className="font-sans text-xs font-semibold text-linen block truncate">
                    {review.author}
                  </span>
                  {review.role && (
                    <span className="font-sans text-[10px] tracking-wider text-white/75 uppercase font-medium block mt-0.5">
                      {review.role}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Google validation footer subtext */}
        <div id="reviews-trust-validation" className="mt-12 text-center">
          <p className="font-sans text-xs text-muted tracking-wide font-medium">
            Reviews sourced from Google · <span className="text-rose font-bold">5.0 ★</span> Average Rating (Christchurch, Dorset)
          </p>
        </div>

      </div>
    </section>
  );
}
