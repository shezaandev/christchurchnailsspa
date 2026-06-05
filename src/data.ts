/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, ReviewItem, GalleryItem, DifferenceItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'ombre-powder',
    name: 'Ombre Powder Set',
    price: 'From £45',
    duration: '75 min',
    tag: 'SIGNATURE',
    description: 'A seamless colour melt from soft to bold — mapped precisely to your skin tone, nail shape, and personal style. No two sets alike.'
  },
  {
    id: 'builder-gel',
    name: 'Builder Gel Extensions',
    price: 'From £40',
    duration: '60 min',
    tag: 'MOST POPULAR',
    description: 'Lightweight, flexible, and naturally beautiful. Builder gel gives you the length and strength you want without the bulk — ideal for everyday life.'
  },
  {
    id: 'acrylic-powder',
    name: 'Acrylic Powder Set',
    price: 'From £38',
    duration: '60 min',
    tag: 'CLASSIC',
    description: 'Time-tested acrylic sculpted with precision. Strong, smooth, and shaped entirely around the look you\'re going for.'
  },
  {
    id: 'dipping-sns',
    name: 'Dipping Powder (SNS)',
    price: 'From £35',
    duration: '50 min',
    tag: 'GENTLE FORMULA',
    description: 'All the colour, none of the harsh chemicals. SNS dipping powder is lighter on your natural nail and longer-lasting on your fingers.'
  },
  {
    id: 'spa-manicure',
    name: 'Spa Manicure',
    price: 'From £25',
    duration: '45 min',
    tag: 'SELF-CARE',
    description: 'Soak, shape, cuticle care, hand massage, and a polish finish that makes even a Tuesday feel special.'
  },
  {
    id: 'spa-pedicure',
    name: 'Spa Pedicure',
    price: 'From £30',
    duration: '50 min',
    tag: 'FULL TREATMENT',
    description: 'A full foot treatment that goes well beyond polish — exfoliation, massage, and a finish that has you walking out on air.'
  },
  {
    id: 'bespoke-art',
    name: 'Bespoke Nail Art & Design',
    price: 'From £10 add-on',
    duration: '20–40 min',
    tag: 'CREATIVE',
    description: 'Florals, chrome powder, French, abstract, gems, seasonal themes — bring your inspo or trust us to create something unique.'
  },
  {
    id: 'nail-infills',
    name: 'Nail Infills',
    price: 'From £28',
    duration: '45 min',
    tag: 'MAINTENANCE',
    description: 'Keep your set looking fresh between appointments. Precise, seamless infills that make your nails look newly done every time.'
  },
  {
    id: 'nail-repair',
    name: 'Nail Repair',
    price: 'From £5',
    duration: '15 min',
    tag: 'ADD-ON',
    description: 'Accidents happen. We\'ll fix, reshape, and restore with the same attention to detail as the original set.'
  },
  {
    id: 'gift-vouchers',
    name: 'Gift Vouchers',
    price: 'Any value',
    duration: '—',
    tag: 'GIFT IDEA',
    description: 'Give someone the gift of proper pampering. Available in any amount — perfect for birthdays, treats, and every occasion in between.'
  }
];

export const reviewsData: ReviewItem[] = [
  {
    id: 'review-1',
    author: 'Isabella Travers',
    rating: 5,
    role: 'Client',
    text: 'I\'ve had acrylic and builder gel extensions here a few times now. The staff are all so kind — even when it\'s packed, they still make a real fuss of you. Genuinely the best nails in Christchurch.'
  },
  {
    id: 'review-2',
    author: 'Roxie Attenborough',
    rating: 5,
    role: 'Client',
    text: 'Beautifully done nails and superb service from start to finish. The team are friendly, the salon is spotless, and the whole experience is just lovely. Highly recommend.'
  },
  {
    id: 'review-3',
    author: 'Vanessa Dawson',
    rating: 5,
    role: 'Local Guide',
    text: 'I\'ve been a few times now for manicures and pedicures and I honestly wouldn\'t go anywhere else. So friendly, so helpful — this place has earned a permanent spot in my routine.'
  },
  {
    id: 'review-4',
    author: 'Ebony',
    rating: 5,
    role: 'Google Review',
    text: 'I\'ve been coming since the day they opened and I haven\'t gone anywhere else since. The loveliest people, and my nails look amazing every single time. I cannot fault them one bit.'
  }
];

export const differencesData: DifferenceItem[] = [
  {
    id: 'diff-1',
    heading: 'You\'re Made a Fuss Of',
    copy: 'Busy or quiet, every client gets the same warmth and full attention. You\'ll never feel like just a booking here.',
    iconName: 'fuss'
  },
  {
    id: 'diff-2',
    heading: 'Premium Products, Every Time',
    copy: 'We use only professional-grade gels, acrylics, and powders — because your nails deserve the best materials on the market.',
    iconName: 'premium'
  },
  {
    id: 'diff-3',
    heading: 'Spotlessly Clean & Welcoming',
    copy: 'Our space is kept to the highest hygiene standards — clean, calm, and comfortable from the moment you walk in.',
    iconName: 'clean'
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    imageUrl: '/images/gallery-1.jpg',
    title: 'Abstract swirls nail design',
    aspectRatio: 'aspect-[3/4]'
  },
  {
    id: 'gal-2',
    imageUrl: '/images/gallery-2.jpg',
    title: 'Elegant organic terracotta design',
    aspectRatio: 'aspect-[4/5]'
  },
  {
    id: 'gal-3',
    imageUrl: '/images/gallery-3.jpg',
    title: 'Precise pastel pink manicure with foils',
    aspectRatio: 'aspect-square'
  },
  {
    id: 'gal-4',
    imageUrl: '/images/gallery-4.jpg',
    title: 'Luxe pastel gold flake extensions',
    aspectRatio: 'aspect-[2/3]'
  },
  {
    id: 'gal-5',
    imageUrl: '/images/gallery-5.jpg',
    title: 'Perfect premium gel shape look',
    aspectRatio: 'aspect-[4/5]'
  },
  {
    id: 'gal-6',
    imageUrl: '/images/gallery-6.jpg',
    title: 'Hand paint French tips micro style',
    aspectRatio: 'aspect-[3/4]'
  }
];
