import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  DINING_VENUES,
  RESORT_CONTACT,
  RESORT_LOGO,
  ROOM_CATEGORIES,
} from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MenuSearchBar } from '../components/MenuSearchBar';
import { LanguageSelector } from '../components/LanguageSelector';
import { FooterSocialLinks } from '../components/SocialLinksBar';
import { TripAdvisorWidget } from '../components/TripAdvisorWidget';
import { HolidayCheckWidget } from '../components/HolidayCheckWidget';
import { TrustYouWidget } from '../components/TrustYouWidget';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4ContactPageProps {
  onNavigateHome: (sectionSelector?: string) => void;
  onNavigateAccommodation: (roomId?: string | null) => void;
}

export const Option4ContactPage: React.FC<Option4ContactPageProps> = ({
  onNavigateHome,
  onNavigateAccommodation,
}) => {
  const { t } = useLanguage();
  const cp = t.contactPage;

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [gpsCopied, setGpsCopied] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topicIdx, setTopicIdx] = useState(0);
  const [arrivalDate, setArrivalDate] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    phone: string;
    topic: string;
    arrivalDate: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToElement = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyGps = async () => {
    try {
      await navigator.clipboard.writeText(RESORT_CONTACT.gpsDecimal);
      setGpsCopied(true);
      window.setTimeout(() => setGpsCopied(false), 2400);
    } catch {
      setGpsCopied(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedMessage) {
      setFormError(cp.validationError);
      return;
    }

    setFormError(null);
    setSubmittedSummary({
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      topic: cp.topics[topicIdx] ?? cp.topics[0],
      arrivalDate: arrivalDate.trim(),
      message: trimmedMessage,
    });
  };

  const buildMailtoHref = () => {
    if (!submittedSummary) return `mailto:${RESORT_CONTACT.email}`;
    const subject = `[Ocean Paradise Inquiry] ${submittedSummary.topic} — ${submittedSummary.name}`;
    const lines = [
      `Department: ${submittedSummary.topic}`,
      `Guest Name: ${submittedSummary.name}`,
      `Email: ${submittedSummary.email}`,
      submittedSummary.phone ? `Phone / WhatsApp: ${submittedSummary.phone}` : null,
      submittedSummary.arrivalDate ? `Preferred Arrival Date: ${submittedSummary.arrivalDate}` : null,
      '',
      submittedSummary.message,
    ].filter((line): line is string => line !== null);

    return `mailto:${RESORT_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const buildWhatsappHref = () => {
    if (!submittedSummary) return RESORT_CONTACT.whatsapp;
    const text = [
      `Hello Ocean Paradise Resort & Spa Zanzibar,`,
      `Topic: ${submittedSummary.topic}`,
      `Name: ${submittedSummary.name}`,
      `Email: ${submittedSummary.email}`,
      submittedSummary.arrivalDate ? `Preferred Arrival: ${submittedSummary.arrivalDate}` : null,
      `Message: ${submittedSummary.message}`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    return `${RESORT_CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const navLinks = [
    { id: 'resort', label: t.nav.theResort, selector: '#opt4-welcome', type: 'home' as const },
    {
      id: 'accommodation',
      label: t.nav.accommodation,
      selector: '#room',
      type: 'accommodation' as const,
    },
    { id: 'dining', label: t.nav.dining, selector: '#opt4-explore', type: 'home' as const },
    {
      id: 'experiences',
      label: t.nav.experiences,
      selector: '#opt4-explore',
      type: 'home' as const,
    },
    {
      id: 'zanzibar',
      label: t.nav.exploreZanzibar,
      selector: '#opt4-about-scroll',
      type: 'home' as const,
    },
    {
      id: 'offers',
      label: t.nav.specialOffers,
      selector: '#opt4-offers-scroll',
      type: 'home' as const,
    },
    { id: 'contact', label: t.nav.contactUs, selector: '#contact-details', type: 'current' as const },
  ];

  const handleNavClick = (link: (typeof navLinks)[number]) => {
    setMobileMenuOpen(false);
    if (link.type === 'current') {
      scrollToElement('#contact-details');
    } else if (link.type === 'accommodation') {
      onNavigateAccommodation(null);
    } else {
      onNavigateHome(link.selector);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b] font-sans">
      {/* 1. Inside-Page Hero Banner with Global Header & Language Selector */}
      <section
        id="contact-hero"
        className="relative w-full min-h-[380px] lg:h-[52vh] lg:min-h-[420px] lg:max-h-[540px] flex flex-col justify-between overflow-hidden bg-[#132645]"
      >
        <ImageWithFallback
          src="/images/opr/resort-1.jpg"
          alt="Makuti-roofed arrival pavilion and palm gardens at Ocean Paradise Resort & Spa Zanzibar"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a162b]/75 via-[#0a162b]/45 to-[#0a162b]/82 pointer-events-none"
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
                  if (item.key === 'accommodation') {
                    onNavigateAccommodation(null);
                  } else if (item.key === 'location') {
                    scrollToElement('#locate-us');
                  } else {
                    onNavigateHome(item.selector);
                  }
                }}
              />
              <a
                href="#contact-inquiry"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement('#contact-inquiry');
                }}
                className="min-h-[38px] px-2.5 sm:px-4 inline-flex items-center justify-center text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-white bg-[#00afc0] hover:bg-[#008e9c] transition-colors rounded-xs whitespace-nowrap shrink-0"
              >
                {t.common.enquireNow}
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
                href="#locate-us"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement('#locate-us');
                }}
                aria-label="Jump to Resort Map"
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
                    if (item.key === 'accommodation') {
                      onNavigateAccommodation(null);
                    } else if (item.key === 'location') {
                      scrollToElement('#locate-us');
                    } else {
                      onNavigateHome(item.selector);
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
                aria-current={link.type === 'current' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
                  link.type === 'current'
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
                if (item.key === 'accommodation') {
                  onNavigateAccommodation(null);
                } else if (item.key === 'location') {
                  scrollToElement('#locate-us');
                } else {
                  onNavigateHome(item.selector);
                }
              }}
            />
          </nav>
        </header>

        {/* Center Hero Headline */}
        <div className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pb-14 text-center space-y-3">
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-light uppercase tracking-[0.2em] text-white leading-[1.25] text-balance drop-shadow-sm">
            {cp.heroTitle}
          </h1>
          <p className="text-xs sm:text-sm font-light tracking-[0.12em] uppercase text-white/90">
            {cp.heroSubtitle}
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* 2. Breadcrumb & Intro Strip */}
        <section className="py-10 sm:py-12 bg-[#f7fafb] text-center px-4 border-b border-slate-200/70">
          <div className="max-w-3xl mx-auto">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-[11px] font-normal uppercase tracking-[0.16em] text-[#596575] mb-4"
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="hover:text-[#00afc0] transition-colors"
              >
                {cp.breadcrumbHome}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#1f335c] font-medium">{cp.breadcrumbCurrent}</span>
            </nav>

            <h2 className="font-sans text-xl sm:text-2xl lg:text-[26px] font-light text-[#1f335c] leading-[1.38] tracking-[-0.01em] mb-3.5 text-balance">
              {cp.introHeadline}
            </h2>

            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75] max-w-2xl mx-auto">
              {cp.introBody}
            </p>
          </div>
        </section>

        {/* 3. Contact Details & Direct Inquiry Section */}
        <section id="contact-details" className="scroll-mt-16 py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Complete Address, 24/7 Reception, Reservations & Transfer Details */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2 className="font-sans text-2xl sm:text-[28px] font-light uppercase tracking-[0.08em] text-[#1f335c] mb-2">
                    {cp.detailsHeading}
                  </h2>
                  <p className="text-[13px] sm:text-sm font-light text-[#596575] leading-[1.7]">
                    {cp.detailsIntro}
                  </p>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {/* Address & GPS */}
                  <div className="py-4 flex items-start gap-3.5">
                    <div className="w-9 h-9 bg-[#f7fafb] border border-slate-200/80 text-[#00afc0] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5 text-xs sm:text-[13px]">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1f335c]">
                        {cp.addressTitle}
                      </h3>
                      <p className="text-[#475569] leading-relaxed">{RESORT_CONTACT.address}</p>
                      <div className="pt-1 flex flex-wrap items-center gap-2 text-xs text-[#596575] tabular-nums">
                        <span>
                          <strong className="text-[#1f335c] font-medium">{cp.gpsTitle}:</strong>{' '}
                          {RESORT_CONTACT.gpsFormatted} ({RESORT_CONTACT.gpsDecimal})
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyGps}
                          className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#1f335c] hover:text-[#00afc0] bg-[#f7fafb] border border-slate-200 rounded-xs transition-colors cursor-pointer"
                        >
                          {gpsCopied ? (
                            <Check className="w-3 h-3 text-[#17a84b]" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>{gpsCopied ? cp.gpsCopied : cp.copyGps}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 24/7 Reception Phone & Email */}
                  <div className="py-4 flex items-start gap-3.5">
                    <div className="w-9 h-9 bg-[#f7fafb] border border-slate-200/80 text-[#00afc0] flex items-center justify-center shrink-0 mt-0.5">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5 text-xs sm:text-[13px]">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1f335c]">
                          {cp.receptionTitle}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#17a84b] font-medium">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          <span>{cp.receptionHours}</span>
                        </span>
                      </div>
                      <p className="tabular-nums">
                        <a
                          href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
                          className="text-sm font-medium text-[#1f335c] hover:text-[#00afc0] transition-colors"
                        >
                          {RESORT_CONTACT.phone}
                        </a>
                      </p>
                      <p>
                        <a
                          href={`mailto:${RESORT_CONTACT.email}`}
                          className="text-[#475569] hover:text-[#00afc0] transition-colors break-all"
                        >
                          {RESORT_CONTACT.email}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Reservations & Direct Inquiry Channels */}
                  <div className="py-4 flex items-start gap-3.5">
                    <div className="w-9 h-9 bg-[#f7fafb] border border-slate-200/80 text-[#00afc0] flex items-center justify-center shrink-0 mt-0.5">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5 text-xs sm:text-[13px]">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1f335c]">
                        {cp.reservationsTitle}
                      </h3>
                      <p className="tabular-nums">
                        <a
                          href={`tel:${RESORT_CONTACT.reservationsPhone.replace(/\s+/g, '')}`}
                          className="text-sm font-medium text-[#1f335c] hover:text-[#00afc0] transition-colors"
                        >
                          {RESORT_CONTACT.reservationsPhone}
                        </a>
                      </p>
                      <p>
                        <a
                          href={`mailto:${RESORT_CONTACT.reservationsEmail}`}
                          className="text-[#475569] hover:text-[#00afc0] transition-colors break-all"
                        >
                          {RESORT_CONTACT.reservationsEmail}
                        </a>
                      </p>
                      <div className="pt-1">
                        <a
                          href={RESORT_CONTACT.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00afc0] hover:text-[#1f335c] underline underline-offset-4"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{cp.whatsappLabel}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Airport Transfer */}
                  <div className="py-4 flex items-start gap-3.5">
                    <div className="w-9 h-9 bg-[#f7fafb] border border-slate-200/80 text-[#00afc0] flex items-center justify-center shrink-0 mt-0.5">
                      <Car className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1 text-xs sm:text-[13px]">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1f335c]">
                        {cp.arrivalTitle}
                      </h3>
                      <p className="text-[#475569] leading-relaxed">{cp.arrivalDetail}</p>
                    </div>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#596575]">
                    {cp.socialTitle}
                  </span>
                  <FooterSocialLinks variant="arch-light" showTags={false} />
                </div>
              </div>

              {/* Right Column: Direct Guest Inquiry Form */}
              <div
                id="contact-inquiry"
                className="scroll-mt-20 lg:col-span-7 bg-[#f7fafb] border border-slate-200 p-6 sm:p-8 lg:p-10"
              >
                <div className="mb-6">
                  <h2 className="font-sans text-2xl sm:text-[28px] font-light uppercase tracking-[0.08em] text-[#1f335c] mb-2">
                    {cp.inquiryHeading}
                  </h2>
                  <p className="text-[13px] sm:text-sm font-light text-[#596575] leading-[1.7]">
                    {cp.inquiryIntro}
                  </p>
                </div>

                {submittedSummary ? (
                  <div className="bg-white border border-slate-200 p-6 sm:p-7 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#17a84b] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <h3 className="font-sans text-lg font-light uppercase tracking-[0.06em] text-[#1f335c]">
                          {cp.submittedTitle}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                          {cp.submittedBody}
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 border-y border-slate-200 text-xs">
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575]">
                          {cp.fieldName}
                        </dt>
                        <dd className="text-[#1f335c] font-medium mt-0.5">{submittedSummary.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575]">
                          {cp.fieldEmail}
                        </dt>
                        <dd className="text-[#1f335c] font-medium mt-0.5 break-all">
                          {submittedSummary.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575]">
                          {cp.fieldTopic}
                        </dt>
                        <dd className="text-[#475569] mt-0.5">{submittedSummary.topic}</dd>
                      </div>
                      {submittedSummary.arrivalDate && (
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575]">
                            {cp.fieldArrivalDate}
                          </dt>
                          <dd className="text-[#475569] mt-0.5 tabular-nums">
                            {submittedSummary.arrivalDate}
                          </dd>
                        </div>
                      )}
                      <div className="sm:col-span-2">
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#596575]">
                          {cp.fieldMessage}
                        </dt>
                        <dd className="text-[#475569] mt-0.5 whitespace-pre-line">
                          {submittedSummary.message}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="min-h-[44px] px-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{cp.openEmailClient}</span>
                      </a>
                      <a
                        href={buildWhatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors rounded-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{cp.messageWhatsapp}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="min-h-[44px] px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#596575] hover:text-[#1f335c] underline underline-offset-4 cursor-pointer"
                      >
                        {cp.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-1.5"
                        >
                          {cp.fieldName} *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={cp.fieldNamePlaceholder}
                          className="w-full h-11 px-3.5 text-sm text-[#1f335c] bg-white border border-slate-300 focus:border-[#00afc0] focus:outline-none rounded-xs"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-1.5"
                        >
                          {cp.fieldEmail} *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={cp.fieldEmailPlaceholder}
                          className="w-full h-11 px-3.5 text-sm text-[#1f335c] bg-white border border-slate-300 focus:border-[#00afc0] focus:outline-none rounded-xs"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-1.5"
                        >
                          {cp.fieldPhone}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={cp.fieldPhonePlaceholder}
                          className="w-full h-11 px-3.5 text-sm text-[#1f335c] bg-white border border-slate-300 focus:border-[#00afc0] focus:outline-none rounded-xs tabular-nums"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-arrival"
                          className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-1.5"
                        >
                          {cp.fieldArrivalDate}
                        </label>
                        <input
                          id="contact-arrival"
                          type="date"
                          value={arrivalDate}
                          onChange={(e) => setArrivalDate(e.target.value)}
                          className="w-full h-11 px-3.5 text-sm text-[#1f335c] bg-white border border-slate-300 focus:border-[#00afc0] focus:outline-none rounded-xs tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-1.5"
                      >
                        {cp.fieldTopic}
                      </label>
                      <select
                        id="contact-topic"
                        value={topicIdx}
                        onChange={(e) => setTopicIdx(Number(e.target.value))}
                        className="w-full h-11 px-3.5 text-sm text-[#1f335c] bg-white border border-slate-300 focus:border-[#00afc0] focus:outline-none rounded-xs"
                      >
                        {cp.topics.map((topicLabel, idx) => (
                          <option key={topicLabel} value={idx}>
                            {topicLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-1.5"
                      >
                        {cp.fieldMessage} *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={cp.fieldMessagePlaceholder}
                        className="w-full p-3.5 text-sm text-[#1f335c] bg-white border border-slate-300 focus:border-[#00afc0] focus:outline-none rounded-xs resize-y"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#a92c3c]">
                        {formError}
                      </p>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="min-h-[44px] px-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{cp.submitBtn}</span>
                      </button>

                      <span className="text-xs text-[#596575] tabular-nums">
                        {RESORT_CONTACT.phone} · {RESORT_CONTACT.email}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Locate Us — Working Interactive Google Map & Coastal Directions */}
        <section
          id="locate-us"
          className="scroll-mt-16 py-14 sm:py-18 lg:py-20 bg-[#f7fafb] border-t border-slate-200/80"
        >
          <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-sans text-2xl sm:text-[30px] font-light uppercase tracking-[0.12em] text-[#1f335c]">
                  {cp.mapHeading}
                </h2>
                <p className="text-[13px] sm:text-sm font-light text-[#596575] leading-[1.7]">
                  {cp.mapSubtitle}
                </p>
              </div>
              <a
                href={RESORT_CONTACT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors rounded-xs whitespace-nowrap self-start md:self-auto"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{cp.openGoogleMaps}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Interactive Google Map */}
              <div className="lg:col-span-8">
                <div className="h-[360px] sm:h-[460px] lg:h-full lg:min-h-[460px] w-full overflow-hidden border border-slate-200 bg-white shadow-xs">
                  <iframe
                    title="Ocean Paradise Resort & Spa Zanzibar — Google Map"
                    src={RESORT_CONTACT.mapEmbedUrl}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>

              {/* Directions Breakdown & Coordinates Card */}
              <div className="lg:col-span-4 bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
                    <Compass className="w-5 h-5 text-[#00afc0] shrink-0" aria-hidden="true" />
                    <h3 className="font-sans text-sm font-medium uppercase tracking-[0.12em] text-[#1f335c]">
                      {cp.directionsTitle}
                    </h3>
                  </div>

                  <ol className="space-y-4">
                    {cp.directionsSteps.map((step) => (
                      <li key={step.title} className="space-y-1">
                        <h4 className="text-xs font-semibold text-[#1f335c]">{step.title}</h4>
                        <p className="text-xs font-light text-[#475569] leading-[1.65]">
                          {step.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3 text-xs">
                  <p className="font-medium text-[#00afc0]">{cp.airportNote}</p>
                  <p className="text-[#596575] tabular-nums">
                    {RESORT_CONTACT.gpsFormatted} · {RESORT_CONTACT.gpsDecimal}
                  </p>
                  <a
                    href={RESORT_CONTACT.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[42px] px-4 inline-flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs"
                  >
                    <span>{t.common.getDirections}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Consistent Ocean Paradise Architectural Footer */}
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
                      onNavigateAccommodation(room.id);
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
                  href="#contact-details"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement('#contact-details');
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
                      handleNavClick(link);
                    }}
                    className={`min-h-[44px] flex items-center text-xs font-normal tracking-[0.16em] uppercase ${
                      link.type === 'current' ? 'text-[#6ce6f2]' : 'hover:text-[#6ce6f2]'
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
                onClick={() => scrollToElement('#contact-inquiry')}
                className="w-full min-h-[44px] bg-[#00afc0] hover:bg-[#008e9c] text-white text-xs font-semibold tracking-wider uppercase rounded-xs cursor-pointer"
              >
                {t.common.enquireNow}
              </button>
              <p className="text-xs text-white/75 text-center tabular-nums">
                {RESORT_CONTACT.phone} · {RESORT_CONTACT.email}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
