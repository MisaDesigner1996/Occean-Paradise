import React from 'react';
import { RESORT_CONTACT, RESORT_LOGO } from '../data/resortData';
import { FooterSocialLinks } from './SocialLinksBar';
import { TripAdvisorWidget } from './TripAdvisorWidget';
import { HolidayCheckWidget } from './HolidayCheckWidget';
import { TrustYouWidget } from './TrustYouWidget';

import { useLanguage } from '../i18n/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-[#394554]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-4 space-y-4">
            <img
              src={RESORT_LOGO}
              alt="Ocean Paradise Resort & Spa Zanzibar"
              width={180}
              height={70}
              className="h-14 w-auto object-contain"
            />
            <p className="text-sm text-[#596575] leading-relaxed max-w-sm">
              {t.welcome.p1}
            </p>
            <p className="text-xs text-[#596575]">
              {t.footer.region}
            </p>
            <div className="pt-1 flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <TripAdvisorWidget variant="light-card" />
              <HolidayCheckWidget variant="light-card" />
              <TrustYouWidget variant="light-card" />
            </div>
          </div>

          {/* Column 2 - Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-4">
              {t.nav.theResort}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollToSection(e, '#about')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.aboutResort}
                </a>
              </li>
              <li>
                <a
                  href="#accommodation"
                  onClick={(e) => scrollToSection(e, '#accommodation')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.nav.accommodation}
                </a>
              </li>
              <li>
                <a
                  href="#dining"
                  onClick={(e) => scrollToSection(e, '#dining')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.nav.dining}
                </a>
              </li>
              <li>
                <a
                  href="#recreation"
                  onClick={(e) => scrollToSection(e, '#recreation')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.nav.experiences}
                </a>
              </li>
              <li>
                <a
                  href="#zanzibar"
                  onClick={(e) => scrollToSection(e, '#zanzibar')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.exploreZanzibar}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-4">
              {t.nav.experiences}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#offers"
                  onClick={(e) => scrollToSection(e, '#offers')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.specialOffers}
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => scrollToSection(e, '#gallery')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.gallery}
                </a>
              </li>
              <li>
                <a
                  href="#community"
                  onClick={(e) => scrollToSection(e, '#community')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.communityProject}
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  onClick={(e) => scrollToSection(e, '#location')}
                  className="hover:text-[#00afc0] transition-colors"
                >
                  {t.footer.contactUs}
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  onClick={(e) => scrollToSection(e, '#booking')}
                  className="font-semibold text-[#00afc0] hover:text-[#1f335c] transition-colors"
                >
                  {t.common.bookNow}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-4">
              {t.footer.contactUs}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#596575]">
              <li>{RESORT_CONTACT.address}</li>
              <li>
                <a
                  href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#00afc0] transition-colors tabular-nums"
                >
                  {RESORT_CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESORT_CONTACT.email}`}
                  className="hover:text-[#00afc0] transition-colors break-all"
                >
                  {RESORT_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5 - Follow Us */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#1f335c] mb-4">
              Social
            </h3>
            <FooterSocialLinks variant="classic-list" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 bg-[#f7fafb]">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#596575]">
          <p>{t.footer.rights}</p>
          <p>{t.footer.region}</p>
        </div>
      </div>
    </footer>
  );
};
