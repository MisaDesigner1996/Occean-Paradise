import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESORT_LOGO } from '../data/resortData';
import { LanguageCode, OPTION3_COPY } from './option3Data';
import { MenuSearchBar } from '../components/MenuSearchBar';

import { LanguageSelector } from '../components/LanguageSelector';
import { useLanguage } from '../i18n/LanguageContext';

interface Option3NavbarProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  onJumpToRoom?: (roomId: string) => void;
  onJumpToExplore?: (exploreId: string) => void;
  onJumpToOffer?: (offerId: string) => void;
}

export const Option3Navbar: React.FC<Option3NavbarProps> = ({
  lang,
}) => {
  const { t: globalT } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const t = OPTION3_COPY[lang].nav;

  const navLinks = [
    { label: t.about, href: '#opt3-about' },
    { label: t.explore, href: '#opt3-explore' },
    { label: t.rooms, href: '#opt3-rooms' },
    { label: t.offers, href: '#opt3-offers' },
    { label: t.faq, href: '#opt3-faq' },
    { label: t.gallery, href: '#opt3-gallery' },
    { label: t.contact, href: '#opt3-footer' },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/97 backdrop-blur-md border-b border-slate-200 transition-shadow duration-200">
      <div
        className={`max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-10 h-14 lg:h-[72px] ${
          scrolled
            ? 'grid grid-cols-[1fr_auto_1fr] items-center gap-2'
            : 'flex items-center justify-between gap-2 sm:gap-4'
        }`}
      >
        {scrolled ? (
          <>
            {/* Scrolled Left: Navigation Menu Icon */}
            <div className="justify-self-start flex items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="min-w-[40px] min-h-[44px] inline-flex items-center gap-1.5 text-[#1f335c] hover:text-[#00afc0] transition-colors cursor-pointer shrink-0"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">
                  {globalT.common.menu}
                </span>
              </button>
            </div>

            {/* Scrolled Center: Brand Logo */}
            <a
              href="#opt3-hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt3-hero');
              }}
              aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
              className="justify-self-center shrink-0 flex items-center min-h-[44px]"
            >
              <img
                src={RESORT_LOGO}
                alt="Ocean Paradise Resort & Spa Zanzibar"
                width={164}
                height={60}
                className="h-7 sm:h-9 lg:h-10 w-auto object-contain transition-all duration-200"
              />
            </a>
          </>
        ) : (
          <>
            {/* Top-of-page Left: Brand Logo */}
            <a
              href="#opt3-hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt3-hero');
              }}
              aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
              className="shrink-0 flex items-center min-h-[44px]"
            >
              <img
                src={RESORT_LOGO}
                alt="Ocean Paradise Resort & Spa Zanzibar"
                width={164}
                height={60}
                className="h-8 sm:h-10 lg:h-11 w-auto object-contain transition-all duration-200"
              />
            </a>

            {/* Top-of-page Desktop Nav Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#1f335c]"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="whitespace-nowrap shrink-0 py-2 hover:text-[#00afc0] transition-colors relative after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#00afc0] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </>
        )}

        {/* Right Controls: Search Icon, Far-Right Book Button, Global Language Selector, Mobile Hamburger */}
        <div
          className={`flex items-center gap-1.5 sm:gap-2.5 shrink-0 ${
            scrolled ? 'justify-self-end' : ''
          }`}
        >
          <MenuSearchBar
            layout="option3"
            variant="light"
            onBeforeNavigate={() => setMobileMenuOpen(false)}
          />

          {/* Booking Button */}
          <a
            href="#opt3-booking"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#opt3-booking');
            }}
            className="min-h-[38px] sm:min-h-[42px] px-2.5 sm:px-5 inline-flex items-center justify-center text-xs sm:text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] transition-colors rounded-sm whitespace-nowrap shrink-0"
          >
            <span className="lg:hidden">{t.book}</span>
            <span className="hidden lg:inline">{t.bookFull}</span>
          </a>

          <LanguageSelector variant="light" />

          {/* Initial top-of-page Mobile Hamburger */}
          {!scrolled && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? globalT.common.closeMenuAria : globalT.common.openMenuAria}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden min-w-[38px] min-h-[44px] flex items-center justify-center text-[#1f335c] hover:text-[#00afc0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>
      </div>

      {/* Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white max-h-[calc(100vh-56px)] overflow-y-auto shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 divide-y divide-slate-100"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="min-h-[44px] flex items-center text-base font-medium text-[#1f335c] hover:text-[#00afc0]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
