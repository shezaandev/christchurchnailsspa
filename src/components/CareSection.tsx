/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar } from 'lucide-react';

interface CareSectionProps {
  onBookClick: () => void;
}

export default function CareSection({ onBookClick }: CareSectionProps) {
  const cards = [
    {
      id: 'care-card-1',
      icon: '🕐',
      title: 'The first 24 hours matter most',
      bullets: [
        'Avoid soaking your hands in water — no long baths, washing up, or swimming',
        'Don\'t pick, peel, or scratch at your nails — even if something feels slightly lifted',
        'Keep your hands away from excessive heat like saunas or steam rooms',
        'Avoid applying any creams or oils directly onto the nail surface until fully set',
      ],
    },
    {
      id: 'care-card-2',
      icon: '✨',
      title: 'Small habits, longer-lasting nails',
      bullets: [
        'Always wear gloves when washing up, cleaning, or using household chemicals',
        'Push back your cuticles gently after a shower when skin is soft — never cut them yourself',
        'Moisturise your hands and cuticles daily with a good hand cream or cuticle oil',
        'Use your fingertips to type and handle things — not the tips of your nails',
      ],
    },
    {
      id: 'care-card-3',
      icon: '💧',
      title: 'What to put on, what to leave off',
      bullets: [
        'Apply cuticle oil every evening — it keeps both the nail and surrounding skin healthy',
        'Use a non-acetone remover if touching up polish at home',
        'Avoid acetone-based products entirely on gel or acrylic sets',
        'A weekly coat of clear top coat can extend the life of your set significantly',
      ],
    },
    {
      id: 'care-card-4',
      icon: '🛠',
      title: "Don't panic — we're here",
      bullets: [
        'If a nail lifts or breaks within a few days of your appointment, call us — we\'ll sort it',
        'Never try to force a lifted nail back down or glue it yourself at home',
        'Avoid filing the sides of extensions yourself as this can weaken the structure',
        'If you notice any unusual redness or irritation, remove the product and get in touch',
      ],
    },
    {
      id: 'care-card-5',
      icon: '📅',
      title: 'Stay on top of your maintenance',
      bullets: [
        'Gel and acrylic sets typically need infilling every 2–3 weeks',
        'Leaving it longer than 4 weeks can cause lifting, breakage, and stress on the natural nail',
        'Book your infill before you leave the salon to keep your preferred time slot',
        'Regular maintenance appointments are always shorter and cheaper than a full new set',
      ],
    },
    {
      id: 'care-card-6',
      icon: '🌿',
      title: 'Give your natural nails some love too',
      bullets: [
        'Take occasional breaks between sets to let your natural nail breathe and recover',
        'Eat a balanced diet rich in biotin, zinc, and protein — it genuinely makes a difference',
        'Stay hydrated — dry nails are brittle nails',
        'If your natural nails feel weak or thin, mention it at your next appointment and we\'ll advise',
      ],
    },
  ];

  return (
    <section
      id="care"
      className="py-24 bg-linen/50 border-t border-b border-divider relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div id="care-header" className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold tracking-[0.2em] text-[#4A6358] uppercase block mb-3.5">
            ✦ AFTERCARE ADVICE
          </span>
          <h2 className="font-serif italic text-rose text-4xl sm:text-5xl lg:text-[52px] leading-tight font-light mb-5">
            Keep your nails looking perfect
          </h2>
          <p className="font-sans text-muted text-[15px] sm:text-base leading-relaxed font-light">
            A little care goes a long way. Follow these simple tips after your appointment and your nails will stay beautiful, strong, and fresh for as long as possible.
          </p>
        </div>

        {/* CARE CARDS GRID */}
        <div
          id="care-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center"
        >
          {cards.map((card, idx) => (
            <motion.div
              id={card.id}
              key={card.id}
              className="bg-white rounded-[20px] p-7 md:p-8 flex flex-col items-start text-left shadow-[0_4px_28px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_36px_rgba(0,0,0,0.11)] border border-divider/40 group origin-bottom"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              {/* Sage Green Tint Background Circle with Icon */}
              <div
                id={`${card.id}-icon-container`}
                className="w-14 h-14 rounded-full bg-[#4A6358]/10 flex items-center justify-center text-[26px] mb-6 select-none shadow-inner"
              >
                {card.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif text-[22px] tracking-tight text-espresso font-bold mb-4 leading-snug group-hover:text-[#4A6358] transition-colors duration-250">
                {card.title}
              </h3>

              {/* Bullet Points */}
              <ul className="space-y-3.5 w-full mt-1.5">
                {card.bullets.map((bullet, bulletIdx) => (
                  <li
                    key={bulletIdx}
                    className="font-sans text-[15px] text-muted leading-relaxed flex items-start"
                  >
                    <span className="text-rose mr-2.5 mt-1 select-none text-[11px] shrink-0 font-bold">✦</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* BOTTOM BANNER */}
        <motion.div
          id="care-bottom-banner"
          className="mt-16 md:mt-20 max-w-4xl mx-auto bg-linen border border-divider/65 p-8 md:p-12 rounded-[24px] text-center relative overflow-hidden shadow-sm"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Subtle floral dot pattern helper in visual code */}
          <div className="absolute inset-0 floral-dots-pattern pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h3 className="font-serif italic text-espresso text-2xl sm:text-3xl lg:text-[34px] leading-tight font-light">
              "Still have a question? We love hearing from you."
            </h3>
            <p className="font-sans text-muted text-sm sm:text-[15px] leading-relaxed font-light">
              Whether it's aftercare advice, a concern about your nails, or you just want to know what service is right for you — give us a call or drop us a message. We're always happy to help.
            </p>

            <div id="care-cta-container" className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3.5">
              <a
                id="care-call-btn"
                href="tel:07455749669"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-sage hover:bg-sage/90 text-white font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-4 rounded-full transition-colors shadow-sm hover:shadow active:translate-y-0.5"
              >
                <Phone size={13} className="mr-1 shadow-sm" />
                <span>CALL US — 07455 749669</span>
              </a>

              <button
                id="care-book-btn"
                onClick={onBookClick}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 border border-espresso text-espresso hover:bg-espresso/5 font-sans text-xs font-bold tracking-[0.16em] uppercase px-8 py-4 rounded-full transition-all cursor-pointer hover:shadow-sm"
              >
                <Calendar size={13} className="mr-1" />
                <span>BOOK YOUR NEXT VISIT</span>
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
