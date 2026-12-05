export type ServiceActionType =
  | 'section'
  | 'dining-modal'
  | 'bars-modal'
  | 'recreation-modal'
  | 'meetings-modal';

export interface ResortServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  actionType: ServiceActionType;
}

/**
 * Editable Services list for the horizontal scroll Services Section.
 * Add, edit, reorder, or remove objects here to update the cards in the row.
 */
export const OPT4_SERVICES: ResortServiceItem[] = [
  {
    id: 'dining',
    title: 'Dining',
    description:
      'Ocean Restaurant sunrise breakfasts, Jahazi poolside wood-fired dining, and beachfront Swahili seafood at Mawimbi.',
    image: '/images/opr/dining-mawimbi.jpg',
    href: '#opt4-explore',
    actionType: 'dining-modal',
  },
  {
    id: 'bars',
    title: 'Bars',
    description:
      'Sunset cocktails beside the waterfall at Bahari Bar & Lounge and chilled refreshments at our shaded swim-up Pool Bar.',
    image: '/images/opr/dining-bahari.jpg',
    href: '#opt4-explore',
    actionType: 'bars-modal',
  },
  {
    id: 'activities',
    title: 'Activities',
    description:
      'On-site PADI reef diving around Mnemba Atoll, lagoon sailing, kayaking, beach volleyball, and one of Zanzibar’s largest pools.',
    image: '/images/opr/rec-1.jpg',
    href: '#opt4-explore',
    actionType: 'recreation-modal',
  },
  {
    id: 'spa',
    title: 'Spa',
    description:
      'African sanctuary spa with four treatment rooms, hot & cold plunge Jacuzzis, steam room, dry sauna, and holistic rituals.',
    image: '/images/opr/spa-jacuzzi.jpg',
    href: '#opt4-wellness',
    actionType: 'section',
  },
  {
    id: 'weddings',
    title: 'Weddings',
    description:
      'Intimate beachfront ceremonies and romantic honeymoon stays set along powder-white sand and the turquoise Indian Ocean.',
    image: '/images/opr/weddings-1.jpg',
    href: '#opt4-weddings',
    actionType: 'section',
  },
  {
    id: 'meetings',
    title: 'Meetings',
    description:
      'A 415 m² air-conditioned circular conference hall for up to 145 delegates and a 25-seat executive boardroom.',
    image: '/images/opr/conference-1.jpg',
    href: '#opt4-meetings',
    actionType: 'meetings-modal',
  },
];
