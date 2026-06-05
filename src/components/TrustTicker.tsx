/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function TrustTicker() {
  const tickerItems = [
    '✦ 5-Star Google Reviews',
    '"Would not go anywhere else"',
    'Walk-ins Welcome',
    'Acrylic · Gel · Ombre · SNS · Spa',
    'Clean, Welcoming & Fully Professional',
    'Gift Vouchers Available',
  ];

  // Repeat twice or more to ensure seamless looping without gaps
  const fullTickerList = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div
      id="trust-ticker-container"
      className="bg-linen py-4.5 border-y border-divider overflow-hidden relative select-none"
    >
      <div id="trust-ticker-track" className="flex w-max whitespace-nowrap">
        {/* First running track */}
        <div className="flex space-x-12 px-6 animate-ticker-loop font-sans text-xs md:text-sm font-semibold tracking-[0.12em] text-rose uppercase align-middle">
          {fullTickerList.map((item, idx) => (
            <span key={idx} className="flex items-center space-x-3">
              <span>{item}</span>
              <span className="text-muted/60 text-[10px] ml-12">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
