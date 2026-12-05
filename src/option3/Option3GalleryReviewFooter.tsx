import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Play,
  Star,
  X,
} from 'lucide-react';
import { RESORT_CONTACT, RESORT_LOGO } from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FooterSocialLinks } from '../components/SocialLinksBar';
import { TripAdvisorWidget } from '../components/TripAdvisorWidget';
import { HolidayCheckWidget } from '../components/HolidayCheckWidget';
import {
  GALLERY_MEDIA_ITEMS,
  GalleryMediaItem,
  LanguageCode,
  OPTION3_COPY,
} from './option3Data';
import { HorizontalScrollRow, VideoPlayerModal } from './Option3Primitives';

interface Option3GalleryReviewFooterProps {
  lang: LanguageCode;
}

const TRUSTYOU_CATEGORIES = [
  { label: 'Location & Beachfront', score: 94 },
  { label: 'Pool & Tropical Gardens', score: 92 },
  { label: 'Service & Hospitality', score: 91 },
  { label: 'Cleanliness', score: 90 },
  { label: 'Makuti Chalet Comfort', score: 88 },
  { label: 'Dining & Restaurants', score: 87 },
];

export const Option3GalleryReviewFooter: React.FC<Option3GalleryReviewFooterProps> = ({
  lang,
}) => {
  const t = OPTION3_COPY[lang].sections;
  const [activeVideo, setActiveVideo] = useState<GalleryMediaItem | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [trustYouOpen, setTrustYouOpen] = useState(false);

  const imageItems = GALLERY_MEDIA_ITEMS.filter((item) => item.type === 'image');
  const currentLightbox =
    lightboxIdx !== null && imageItems[lightboxIdx] ? imageItems[lightboxIdx] : null;

  const handleMediaClick = (item: GalleryMediaItem) => {
    if (item.type === 'video' && item.videoSrc) {
      setActiveVideo(item);
      return;
    }
    const imgIdx = imageItems.findIndex((g) => g.id === item.id);
    if (imgIdx >= 0) {
      setLightboxIdx(imgIdx);
    }
  };

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 9. GALLERY (horizontal scroll, images and videos) with "See the gallery" link */}
      <section id="opt3-gallery" className="py-8 sm:py-10 lg:py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 mb-4 lg:mb-2 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
              {t.galleryKicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-medium text-[#1f335c] leading-tight">
              {t.galleryTitle}
            </h2>
          </div>

          <a
            href="https://oceanparadisezanzibar.com/photo-gallery/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#1f335c] hover:text-[#00afc0] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="underline underline-offset-4 decoration-[#00afc0]">
              {t.seeGallery}
            </span>
            <ExternalLink className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
          </a>
        </div>

        <HorizontalScrollRow ariaLabel="Resort photo and video gallery">
          {GALLERY_MEDIA_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleMediaClick(item)}
              aria-label={
                item.type === 'video' ? `Play video: ${item.title}` : `View photo: ${item.title}`
              }
              className="group relative w-[76vw] max-w-[290px] sm:w-[320px] lg:w-[340px] shrink-0 snap-start aspect-[4/3] overflow-hidden rounded-sm bg-[#132645] text-left cursor-pointer"
            >
              <ImageWithFallback
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#09152b]/82 via-[#09152b]/15 to-transparent"
                aria-hidden="true"
              />

              {item.type === 'video' ? (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-[#00afc0] group-hover:bg-[#1f335c] text-white flex items-center justify-center shadow-lg transition-colors">
                    <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
              ) : (
                <span className="absolute top-3 right-3 w-9 h-9 rounded-sm bg-[#09152b]/50 text-white flex items-center justify-center opacity-85 group-hover:opacity-100">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              )}

              <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                <p className="text-xs text-[#6ce6f2] font-medium">
                  {item.type === 'video' ? `Video · ${item.category}` : item.category}
                </p>
                <p className="text-sm sm:text-base font-medium leading-snug line-clamp-1">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </HorizontalScrollRow>
      </section>

      {/* 10. Guest Review Highlight (one short quote, with TrustYou / TripAdvisor rating) */}
      <section className="py-8 sm:py-10 lg:py-14 bg-[#f7fafb] border-t border-slate-200/70">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-2">
                {t.reviewKicker}
              </p>
              <blockquote className="font-display text-xl sm:text-2xl lg:text-[28px] text-[#1f335c] leading-snug mb-3">
                &ldquo;Stepping out of our seafront makuti chalet onto quiet white sand under the
                palms felt effortless—warm Swahili hospitality, spotless gardens, and the finest
                lagoon pool in Zanzibar.&rdquo;
              </blockquote>
              <p className="text-sm text-[#596575]">
                Sarah &amp; David H. · Superior Deluxe Seafront Stay · Verified Guest
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3 lg:border-l lg:border-slate-200 lg:pl-8">
              <div className="p-3.5 bg-white border border-slate-200 rounded-sm">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-[#1f335c]">TripAdvisor</span>
                  <div className="flex items-center gap-0.5 text-[#17a84b]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-lg sm:text-xl font-semibold text-[#1f335c] tabular-nums">
                  4.5 / 5 <span className="text-xs font-normal text-[#596575]">· Travellers&apos; Choice</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTrustYouOpen(true)}
                className="p-3.5 bg-white border border-slate-200 hover:border-[#00afc0] rounded-sm text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-[#1f335c]">TrustYou Verified</span>
                  <span className="text-xs font-semibold text-[#00afc0]">View Score</span>
                </div>
                <p className="text-lg sm:text-xl font-semibold text-[#1f335c] tabular-nums">
                  89 / 100 <span className="text-xs font-normal text-[#596575]">· Excellent</span>
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer id="opt3-footer" className="bg-[#1f335c] text-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 py-10 lg:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-white/15">
            {/* Brand, Address, Phone, Email */}
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-block bg-white px-3 py-1.5 rounded-sm">
                <img
                  src={RESORT_LOGO}
                  alt="Ocean Paradise Resort & Spa Zanzibar"
                  width={160}
                  height={58}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-base text-white/90 leading-relaxed">
                {RESORT_CONTACT.address}
              </p>
              <div className="space-y-1 text-base">
                <p>
                  <a
                    href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
                    className="text-white hover:text-[#6ce6f2] transition-colors tabular-nums"
                  >
                    {RESORT_CONTACT.phone}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${RESORT_CONTACT.email}`}
                    className="text-white hover:text-[#6ce6f2] transition-colors break-all"
                  >
                    {RESORT_CONTACT.email}
                  </a>
                </p>
              </div>
              <p className="text-sm text-[#6ce6f2] pt-1">
                {RESORT_CONTACT.socialHandle} · {RESORT_CONTACT.socialHashtag}
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6ce6f2] mb-3">
                  Quick Links
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-white/85">
                  <li>
                    <a
                      href="#opt3-about"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#opt3-about');
                      }}
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      Welcome
                    </a>
                  </li>
                  <li>
                    <a
                      href="#opt3-explore"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#opt3-explore');
                      }}
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      Explore Resort
                    </a>
                  </li>
                  <li>
                    <a
                      href="#opt3-rooms"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#opt3-rooms');
                      }}
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      Rooms &amp; Suites
                    </a>
                  </li>
                  <li>
                    <a
                      href="#opt3-offers"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#opt3-offers');
                      }}
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      Special Offers
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6ce6f2] mb-3">
                  Resort Info
                </h3>
                <ul className="space-y-2 text-sm sm:text-base text-white/85">
                  <li>
                    <a
                      href="#opt3-faq"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#opt3-faq');
                      }}
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#opt3-more"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#opt3-more');
                      }}
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      Tell Me More
                    </a>
                  </li>
                  <li>
                    <a
                      href="#opt3-gallery"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo('#opt3-gallery');
                      }}
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      Gallery
                    </a>
                  </li>
                  <li>
                    <a
                      href={RESORT_CONTACT.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#6ce6f2] inline-block py-0.5"
                    >
                      Directions
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Icons & Review Badges */}
            <div className="lg:col-span-4 space-y-5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6ce6f2] mb-3">
                  Connect With Us
                </h3>
                <FooterSocialLinks variant="dark-grid" showTags={false} />
              </div>

              {/* Trust Badges: TripAdvisor, HolidayCheck, and interactive TrustYou widget */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6ce6f2] mb-2.5">
                  Guest Recognition
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {/* TripAdvisor Certificate Widget */}
                  <TripAdvisorWidget variant="dark-tile" />

                  {/* HolidayCheck 2026 Certificate Widget */}
                  <HolidayCheckWidget variant="dark-tile" />

                  {/* TrustYou Interactive Widget (opens popup on tap) */}
                  <button
                    type="button"
                    onClick={() => setTrustYouOpen(true)}
                    className="min-h-[56px] p-2.5 bg-[#00afc0] hover:bg-[#008e9c] text-white rounded-sm flex flex-col justify-between text-left transition-colors cursor-pointer"
                  >
                    <span className="text-[11px] font-bold tracking-tight">TrustYou</span>
                    <span className="text-xs font-semibold tabular-nums">89 / 100 · Tap</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/75">
            <p>© {new Date().getFullYear()} Ocean Paradise Resort &amp; Spa Zanzibar.</p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="https://oceanparadisezanzibar.com/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                href="https://oceanparadisezanzibar.com/terms-conditions/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Terms &amp; Conditions
              </a>
              <a
                href="https://oceanparadisezanzibar.com/sitemap/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Video Player Modal for Gallery Videos */}
      <VideoPlayerModal
        open={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title ?? 'Resort Video'}
        videoSrc={activeVideo?.videoSrc ?? '/videos/opr-resort-film.mp4'}
        posterSrc={activeVideo?.thumbnail ?? '/images/opr/hero-1.jpg'}
      />

      {/* Lightbox Modal for Gallery Images */}
      {currentLightbox && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightbox.title}
          className="fixed inset-0 z-50 bg-[#081523]/92 flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            aria-label="Close photo"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 w-11 h-11 bg-white/15 hover:bg-[#00afc0] text-white flex items-center justify-center rounded-sm cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {imageItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + imageItems.length) % imageItems.length);
                }}
                className="absolute left-3 sm:left-6 w-11 h-11 bg-white/15 hover:bg-[#00afc0] text-white flex items-center justify-center rounded-sm cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % imageItems.length);
                }}
                className="absolute right-3 sm:right-6 w-11 h-11 bg-white/15 hover:bg-[#00afc0] text-white flex items-center justify-center rounded-sm cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentLightbox.thumbnail}
              alt={currentLightbox.title}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] w-auto object-contain rounded-sm"
            />
            <p className="mt-3 text-sm text-white text-center">
              <span className="text-[#6ce6f2]">{currentLightbox.category}</span> ·{' '}
              <span>{currentLightbox.title}</span>
            </p>
          </div>
        </div>
      )}

      {/* TrustYou Score Widget Popup */}
      {trustYouOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="trustyou-modal-title"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setTrustYouOpen(false)}
        >
          <div
            className="bg-white text-[#1e293b] max-w-md w-full rounded-sm shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1f335c] text-white p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6ce6f2]">
                  TrustYou Meta-Review
                </p>
                <h3 id="trustyou-modal-title" className="font-display text-2xl font-medium">
                  Ocean Paradise Resort &amp; Spa
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close TrustYou review summary"
                onClick={() => setTrustYouOpen(false)}
                className="w-11 h-11 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-baseline justify-between pb-3 border-b border-slate-200">
                <div>
                  <p className="text-3xl font-semibold text-[#1f335c] tabular-nums">
                    89 <span className="text-base font-normal text-[#596575]">/ 100</span>
                  </p>
                  <p className="text-sm font-medium text-[#17a84b]">Excellent · Verified Guest Consensus</p>
                </div>
                <p className="text-xs text-[#596575] tabular-nums text-right">
                  Based on 1,840+
                  <br />
                  verified stays
                </p>
              </div>

              <div className="space-y-3">
                {TRUSTYOU_CATEGORIES.map((cat) => (
                  <div key={cat.label}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-[#394554] font-medium">{cat.label}</span>
                      <span className="font-semibold text-[#1f335c] tabular-nums">
                        {cat.score}/100
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-[#00afc0]"
                        style={{ width: `${cat.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => setTrustYouOpen(false)}
                  className="min-h-[44px] px-5 py-2 text-sm font-semibold text-white bg-[#1f335c] hover:bg-[#00afc0] rounded-sm transition-colors cursor-pointer"
                >
                  Close Summary
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
