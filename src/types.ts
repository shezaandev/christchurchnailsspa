/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration: string;
  tag: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  role?: string;
  text: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  aspectRatio: string; // Tailwind aspect classes
}

export interface DifferenceItem {
  id: string;
  heading: string;
  copy: string;
  iconName: 'fuss' | 'premium' | 'clean';
}
