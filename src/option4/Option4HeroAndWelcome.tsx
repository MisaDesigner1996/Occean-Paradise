import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ExternalLink, Mail, MapPin, Menu, Pause, Phone, Play, X } from 'lucide-react';
import {
  RESORT_CONTACT,
  RESORT_LOGO,
  buildOfficialBookingUrl,
} from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MenuSearchBar } from '../components/MenuSearchBar';
import { LanguageSelector } from '../components/LanguageSelector';
import { Option4NavDrawer } from './Option4NavDrawer';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4HeroAndWelcomeProps {
  onOpenReadMore: () => void;
  onOpenAccommodation?: (roomId?: string | null) => void;
  onOpenContact?: () => void;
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

export const Option4HeroAndWelcome: React.FC<Option4HeroAndWelcomeProps> = ({
  onOpenReadMore,
  onOpenAccommodation,
  onOpenContact,
}) => {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [heroVideoPaused, setHeroVideoPaused] = useState(false);
  const [welcomeVideoOpen, setWelcomeVideoOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setHeroVideoPaused(true);
      });
    }
  }, []);

  useEffect(() => {
    if (!welcomeVideoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWelcomeVideoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [welcomeVideoOpen]);

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setHeroVideoPaused(false);
    } else {
      vid.pause();
      setHeroVideoPaused(true);
    }
  };

  const todayIso = useMemo(() => formatIsoDate(new Date()), []);
  const [checkIn, setCheckIn] = useState(() => addDays(todayIso, 14));
  const [checkOut, setCheckOut] = useState(() => addDays(todayIso, 19));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const nights = useMemo(() => {
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const bookingUrl = useMemo(() => {
    if (!checkIn || !checkOut || nights <= 0) return '#opt4-booking';
    return buildOfficialBookingUrl({
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults,
      children,
      childAges: [6, 8, 10],
      rooms: 1,
    });
  }, [checkIn, checkOut, nights, adults, children]);

  const scrollTo = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBeforeSearchNavigate = () => {
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'home', label: t.drawerNav.home, href: '/', isCurrent: true },
    { id: 'accommodation', label: t.drawerNav.accommodation, href: '/accommodation', isCurrent: false },
    { id: 'offers', label: t.drawerNav.specialOffers, href: '#opt4-offers-scroll', isCurrent: false },
    { id: 'resort', label: t.drawerNav.resort, href: '#opt4-welcome', isCurrent: false },
    { id: 'dining', label: t.drawerNav.diningBars, href: '#opt4-explore', isCurrent: false },
    { id: 'zanzibar', label: t.drawerNav.aboutZanzibar, href: '#opt4-about-scroll', isCurrent: false },
    { id: 'community', label: t.drawerNav.communityProject, href: '#opt4-contact-info-scroll', isCurrent: false },
    { id: 'contact', label: t.drawerNav.contactUs, href: '/contact', isCurrent: false },
  ];

  return (
    <>
      {/* 1. Full-Bleed Architectural Hero with Centered Overlay Navigation & Bottom Booking Bar */}
      <section
        id="opt4-hero"
        className="relative w-full min-h-[580px] lg:h-[82vh] lg:min-h-[660px] lg:max-h-[820px] flex flex-col justify-between overflow-hidden bg-[#132645]"
      >
        <video
          ref={heroVideoRef}
          src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4"
          poster="/images/opr/hero-aerial-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Aerial view of the Ocean Paradise Resort & Spa Zanzibar swimming pool, beachfront gardens, and makuti umbrellas"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a162b]/70 via-[#0a162b]/30 to-[#0a162b]/75 pointer-events-none"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={toggleHeroVideo}
          aria-label={heroVideoPaused ? 'Play hero background video' : 'Pause hero background video'}
          className="absolute top-[116px] lg:top-[108px] right-4 sm:right-8 z-20 w-10 h-10 rounded-full bg-[#09152b]/55 hover:bg-[#00afc0] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          {heroVideoPaused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
        </button>

        {/* Fixed Sticky Header on Scroll: Menu icon on left, pure white logo centered, Search + Book + LanguageSelector in top-right */}
        <div
          className={`fixed top-0 left-0 right-0 z-50 bg-[#1f335c]/96 backdrop-blur-md border-b border-white/10 shadow-md transition-all duration-200 ${
            scrolled
              ? 'translate-y-0 opacity-100'
              : '-translate-y-full opacity-0 pointer-events-none'
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-3 sm:px-8 h-14 flex items-center justify-between sm:grid sm:grid-cols-[1fr_auto_1fr] gap-2">
            {/* Left Side: Visible Navigation Menu Icon */}
            <div className="justify-self-start flex items-center">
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
            </div>

            {/* Center: Pure White Website Logo */}
            <a
              href="#opt4-hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-hero');
              }}
              aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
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

            {/* Right Controls inside Sticky Bar: Search Icon + Booking Button + Top-Right Language Selector */}
            <div className="justify-self-end flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <MenuSearchBar
                layout="option4"
                variant="dark"
                onBeforeNavigate={(item) => {
                  handleBeforeSearchNavigate();
                  if (item.key === 'accommodation' && onOpenAccommodation) {
                    onOpenAccommodation();
                  } else if (item.key === 'location' && onOpenContact) {
                    onOpenContact();
                  }
                }}
              />

              <a
                href="#opt4-booking"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#opt4-booking');
                }}
                className="min-h-[38px] px-2.5 sm:px-4 inline-flex items-center justify-center text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-white bg-[#00afc0] hover:bg-[#008e9c] transition-colors rounded-xs whitespace-nowrap shrink-0"
              >
                {t.common.bookNow}
              </a>

              <LanguageSelector variant="dark" />
            </div>
          </div>
        </div>

        {/* Overlay Header (Initial top-of-page view) */}
        <header
          className={`relative z-20 w-full transition-opacity duration-200 ${
            scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-4 pb-2 flex items-center justify-between gap-2 sm:gap-4">
            {/* Top-left Menu Trigger */}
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
            </div>

            {/* Center Resort Logo */}
            <a
              href="#opt4-hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-hero');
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

            {/* Top-right Utility Icons + Mobile/Tablet Search + Global Language Selector */}
            <div className="flex items-center gap-1 sm:gap-1.5 text-white shrink-0">
              <a
                href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
                aria-label="Call Resort Reception"
                className="hidden sm:flex w-9 h-10 items-center justify-center hover:text-[#6ce6f2] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="#contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenContact) {
                    onOpenContact();
                  } else {
                    scrollTo('#opt4-contact-info-scroll');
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
                    handleBeforeSearchNavigate();
                    if (item.key === 'accommodation' && onOpenAccommodation) {
                      onOpenAccommodation();
                    } else if (item.key === 'location' && onOpenContact) {
                      onOpenContact();
                    }
                  }}
                />
              </div>
              <LanguageSelector variant="dark" className="ml-0.5 sm:ml-1.5" />
            </div>
          </div>

          {/* Centered Uppercase Nav Row + Search Icon */}
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-start lg:justify-center gap-4 lg:gap-3.5 xl:gap-5 px-4 py-2.5 overflow-x-auto no-scrollbar text-[10px] xl:text-[11px] font-normal uppercase tracking-[0.11em] xl:tracking-[0.14em] text-white/95"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                aria-current={link.isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.id === 'home') {
                    scrollTo('#opt4-hero');
                  } else if (link.id === 'accommodation' && onOpenAccommodation) {
                    onOpenAccommodation();
                  } else if (link.id === 'contact' && onOpenContact) {
                    onOpenContact();
                  } else {
                    scrollTo(link.href);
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
            <div className="hidden lg:block shrink-0">
              <MenuSearchBar
                layout="option4"
                variant="dark"
                onBeforeNavigate={(item) => {
                  handleBeforeSearchNavigate();
                  if (item.key === 'accommodation' && onOpenAccommodation) {
                    onOpenAccommodation();
                  } else if (item.key === 'location' && onOpenContact) {
                    onOpenContact();
                  }
                }}
              />
            </div>
          </nav>
        </header>

        {/* Center Hero Headline */}
        <div className="relative z-10 max-w-[1100px] mx-auto px-4 sm:px-8 py-10 text-center">
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-normal uppercase tracking-[0.22em] text-white leading-[1.28] text-balance drop-shadow-sm">
            {t.hero.headline}
          </h1>
        </div>

        {/* Bottom Floating White Booking Bar */}
        <div id="opt4-booking" className="relative z-20 px-4 sm:px-8 pb-8 sm:pb-10">
          <div className="max-w-[840px] mx-auto bg-white rounded-sm shadow-xl px-4 py-3 sm:px-5 sm:py-3">
            <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_auto_auto_auto] gap-2.5 md:gap-3 items-center">
              <div className="col-span-1">
                <label htmlFor="opt4-checkin" className="sr-only">
                  {t.common.checkIn}
                </label>
                <input
                  id="opt4-checkin"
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
                <label htmlFor="opt4-checkout" className="sr-only">
                  {t.common.checkOut}
                </label>
                <input
                  id="opt4-checkout"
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
                <label htmlFor="opt4-adults" className="text-xs text-[#596575]">
                  {t.common.adults}
                </label>
                <select
                  id="opt4-adults"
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
                <label htmlFor="opt4-children" className="text-xs text-[#596575]">
                  {t.common.children}
                </label>
                <select
                  id="opt4-children"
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

      {/* Transition Statement Strip below Hero */}
      <section className="py-12 sm:py-16 bg-[#f7fafb] text-center px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal text-[#1f335c] leading-[1.35] tracking-[-0.01em] mb-5">
            {t.hero.transitionHeading}
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6" aria-hidden="true">
            <span className="w-1 h-1 rounded-full bg-[#00afc0]" />
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="w-1 h-1 rounded-full bg-slate-300" />
          </div>
          <button
            type="button"
            onClick={() => scrollTo('#opt4-highlights')}
            className="inline-flex flex-col items-center gap-1.5 text-[10px] font-medium tracking-[0.2em] uppercase text-[#596575] hover:text-[#00afc0] transition-colors cursor-pointer"
          >
            <span className="underline underline-offset-4">{t.hero.transitionCta}</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 2. Welcome Collage Block */}
      <section id="opt4-welcome" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
          {/* Top 2 Asymmetric Images */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-slate-100">
              <ImageWithFallback
                src="/images/opr/resort-1.jpg"
                alt="Ocean Paradise Resort & Spa Zanzibar traditional makuti entrance and palm gardens"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 lg:pt-8">
              <div className="aspect-[4/5] overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src="/images/opr/slide-1.jpg"
                  alt="Traditional makuti roof chalets surrounded by bougainvillea at Ocean Paradise Zanzibar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Bottom Split: Left Welcome Copy + Right Overlapping Inset Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8 lg:-mt-28 relative z-10">
            <div className="lg:col-span-6 lg:pt-28 space-y-3.5 text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75]">
              <h2 className="font-sans text-xl sm:text-2xl font-normal uppercase tracking-[0.06em] text-[#1f335c] mb-3">
                {t.welcome.title}
              </h2>
              <p className="font-normal text-[#1f335c]">{t.welcome.statsLine}</p>
              <p>{t.welcome.p1}</p>
              <p>{t.welcome.p2}</p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onOpenReadMore}
                  className="min-h-[44px] text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 cursor-pointer"
                >
                  {t.common.discoverMore}
                </button>
                <button
                  type="button"
                  onClick={() => setWelcomeVideoOpen(true)}
                  className="min-h-[44px] inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#00afc0] hover:text-[#1f335c] cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span className="underline underline-offset-4">{t.hero.watchResortFilm}</span>
                </button>
              </div>
            </div>

            {/* Overlapping 3rd Vertical Inset Video Block */}
            <div className="lg:col-span-4 lg:col-start-7">
              <button
                type="button"
                onClick={() => setWelcomeVideoOpen(true)}
                aria-label={t.hero.resortFilmTitle}
                className="group relative block aspect-[3/4] max-w-[260px] w-full mx-auto lg:mx-0 overflow-hidden shadow-xl bg-[#132645] cursor-pointer text-left"
              >
                <video
                  src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4"
                  poster="/images/opr/hero-aerial-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="Aerial view of Ocean Paradise Resort & Spa Zanzibar swimming pool and makuti umbrellas"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                >
                  <source src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4" type="video/mp4" />
                </video>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#09152b]/65 via-[#09152b]/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#00afc0] group-hover:bg-[#1f335c] text-white flex items-center justify-center shadow-lg transition-colors">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute bottom-3 left-3 right-3 text-[10px] font-medium tracking-[0.16em] uppercase text-white">
                  {t.hero.resortFilmPlay}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Slide-out Navigation Drawer (100% matching Ocean Paradise existing teal menu) */}
      <Option4NavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPage="home"
        onNavigateHome={(selector) => {
          if (selector) scrollTo(selector);
        }}
        onOpenAccommodation={onOpenAccommodation ? () => onOpenAccommodation() : undefined}
        onOpenContact={onOpenContact}
        onScrollTo={(selector) => scrollTo(selector)}
        primaryCtaLabel={t.common.bookYourStay}
        onPrimaryCta={() => scrollTo('#opt4-booking')}
      />
      {/* Resort Film Video Player Modal */}
      {welcomeVideoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.hero.resortFilmTitle}
          className="fixed inset-0 z-50 bg-[#081523]/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setWelcomeVideoOpen(false)}
        >
          <div
            className="bg-[#0e1c36] text-white max-w-4xl w-full rounded-sm shadow-2xl overflow-hidden border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10">
              <h3 className="font-sans text-xs sm:text-sm font-normal uppercase tracking-[0.14em] text-white">
                {t.hero.resortFilmTitle}
              </h3>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setWelcomeVideoOpen(false)}
                className="w-10 h-10 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center rounded-xs cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4"
                poster="/images/opr/hero-aerial-poster.jpg"
                controls
                autoPlay
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-contain"
              >
                <source src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="px-4 sm:px-5 py-3 flex items-center justify-between text-xs text-white/75 bg-[#09152b]">
              <span>Pwani Mchangani · {t.footer.region}</span>
              <a
                href={RESORT_CONTACT.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#6ce6f2] hover:underline"
              >
                {t.hero.openOnYoutube} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

