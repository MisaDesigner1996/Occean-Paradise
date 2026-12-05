import { HorizontalScrollBlockItem } from './Option4HorizontalScrollTemplate';

export interface OfferScrollBlockItem extends HorizontalScrollBlockItem {
  offerId: string;
}

/**
 * Dynamic Special Offers mini-blocks list.
 * Add, edit, remove, or reorder items here to update the Offers horizontal scroll row.
 */
export const OPT4_OFFERS_SCROLL_BLOCKS: OfferScrollBlockItem[] = [
  {
    id: 'direct-booking-discount',
    offerId: 'direct-booking-discount',
    title: 'Discount on Direct Bookings',
    description:
      'Receive an exclusive 10% reduction on seasonal accommodation rates when booking directly through our official website.',
    image: '/images/opr/resort-7.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/10-discount-on-direct-website-bookings/',
  },
  {
    id: 'all-inclusive-offer',
    offerId: 'all-inclusive-offer',
    title: 'All Inclusive Add-On',
    description:
      'Upgrade your Half Board stay from USD 46 per adult per night for unlimited meals, afternoon snacks, and selected beverages.',
    image: '/images/opr/beach-5.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/all-inclusive-offer/',
  },
  {
    id: 'long-stay-offer',
    offerId: 'long-stay-offer',
    title: 'Long Stays',
    description:
      'Stay 7 nights or longer in Zanzibar and unlock up to 19% savings on direct online seasonal reservations.',
    image: '/images/opr/hero-2.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/longstay_offer/',
  },
];
