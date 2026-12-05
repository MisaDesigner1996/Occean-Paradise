import { RESORT_CONTACT } from '../data/resortData';

export type ContactInfoActionType =
  | 'location-section'
  | 'community-modal'
  | 'services-directory-modal'
  | 'brochure-modal';

export type ContactInfoIconKey = 'contact' | 'community' | 'services' | 'brochure';

export interface ContactInfoScrollBlockItem {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  iconKey: ContactInfoIconKey;
  ctaLabel: string;
  href: string;
  actionType: ContactInfoActionType;
}

/**
 * Dynamic Contact & Information icon-card list using official Ocean Paradise destinations.
 * Add, edit, remove, or rearrange items here to update the horizontal scrolling row.
 */
export const OPT4_CONTACT_INFO_BLOCKS: ContactInfoScrollBlockItem[] = [
  {
    id: 'contact-us',
    title: 'Contact Us',
    eyebrow: '24/7 Reception',
    description:
      'Direct phone lines, reservations email, and directions to Ocean Paradise Resort & Spa in Pwani Mchangani.',
    iconKey: 'contact',
    ctaLabel: 'View Location & Contact',
    href: '#opt4-location',
    actionType: 'location-section',
  },
  {
    id: 'community-project',
    title: 'Community Project',
    eyebrow: 'Since 2004',
    description:
      'Supporting nearly 6,000 neighbours with a village mosque, local school, and joint community dispensary.',
    iconKey: 'community',
    ctaLabel: 'Read Village Story',
    href: 'https://oceanparadisezanzibar.com/community-project/',
    actionType: 'community-modal',
  },
  {
    id: 'services-directory',
    title: 'Services Directory',
    eyebrow: 'On-Site Facilities',
    description:
      '24-hour concierge, Tour & Excursion Office, One Ocean PADI dive centre, airport transfers, Wi-Fi, and boutique.',
    iconKey: 'services',
    ctaLabel: 'Explore Services',
    href: '#opt4-explore',
    actionType: 'services-directory-modal',
  },
  {
    id: 'brochure',
    title: 'Brochure',
    eyebrow: 'Resort Fact Sheet',
    description:
      'Browse the official Ocean Paradise digital brochure featuring chalet layouts, dining hours, and resort map.',
    iconKey: 'brochure',
    ctaLabel: 'View Online Brochure',
    href: RESORT_CONTACT.brochureUrl,
    actionType: 'brochure-modal',
  },
];
