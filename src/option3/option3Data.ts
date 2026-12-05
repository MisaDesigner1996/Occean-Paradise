export type LanguageCode = 'EN' | 'DE' | 'FR';

export interface ExploreCardItem {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  image: string;
  details: string;
  highlights: string[];
  officialUrl: string;
  actionLabel: string;
  isEnquiry?: boolean;
}

export interface FaqQuestion {
  q: string;
  a: string;
}

export interface FaqTopicCard {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  image: string;
  questions: FaqQuestion[];
  officialUrl: string;
}

export interface TellMeMoreItem {
  id: 'contact' | 'community' | 'services' | 'brochure';
  title: string;
  kicker: string;
  summary: string;
  image: string;
  ctaLabel: string;
  details: string;
  bullets: string[];
  href?: string;
}

export interface GalleryMediaItem {
  id: string;
  type: 'video' | 'image';
  title: string;
  category: string;
  thumbnail: string;
  videoSrc?: string;
}

export const OPTION3_COPY: Record<
  LanguageCode,
  {
    nav: {
      about: string;
      explore: string;
      rooms: string;
      offers: string;
      faq: string;
      gallery: string;
      contact: string;
      book: string;
      bookFull: string;
      searchPlaceholder: string;
    };
    hero: {
      tagline: string;
      headline: string;
      checkIn: string;
      checkOut: string;
      adults: string;
      children: string;
      checkAvailability: string;
      nightsLabel: string;
    };
    sections: {
      aboutKicker: string;
      aboutTitle: string;
      aboutBody: string;
      readMore: string;
      watchFilm: string;
      exploreKicker: string;
      exploreTitle: string;
      roomsKicker: string;
      roomsTitle: string;
      bookNow: string;
      details: string;
      offersKicker: string;
      offersTitle: string;
      viewOffer: string;
      faqKicker: string;
      faqTitle: string;
      moreKicker: string;
      moreTitle: string;
      galleryKicker: string;
      galleryTitle: string;
      seeGallery: string;
      reviewKicker: string;
    };
  }
> = {
  EN: {
    nav: {
      about: 'Welcome',
      explore: 'Explore',
      rooms: 'Rooms',
      offers: 'Offers',
      faq: 'FAQ',
      gallery: 'Gallery',
      contact: 'Contact',
      book: 'Book',
      bookFull: 'Booking',
      searchPlaceholder: 'Search rooms, dining, spa, offers, FAQ…',
    },
    hero: {
      tagline: 'Pwani Mchangani · North East Coast, Zanzibar',
      headline: 'Where turquoise Indian Ocean tides meet 6.5 hectares of palm gardens.',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      adults: 'Adults',
      children: 'Children',
      checkAvailability: 'Check Availability',
      nightsLabel: 'Nights',
    },
    sections: {
      aboutKicker: 'Welcome to Ocean Paradise',
      aboutTitle: 'A Tranquil Coastal Village by the Indian Ocean',
      aboutBody:
        'A 45-minute journey from Zanzibar Airport leads into 6.5 hectares of colourful tropical gardens, swaying coconut palms, 98 traditional roundhouse chalets under pitched makuti roofs, a cascading waterfall, and one of Zanzibar’s largest swimming pools.',
      readMore: 'Read more',
      watchFilm: 'Play resort film',
      exploreKicker: 'Explore the Resort',
      exploreTitle: 'Dining, Wellness & Island Experiences',
      roomsKicker: 'Accommodation',
      roomsTitle: 'Traditional Makuti Chalets & Suites',
      bookNow: 'Book now',
      details: 'Details',
      offersKicker: 'Special Offers',
      offersTitle: 'Direct Booking Privileges & Packages',
      viewOffer: 'View offer',
      faqKicker: 'Guest Information',
      faqTitle: 'Frequently Asked Questions',
      moreKicker: 'Tell Me More',
      moreTitle: 'Essential Guides, Village Ties & Services',
      galleryKicker: 'Photo & Video Gallery',
      galleryTitle: 'Life Across Pwani Mchangani',
      seeGallery: 'See the gallery',
      reviewKicker: 'Verified Guest Review',
    },
  },
  DE: {
    nav: {
      about: 'Willkommen',
      explore: 'Entdecken',
      rooms: 'Zimmer',
      offers: 'Angebote',
      faq: 'FAQ',
      gallery: 'Galerie',
      contact: 'Kontakt',
      book: 'Buchen',
      bookFull: 'Reservierung',
      searchPlaceholder: 'Zimmer, Restaurants, Spa, Angebote suchen…',
    },
    hero: {
      tagline: 'Pwani Mchangani · Nordostküste, Sansibar',
      headline: 'Wo türkisfarbene Indische Ozeanwellen auf 6,5 Hektar Palmengärten treffen.',
      checkIn: 'Anreise',
      checkOut: 'Abreise',
      adults: 'Erwachsene',
      children: 'Kinder',
      checkAvailability: 'Verfügbarkeit prüfen',
      nightsLabel: 'Nächte',
    },
    sections: {
      aboutKicker: 'Willkommen im Ocean Paradise',
      aboutTitle: 'Ein ruhiges Küstendorf direkt am Indischen Ozean',
      aboutBody:
        '45 Minuten vom Flughafen Sansibar entfernt erwarten Sie 6,5 Hektar tropische Gärten, schwingende Kokospalmen, 98 traditionelle Rundchalets mit Makuti-Dächern, ein Wasserfall und einer der größten Pools Sansibars.',
      readMore: 'Mehr lesen',
      watchFilm: 'Resort-Film ansehen',
      exploreKicker: 'Resort entdecken',
      exploreTitle: 'Kulinarik, Wellness & Inselerlebnisse',
      roomsKicker: 'Unterkünfte',
      roomsTitle: 'Traditionelle Makuti-Chalets & Suiten',
      bookNow: 'Jetzt buchen',
      details: 'Details',
      offersKicker: 'Sonderangebote',
      offersTitle: 'Direktbuchungsvorteile & Pakete',
      viewOffer: 'Angebot ansehen',
      faqKicker: 'Gäste-Informationen',
      faqTitle: 'Häufig gestellte Fragen',
      moreKicker: 'Mehr erfahren',
      moreTitle: 'Kontakt, Dorfprojekt, Services & Broschüre',
      galleryKicker: 'Foto- & Videogalerie',
      galleryTitle: 'Eindrücke aus Pwani Mchangani',
      seeGallery: 'Zur Galerie',
      reviewKicker: 'Verifizierte Gästebewertung',
    },
  },
  FR: {
    nav: {
      about: 'Bienvenue',
      explore: 'Découvrir',
      rooms: 'Chambres',
      offers: 'Offres',
      faq: 'FAQ',
      gallery: 'Galerie',
      contact: 'Contact',
      book: 'Réserver',
      bookFull: 'Réservation',
      searchPlaceholder: 'Rechercher chambres, restaurants, spa, offres…',
    },
    hero: {
      tagline: 'Pwani Mchangani · Côte Nord-Est, Zanzibar',
      headline: 'Là où les eaux turquoise de l’océan Indien rencontrent 6,5 hectares de jardins.',
      checkIn: 'Arrivée',
      checkOut: 'Départ',
      adults: 'Adultes',
      children: 'Enfants',
      checkAvailability: 'Vérifier la disponibilité',
      nightsLabel: 'Nuits',
    },
    sections: {
      aboutKicker: 'Bienvenue à Ocean Paradise',
      aboutTitle: 'Un sanctuaire côtier paisible face à l’océan Indien',
      aboutBody:
        'À 45 minutes de l’aéroport de Zanzibar, découvrez 6,5 hectares de jardins tropicaux, 98 chalets circulaires traditionnels sous toits en makuti, une cascade et l’une des plus grandes piscines de Zanzibar.',
      readMore: 'Lire la suite',
      watchFilm: 'Voir le film du resort',
      exploreKicker: 'Explorer le Resort',
      exploreTitle: 'Gastronomie, Bien-être & Expériences',
      roomsKicker: 'Hébergement',
      roomsTitle: 'Chalets Makuti Traditionnels & Suites',
      bookNow: 'Réserver',
      details: 'Détails',
      offersKicker: 'Offres Spéciales',
      offersTitle: 'Privilèges de Réservation Directe',
      viewOffer: 'Voir l’offre',
      faqKicker: 'Informations Utiles',
      faqTitle: 'Questions Fréquentes',
      moreKicker: 'En Savoir Plus',
      moreTitle: 'Contact, Projet Communautaire & Brochure',
      galleryKicker: 'Galerie Photos & Vidéos',
      galleryTitle: 'La vie à Pwani Mchangani',
      seeGallery: 'Voir la galerie',
      reviewKicker: 'Avis Client Vérifié',
    },
  },
};

export const EXPLORE_ITEMS: ExploreCardItem[] = [
  {
    id: 'dining',
    title: 'Dining',
    kicker: '3 Coastal Restaurants',
    summary:
      'Ocean Restaurant panoramic breakfasts, Jahazi wood-fired poolside pizzas, and Mawimbi beachfront seafood & Swahili fusion.',
    image: '/images/opr/dining-ocean.jpg',
    details:
      'From sunrise buffet breakfasts two floors above the Indian Ocean at Ocean Restaurant to poolside lunches at Jahazi and romantic candlelit seafood dinners steps from the water at Mawimbi.',
    highlights: [
      'Ocean Restaurant: Daily buffet breakfast 07:00 – 10:00',
      'Jahazi Restaurant: Wood-fired pizzas, lunch 12:30 – 15:00 & themed dinner buffets 19:00 – 22:00',
      'Mawimbi Restaurant: Beachfront Zanzibar seafood & Swahili fusion',
    ],
    officialUrl: 'https://oceanparadisezanzibar.com/dining/',
    actionLabel: 'Explore Dining Venues',
  },
  {
    id: 'bars',
    title: 'Bars',
    kicker: 'Lounges & Swim-Up Counter',
    summary:
      'Sip tropical cocktails at our shaded swim-up Pool Bar or unwind beside the tranquil waterfall at Bahari Bar & Lounge.',
    image: '/images/opr/dining-bahari.jpg',
    details:
      'Enjoy sunlit refreshments without leaving the lagoon pool at the Pool Bar (09:00 – 23:00), or head up to Bahari Bar & Lounge beside the waterfall for sunset cocktails and evening entertainment until midnight.',
    highlights: [
      'Bahari Bar & Lounge: Reception level beside waterfall, daily 09:00 – 00:00',
      'Pool Bar & Swim-Up Counter: Daily 09:00 – 23:00 (Swim-up 09:00 – 18:00)',
      'Complimentary Wi-Fi hotspots and daily happy hour specials',
    ],
    officialUrl: 'https://oceanparadisezanzibar.com/dining/bahari-bar-lounge/',
    actionLabel: 'View Resort Bars',
  },
  {
    id: 'activities',
    title: 'Activities',
    kicker: 'PADI Diving & Water Sports',
    summary:
      'On-site One Ocean PADI dive centre, windsurfing, sailing, sea kayaking, beach volleyball, and one of Zanzibar’s largest pools.',
    image: '/images/opr/rec-1.jpg',
    details:
      'Discover Mnemba Atoll reefs with our on-site PADI-accredited dive team One Ocean, launch catamarans and kayaks from the white sandy shore, or join daily animation tournaments and fitness sessions.',
    highlights: [
      'One Ocean PADI Dive Centre: Reef dives & beginner certifications',
      'Sailing, windsurfing, sea kayaking & traditional dhow trips',
      'Lagoon swimming pool, fitness centre, billiards & table tennis',
    ],
    officialUrl: 'https://oceanparadisezanzibar.com/health-recreation/',
    actionLabel: 'View Activities & Diving',
  },
  {
    id: 'spa',
    title: 'Spa',
    kicker: 'African Wellness Sanctuary',
    summary:
      'Four private treatment rooms, contrasting hot and cold plunge Jacuzzis, steam room, dry sauna, and restorative massages.',
    image: '/images/opr/spa-jacuzzi.jpg',
    details:
      'Designed as an intimate African sanctuary, our spa offers holistic massages, facials, and body rituals ideal after an East African safari or a sun-soaked day on the beach.',
    highlights: [
      '4 private African-themed massage treatment rooms',
      '2 relaxing Jacuzzis with hot & cold plunge tubs',
      'Traditional steam room, dry sauna & relaxation lounge',
    ],
    officialUrl: 'https://oceanparadisezanzibar.com/health-recreation/',
    actionLabel: 'Explore Spa & Wellness',
  },
  {
    id: 'weddings',
    title: 'Weddings',
    kicker: 'Ceremonies & Honeymoons',
    summary:
      'Exchange vows on powder-white coral sand beside the Indian Ocean with bespoke ceremony planning and honeymoon privileges.',
    image: '/images/opr/weddings-1.jpg',
    details:
      'One of East Africa’s most romantic settings for intimate beachfront weddings and honeymoons—complete with flower-adorned chalets, bubbly on arrival, candlelit beach lobster dinner, and a couples foot ritual.',
    highlights: [
      'Tailored beachfront wedding coordination by our events team',
      'Honeymoon extras: fruit & flower basket, bubbly & couples foot massage',
      'Romantic candlelit lobster dinner directly on the beach',
    ],
    officialUrl: 'https://oceanparadisezanzibar.com/weddings-honeymoons/',
    actionLabel: 'Enquire About Weddings',
    isEnquiry: true,
  },
  {
    id: 'meetings',
    title: 'Meetings',
    kicker: '415 m² Conference & Boardroom',
    summary:
      'Host incentive retreats and conferences in our 145-seat round conference hall and 25-seat air-conditioned executive boardroom.',
    image: '/images/opr/conference-1.jpg',
    details:
      'Combine focused business gatherings with Zanzibari hospitality in a circular 415 m² air-conditioned conference hall and 42 m² executive boardroom equipped with screen, projector, and AV technical support.',
    highlights: [
      '415 m² Round Conference Hall: 145 theatre / 110 banquet / 100 classroom',
      '42 m² Executive Boardroom seating up to 25 delegates',
      'Built-in screen, projector & dedicated AV support team',
    ],
    officialUrl: 'https://oceanparadisezanzibar.com/conference-incentive-groups/',
    actionLabel: 'Enquire for Meetings',
    isEnquiry: true,
  },
];

export const FAQ_TOPICS: FaqTopicCard[] = [
  {
    id: 'faq-resort',
    title: 'About Resort',
    kicker: 'Stays, Transfers & Meal Plans',
    summary:
      'Arrival times, airport transfers from ZNZ, Half Board vs All-Inclusive options, family chalets, and on-site amenities.',
    image: '/images/opr/resort-3.jpg',
    officialUrl: 'https://oceanparadisezanzibar.com/',
    questions: [
      {
        q: 'How far is the resort from Zanzibar Airport?',
        a: 'Ocean Paradise Resort & Spa is a scenic 45-minute drive from Abeid Amani Karume International Airport (ZNZ) along the North East coast.',
      },
      {
        q: 'Which meal plans are available?',
        a: 'Stays are offered on Half Board (buffet breakfast at Ocean Restaurant and dinner at Jahazi Restaurant) with an optional All-Inclusive upgrade covering lunch, afternoon tea, and selected beverages.',
      },
      {
        q: 'Are interconnecting family rooms available?',
        a: 'Yes. Superior Garden Family Units connect a King chalet to a Twin chalet (98 m² combined), with children under 13 accommodated on ground-level terraces.',
      },
      {
        q: 'Is Wi-Fi available across the resort?',
        a: 'Complimentary Wi-Fi is available in guest chalets as well as hotspot zones at Bahari Bar & Lounge, Reception, and Pool Bar.',
      },
    ],
  },
  {
    id: 'faq-zanzibar',
    title: 'About Zanzibar',
    kicker: 'Island Guide & Travel Essentials',
    summary:
      'Local currency, time zone, tidal rhythms on the North East coast, Stone Town visits, Spice Tours, and Jozani Forest excursions.',
    image: '/images/opr/zanzibar-about.jpg',
    officialUrl: 'https://oceanparadisezanzibar.com/about-zanzibar/',
    questions: [
      {
        q: 'What currency and time zone apply in Zanzibar?',
        a: 'Zanzibar operates on East Africa Time (GMT +3). The local currency is the Tanzanian Shilling (TSh), while post-2006 USD notes, Euros, and polymer GBP are widely accepted.',
      },
      {
        q: 'Which island excursions can reception arrange?',
        a: 'Our Guest Relations & Tour Office books private visits to UNESCO-listed Stone Town, Spice Plantation tours, Jozani Forest Red Colobus reserves, and Mnemba reef snorkelling.',
      },
      {
        q: 'What makes Pwani Mchangani beach special?',
        a: 'Located 6° south of the equator and shielded by an offshore coral reef, Pwani Mchangani offers powder-white sand, warm lagoon waters, and gentle tidal walks.',
      },
      {
        q: 'When is the best time to visit Zanzibar?',
        a: 'Zanzibar enjoys warm tropical sunshine year-round, with dry seasons from June to October and December to March ideal for diving and beach escapes.',
      },
    ],
  },
];

export const TELL_ME_MORE_ITEMS: TellMeMoreItem[] = [
  {
    id: 'contact',
    title: 'Contact Us',
    kicker: '24/7 Reception & Reservations',
    summary:
      'Kiwengwa Road, Pwani Mchangani · +255 24 550 4000 · info@oceanparadisezanzibar.com',
    image: '/images/opr/resort-1.jpg',
    ctaLabel: 'Contact & Directions',
    details:
      'Our reception and reservations desk in Pwani Mchangani is available 24 hours a day for direct bookings, airport transfers, and bespoke stay requests.',
    bullets: [
      'Address: Kiwengwa Road, Pwani Mchangani, North East Coast, Zanzibar',
      'Telephone: +255 24 550 4000 · Reservations Mobile: +255 774 440990',
      'Email: info@oceanparadisezanzibar.com · reservations@oceanparadisezanzibar.com',
    ],
  },
  {
    id: 'community',
    title: 'Community Project',
    kicker: 'Pwani Mchangani · Since 2004',
    summary:
      'Supporting nearly 6,000 neighbours with a village mosque, local school, community dispensary, and maternal health care.',
    image: '/images/opr/community-1.jpg',
    ctaLabel: 'Read About Our Village',
    details:
      'Since 2004, Ocean Paradise has partnered directly with the Sheha (Village Elder) of Pwani Mchangani—funding the village mosque, school, and joint dispensary serving Pwani Mchangani and Khandvi. Guests can join complimentary village walks.',
    bullets: [
      'Built Pwani Mchangani village mosque, local school, and dispensary',
      'Primary & maternal health support serving nearly 6,000 local residents',
      'Complimentary guided village tours available for resort guests',
    ],
    href: 'https://oceanparadisezanzibar.com/community-project/',
  },
  {
    id: 'services',
    title: 'Services Directory',
    kicker: 'On-Site Resort Facilities',
    summary:
      '24-hour reception, Tour & Excursion Office, One Ocean PADI dive centre, gift boutique, laundry, and airport transfers.',
    image: '/images/opr/slide-2.jpg',
    ctaLabel: 'View Services',
    details:
      'Every essential service is available on property so you can travel lightly and immerse yourself in island life from arrival to departure.',
    bullets: [
      '24-hour Reception, Concierge, Currency Exchange & Multilingual Team',
      'Guest Relations & Island Tour Office + On-site One Ocean PADI Dive Centre',
      'Private Airport Transfers (ZNZ), Resort Boutique, Doctor on Call & Laundry',
    ],
  },
  {
    id: 'brochure',
    title: 'Brochure',
    kicker: 'Digital Resort Fact Sheet',
    summary:
      'Browse the official Ocean Paradise Resort & Spa Zanzibar brochure with chalet layouts, dining hours, and resort map.',
    image: '/images/opr/tab-img.jpg',
    ctaLabel: 'Open Online Brochure',
    details:
      'Explore the complete official Ocean Paradise Resort & Spa digital brochure including detailed room dimensions, conference capacities, and seasonal facilities.',
    bullets: [
      'Complete room-by-room guide across all 98 makuti roundhouse chalets',
      'Dining schedules, spa menu overview, and PADI diving highlights',
      'Conference hall & boardroom floor plans and technical specifications',
    ],
    href: 'https://oceanparadisezanzibar.com/view-our-online-brochure/',
  },
];

export const GALLERY_MEDIA_ITEMS: GalleryMediaItem[] = [
  {
    id: 'gm-video-1',
    type: 'video',
    title: 'Resort Sanctuary & Indian Ocean Film',
    category: 'Resort Film',
    thumbnail: '/images/opr/hero-1.jpg',
    videoSrc: '/videos/opr-resort-film.mp4',
  },
  {
    id: 'gm-1',
    type: 'image',
    title: 'Pwani Mchangani White Sandy Beach',
    category: 'Beach',
    thumbnail: '/images/opr/beach-1.jpg',
  },
  {
    id: 'gm-2',
    type: 'image',
    title: 'Traditional Roundhouse Makuti Chalets',
    category: 'Accommodation',
    thumbnail: '/images/opr/rooms-3.jpg',
  },
  {
    id: 'gm-video-2',
    type: 'video',
    title: 'Coastal Gardens & Lagoon Pool Aerial Drift',
    category: 'Pool & Beach Video',
    thumbnail: '/images/opr/hero-2.jpg',
    videoSrc: '/videos/opr-hero.mp4',
  },
  {
    id: 'gm-3',
    type: 'image',
    title: 'Mawimbi Beachfront Candlelit Dining',
    category: 'Dining',
    thumbnail: '/images/opr/dining-mawimbi.jpg',
  },
  {
    id: 'gm-4',
    type: 'image',
    title: 'Hot & Cold Plunge Spa Jacuzzis',
    category: 'Spa',
    thumbnail: '/images/opr/spa-jacuzzi.jpg',
  },
  {
    id: 'gm-5',
    type: 'image',
    title: 'Makuti Parasols Along the Reef',
    category: 'Beach',
    thumbnail: '/images/opr/beach-3.jpg',
  },
  {
    id: 'gm-6',
    type: 'image',
    title: 'Zanzibari Four-Poster Suite Interior',
    category: 'Accommodation',
    thumbnail: '/images/opr/rooms-5.jpg',
  },
];
