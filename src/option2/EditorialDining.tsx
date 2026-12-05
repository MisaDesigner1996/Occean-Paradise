import React from 'react';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { DINING_VENUES, DiningVenue, RESORT_CONTACT } from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';

import { useLanguage } from '../i18n/LanguageContext';

interface EditorialDiningProps {
  selectedDiningId: string | null;
  onSelectDining: (venueId: string | null) => void;
}

export const EditorialDining: React.FC<EditorialDiningProps> = ({
  selectedDiningId,
  onSelectDining,
}) => {
  const { t } = useLanguage();
  const activeVenue: DiningVenue | undefined = DINING_VENUES.find(
    (v) => v.id === selectedDiningId
  );
  const localizedActive = activeVenue ? t.dining[activeVenue.id] : undefined;

  return (
    <section id="opt2-dining" className="py-20 lg:py-28 bg-[#f7fafb] border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 lg:mb-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#00afc0]">
              03 · {t.nav.dining}
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#1f335c] leading-[1.15]">
              {t.diningModal.header}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#596575] max-w-md leading-relaxed">
              {t.servicesSection.items.dining?.description ?? ''}
            </p>
          </div>
        </div>

        {/* Hairline-ruled editorial list & image showcase for all 5 venues */}
        <div className="border-t border-slate-200 divide-y divide-slate-200">
          {DINING_VENUES.map((venue, index) => {
            const loc = t.dining[venue.id];
            return (
              <article
                key={venue.id}
                className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-1 text-xs font-semibold tracking-[0.14em] text-[#00afc0] tabular-nums">
                  0{index + 1}
                </div>

                <div className="lg:col-span-4">
                  <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                    <ImageWithFallback
                      src={venue.image}
                      alt={loc?.name ?? venue.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs text-[#596575] mb-2">
                    <span>{loc?.tag ?? venue.tag}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{loc?.timing ?? venue.timing}</span>
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1f335c] mb-3">
                    {loc?.name ?? venue.name}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {loc?.shortDescription ?? venue.shortDescription}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectDining(venue.id)}
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium text-[#1f335c] border border-slate-300 bg-white hover:border-[#00afc0] hover:text-[#00afc0] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.common.discoverMore}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeVenue && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opt2-dining-modal-title"
          className="fixed inset-0 z-50 bg-[#09152b]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => onSelectDining(null)}
        >
          <div
            className="bg-white max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              <ImageWithFallback
                src={activeVenue.image}
                alt={localizedActive?.name ?? activeVenue.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => onSelectDining(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/95 text-[#1f335c] hover:bg-[#00afc0] hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00afc0] mb-2">
                {localizedActive?.tag ?? activeVenue.tag}
              </p>
              <h3 id="opt2-dining-modal-title" className="font-display text-2xl sm:text-3xl text-[#1f335c] mb-4">
                {localizedActive?.name ?? activeVenue.name}
              </h3>
              <p className="text-sm sm:text-base text-[#394554] leading-relaxed mb-6">
                {localizedActive?.fullDescription ?? activeVenue.fullDescription}
              </p>

              <div className="space-y-3 p-4 bg-[#f7fafb] border border-slate-200 text-sm mb-6">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1f335c]">{t.diningModal.hoursLabel}: </strong>
                    {localizedActive?.timing ?? activeVenue.timing}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#1f335c]">{t.accommodationPage.locationLabel}: </strong>
                    {localizedActive?.location ?? activeVenue.location}
                  </span>
                </div>
                <div>
                  <strong className="text-[#1f335c]">{localizedActive?.cuisine ?? activeVenue.cuisine}</strong>
                </div>
                <div>
                  <span>{localizedActive?.dressCode ?? activeVenue.dressCode}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <a
                  href={`tel:${RESORT_CONTACT.reservationsPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1f335c] hover:text-[#00afc0]"
                >
                  <Phone className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
                  <span>{RESORT_CONTACT.reservationsPhone}</span>
                </a>
                <a
                  href={activeVenue.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors"
                >
                  <span>{t.common.fullVenuePage}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
