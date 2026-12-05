import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Coffee,
  Expand,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Tv,
  Users,
  Wind,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  ACCOMMODATION_AMENITIES_GRID,
  AccommodationFilterGroup,
  DINING_VENUES,
  RESORT_CONTACT,
  RESORT_LOGO,
  ROOM_CATEGORIES,
  ROOM_FILTER_GROUPS,
  ROOM_GALLERIES,
  RoomCategory,
  SPECIAL_OFFERS,
  buildOfficialBookingUrl,
} from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MenuSearchBar } from '../components/MenuSearchBar';
import { LanguageSelector } from '../components/LanguageSelector';
import { FooterSocialLinks } from '../components/SocialLinksBar';
import { TripAdvisorWidget } from '../components/TripAdvisorWidget';
import { HolidayCheckWidget } from '../components/HolidayCheckWidget';
import { TrustYouWidget } from '../components/TrustYouWidget';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4AccommodationPageProps {
  initialRoomId?: string | null;
  onNavigateHome: (sectionSelector?: string) => void;
  onNavigateContact?: () => void;
}

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  return formatIsoDate(dt);
}

const AMENITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ensuite: Bath,
  climate: Wind,
  terrace: Sun,
  'mosquito-net': ShieldCheck,
  refreshments: Coffee,
  connectivity: Tv,
  safe: Lock,
  family: Users,
};

export const Option4AccommodationPage: React.FC<Option4AccommodationPageProps> = ({
  initialRoomId,
  onNavigateHome,
  onNavigateContact,
}) => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<AccommodationFilterGroup>('all');
  const [roomPhotoIndex, setRoomPhotoIndex] = useState<Record<string, number>>({});
  const [expandedAmenities, setExpandedAmenities] = useState<Record<string, boolean>>({});
  const [detailModalRoom, setDetailModalRoom] = useState<RoomCategory | null>(null);
  const [detailPhotoIdx, setDetailPhotoIdx] = useState(0);
  const [activeOfferIdx, setActiveOfferIdx] = useState(0);

  const todayIso = useMemo(() => formatIsoDate(new Date()), []);
  const [checkIn, setCheckIn] = useState(() => addDays(todayIso, 14));
  const [checkOut, setCheckOut] = useState(() => addDays(todayIso, 19));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const filterTabs: Array<{ id: AccommodationFilterGroup; label: string; count: number }> = useMemo(
    () => [
      { id: 'all', label: t.accommodationPage.filterAll, count: ROOM_CATEGORIES.length },
      {
        id: 'garden',
        label: t.accommodationPage.filterGarden,
        count: ROOM_CATEGORIES.filter((r) => ROOM_FILTER_GROUPS[r.id] === 'garden').length,
      },
      {
        id: 'beachfront',
        label: t.accommodationPage.filterDeluxe,
        count: ROOM_CATEGORIES.filter((r) => ROOM_FILTER_GROUPS[r.id] === 'beachfront').length,
      },
      {
        id: 'suites',
        label: t.accommodationPage.filterSuites,
        count: ROOM_CATEGORIES.filter((r) => ROOM_FILTER_GROUPS[r.id] === 'suites').length,
      },
    ],
    [
      t.accommodationPage.filterAll,
      t.accommodationPage.filterGarden,
      t.accommodationPage.filterDeluxe,
      t.accommodationPage.filterSuites,
    ]
  );

  const nights = useMemo(() => {
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const bookingUrl = useMemo(() => {
    if (!checkIn || !checkOut || nights <= 0) return '#acc-booking';
    return buildOfficialBookingUrl({
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults,
      children,
      childAges: [6, 8, 10],
      rooms: 1,
    });
  }, [checkIn, checkOut, nights, adults, children]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (initialRoomId) {
      setActiveFilter('all');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`room-${initialRoomId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [initialRoomId]);

  useEffect(() => {
    if (!detailModalRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailModalRoom(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailModalRoom]);

  const filteredRooms = useMemo(() => {
    if (activeFilter === 'all') return ROOM_CATEGORIES;
    return ROOM_CATEGORIES.filter((room) => ROOM_FILTER_GROUPS[room.id] === activeFilter);
  }, [activeFilter]);

  const getRoomPhotos = (room: RoomCategory) => {
    const localized = t.rooms[room.id];
    const base = ROOM_GALLERIES[room.id] ?? [{ src: room.image, caption: room.name }];
    return base.map((photo, idx) => ({
      src: photo.src,
      caption: localized?.galleryCaptions[idx] ?? photo.caption,
    }));
  };

  const stepRoomPhoto = (roomId: string, total: number, dir: -1 | 1) => {
    setRoomPhotoIndex((prev) => {
      const current = prev[roomId] ?? 0;
      const next = (current + dir + total) % total;
      return { ...prev, [roomId]: next };
    });
  };

  const setRoomPhoto = (roomId: string, index: number) => {
    setRoomPhotoIndex((prev) => ({ ...prev, [roomId]: index }));
  };

  const toggleAmenities = (roomId: string) => {
    setExpandedAmenities((prev) => ({ ...prev, [roomId]: !prev[roomId] }));
  };

  const scrollToElement = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const jumpToRoom = (roomId: string) => {
    setActiveFilter('all');
    window.setTimeout(() => {
      const el = document.getElementById(`room-${roomId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  const openRoomModal = (room: RoomCategory) => {
    setDetailPhotoIdx(roomPhotoIndex[room.id] ?? 0);
    setDetailModalRoom(room);
  };

  const navLinks = [
    { id: 'resort', label: t.nav.theResort, selector: '#opt4-welcome', isCurrent: false },
    { id: 'accommodation', label: t.nav.accommodation, selector: '#room', isCurrent: true },
    { id: 'dining', label: t.nav.dining, selector: '#opt4-explore', isCurrent: false },
    { id: 'experiences', label: t.nav.experiences, selector: '#opt4-explore', isCurrent: false },
    { id: 'zanzibar', label: t.nav.exploreZanzibar, selector: '#opt4-about-scroll', isCurrent: false },
    { id: 'offers', label: t.nav.specialOffers, selector: '#opt4-offers-scroll', isCurrent: false },
    { id: 'contact', label: t.nav.contactUs, selector: '#opt4-location', isCurrent: false },
  ];

  const activeOffer = SPECIAL_OFFERS[activeOfferIdx] ?? SPECIAL_OFFERS[0];
  const localizedActiveOffer = t.offers[activeOffer.id];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b] font-sans">
      {/* 1. Inside-Page Hero Banner with Gulf Hotel Reference Header & Floating Booking Bar */}
      <section
        id="acc-hero"
        className="relative w-full min-h-[470px] lg:h-[62vh] lg:min-h-[520px] lg:max-h-[640px] flex flex-col justify-between overflow-hidden bg-[#132645]"
      >
        <ImageWithFallback
          src="/images/opr/room-seafront.jpg"
          alt="Traditional makuti-roofed roundhouse chalets along the coastal palm gardens at Ocean Paradise Zanzibar"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a162b]/75 via-[#0a162b]/38 to-[#0a162b]/80 pointer-events-none"
          aria-hidden="true"
        />

        {/* Fixed Sticky Header on Scroll */}
        <div
          className={`fixed top-0 left-0 right-0 z-50 bg-[#1f335c]/96 backdrop-blur-md border-b border-white/10 shadow-md transition-all duration-200 ${
            scrolled
              ? 'translate-y-0 opacity-100'
              : '-translate-y-full opacity-0 pointer-events-none'
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-3 sm:px-8 h-14 flex items-center justify-between sm:grid sm:grid-cols-[1fr_auto_1fr] gap-2">
            <div className="justify-self-start flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={t.common.openMenuAria}
                className="min-w-[38px] min-h-[44px] inline-flex items-center gap-1.5 text-white hover:text-[#6ce6f2] transition-colors cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" />
                <span className="hidden sm:inline text-xs font-normal tracking-[0.14em] uppercase whitespace-nowrap">
                  {t.common.menu}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome()}
                className="hidden md:inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-white/80 hover:text-[#6ce6f2] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.common.home}</span>
              </button>
            </div>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              aria-label="Return to Ocean Paradise Resort & Spa Zanzibar Home"
              className="justify-self-center inline-flex items-center justify-center shrink-0"
            >
              <img
                src={RESORT_LOGO}
                alt="Ocean Paradise Resort & Spa Zanzibar"
                width={130}
                height={48}
                className="h-7 sm:h-9 w-auto object-contain brightness-0 invert"
              />
            </a>

            <div className="justify-self-end flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <MenuSearchBar
                layout="option4"
                variant="dark"
                onBeforeNavigate={(item) => {
                  setMobileMenuOpen(false);
                  if (item.key === 'location' && onNavigateContact) {
                    onNavigateContact();
                  } else if (item.key !== 'accommodation') {
                    onNavigateHome(item.selector);
                  } else {
                    scrollToElement('#room');
                  }
                }}
              />
              <a
                href="#acc-booking"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement('#acc-booking');
                }}
                className="min-h-[38px] px-2.5 sm:px-4 inline-flex items-center justify-center text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-white bg-[#00afc0] hover:bg-[#008e9c] transition-colors rounded-xs whitespace-nowrap shrink-0"
              >
                {t.common.bookNow}
              </a>
              <LanguageSelector variant="dark" />
            </div>
          </div>
        </div>

        {/* Overlay Header */}
        <header
          className={`relative z-20 w-full transition-opacity duration-200 ${
            scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-4 pb-2 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={t.common.openMenuAria}
                className="min-w-[40px] min-h-[44px] inline-flex items-center gap-2 text-white hover:text-[#6ce6f2] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
                <span className="hidden sm:inline text-xs font-normal tracking-wider uppercase whitespace-nowrap">
                  {t.common.menu}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateHome()}
                className="hidden md:inline-flex items-center gap-1.5 min-h-[40px] text-[11px] font-normal tracking-[0.14em] uppercase text-white/85 hover:text-[#6ce6f2] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.common.home}</span>
              </button>
            </div>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
              className="inline-flex items-center justify-center shrink-0"
            >
              <img
                src={RESORT_LOGO}
                alt="Ocean Paradise Resort & Spa Zanzibar"
                width={150}
                height={54}
                className="h-9 sm:h-12 w-auto object-contain brightness-0 invert"
              />
            </a>

            <div className="flex items-center gap-1 sm:gap-1.5 text-white shrink-0">
              <a
                href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
                aria-label="Call Resort Reception"
                className="hidden sm:flex w-9 h-10 items-center justify-center hover:text-[#6ce6f2] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="#opt4-location"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigateContact) {
                    onNavigateContact();
                  } else {
                    onNavigateHome('#opt4-location');
                  }
                }}
                aria-label="View Resort Location"
                className="hidden sm:flex w-9 h-10 items-center justify-center hover:text-[#6ce6f2] transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${RESORT_CONTACT.email}`}
                aria-label="Email Resort"
                className="hidden sm:flex w-9 h-10 items-center justify-center hover:text-[#6ce6f2] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <div className="lg:hidden">
                <MenuSearchBar
                  layout="option4"
                  variant="dark"
                  onBeforeNavigate={(item) => {
                    setMobileMenuOpen(false);
                    if (item.key === 'location' && onNavigateContact) {
                      onNavigateContact();
                    } else if (item.key !== 'accommodation') {
                      onNavigateHome(item.selector);
                    } else {
                      scrollToElement('#room');
                    }
                  }}
                />
              </div>
              <LanguageSelector variant="dark" className="ml-0.5 sm:ml-1.5" />
            </div>
          </div>

          {/* Centered Uppercase Nav Row */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 px-6 py-2.5 text-[10px] xl:text-[11px] font-normal tracking-[0.14em] xl:tracking-[0.16em] text-white/95"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.selector}
                aria-current={link.isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.isCurrent) {
                    scrollToElement('#room');
                  } else if (link.id === 'contact' && onNavigateContact) {
                    onNavigateContact();
                  } else {
                    onNavigateHome(link.selector);
                  }
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
                  link.isCurrent
                    ? 'text-[#6ce6f2] border-b border-[#6ce6f2]'
                    : 'hover:text-[#6ce6f2]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <MenuSearchBar
              layout="option4"
              variant="dark"
              onBeforeNavigate={(item) => {
                setMobileMenuOpen(false);
                if (item.key === 'location' && onNavigateContact) {
                  onNavigateContact();
                } else if (item.key !== 'accommodation') {
                  onNavigateHome(item.selector);
                } else {
                  scrollToElement('#room');
                }
              }}
            />
          </nav>
        </header>

        {/* Center Hero Headline */}
        <div className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-8 py-6 text-center space-y-3">
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-light uppercase tracking-[0.22em] text-white leading-[1.25] text-balance drop-shadow-sm">
            {t.accommodationPage.heroTitle}
          </h1>
          <p className="text-xs sm:text-sm font-light tracking-[0.12em] uppercase text-white/90">
            {t.accommodationPage.heroSubtitle}
          </p>
        </div>

        {/* Bottom Floating White Availability Bar */}
        <div id="acc-booking" className="relative z-20 px-4 sm:px-8 pb-6 sm:pb-8">
          <div className="max-w-[840px] mx-auto bg-white rounded-sm shadow-xl px-4 py-3 sm:px-5 sm:py-3">
            <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_auto_auto_auto] gap-2.5 md:gap-3 items-center">
              <div className="col-span-1">
                <label htmlFor="acc-checkin" className="sr-only">
                  {t.common.checkIn}
                </label>
                <input
                  id="acc-checkin"
                  type="date"
                  min={todayIso}
                  value={checkIn}
                  onChange={(e) => {
                    setBookingError(null);
                    setCheckIn(e.target.value);
                    if (e.target.value && checkOut && e.target.value >= checkOut) {
                      setCheckOut(addDays(e.target.value, 1));
                    }
                  }}
                  className="w-full h-10 px-2 text-xs sm:text-sm text-[#1f335c] font-medium bg-transparent border-b md:border-b-0 md:border-r border-slate-200 tabular-nums focus:outline-none"
                />
              </div>

              <div className="col-span-1">
                <label htmlFor="acc-checkout" className="sr-only">
                  {t.common.checkOut}
                </label>
                <input
                  id="acc-checkout"
                  type="date"
                  min={addDays(checkIn || todayIso, 1)}
                  value={checkOut}
                  onChange={(e) => {
                    setBookingError(null);
                    setCheckOut(e.target.value);
                  }}
                  className="w-full h-10 px-2 text-xs sm:text-sm text-[#1f335c] font-medium bg-transparent border-b md:border-b-0 md:border-r border-slate-200 tabular-nums focus:outline-none"
                />
              </div>

              <div className="col-span-1 flex items-center justify-between gap-2 px-1 md:px-2.5 md:border-r border-slate-200">
                <label htmlFor="acc-adults" className="text-xs text-[#596575]">
                  {t.common.adults}
                </label>
                <select
                  id="acc-adults"
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="h-9 text-xs sm:text-sm font-semibold text-[#1f335c] bg-transparent tabular-nums focus:outline-none"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-1 flex items-center justify-between gap-2 px-1 md:px-2.5">
                <label htmlFor="acc-children" className="text-xs text-[#596575]">
                  {t.common.children}
                </label>
                <select
                  id="acc-children"
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="h-9 text-xs sm:text-sm font-semibold text-[#1f335c] bg-transparent tabular-nums focus:outline-none"
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2 md:col-span-1">
                <a
                  href={bookingUrl}
                  target={nights > 0 ? '_blank' : undefined}
                  rel={nights > 0 ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!checkIn || !checkOut || nights <= 0) {
                      e.preventDefault();
                      setBookingError(t.common.bookingDateError);
                    }
                  }}
                  className="w-full min-h-[40px] h-10 px-5 inline-flex items-center justify-center text-center text-[11px] font-semibold tracking-wider uppercase text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap"
                >
                  {t.common.checkAvailability}
                </a>
              </div>
            </div>
            {bookingError && (
              <p role="alert" className="mt-1.5 text-xs text-[#a92c3c] text-center">
                {bookingError}
              </p>
            )}
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* 2. Gulf Hotel Reference Intro Statement Strip with Breadcrumb */}
        <section className="py-10 sm:py-14 bg-[#f7fafb] text-center px-4 border-b border-slate-200/70">
          <div className="max-w-3xl mx-auto">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-[11px] font-normal uppercase tracking-[0.16em] text-[#596575] mb-5"
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="hover:text-[#00afc0] transition-colors"
              >
                {t.accommodationPage.breadcrumbHome}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#1f335c] font-medium">
                {t.accommodationPage.breadcrumbCurrent}
              </span>
            </nav>

            <h2 className="font-sans text-xl sm:text-2xl lg:text-[26px] font-light text-[#1f335c] leading-[1.38] tracking-[-0.01em] mb-4 text-balance">
              {t.accommodationPage.introHeadline}
            </h2>

            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75] max-w-2xl mx-auto mb-5">
              {t.accommodationPage.introBody}
            </p>

            <div className="flex items-center justify-center gap-2 mb-5" aria-hidden="true">
              <span className="w-1 h-1 rounded-full bg-[#00afc0]" />
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="w-1 h-1 rounded-full bg-slate-300" />
            </div>

            <button
              type="button"
              onClick={() => scrollToElement('#room')}
              className="inline-flex flex-col items-center gap-1.5 text-[10px] font-medium tracking-[0.2em] uppercase text-[#596575] hover:text-[#00afc0] transition-colors cursor-pointer"
            >
              <span className="underline underline-offset-4">{t.accommodationPage.exploreCta}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* 3. #room Interactive Category Filter & Quick-Jump Strip */}
        <section
          id="room"
          className="scroll-mt-14 bg-white border-b border-slate-200 sticky top-14 z-30"
        >
          <div className="max-w-[1260px] mx-auto px-4 sm:px-8 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter accommodation by category"
              className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`min-h-[40px] px-3.5 sm:px-4 py-2 text-[11px] font-medium uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                      isActive
                        ? 'border-[#00afc0] text-[#1f335c] bg-[#f7fafb]'
                        : 'border-transparent text-[#596575] hover:text-[#00afc0]'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-4 text-[11px] font-light text-[#596575]">
              <span className="tabular-nums">{t.accommodationPage.chaletCountSummary}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => scrollToElement('#acc-compare')}
                className="font-medium uppercase tracking-[0.12em] text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                {t.accommodationPage.compareAll}
              </button>
            </div>
          </div>
        </section>

        {/* 4. Alternating 2-Column Room & Suite Showcase Rows */}
        <section aria-label="Ocean Paradise Rooms and Suites Catalogue" className="bg-white">
          <div className="max-w-[1260px] mx-auto px-4 sm:px-8 divide-y divide-slate-200/80">
            {filteredRooms.map((room, index) => {
              const localized = t.rooms[room.id];
              const roomName = localized?.name ?? room.name;
              const photos = getRoomPhotos(room);
              const currentIdx = roomPhotoIndex[room.id] ?? 0;
              const currentPhoto = photos[currentIdx] ?? photos[0];
              const isReversed = index % 2 === 1;
              const isAmenitiesOpen = Boolean(expandedAmenities[room.id]);

              return (
                <article
                  key={room.id}
                  id={`room-${room.id}`}
                  className="scroll-mt-32 py-12 sm:py-16 lg:py-20"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Media Column */}
                    <div
                      className={`lg:col-span-7 space-y-3 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 group">
                        <ImageWithFallback
                          key={currentPhoto.src}
                          src={currentPhoto.src}
                          alt={`${roomName} — ${currentPhoto.caption}`}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                        />

                        {photos.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() => stepRoomPhoto(room.id, photos.length, -1)}
                              aria-label={`Previous photo of ${roomName}`}
                              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => stepRoomPhoto(room.id, photos.length, 1)}
                              aria-label={`Next photo of ${roomName}`}
                              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => openRoomModal(room)}
                          aria-label={`Open full gallery and specifications for ${roomName}`}
                          className="absolute top-3 right-3 h-9 px-3 bg-[#09152b]/70 hover:bg-[#00afc0] text-white text-[10px] font-medium uppercase tracking-[0.14em] inline-flex items-center gap-1.5 backdrop-blur-xs transition-colors cursor-pointer"
                        >
                          <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.accommodationPage.galleryBtn}</span>
                        </button>

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09152b]/80 via-[#09152b]/35 to-transparent px-4 py-3 flex items-end justify-between gap-4 text-white">
                          <p className="text-xs font-light text-white/95 line-clamp-1">
                            {currentPhoto.caption}
                          </p>
                          <span className="text-[11px] font-medium tabular-nums text-[#6ce6f2] shrink-0">
                            {currentIdx + 1} / {photos.length}
                          </span>
                        </div>
                      </div>

                      {photos.length > 1 && (
                        <div className="grid grid-cols-3 gap-2.5">
                          {photos.map((photo, pIdx) => (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() => setRoomPhoto(room.id, pIdx)}
                              aria-label={`Show photo ${pIdx + 1} for ${roomName}`}
                              className={`aspect-[16/9] overflow-hidden bg-slate-100 border transition-all cursor-pointer ${
                                currentIdx === pIdx
                                  ? 'border-[#00afc0] ring-1 ring-[#00afc0]'
                                  : 'border-slate-200 opacity-75 hover:opacity-100'
                              }`}
                            >
                              <ImageWithFallback
                                src={photo.src}
                                alt={photo.caption}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Details Column */}
                    <div
                      className={`lg:col-span-5 space-y-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-normal text-[#00afc0] tracking-[0.06em] mb-2 tabular-nums">
                          <span>{localized?.roomSize ?? room.roomSize}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{localized?.roomCount ?? room.roomCount}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{localized?.view ?? room.view}</span>
                        </p>

                        <h2 className="font-sans text-2xl sm:text-[28px] font-light uppercase tracking-[0.08em] text-[#1f335c] leading-tight mb-3 text-balance">
                          {roomName}
                        </h2>

                        <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.78]">
                          {localized?.fullDescription ?? room.fullDescription}
                        </p>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 py-4 border-y border-slate-200 text-xs">
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575] mb-0.5">
                            {t.accommodationPage.roomSize}
                          </dt>
                          <dd className="text-[#1f335c] font-medium tabular-nums">
                            {localized?.roomSize ?? room.roomSize}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575] mb-0.5">
                            {t.accommodationPage.maxOccupancy}
                          </dt>
                          <dd className="text-[#1f335c] font-medium">
                            {localized?.maxOccupancy ?? room.maxOccupancy}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575] mb-0.5">
                            {t.accommodationPage.bedConfig}
                          </dt>
                          <dd className="text-[#475569] leading-relaxed">
                            {localized?.bedType ?? room.bedType}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575] mb-0.5">
                            {t.accommodationPage.locationProximity}
                          </dt>
                          <dd className="text-[#475569] leading-relaxed tabular-nums">
                            {localized?.location ?? room.location}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575] mb-0.5">
                            {t.accommodationPage.outdoorSpace}
                          </dt>
                          <dd className="text-[#475569]">
                            {localized?.outdoorSpace ?? room.outdoorSpace}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575] mb-0.5">
                            {t.accommodationPage.interconnecting}
                          </dt>
                          <dd className="text-[#475569]">
                            {localized?.interconnecting ?? room.interconnecting}
                          </dd>
                        </div>
                      </dl>

                      <div>
                        <button
                          type="button"
                          onClick={() => toggleAmenities(room.id)}
                          aria-expanded={isAmenitiesOpen}
                          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#1f335c] hover:text-[#00afc0] transition-colors cursor-pointer"
                        >
                          <span>
                            {isAmenitiesOpen
                              ? t.accommodationPage.hideAmenities
                              : t.accommodationPage.showAmenities}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isAmenitiesOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isAmenitiesOpen && (
                          <ul className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#475569]">
                            {(localized?.features ?? room.features).map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check
                                  className="w-3.5 h-3.5 text-[#00afc0] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="pt-1 flex flex-wrap items-center gap-4">
                        <a
                          href={bookingUrl}
                          target={nights > 0 ? '_blank' : undefined}
                          rel={nights > 0 ? 'noopener noreferrer' : undefined}
                          onClick={(e) => {
                            if (!checkIn || !checkOut || nights <= 0) {
                              e.preventDefault();
                              setBookingError(t.common.bookingDateError);
                              scrollToElement('#acc-booking');
                            }
                          }}
                          className="min-h-[44px] px-6 py-2.5 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap"
                        >
                          {t.accommodationPage.bookThisRoom}
                        </a>

                        <button
                          type="button"
                          onClick={() => openRoomModal(room)}
                          className="min-h-[44px] text-[11px] font-medium uppercase tracking-[0.16em] text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                        >
                          {t.accommodationPage.fullSpecs}
                        </button>

                        <a
                          href={room.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1 text-[11px] font-normal text-[#596575] hover:text-[#00afc0] whitespace-nowrap"
                        >
                          <span>{t.common.officialPage}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 5. Standard Chalet Amenities & In-Room Comforts Grid */}
        <section className="py-14 sm:py-18 bg-[#f7fafb] border-y border-slate-200/70">
          <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <h2 className="font-sans text-2xl sm:text-[28px] font-light uppercase tracking-[0.12em] text-[#1f335c] mb-2">
                {t.accommodationPage.amenitiesTitle}
              </h2>
              <p className="text-xs sm:text-[13px] font-light text-[#596575] leading-relaxed">
                {t.accommodationPage.amenitiesSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ACCOMMODATION_AMENITIES_GRID.map((item) => {
                const IconComp = AMENITY_ICONS[item.id] ?? Sparkles;
                const localizedItem = t.accommodationPage.amenitiesGrid[item.id];
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-slate-200/80 p-6 space-y-3"
                  >
                    <div className="w-10 h-10 bg-[#f7fafb] border border-slate-200/80 text-[#00afc0] flex items-center justify-center">
                      <IconComp className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                    </div>
                    <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-[#1f335c]">
                      {localizedItem?.title ?? item.title}
                    </h3>
                    <p className="text-xs font-light text-[#596575] leading-[1.65]">
                      {localizedItem?.detail ?? item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. At-a-Glance Room Comparison Table */}
        <section id="acc-compare" className="scroll-mt-28 py-14 sm:py-18 bg-white">
          <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-sans text-2xl sm:text-[28px] font-light uppercase tracking-[0.12em] text-[#1f335c] mb-1.5">
                  {t.accommodationPage.compareTitle}
                </h2>
                <p className="text-xs sm:text-[13px] font-light text-[#596575]">
                  {t.accommodationPage.compareSubtitle}
                </p>
              </div>
              <a
                href={bookingUrl}
                target={nights > 0 ? '_blank' : undefined}
                rel={nights > 0 ? 'noopener noreferrer' : undefined}
                className="min-h-[40px] px-5 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors rounded-xs whitespace-nowrap self-start sm:self-auto"
              >
                {t.accommodationPage.viewAllLiveRates}
              </a>
            </div>

            <div className="overflow-x-auto border border-slate-200">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#f7fafb] border-b border-slate-200 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575]">
                    <th className="py-3.5 px-4">{t.accommodationPage.tableHeaders.category}</th>
                    <th className="py-3.5 px-4">{t.accommodationPage.tableHeaders.size}</th>
                    <th className="py-3.5 px-4">{t.accommodationPage.tableHeaders.beds}</th>
                    <th className="py-3.5 px-4">{t.accommodationPage.tableHeaders.view}</th>
                    <th className="py-3.5 px-4">{t.accommodationPage.tableHeaders.distance}</th>
                    <th className="py-3.5 px-4">{t.accommodationPage.tableHeaders.guests}</th>
                    <th className="py-3.5 px-4 text-right">
                      {t.accommodationPage.tableHeaders.action}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs text-[#475569]">
                  {ROOM_CATEGORIES.map((room) => {
                    const localized = t.rooms[room.id];
                    return (
                      <tr
                        key={room.id}
                        className="hover:bg-[#f7fafb]/70 transition-colors"
                      >
                        <td className="py-4 px-4 font-medium text-[#1f335c]">
                          <button
                            type="button"
                            onClick={() => jumpToRoom(room.id)}
                            className="text-left hover:text-[#00afc0] transition-colors cursor-pointer"
                          >
                            {localized?.name ?? room.name}
                          </button>
                        </td>
                        <td className="py-4 px-4 tabular-nums whitespace-nowrap">
                          {localized?.roomSize ?? room.roomSize}
                        </td>
                        <td className="py-4 px-4">{localized?.bedType ?? room.bedType}</td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {localized?.view ?? room.view}
                        </td>
                        <td className="py-4 px-4 tabular-nums">
                          {localized?.location ?? room.location}
                        </td>
                        <td className="py-4 px-4">
                          {localized?.maxOccupancy ?? room.maxOccupancy}
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openRoomModal(room)}
                            className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#00afc0] hover:text-[#1f335c] underline underline-offset-4 cursor-pointer"
                          >
                            {t.accommodationPage.detailsAction}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 7. Gulf Hotel Reference "Rooms Package" / Direct Stay Privileges Showcase */}
        <section className="py-14 sm:py-18 bg-[#f7fafb] border-t border-slate-200/70">
          <div className="max-w-[980px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-8 border-b border-slate-200">
              <div
                role="tablist"
                aria-label="Accommodation stay packages and offers"
                className="flex flex-wrap items-center gap-4 sm:gap-7"
              >
                {SPECIAL_OFFERS.map((offer, idx) => (
                  <button
                    key={offer.id}
                    type="button"
                    role="tab"
                    aria-selected={activeOfferIdx === idx}
                    onClick={() => setActiveOfferIdx(idx)}
                    className={`pb-2 text-[11px] font-medium uppercase tracking-[0.16em] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                      activeOfferIdx === idx
                        ? 'border-[#00afc0] text-[#1f335c]'
                        : 'border-transparent text-[#596575] hover:text-[#1f335c]'
                    }`}
                  >
                    {t.offersSection.packageTabLabels[idx] ?? offer.title}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveOfferIdx(
                      (prev) => (prev - 1 + SPECIAL_OFFERS.length) % SPECIAL_OFFERS.length
                    )
                  }
                  aria-label="Previous accommodation privilege"
                  className="w-9 h-9 rounded-full bg-white border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveOfferIdx((prev) => (prev + 1) % SPECIAL_OFFERS.length)}
                  aria-label="Next accommodation privilege"
                  className="w-9 h-9 rounded-full bg-white border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 border border-slate-200/80">
              <div className="md:col-span-6 aspect-[16/10] overflow-hidden bg-slate-100">
                <ImageWithFallback
                  key={activeOffer.image}
                  src={activeOffer.image}
                  alt={localizedActiveOffer?.title ?? activeOffer.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-6 space-y-3.5">
                <p className="text-[11px] font-medium text-[#00afc0] tabular-nums">
                  {localizedActiveOffer?.validity ?? activeOffer.validity}
                </p>
                <h3 className="font-sans text-xl sm:text-2xl font-light uppercase tracking-[0.06em] text-[#1f335c]">
                  {localizedActiveOffer?.title ?? activeOffer.title}
                </h3>
                <p className="text-xs sm:text-[13px] font-light text-[#475569] leading-[1.7]">
                  {localizedActiveOffer?.summary ?? activeOffer.summary}
                </p>
                <ul className="space-y-1.5 pt-1 text-xs text-[#394554]">
                  {(localizedActiveOffer?.highlights ?? activeOffer.highlights).map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-[#17a84b] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <a
                    href={bookingUrl}
                    target={nights > 0 ? '_blank' : undefined}
                    rel={nights > 0 ? 'noopener noreferrer' : undefined}
                    className="min-h-[42px] px-5 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs"
                  >
                    {t.offersSection.bookDirectRates}
                  </a>
                  <a
                    href={activeOffer.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4"
                  >
                    {t.offersSection.offerDetails}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Consistent Ocean Paradise Architectural Footer */}
      <footer className="bg-[#f7fafb] border-t border-slate-200 text-[#475569]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-8 pt-12 pb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-12 text-xs font-light leading-relaxed">
            <ul className="space-y-1.5">
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.id}>
                  <a
                    href={`#room-${room.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      jumpToRoom(room.id);
                    }}
                    className="hover:text-[#00afc0]"
                  >
                    {t.rooms[room.id]?.name ?? room.name}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="space-y-1.5">
              {DINING_VENUES.map((venue) => (
                <li key={venue.id}>
                  <a
                    href="#opt4-explore"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateHome('#opt4-explore');
                    }}
                    className="hover:text-[#00afc0]"
                  >
                    {t.dining[venue.id]?.name ?? venue.name}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="space-y-1.5">
              <li>
                <a
                  href="#opt4-welcome"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('#opt4-welcome');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.aboutResort}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-wellness"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('#opt4-wellness');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.spaWellness}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-explore"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('#opt4-explore');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.sportsRec}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-weddings"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('#opt4-weddings');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.weddingsHoneymoons}
                </a>
              </li>
            </ul>

            <ul className="space-y-1.5">
              <li>
                <a
                  href="#opt4-offers-scroll"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('#opt4-offers-scroll');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.specialOffers}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('#opt4-gallery');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.gallery}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-about-scroll"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('#opt4-about-scroll');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.exploreZanzibar}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-location"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateContact) {
                      onNavigateContact();
                    } else {
                      onNavigateHome('#opt4-location');
                    }
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.contactUs}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-6 items-center py-8 border-y border-slate-200 text-[11px] uppercase tracking-wider">
            <div className="text-center sm:text-left text-[#596575] leading-relaxed">
              <p>KIWENGWA ROAD, PWANI MCHANGANI,</p>
              <p>NORTH EAST COAST, ZANZIBAR,</p>
              <p>TANZANIA</p>
            </div>

            <div className="flex flex-col items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigateHome()}
                aria-label="Return to Home"
                className="cursor-pointer"
              >
                <img
                  src={RESORT_LOGO}
                  alt="Ocean Paradise Resort & Spa Zanzibar"
                  width={150}
                  height={56}
                  className="h-11 w-auto object-contain"
                />
              </button>
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5">
                <TripAdvisorWidget variant="arch-badge" />
                <HolidayCheckWidget variant="arch-badge" />
                <TrustYouWidget variant="arch-badge" />
              </div>
            </div>

            <div className="text-center sm:text-right space-y-2">
              <p className="text-[#1f335c] font-medium tabular-nums">{RESORT_CONTACT.phone}</p>
              <p className="text-[#1f335c] break-all">{RESORT_CONTACT.email}</p>
              <FooterSocialLinks variant="arch-light" />
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#596575]">
            <p>
              © {new Date().getFullYear()} Ocean Paradise Resort &amp; Spa Zanzibar. {t.footer.rights}
            </p>
            <p className="text-[#1f335c] font-medium">{t.footer.region}</p>
          </div>
        </div>
      </footer>

      {/* Slide-out Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resort Navigation"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-[#1f335c] text-white h-full overflow-y-auto p-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-white/15">
                <div className="bg-white px-3 py-1 rounded-sm">
                  <img
                    src={RESORT_LOGO}
                    alt="Ocean Paradise Resort & Spa Zanzibar"
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  aria-label={t.common.closeMenuAria}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-11 h-11 flex items-center justify-center text-white hover:text-[#6ce6f2] cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="divide-y divide-white/10">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    onNavigateHome();
                  }}
                  className="min-h-[44px] flex items-center text-xs font-normal tracking-[0.16em] uppercase hover:text-[#6ce6f2]"
                >
                  {t.common.homePage}
                </a>
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.selector}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      if (link.isCurrent) {
                        scrollToElement('#room');
                      } else if (link.id === 'contact' && onNavigateContact) {
                        onNavigateContact();
                      } else {
                        onNavigateHome(link.selector);
                      }
                    }}
                    className={`min-h-[44px] flex items-center text-xs font-normal tracking-[0.16em] uppercase ${
                      link.isCurrent ? 'text-[#6ce6f2]' : 'hover:text-[#6ce6f2]'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 space-y-3">
              <button
                type="button"
                onClick={() => scrollToElement('#acc-booking')}
                className="w-full min-h-[44px] bg-[#00afc0] hover:bg-[#008e9c] text-white text-xs font-semibold tracking-wider uppercase rounded-xs cursor-pointer"
              >
                {t.common.checkRoomAvailability}
              </button>
              <p className="text-xs text-white/75 text-center tabular-nums">
                {RESORT_CONTACT.phone} · {RESORT_CONTACT.email}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Full Specifications & Gallery Modal */}
      {detailModalRoom && (() => {
        const localized = t.rooms[detailModalRoom.id];
        const modalRoomName = localized?.name ?? detailModalRoom.name;
        const modalPhotos = getRoomPhotos(detailModalRoom);
        const safeIdx = detailPhotoIdx % modalPhotos.length;
        const activePhoto = modalPhotos[safeIdx] ?? modalPhotos[0];

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${modalRoomName} Specifications and Gallery`}
            className="fixed inset-0 z-50 bg-[#081523]/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setDetailModalRoom(null)}
          >
            <div
              className="bg-white max-w-4xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 sm:px-7 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-[#00afc0] tabular-nums">
                    {localized?.roomSize ?? detailModalRoom.roomSize} ·{' '}
                    {localized?.roomCount ?? detailModalRoom.roomCount} ·{' '}
                    {localized?.view ?? detailModalRoom.view}
                  </p>
                  <h3 className="font-sans text-xl sm:text-2xl font-light uppercase tracking-[0.08em] text-[#1f335c]">
                    {modalRoomName}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label={t.common.close}
                  onClick={() => setDetailModalRoom(null)}
                  className="w-10 h-10 bg-slate-100 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-7 space-y-6">
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                  <ImageWithFallback
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={`${modalRoomName} — ${activePhoto.caption}`}
                    className="w-full h-full object-cover"
                  />
                  {modalPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setDetailPhotoIdx(
                            (safeIdx - 1 + modalPhotos.length) % modalPhotos.length
                          )
                        }
                        aria-label="Previous gallery photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-md cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailPhotoIdx((safeIdx + 1) % modalPhotos.length)}
                        aria-label="Next gallery photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-md cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09152b]/80 via-[#09152b]/30 to-transparent px-4 py-3 text-xs text-white flex items-center justify-between">
                    <span>{activePhoto.caption}</span>
                    <span className="tabular-nums text-[#6ce6f2]">
                      {safeIdx + 1} / {modalPhotos.length}
                    </span>
                  </div>
                </div>

                <p className="text-sm font-light text-[#475569] leading-[1.75]">
                  {localized?.fullDescription ?? detailModalRoom.fullDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
                  <div className="space-y-2.5 text-xs">
                    <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#1f335c]">
                      {t.accommodationPage.modalSpecsHeading}
                    </h4>
                    <div className="flex items-start gap-2.5 text-[#475569]">
                      <BedDouble className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#1f335c]">{t.accommodationPage.bedsLabel}</strong>{' '}
                        {localized?.bedType ?? detailModalRoom.bedType}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-[#475569]">
                      <Users className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#1f335c]">
                          {t.accommodationPage.occupancyLabel}
                        </strong>{' '}
                        {localized?.maxOccupancy ?? detailModalRoom.maxOccupancy}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-[#475569]">
                      <Compass className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" />
                      <span className="tabular-nums">
                        <strong className="text-[#1f335c]">
                          {t.accommodationPage.locationLabel}
                        </strong>{' '}
                        {localized?.location ?? detailModalRoom.location}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-[#475569]">
                      <Sun className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#1f335c]">{t.accommodationPage.outdoorLabel}</strong>{' '}
                        {localized?.outdoorSpace ?? detailModalRoom.outdoorSpace}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#1f335c]">
                      {t.accommodationPage.modalIncludedHeading}
                    </h4>
                    <ul className="grid grid-cols-1 gap-1.5 text-[#475569]">
                      {(localized?.features ?? detailModalRoom.features).map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#17a84b] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={bookingUrl}
                      target={nights > 0 ? '_blank' : undefined}
                      rel={nights > 0 ? 'noopener noreferrer' : undefined}
                      className="min-h-[44px] px-6 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs"
                    >
                      {t.accommodationPage.bookThisChalet}
                    </a>
                    <a
                      href={detailModalRoom.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1f335c] border border-slate-200 hover:border-[#00afc0]"
                    >
                      <span>{t.common.officialRoomPage}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailModalRoom(null)}
                    className="min-h-[44px] px-5 text-xs font-medium uppercase tracking-wider text-[#596575] hover:text-[#1f335c] cursor-pointer"
                  >
                    {t.common.close}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};

