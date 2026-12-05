export type HighlightActionType =
  | 'room-modal'
  | 'recreation-modal'
  | 'meetings-modal'
  | 'section';

export interface ResortHighlightBlock {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  actionType: HighlightActionType;
  roomId?: string;
}

/**
 * Dynamic Rooms section mini-blocks list using official Ocean Paradise photography.
 * Add, edit, remove, or rearrange items here to update the horizontal row.
 */
export const OPT4_HIGHLIGHT_BLOCKS: ResortHighlightBlock[] = [
  {
    id: 'standard-garden',
    title: 'Standard Garden',
    description:
      '49 m² traditional roundhouse chalets set on the higher-level garden terrace close to Bahari Bar and Reception.',
    image: '/images/opr/room-std.jpg',
    href: 'https://oceanparadisezanzibar.com/rooms-suites/standard-garden/',
    actionType: 'room-modal',
    roomId: 'standard-garden',
  },
  {
    id: 'deluxe',
    title: 'Deluxe',
    description:
      'Ground-level lower terrace roundhouse chalets steps from the lagoon swimming pool, Jahazi Restaurant, and white beach.',
    image: '/images/opr/room-deluxe.jpg',
    href: 'https://oceanparadisezanzibar.com/rooms-suites/superior/',
    actionType: 'room-modal',
    roomId: 'superior-deluxe',
  },
  {
    id: 'activities',
    title: 'Activities',
    description:
      'On-site One Ocean PADI reef diving, lagoon sailing, kayaking, beach volleyball, and one of Zanzibar’s largest pools.',
    image: '/images/opr/rec-1.jpg',
    href: '#opt4-explore',
    actionType: 'recreation-modal',
  },
  {
    id: 'spa',
    title: 'Spa',
    description:
      'African-themed sanctuary featuring four massage rooms, hot & cold plunge Jacuzzis, steam room, sauna, and rituals.',
    image: '/images/opr/spa-jacuzzi.jpg',
    href: '#opt4-wellness',
    actionType: 'section',
  },
  {
    id: 'weddings',
    title: 'Weddings',
    description:
      'Intimate barefoot beachfront ceremonies and honeymoon escapes along white coral sands overlooking the Indian Ocean.',
    image: '/images/opr/weddings-1.jpg',
    href: '#opt4-weddings',
    actionType: 'section',
  },
  {
    id: 'meetings',
    title: 'Meetings',
    description:
      '415 m² air-conditioned circular conference hall for up to 145 delegates and a 25-seat executive boardroom.',
    image: '/images/opr/conference-1.jpg',
    href: '#opt4-meetings',
    actionType: 'meetings-modal',
  },
];
