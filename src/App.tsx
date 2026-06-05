/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import StickyNavigation from './components/StickyNavigation';
import HeroSection from './components/HeroSection';
import TrustTicker from './components/TrustTicker';
import ServicesPricing from './components/ServicesPricing';
import GallerySection from './components/GallerySection';
import WhyUs from './components/WhyUs';
import ReviewsSection from './components/ReviewsSection';
import CareSection from './components/CareSection';
import BookingBanner from './components/BookingBanner';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);

  const handleOpenBooking = (serviceId: string | null = null) => {
    setPreselectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  return (
    <div
      id="app-root-container"
      className="min-h-screen bg-linen text-espresso font-sans antialiased selection:bg-rose/20 selection:text-espresso"
    >
      {/* 1. STICKY NAVIGATION */}
      <StickyNavigation onBookClick={() => handleOpenBooking(null)} />

      {/* Main content wrapper */}
      <main id="main-content">
        {/* 2. HERO SECTION */}
        <HeroSection onBookClick={() => handleOpenBooking(null)} />

        {/* 3. SCROLLING TRUST TICKER */}
        <TrustTicker />

        {/* 4. SERVICES & PRICING */}
        <ServicesPricing onBookClick={(id) => handleOpenBooking(id)} />

        {/* 5. INSTAGRAM / GALLERY SECTION */}
        <GallerySection />

        {/* 6. WHY CLIENTS KEEP COMING BACK */}
        <WhyUs />

        {/* 7. REAL GOOGLE REVIEWS */}
        <ReviewsSection />

        {/* 7.5. AFTERCARE ADVICE */}
        <CareSection onBookClick={() => handleOpenBooking(null)} />

        {/* 8. BOOKING CTA BANNER */}
        <BookingBanner onBookClick={() => handleOpenBooking(null)} />
      </main>

      {/* 9. FOOTER */}
      <Footer onBookClick={() => handleOpenBooking(null)} />

      {/* 10. MULTI-STEP BOOKING MODAL */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={preselectedServiceId}
      />
    </div>
  );
}

