import React, { useState } from 'react';
import { Check, ChevronDown, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { RESORT_CONTACT, SPECIAL_OFFERS, SpecialOffer } from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  FAQ_TOPICS,
  LanguageCode,
  OPTION3_COPY,
  TELL_ME_MORE_ITEMS,
  TellMeMoreItem,
} from './option3Data';
import { HorizontalScrollRow, ResortCard } from './Option3Primitives';
import { useLanguage } from '../i18n/LanguageContext';

interface Option3OffersFaqMoreProps {
  lang: LanguageCode;
  activeOffer: SpecialOffer | null;
  onSelectOffer: (offer: SpecialOffer | null) => void;
  onScrollToBooking: () => void;
}

export const Option3OffersFaqMore: React.FC<Option3OffersFaqMoreProps> = ({
  lang,
  activeOffer,
  onSelectOffer,
  onScrollToBooking,
}) => {
  const t = OPTION3_COPY[lang].sections;
  const { t: globalT } = useLanguage();
  const localizedOffer = activeOffer ? globalT.offers[activeOffer.id] : undefined;
  const [openFaqKey, setOpenFaqKey] = useState<string | null>('faq-resort-0');
  const [activeMore, setActiveMore] = useState<TellMeMoreItem | null>(null);

  return (
    <>
      {/* 6. SPECIAL OFFERS (horizontal scroll cards) */}
      <section id="opt3-offers" className="py-8 sm:py-10 lg:py-16 bg-[#f7fafb] border-t border-slate-200/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 mb-4 lg:mb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
            {t.offersKicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-medium text-[#1f335c] leading-tight">
            {t.offersTitle}
          </h2>
        </div>

        {/* Horizontal scroll on mobile with next card peeking, clean 3-col grid on desktop */}
        <div className="lg:max-w-[1440px] lg:mx-auto lg:px-10">
          <div className="flex lg:grid lg:grid-cols-3 gap-3.5 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-8 px-4 sm:px-8 lg:px-0 pb-2 lg:pb-0 no-scrollbar">
            {SPECIAL_OFFERS.map((offer) => {
              const loc = globalT.offers[offer.id];
              return (
                <ResortCard
                  key={offer.id}
                  image={offer.image}
                  alt={loc?.title ?? offer.title}
                  meta={loc?.validity ?? offer.validity}
                  title={loc?.title ?? offer.title}
                  description={loc?.summary ?? offer.summary}
                  secondaryActionLabel={t.viewOffer}
                  onSecondaryAction={() => onSelectOffer(offer)}
                  primaryActionLabel={t.bookNow}
                  onPrimaryAction={onScrollToBooking}
                  isPrimaryAccent
                  cardWidthClass="w-[78vw] max-w-[300px] sm:w-[320px] lg:w-auto"
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FAQ (horizontal scroll cards: About Resort, About Zanzibar) */}
      <section id="opt3-faq" className="py-8 sm:py-10 lg:py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 mb-4 lg:mb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
            {t.faqKicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-medium text-[#1f335c] leading-tight">
            {t.faqTitle}
          </h2>
        </div>

        <div className="lg:max-w-[1440px] lg:mx-auto lg:px-10">
          <div className="flex lg:grid lg:grid-cols-2 gap-3.5 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-8 px-4 sm:px-8 lg:px-0 pb-2 lg:pb-0 no-scrollbar">
            {FAQ_TOPICS.map((topic) => (
              <article
                key={topic.id}
                className="w-[84vw] max-w-[330px] sm:w-[420px] lg:w-auto shrink-0 snap-start bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100 relative">
                  <ImageWithFallback
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#09152b]/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-xs font-medium text-[#6ce6f2]">{topic.kicker}</p>
                    <h3 className="font-display text-2xl font-medium">{topic.title}</h3>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col">
                  <p className="text-base text-[#394554] leading-relaxed mb-3">
                    {topic.summary}
                  </p>

                  <div className="divide-y divide-slate-200 border-t border-slate-200 flex-1">
                    {topic.questions.map((item, idx) => {
                      const key = `${topic.id}-${idx}`;
                      const isOpen = openFaqKey === key;
                      return (
                        <div key={key}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaqKey(isOpen ? null : key)}
                            className="w-full min-h-[44px] py-2.5 flex items-center justify-between gap-3 text-left text-sm sm:text-base font-medium text-[#1f335c] hover:text-[#00afc0] transition-colors cursor-pointer"
                          >
                            <span>{item.q}</span>
                            <ChevronDown
                              className={`w-4 h-4 shrink-0 transition-transform ${
                                isOpen ? 'rotate-180 text-[#00afc0]' : 'text-[#596575]'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <p className="pb-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                              {item.a}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TELL ME MORE (horizontal scroll cards: Contact Us, Community Project, Services Directory, Brochure) */}
      <section id="opt3-more" className="py-8 sm:py-10 lg:py-16 bg-[#f7fafb] border-t border-slate-200/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 mb-4 lg:mb-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
            {t.moreKicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-medium text-[#1f335c] leading-tight">
            {t.moreTitle}
          </h2>
        </div>

        <HorizontalScrollRow ariaLabel="Tell Me More Resort Guides" desktopArrows={false}>
          {TELL_ME_MORE_ITEMS.map((item) => (
            <ResortCard
              key={item.id}
              image={item.image}
              alt={item.title}
              meta={item.kicker}
              title={item.title}
              description={item.summary}
              primaryActionLabel={item.ctaLabel}
              onPrimaryAction={() => setActiveMore(item)}
              cardWidthClass="w-[77vw] max-w-[295px] sm:w-[300px] lg:flex-1 lg:min-w-0"
            />
          ))}
        </HorizontalScrollRow>
      </section>

      {/* Offer Details Modal */}
      {activeOffer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opt3-offer-modal-title"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => onSelectOffer(null)}
        >
          <div
            className="bg-white max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-60 bg-slate-100">
              <ImageWithFallback
                src={activeOffer.image}
                alt={localizedOffer?.title ?? activeOffer.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label={globalT.common.close}
                onClick={() => onSelectOffer(null)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <p className="text-xs font-semibold text-[#00afc0] mb-1.5 tabular-nums">
                {localizedOffer?.validity ?? activeOffer.validity}
              </p>
              <h3
                id="opt3-offer-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#1f335c] mb-3"
              >
                {localizedOffer?.title ?? activeOffer.title}
              </h3>
              <p className="text-base text-[#394554] leading-relaxed mb-4">
                {localizedOffer?.summary ?? activeOffer.summary}
              </p>

              <ul className="space-y-2 mb-5">
                {(localizedOffer?.highlights ?? activeOffer.highlights).map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#394554]">
                    <Check className="w-4 h-4 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 bg-[#f7fafb] border border-slate-200 rounded-sm mb-5 text-xs text-[#475569] space-y-1">
                {(localizedOffer?.terms ?? activeOffer.terms).map((term) => (
                  <p key={term}>• {term}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onSelectOffer(null);
                    onScrollToBooking();
                  }}
                  className="min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] rounded-sm cursor-pointer"
                >
                  {t.bookNow}
                </button>
                <a
                  href={activeOffer.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#1f335c] border border-slate-200 rounded-sm"
                >
                  <span>{globalT.common.officialOfferDetails}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tell Me More Detail Modal */}
      {activeMore && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opt3-more-modal-title"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveMore(null)}
        >
          <div
            className="bg-white max-w-xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-56 bg-slate-100">
              <ImageWithFallback
                src={activeMore.image}
                alt={activeMore.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close guide"
                onClick={() => setActiveMore(null)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1">
                {activeMore.kicker}
              </p>
              <h3
                id="opt3-more-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#1f335c] mb-3"
              >
                {activeMore.title}
              </h3>
              <p className="text-base text-[#394554] leading-relaxed mb-4">
                {activeMore.details}
              </p>

              <ul className="space-y-2 mb-5">
                {activeMore.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-[#394554]">
                    <Check className="w-4 h-4 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                {activeMore.id === 'contact' && (
                  <>
                    <a
                      href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] rounded-sm"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Reception</span>
                    </a>
                    <a
                      href={RESORT_CONTACT.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#1f335c] border border-slate-200 rounded-sm"
                    >
                      <MapPin className="w-4 h-4 text-[#00afc0]" />
                      <span>Google Maps</span>
                    </a>
                  </>
                )}

                {activeMore.href && (
                  <a
                    href={activeMore.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] rounded-sm"
                  >
                    <span>{activeMore.ctaLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setActiveMore(null)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#1f335c] border border-slate-200 rounded-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
