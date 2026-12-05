import { HorizontalScrollBlockItem } from './Option4HorizontalScrollTemplate';

export type AboutScrollActionType = 'resort-modal' | 'zanzibar-modal';

export interface AboutScrollBlockItem extends HorizontalScrollBlockItem {
  actionType: AboutScrollActionType;
}

/**
 * Dynamic About section mini-blocks list using official Ocean Paradise photography.
 * Add, edit, remove, or reorder items here to update the About horizontal row.
 */
export const OPT4_ABOUT_SCROLL_BLOCKS: AboutScrollBlockItem[] = [
  {
    id: 'about-resort',
    title: 'About Resort',
    description:
      '98 traditional roundhouse chalets amidst 6.5 hectares of lush coastal gardens and cascading waterfalls on Zanzibar’s North East coast.',
    image: '/images/opr/resort-1.jpg',
    href: '#opt4-welcome',
    actionType: 'resort-modal',
  },
  {
    id: 'about-zanzibar',
    title: 'About Zanzibar',
    description:
      'Explore UNESCO-listed Stone Town, fragrant spice plantations, Jozani Chwaka Bay Forest, and turquoise Indian Ocean coral reefs.',
    image: '/images/opr/zanzibar-about.jpg',
    href: 'https://oceanparadisezanzibar.com/about-zanzibar/',
    actionType: 'zanzibar-modal',
  },
];
