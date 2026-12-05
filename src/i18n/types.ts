export type SiteLanguage = 'en-GB' | 'de' | 'fr';

export interface LanguageMetadata {
  code: SiteLanguage;
  shortCode: string;
  nativeName: string;
  englishName: string;
  regionLabel: string;
}

export interface LocalizedRoomCopy {
  name: string;
  shortDescription: string;
  fullDescription: string;
  roomCount: string;
  roomSize: string;
  bedType: string;
  view: string;
  location: string;
  maxOccupancy: string;
  outdoorSpace: string;
  interconnecting: string;
  features: string[];
  galleryCaptions: string[];
}

export interface LocalizedDiningCopy {
  name: string;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  cuisine: string;
  dressCode: string;
  location: string;
  timing: string;
}

export interface LocalizedOfferCopy {
  title: string;
  shortTitle: string;
  scrollDescription: string;
  summary: string;
  validity: string;
  highlights: string[];
  terms: string[];
}

export interface LocalizedInfoModalCopy {
  kicker: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface SiteDictionary {
  common: {
    menu: string;
    home: string;
    homePage: string;
    bookNow: string;
    bookYourStay: string;
    checkAvailability: string;
    checkRoomAvailability: string;
    close: string;
    discoverMore: string;
    enquireNow: string;
    getDirections: string;
    viewAllPhotos: string;
    officialPage: string;
    officialRoomPage: string;
    officialOfferDetails: string;
    visitOfficialPage: string;
    fullVenuePage: string;
    adults: string;
    children: string;
    checkIn: string;
    checkOut: string;
    bookingDateError: string;
    languageLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  nav: {
    theResort: string;
    accommodation: string;
    dining: string;
    experiences: string;
    exploreZanzibar: string;
    specialOffers: string;
    contactUs: string;
  };
  drawerNav: {
    home: string;
    accommodation: string;
    specialOffers: string;
    resort: string;
    servicesDirectory: string;
    diningBars: string;
    conferences: string;
    healthRecreation: string;
    weddingsHoneymoons: string;
    aboutZanzibar: string;
    communityProject: string;
    contactUs: string;
  };
  search: {
    placeholder: string;
    typeToSearch: string;
    matchingSingle: string;
    matchingPlural: string;
    searchResults: string;
    noResults: string;
    noResultsHint: string;
    manageTags: string;
  };
  hero: {
    headline: string;
    transitionHeading: string;
    transitionCta: string;
    watchResortFilm: string;
    resortFilmPlay: string;
    resortFilmTitle: string;
    openOnYoutube: string;
  };
  welcome: {
    title: string;
    statsLine: string;
    p1: string;
    p2: string;
    modalTitle: string;
    modalP1: string;
    modalP2: string;
    viewBrochure: string;
  };
  servicesSection: {
    title: string;
    p1: string;
    p2: string;
    items: Record<string, { title: string; description: string }>;
  };
  wellness: {
    title: string;
    p1: string;
    p2: string;
    modal: LocalizedInfoModalCopy;
  };
  roomsSection: {
    title: string;
    description: string;
    viewAllLink: string;
    modalHeader: string;
    bedConfigLabel: string;
    openAccommodationPage: string;
    items: Record<string, { title: string; description: string }>;
  };
  weddings: {
    title: string;
    p1: string;
    p2: string;
    modal: LocalizedInfoModalCopy;
  };
  offersSection: {
    title: string;
    p1: string;
    p2: string;
    newsTitle: string;
    newsSubtitle: string;
    communityCardDate: string;
    communityCardTitle: string;
    bookDirectRates: string;
    offerDetails: string;
    packageTabLabels: [string, string, string];
  };
  faqSection: {
    title: string;
    subtitle: string;
    items: Record<string, { title: string; description: string }>;
  };
  tellMeMore: {
    title: string;
    subtitle: string;
    items: Record<
      string,
      { title: string; eyebrow: string; description: string; ctaLabel: string }
    >;
  };
  location: {
    title: string;
    subtitle: string;
    subHeading: string;
    addressLabel: string;
    gpsLabel: string;
    receptionLabel: string;
    emailLabel: string;
  };
  gallery: {
    title: string;
    categories: Record<string, string>;
  };
  newsletter: {
    quote: string;
    title: string;
    subtitle: string;
    placeholder: string;
    subscribed: string;
    crestSubtitle: string;
  };
  footer: {
    aboutResort: string;
    spaWellness: string;
    sportsRec: string;
    weddingsHoneymoons: string;
    specialOffers: string;
    gallery: string;
    exploreZanzibar: string;
    communityProject: string;
    contactUs: string;
    rights: string;
    region: string;
    tripadvisor: {
      certificateTitle: string;
      awardLabel: string;
      ratingText: string;
      readReviews: string;
    };
  };
  accommodationPage: {
    heroTitle: string;
    heroSubtitle: string;
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    introHeadline: string;
    introBody: string;
    exploreCta: string;
    filterAll: string;
    filterGarden: string;
    filterDeluxe: string;
    filterSuites: string;
    chaletCountSummary: string;
    compareAll: string;
    roomSize: string;
    maxOccupancy: string;
    bedConfig: string;
    locationProximity: string;
    outdoorSpace: string;
    interconnecting: string;
    showAmenities: string;
    hideAmenities: string;
    bookThisRoom: string;
    fullSpecs: string;
    galleryBtn: string;
    amenitiesTitle: string;
    amenitiesSubtitle: string;
    amenitiesGrid: Record<string, { title: string; detail: string }>;
    compareTitle: string;
    compareSubtitle: string;
    viewAllLiveRates: string;
    tableHeaders: {
      category: string;
      size: string;
      beds: string;
      view: string;
      distance: string;
      guests: string;
      action: string;
    };
    detailsAction: string;
    modalSpecsHeading: string;
    modalIncludedHeading: string;
    bedsLabel: string;
    occupancyLabel: string;
    locationLabel: string;
    outdoorLabel: string;
    bookThisChalet: string;
  };
  rooms: Record<string, LocalizedRoomCopy>;
  dining: Record<string, LocalizedDiningCopy>;
  diningModal: {
    header: string;
    hoursLabel: string;
  };
  offers: Record<string, LocalizedOfferCopy>;
  modals: {
    recreation: LocalizedInfoModalCopy;
    meetings: LocalizedInfoModalCopy;
    community: LocalizedInfoModalCopy;
    zanzibar: LocalizedInfoModalCopy;
    servicesDirectory: LocalizedInfoModalCopy;
    brochure: LocalizedInfoModalCopy;
  };
  contactPage: {
    heroTitle: string;
    heroSubtitle: string;
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    introHeadline: string;
    introBody: string;
    detailsHeading: string;
    detailsIntro: string;
    addressTitle: string;
    gpsTitle: string;
    copyGps: string;
    gpsCopied: string;
    receptionTitle: string;
    receptionHours: string;
    reservationsTitle: string;
    whatsappLabel: string;
    arrivalTitle: string;
    arrivalDetail: string;
    socialTitle: string;
    inquiryHeading: string;
    inquiryIntro: string;
    fieldName: string;
    fieldNamePlaceholder: string;
    fieldEmail: string;
    fieldEmailPlaceholder: string;
    fieldPhone: string;
    fieldPhonePlaceholder: string;
    fieldTopic: string;
    fieldArrivalDate: string;
    fieldMessage: string;
    fieldMessagePlaceholder: string;
    topics: string[];
    submitBtn: string;
    validationError: string;
    submittedTitle: string;
    submittedBody: string;
    openEmailClient: string;
    messageWhatsapp: string;
    sendAnother: string;
    mapHeading: string;
    mapSubtitle: string;
    directionsTitle: string;
    directionsSteps: Array<{ title: string; detail: string }>;
    openGoogleMaps: string;
    airportNote: string;
  };
  switcher: {
    accommodationPage: string;
    contactPage: string;
    homeReference: string;
  };
}
