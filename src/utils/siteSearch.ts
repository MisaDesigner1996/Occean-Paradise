import {
  DINING_VENUES,
  GALLERY_ITEMS,
  HERO_SLIDES,
  RESORT_CONTACT,
  ROOM_CATEGORIES,
  SPECIAL_OFFERS,
  STANDARD_ROOM_FEATURES,
} from '../data/resortData';

export type PageKey =
  | 'welcome'
  | 'accommodation'
  | 'dining'
  | 'wellness'
  | 'recreation'
  | 'weddings'
  | 'offers'
  | 'zanzibar'
  | 'community'
  | 'gallery'
  | 'location';

export type SiteLayoutMode = 'option4' | 'option3';

export interface SearchPageDefinition {
  key: PageKey;
  pageName: string;
  title: string;
  content: string;
  defaultTags: string[];
  selectors: Record<SiteLayoutMode, string>;
  tabKeyOpt4?: string;
}

export interface SearchResultItem {
  key: PageKey;
  pageName: string;
  title: string;
  snippet: string;
  selector: string;
  matchedTag?: string;
  matchScore: number;
  tabKeyOpt4?: string;
}

const SEO_TAGS_STORAGE_KEY = 'opr_page_seo_tags_v1';

export const SEARCH_PAGES: SearchPageDefinition[] = [
  {
    key: 'welcome',
    pageName: 'The Resort',
    title: 'Welcome to Ocean Paradise Resort & Spa',
    content: [
      'For the best Zanzibar experience Ocean Paradise.',
      'Traditional roundhouse chalets and 6.5 hectares of coastal gardens to ensure your stay in Zanzibar is unforgettable.',
      'North East Coast Pwani Mchangani 98 Roundhouse Chalets Suites 45 min from Zanzibar Airport.',
      'Situated on Zanzibar’s picturesque North East coast overlooking the turquoise Indian Ocean, Ocean Paradise Resort & Spa is a meandering 45-minute journey from Zanzibar Airport through unspoilt countryside and traditional villages.',
      'Sweep down the entrance driveway into 6.5 hectares of colourful landscaped gardens, mature coconut palms, traditional round chalets under pitched makuti roofs, a cascading waterfall feature, and one of the largest swimming pools in Zanzibar.',
      ...HERO_SLIDES.map((s) => `${s.caption} ${s.alt}`),
    ].join(' '),
    defaultTags: [
      'luxury beachfront resort',
      'makuti roof',
      'tropical gardens',
      'airport transfer',
      'pwani mchangani',
      'jambo hospitality',
      'check in check out',
    ],
    selectors: {
      option4: '#opt4-welcome',
      option3: '#opt3-about',
    },
  },
  {
    key: 'accommodation',
    pageName: 'Accommodation',
    title: 'Stay in Paradise — 98 Traditional Roundhouse Chalets & Suites',
    content: [
      'Designed as traditional African roundhouses under pitched makuti roofs, every chalet opens onto a private balcony or seafront terrace amidst coastal gardens.',
      ...ROOM_CATEGORIES.map(
        (r) =>
          `${r.name} ${r.roomSize} ${r.roomCount} ${r.view} ${r.location} ${r.bedType} ${r.maxOccupancy} ${r.shortDescription} ${r.fullDescription}`
      ),
      STANDARD_ROOM_FEATURES.join(' '),
    ].join(' '),
    defaultTags: [
      'rooms',
      'suites',
      'chalets',
      'family room',
      'interconnecting room',
      'seafront',
      'ocean view',
      'garden view',
      'king bed',
      'twin bed',
      'air conditioning',
      'wifi',
    ],
    selectors: {
      option4: '#opt4-highlights',
      option3: '#opt3-rooms',
    },
    tabKeyOpt4: 'rooms',
  },
  {
    key: 'dining',
    pageName: 'Dining & Bars',
    title: 'A Taste of Zanzibar — Restaurants & Bars',
    content: [
      'From panoramic sunrise breakfasts two floors above the palms to wood-fired poolside pizzas and candlelit Swahili seafood dinners right on the sand.',
      ...DINING_VENUES.map(
        (v) =>
          `${v.name} ${v.tag} ${v.cuisine} ${v.location} ${v.timing} ${v.shortDescription} ${v.fullDescription}`
      ),
    ].join(' '),
    defaultTags: [
      'restaurants',
      'bars',
      'breakfast buffet',
      'wood-fired pizza',
      'seafood dinner',
      'swahili cuisine',
      'cocktails',
      'swim-up bar',
      'half board',
      'candlelit dinner',
    ],
    selectors: {
      option4: '#opt4-explore',
      option3: '#opt3-explore',
    },
    tabKeyOpt4: 'dining',
  },
  {
    key: 'wellness',
    pageName: 'Spa & Wellness',
    title: 'An African Sanctuary of Calm & Tranquillity',
    content:
      'Relax, indulge, and spoil yourself in our African-themed spa. Unwind with a luxurious soak in the hot tub or awaken your senses with a dip in the cold plunge—ideal after a day on the ocean or returning from an East African safari. 4 private African-themed massage treatment rooms, 2 relaxing Jacuzzis with hot & cold plunge tubs, traditional steam room & dry sauna, restorative massages, facials, and body, hand & foot rituals.',
    defaultTags: [
      'spa',
      'wellness',
      'massage',
      'couples massage',
      'jacuzzi',
      'hot tub',
      'cold plunge',
      'steam room',
      'sauna',
      'facials',
      'relaxation',
    ],
    selectors: {
      option4: '#opt4-wellness',
      option3: '#opt3-explore',
    },
    tabKeyOpt4: 'spa',
  },
  {
    key: 'recreation',
    pageName: 'Sports & Recreation',
    title: 'Adventure Across Reef & Shore',
    content:
      'From world-class Indian Ocean diving with our on-site PADI dive team to sailing, beach volleyball, and poolside leisure. PADI Scuba Diving & Snorkelling One Ocean dive centre Mnemba Atoll beginner certification courses. Windsurfing, Sailing & Kayaking catamarans sea kayaks. One of Zanzibar’s Largest Swimming Pools wooden footbridge waterfall swim-up pool bar. Fitness Centre light exercise weights up to 14 kg, Beach Volleyball, billiards, table tennis, daily animation team tournaments.',
    defaultTags: [
      'activities',
      'scuba diving',
      'padi',
      'snorkelling',
      'mnemba atoll',
      'water sports',
      'kayaking',
      'windsurfing',
      'sailing',
      'swimming pool',
      'gym',
      'fitness centre',
      'beach volleyball',
    ],
    selectors: {
      option4: '#opt4-explore',
      option3: '#opt3-explore',
    },
    tabKeyOpt4: 'recreation',
  },
  {
    key: 'weddings',
    pageName: 'Weddings & Honeymoons',
    title: 'Romantic Celebrations by the Indian Ocean',
    content:
      'Ocean Paradise is one of the most romantic settings in East Africa for an intimate beachfront wedding or unforgettable honeymoon. Tie the knot on powder-white sand with the turquoise Indian Ocean as your backdrop while our dedicated events team handles every detail. Fresh fruit & flower basket awaiting in your chalet on arrival, complimentary bottle of bubbly, romantic candlelit lobster dinner right on the beach, relaxing couples foot ritual massage at our sanctuary spa.',
    defaultTags: [
      'wedding',
      'honeymoon',
      'honeymoon package',
      'beach wedding',
      'renewal of vows',
      'romantic dinner',
      'lobster dinner',
      'couples getaway',
    ],
    selectors: {
      option4: '#opt4-weddings',
      option3: '#opt3-explore',
    },
  },
  {
    key: 'offers',
    pageName: 'Special Offers',
    title: 'Special Offers & Stay Privileges',
    content: [
      'All year long, Ocean Paradise guarantees the best available rates when reserving directly through our official website.',
      ...SPECIAL_OFFERS.map(
        (o) => `${o.title} ${o.validity} ${o.summary} ${o.highlights.join(' ')} ${o.terms.join(' ')}`
      ),
    ].join(' '),
    defaultTags: [
      'all inclusive',
      'all-inclusive package',
      'discount',
      'direct booking offer',
      'long stay',
      'holiday deals',
      'best rate guarantee',
      'meal plan upgrade',
      'usd 46',
    ],
    selectors: {
      option4: '#opt4-offers-scroll',
      option3: '#opt3-offers',
    },
  },
  {
    key: 'zanzibar',
    pageName: 'Explore Zanzibar',
    title: 'Discover the Magic of the Spice Island',
    content:
      'Located 25 miles off the Tanzanian coast and 6° south of the equator, the Zanzibar archipelago blends Swahili, Arab, and coastal African heritage with extraordinary beaches and fringing coral reefs. Our resort Tour Office curates private island excursions directly from reception. Historic Stone Town UNESCO winding alleys bazaars Arab merchant houses. Spice Island Tours cloves nutmeg cinnamon vanilla. Jozani Chwaka Bay Forest rare endemic Red Colobus Monkeys. Time Zone GMT + 3, Currency TSh USD EUR GBP.',
    defaultTags: [
      'stone town',
      'spice tour',
      'jozani forest',
      'red colobus monkeys',
      'excursions',
      'island tours',
      'coral reef',
      'timezone currency',
      'faq zanzibar',
    ],
    selectors: {
      option4: '#opt4-about-scroll',
      option3: '#opt3-faq',
    },
    tabKeyOpt4: 'zanzibar',
  },
  {
    key: 'community',
    pageName: 'Community Project',
    title: 'Supporting Pwani Mchangani Village',
    content:
      'Since opening in 2004, Ocean Paradise has worked hand in hand with the Sheha Village Elder of neighbouring Pwani Mchangani—building the village mosque, a local school, and a joint community dispensary serving nearly 6,000 residents across Pwani Mchangani and Khandvi. Ongoing maternal health initiatives and complimentary guided village tours for guests.',
    defaultTags: [
      'community',
      'sustainability',
      'charity',
      'village tour',
      'local school',
      'dispensary',
      'pwani mchangani village',
      'eco responsibility',
    ],
    selectors: {
      option4: '#opt4-contact-info-scroll',
      option3: '#opt3-more',
    },
    tabKeyOpt4: 'community',
  },
  {
    key: 'gallery',
    pageName: 'Photo Gallery',
    title: 'Resort Photo Gallery',
    content: [
      'Visual journey across Resort, Accommodation, Swimming Pool, Beach, Dining, Spa, and Zanzibar photography.',
      ...GALLERY_ITEMS.map((g) => `${g.category} ${g.title}`),
    ].join(' '),
    defaultTags: ['photos', 'pictures', 'images', 'gallery', 'visual journey', 'beach photos'],
    selectors: {
      option4: '#opt4-gallery',
      option3: '#opt3-gallery',
    },
  },
  {
    key: 'location',
    pageName: 'Location & Contact',
    title: 'On Zanzibar’s North East Coast',
    content: `${RESORT_CONTACT.name} ${RESORT_CONTACT.address} GPS ${RESORT_CONTACT.gpsFormatted} ${RESORT_CONTACT.gpsDecimal} 24/7 Reception & Reservations ${RESORT_CONTACT.phone} ${RESORT_CONTACT.reservationsPhone} ${RESORT_CONTACT.email} ${RESORT_CONTACT.reservationsEmail} Scenic 45-minute drive from Abeid Amani Karume International Airport (ZNZ) and historic Stone Town.`,
    defaultTags: [
      'map',
      'directions',
      'address',
      'phone',
      'telephone',
      'email',
      'whatsapp',
      'airport distance',
      'gps coordinates',
      'contact us',
    ],
    selectors: {
      option4: '#opt4-contact-info-scroll',
      option3: '#opt3-footer',
    },
  },
];

export type SeoTagsMap = Record<PageKey, string[]>;

export function getDefaultSeoTagsMap(): SeoTagsMap {
  const map = {} as SeoTagsMap;
  for (const page of SEARCH_PAGES) {
    map[page.key] = [...page.defaultTags];
  }
  return map;
}

export function loadSeoTagsMap(): SeoTagsMap {
  const defaults = getDefaultSeoTagsMap();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(SEO_TAGS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SeoTagsMap>;
    const merged = { ...defaults };
    for (const page of SEARCH_PAGES) {
      if (Array.isArray(parsed[page.key])) {
        merged[page.key] = parsed[page.key]!.filter(
          (tag): tag is string => typeof tag === 'string' && tag.trim().length > 0
        );
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}

export function saveSeoTagsMap(tags: SeoTagsMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SEO_TAGS_STORAGE_KEY, JSON.stringify(tags));
  } catch {
    // ignore storage quota failures
  }
}

export function resetSeoTagsMap(): SeoTagsMap {
  const defaults = getDefaultSeoTagsMap();
  saveSeoTagsMap(defaults);
  return defaults;
}

function normalizeForMatch(value: string): string {
  return value
    .toLowerCase()
    .replace(/[-–—_/]+/g, ' ')
    .replace(/[^\w\s+]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildFlexiblePhraseRegex(query: string): RegExp | null {
  const cleaned = query.trim().replace(/[-–—_]+/g, ' ').replace(/\s+/g, ' ');
  if (!cleaned) return null;
  const parts = cleaned.split(' ').filter(Boolean).map(escapeRegExp);
  if (parts.length === 0) return null;
  const pattern = parts.join('[\\s\\-–—_]*');
  return new RegExp(`(${pattern})`, 'gi');
}

function buildSnippet(text: string, query: string): string {
  const normQuery = normalizeForMatch(query);
  const regex = buildFlexiblePhraseRegex(query);
  if (regex) {
    const match = regex.exec(text);
    if (match && match.index >= 0) {
      const start = Math.max(0, match.index - 45);
      const end = Math.min(text.length, match.index + match[0].length + 85);
      const prefix = start > 0 ? '…' : '';
      const suffix = end < text.length ? '…' : '';
      return `${prefix}${text.slice(start, end).trim()}${suffix}`;
    }
  }
  const idx = text.toLowerCase().indexOf(normQuery);
  if (idx >= 0) {
    const start = Math.max(0, idx - 45);
    const end = Math.min(text.length, idx + normQuery.length + 85);
    return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
  }
  return text.slice(0, 125).trim() + (text.length > 125 ? '…' : '');
}

export function searchSiteContent(
  rawQuery: string,
  tagsMap: SeoTagsMap,
  layout: SiteLayoutMode
): SearchResultItem[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const normQuery = normalizeForMatch(trimmed);
  if (!normQuery) return [];
  const queryTokens = normQuery.split(' ').filter(Boolean);
  const phraseRegex = buildFlexiblePhraseRegex(trimmed);

  const results: SearchResultItem[] = [];

  for (const page of SEARCH_PAGES) {
    const selector = page.selectors[layout];
    const domEl =
      typeof document !== 'undefined' ? document.querySelector(selector) : null;
    const domText = domEl?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    const combinedVisibleText = `${page.title} ${domText} ${page.content}`;
    const normVisible = normalizeForMatch(combinedVisibleText);
    const normTitle = normalizeForMatch(page.title);
    const normPageName = normalizeForMatch(page.pageName);

    const pageTags = tagsMap[page.key] ?? [];
    const matchedTag = pageTags.find((tag) => {
      const nt = normalizeForMatch(tag);
      return nt.includes(normQuery) || normQuery.includes(nt);
    });

    const exactPhraseVisible = phraseRegex ? phraseRegex.test(combinedVisibleText) : false;
    if (phraseRegex) phraseRegex.lastIndex = 0;

    const allTokensInVisible = queryTokens.every((tk) => normVisible.includes(tk));
    const allTokensInTags = pageTags.some((tag) => {
      const nt = normalizeForMatch(tag);
      return queryTokens.every((tk) => nt.includes(tk));
    });

    if (!exactPhraseVisible && !allTokensInVisible && !matchedTag && !allTokensInTags) {
      continue;
    }

    let score = 0;
    if (normTitle.includes(normQuery) || normPageName.includes(normQuery)) score += 100;
    if (exactPhraseVisible) score += 60;
    if (allTokensInVisible) score += 30;
    if (matchedTag) score += 45;
    else if (allTokensInTags) score += 20;

    const snippetSource =
      domText && phraseRegex && phraseRegex.test(domText) ? domText : page.content;
    if (phraseRegex) phraseRegex.lastIndex = 0;

    results.push({
      key: page.key,
      pageName: page.pageName,
      title: page.title,
      snippet: matchedTag && !exactPhraseVisible
        ? `${page.content.slice(0, 105).trim()}…`
        : buildSnippet(snippetSource, trimmed),
      selector,
      matchedTag: matchedTag || (allTokensInTags && !allTokensInVisible ? pageTags.find((t) => queryTokens.every((tk) => normalizeForMatch(t).includes(tk))) : undefined),
      matchScore: score,
      tabKeyOpt4: page.tabKeyOpt4,
    });
  }

  return results.sort((a, b) => b.matchScore - a.matchScore);
}

export function clearSearchHighlights(): void {
  if (typeof document === 'undefined') return;
  const marks = document.querySelectorAll('mark[data-opr-search-highlight="true"]');
  marks.forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;
    parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
    parent.normalize();
  });

  const pulsed = document.querySelectorAll('[data-opr-search-section-pulse="true"]');
  pulsed.forEach((el) => {
    el.removeAttribute('data-opr-search-section-pulse');
    el.classList.remove('ring-2', 'ring-[#00afc0]', 'ring-inset');
  });
}

export function highlightMatchInSection(selector: string, query: string): number {
  if (typeof document === 'undefined') return 0;
  clearSearchHighlights();

  const container = document.querySelector(selector);
  if (!container) return 0;

  const regex = buildFlexiblePhraseRegex(query);
  if (!regex) {
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return 0;
  }

  const textNodes: Text[] = [];
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parentEl = node.parentElement;
      if (!parentEl) return NodeFilter.FILTER_REJECT;
      const tag = parentEl.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'INPUT' || tag === 'TEXTAREA') {
        return NodeFilter.FILTER_REJECT;
      }
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  let currentNode = walker.nextNode();
  while (currentNode) {
    textNodes.push(currentNode as Text);
    currentNode = walker.nextNode();
  }

  let matchCount = 0;

  for (const textNode of textNodes) {
    const value = textNode.nodeValue || '';
    regex.lastIndex = 0;
    if (!regex.test(value)) continue;

    regex.lastIndex = 0;
    const fragment = document.createDocumentFragment();
    let lastIdx = 0;
    let match: RegExpExecArray | null = regex.exec(value);

    while (match !== null) {
      const startIdx = match.index;
      const matchedText = match[0];
      if (startIdx > lastIdx) {
        fragment.appendChild(document.createTextNode(value.slice(lastIdx, startIdx)));
      }
      const mark = document.createElement('mark');
      mark.setAttribute('data-opr-search-highlight', 'true');
      mark.className =
        'bg-[#fef08a] text-[#1f335c] px-1 py-0.5 rounded-[2px] font-medium ring-1 ring-[#eab308]';
      mark.textContent = matchedText;
      fragment.appendChild(mark);
      matchCount++;
      lastIdx = startIdx + matchedText.length;
      match = regex.exec(value);
    }

    if (lastIdx < value.length) {
      fragment.appendChild(document.createTextNode(value.slice(lastIdx)));
    }

    textNode.parentNode?.replaceChild(fragment, textNode);
  }

  const firstMark = container.querySelector('mark[data-opr-search-highlight="true"]');
  if (firstMark) {
    firstMark.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    container.setAttribute('data-opr-search-section-pulse', 'true');
    container.classList.add('ring-2', 'ring-[#00afc0]', 'ring-inset');
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return matchCount;
}
