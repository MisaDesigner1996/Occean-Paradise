import React from 'react';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { DINING_VENUES, DiningVenue, RESORT_CONTACT } from '../data/resortData';
import { ImageWithFallback } from './ImageWithFallback';

import { useLanguage } from '../i18n/LanguageContext';

interface DiningSectionProps {
  selectedDiningId: string | null;
  onSelectDining: (venueId: string | null) => void;
}

export const DiningSection: React.FC<DiningSectionProps> = ({
  selectedDiningId,
  onSelectDining,
}) => {
  const { t } = useLanguage();
  const activeVenue: DiningVenue | undefined = DINING_VENUES.find(
    (v) => v.id === selectedDiningId
  );
  const localizedActive = activeVenue ? t.dining[activeVenue.id] : undefined;

  const featuredVenues = DINING_VENUES.slice(0, 2);
  const secondaryVenues = DINING_VENUES.slice(2);

  return (
    <section id="dining" className="py-20 lg:py-28 bg-white border-t border-slate-200/70">
      <div className="max-w-[1220px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00afc0] mb-3">
              {t.nav.dining}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-medium text-[#1f335c] leading-[1.15] text-balance">
              {t.diningModal.header}
            </h2>
          </div>
          <p className="text-[15px] text-[#596575] max-w-md leading-relaxed">
            {t.servicesSection.items.dining?.description ?? ''}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {featuredVenues.map((venue) => {
            const loc = t.dining[venue.id];
            return (
              <article
                key={venue.id}
                className="group border border-slate-200/90 rounded-sm overflow-hidden bg-white flex flex-col transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={venue.image}
                    alt={loc?.name ?? venue.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <p className="text-xs text-[#596575] mb-2">
                    <span>{loc?.tag ?? venue.tag}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{loc?.location ?? venue.location}</span>
                  </p>
                  <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[#1f335c] mb-3">
                    {loc?.name ?? venue.name}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mb-6 flex-1">
                    {loc?.shortDescription ?? venue.shortDescription}
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectDining(venue.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00afc0] hover:text-[#1f335c] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.common.discoverMore}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-xs text-[#596575] truncate max-w-[200px]">
                      {loc?.timing ?? venue.timing}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {secondaryVenues.map((venue) => {
            const loc = t.dining[venue.id];
            return (
              <article
                key={venue.id}
                className="group border border-slate-200/90 rounded-sm overflow-hidden bg-white flex flex-col transition-shadow duration-200 hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={venue.image}
                    alt={loc?.name ?? venue.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-[#596575] mb-2">{loc?.tag ?? venue.tag}</p>
                  <h3 className="font-display text-2xl font-medium text-[#1f335c] mb-3">
                    {loc?.name ?? venue.name}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mb-6 flex-1">
                    {loc?.shortDescription ?? venue.shortDescription}
                  </p>
                  <div className="pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectDining(venue.id)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00afc0] hover:text-[#1f335c] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.common.discoverMore}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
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
          aria-labelledby="dining-modal-title"
          className="fixed inset-0 z-50 bg-[#0d192e]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => onSelectDining(null)}
        >
          <div
            className="bg-white max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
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
                className="absolute top-4 right-4 w-10 h-10 bg-white/95 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#00afc0] mb-2">
                {localizedActive?.tag ?? activeVenue.tag}
              </p>
              <h3
                id="dining-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#1f335c] mb-4"
              >
                {localizedActive?.name ?? activeVenue.name}
              </h3>
              <p className="text-sm sm:text-base text-[#394554] leading-relaxed mb-6">
                {localizedActive?.fullDescription ?? activeVenue.fullDescription}
              </p>

              <div className="space-y-3 p-4 bg-[#f7fafb] border border-slate-200/80 rounded-sm text-sm mb-6">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#1f335c]">{t.diningModal.hoursLabel}: </span>
                    <span className="text-[#394554]">{localizedActive?.timing ?? activeVenue.timing}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#1f335c]">{t.accommodationPage.locationLabel}: </span>
                    <span className="text-[#394554]">{localizedActive?.location ?? activeVenue.location}</span>
                  </div>
                </div>
                <div className="text-[#394554]">
                  <span className="font-semibold text-[#1f335c]">{localizedActive?.cuisine ?? activeVenue.cuisine}</span>
                </div>
                <div className="text-[#394554]">
                  <span>{localizedActive?.dressCode ?? activeVenue.dressCode}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] transition-colors rounded-sm"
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
