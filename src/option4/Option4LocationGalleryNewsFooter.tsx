import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  DINING_VENUES,
  GALLERY_ITEMS,
  RESORT_CONTACT,
  RESORT_LOGO,
  ROOM_CATEGORIES,
} from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FooterSocialLinks } from '../components/SocialLinksBar';
import { TripAdvisorWidget } from '../components/TripAdvisorWidget';
import { HolidayCheckWidget } from '../components/HolidayCheckWidget';
import { TrustYouWidget } from '../components/TrustYouWidget';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4LocationGalleryNewsFooterProps {
  onOpenGallery: (startIndex?: number) => void;
  onSelectRoom: (roomId: string) => void;
  onSelectDining: (venueId: string) => void;
  onOpenAccommodation?: () => void;
  onOpenContact?: () => void;
}

export const Option4LocationGalleryNewsFooter: React.FC<
  Option4LocationGalleryNewsFooterProps
> = ({
  onOpenGallery,
  onSelectRoom,
  onSelectDining,
  onOpenAccommodation,
  onOpenContact,
}) => {
  const { t } = useLanguage();
  const galleryScrollerRef = useRef<HTMLDivElement>(null);
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const orderedGalleryItems = [
    ...GALLERY_ITEMS.filter((item) =>
      ['gal-r1', 'gal-b1', 'gal-d3', 'gal-r3'].includes(item.id)
    ),
    ...GALLERY_ITEMS.filter(
      (item) => !['gal-r1', 'gal-b1', 'gal-d3', 'gal-r3'].includes(item.id)
    ),
  ];

  const scrollGalleryStrip = (dir: -1 | 1) => {
    const el = galleryScrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const scrollTo = (selector: string, cb?: () => void) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (cb) setTimeout(cb, 220);
  };

  const handleMailingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.includes('@')) return;
    setSubscribed(true);
    setEmailInput('');
  };

  return (
    <>
      {/* 8. Photo & Gallery Section */}
      <section id="opt4-gallery" className="scroll-mt-16 py-14 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="font-sans text-2xl sm:text-[30px] font-normal uppercase tracking-[0.14em] text-[#1f335c]">
              {t.gallery.title}
            </h2>
          </div>

          <div className="relative group/gallery">
            <div
              ref={galleryScrollerRef}
              role="region"
              aria-label="Ocean Paradise Resort & Spa Zanzibar photo gallery"
              className="flex gap-3 sm:gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
            >
              {orderedGalleryItems.map((item) => {
                const originalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenGallery(originalIndex >= 0 ? originalIndex : 0)}
                    aria-label={`View ${item.title}`}
                    className="w-[78vw] sm:w-[calc(50%-7px)] lg:w-[calc(25%-10.5px)] shrink-0 snap-start aspect-[4/5] overflow-hidden bg-slate-100 group block cursor-pointer"
                  >
                    {item.video ? (
                      <video
                        src={item.video}
                        poster={item.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        aria-label={item.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      >
                        <source src={item.video} type="video/mp4" />
                      </video>
                    ) : (
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollGalleryStrip(-1)}
              aria-label="Scroll gallery photos left"
              className="hidden sm:flex opacity-0 group-hover/gallery:opacity-100 focus:opacity-100 transition-opacity absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white items-center justify-center shadow-md cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollGalleryStrip(1)}
              aria-label="Scroll gallery photos right"
              className="hidden sm:flex opacity-0 group-hover/gallery:opacity-100 focus:opacity-100 transition-opacity absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white items-center justify-center shadow-md cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-7 sm:mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => onOpenGallery(0)}
              className="min-h-[44px] inline-flex items-center gap-2.5 px-6 py-2.5 bg-[#00afc0] hover:bg-[#1f335c] text-white text-[11px] font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.viewAllPhotos}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 10. Centered Final CTA Statement + Mailing List + Resort Crest Box */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-[820px] mx-auto px-4 sm:px-8 text-center space-y-12">
          <p className="text-xs sm:text-[13px] font-light text-[#475569]">
            {t.newsletter.quote}
          </p>

          <div className="space-y-3">
            <h2 className="font-sans text-xl sm:text-[26px] font-normal uppercase tracking-[0.14em] text-[#1f335c]">
              {t.newsletter.title}
            </h2>
            <p className="text-xs font-light text-[#596575]">{t.newsletter.subtitle}</p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#f7fafb] border border-[#00afc0]/40 text-xs font-medium text-[#1f335c]">
                <CheckCircle2 className="w-4 h-4 text-[#17a84b]" aria-hidden="true" />
                <span>{t.newsletter.subscribed}</span>
              </div>
            ) : (
              <form
                onSubmit={handleMailingSubmit}
                className="max-w-xs mx-auto flex items-center border border-slate-300 bg-white"
              >
                <label htmlFor="opt4-newsletter" className="sr-only">
                  Email Address
                </label>
                <input
                  id="opt4-newsletter"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  className="flex-1 h-10 px-3 text-[11px] font-light tracking-wider text-[#1f335c] placeholder:text-[#596575] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe for official resort updates"
                  className="w-10 h-10 flex items-center justify-center border-l border-slate-300 text-[#1f335c] hover:bg-[#00afc0] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            <p className="text-[11px] font-light text-[#596575]">{RESORT_CONTACT.address}</p>
          </div>

          <div className="inline-block border border-slate-200 px-10 py-5 bg-white">
            <p className="text-[11px] font-light text-[#596575] mb-2">
              Ocean Paradise Resort &amp; Spa
            </p>
            <img
              src={RESORT_LOGO}
              alt="Ocean Paradise Resort & Spa Zanzibar"
              width={130}
              height={48}
              className="h-10 w-auto mx-auto object-contain mb-1.5"
            />
            <p className="text-[10px] font-light text-[#596575]">{t.newsletter.crestSubtitle}</p>
          </div>
        </div>
      </section>

      {/* 12. Multi-Column Architectural Footer */}
      <footer className="bg-[#f7fafb] border-t border-slate-200 text-[#475569]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-8 pt-12 pb-8">
          {/* 4-Column Directory */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-12 text-xs font-light leading-relaxed">
            <ul className="space-y-1.5">
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.id}>
                  <a
                    href="#opt4-highlights"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectRoom(room.id);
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
                      onSelectDining(venue.id);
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
                    scrollTo('#opt4-welcome');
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
                    scrollTo('#opt4-wellness');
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
                    scrollTo('#opt4-explore');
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
                    scrollTo('#opt4-weddings');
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
                    scrollTo('#opt4-offers-scroll');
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
                    scrollTo('#opt4-gallery');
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
                    scrollTo('#opt4-about-scroll');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.exploreZanzibar}
                </a>
              </li>
              <li>
                <a
                  href="#opt4-contact-info-scroll"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#opt4-contact-info-scroll');
                  }}
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.communityProject}
                </a>
              </li>
              <li>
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
                  className="hover:text-[#00afc0]"
                >
                  {t.footer.contactUs}
                </a>
              </li>
            </ul>
          </div>

          {/* Center Brand & Contact Row */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-6 items-center py-8 border-y border-slate-200 text-[11px] uppercase tracking-wider">
            <div className="text-center sm:text-left text-[#596575] leading-relaxed">
              <p>KIWENGWA ROAD, PWANI MCHANGANI,</p>
              <p>NORTH EAST COAST, ZANZIBAR,</p>
              <p>TANZANIA</p>
            </div>

            <div className="flex flex-col items-center justify-center gap-3.5">
              <img
                src={RESORT_LOGO}
                alt="Ocean Paradise Resort & Spa Zanzibar"
                width={150}
                height={56}
                className="h-11 w-auto object-contain"
              />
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

          {/* Centered Lower Nav Strip */}
          <div className="py-6 flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-[10px] font-normal tracking-[0.16em] uppercase text-[#596575]">
            <a
              href="#opt4-highlights"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenAccommodation) {
                  onOpenAccommodation();
                } else {
                  scrollTo('#opt4-highlights');
                }
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.accommodation}
            </a>
            <a
              href="#opt4-explore"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-explore');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.dining}
            </a>
            <a
              href="#opt4-offers-scroll"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-offers-scroll');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.specialOffers}
            </a>
            <a
              href="#opt4-weddings"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-weddings');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.footer.weddingsHoneymoons}
            </a>
            <a
              href="#opt4-gallery"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-gallery');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.footer.gallery}
            </a>
            <a
              href="#opt4-about-scroll"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-about-scroll');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.nav.exploreZanzibar}
            </a>
            <a
              href="#opt4-wellness"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#opt4-wellness');
              }}
              className="hover:text-[#00afc0]"
            >
              {t.footer.spaWellness}
            </a>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#596575]">
            <p>
              © {new Date().getFullYear()} Ocean Paradise Resort &amp; Spa Zanzibar. {t.footer.rights}
            </p>
            <p className="text-[#1f335c] font-medium">{t.footer.region}</p>
          </div>
        </div>
      </footer>
    </>
  );
};
