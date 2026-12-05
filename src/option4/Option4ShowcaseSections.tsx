import React, { useMemo, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useLanguage } from '../i18n/LanguageContext';
import { OPT4_SERVICES, ResortServiceItem } from './option4ServicesData';

interface Option4ShowcaseSectionsProps {
  services?: ResortServiceItem[];
  onOpenExplore: (service: ResortServiceItem) => void;
  onOpenWellnessModal: () => void;
}

export const Option4ShowcaseSections: React.FC<Option4ShowcaseSectionsProps> = ({
  services = OPT4_SERVICES,
  onOpenExplore,
  onOpenWellnessModal,
}) => {
  const { t } = useLanguage();
  const exploreScrollerRef = useRef<HTMLDivElement>(null);

  const localizedServices = useMemo(
    () =>
      services.map((service) => {
        const localized = t.servicesSection.items[service.id];
        return localized
          ? { ...service, title: localized.title, description: localized.description }
          : service;
      }),
    [services, t.servicesSection.items]
  );

  const scrollExplore = (dir: -1 | 1) => {
    const el = exploreScrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <>
      {/* 3. SERVICES SECTION */}
      <section
        id="opt4-explore"
        className="scroll-mt-16 py-12 sm:py-16 lg:py-20 bg-white overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="font-sans text-2xl sm:text-[28px] font-normal uppercase tracking-[0.08em] text-[#1f335c]">
                {t.servicesSection.title}
              </h2>
              <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]">
                {t.servicesSection.p1}
              </p>
              <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]">
                {t.servicesSection.p2}
              </p>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollExplore(-1)}
                  aria-label="Scroll services left"
                  className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollExplore(1)}
                  aria-label="Scroll services right"
                  className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0">
              <div
                ref={exploreScrollerRef}
                role="region"
                aria-label="Resort services horizontal showcase"
                className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 no-scrollbar"
              >
                {localizedServices.map((service) => (
                  <a
                    key={service.id}
                    href={service.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenExplore(service);
                    }}
                    className="w-[72vw] max-w-[250px] sm:w-[260px] shrink-0 snap-start text-left group block cursor-pointer"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-slate-100 mb-3.5">
                      <ImageWithFallback
                        src={service.image}
                        alt={`${service.title} at Ocean Paradise Resort & Spa Zanzibar`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="font-sans text-[13px] font-normal uppercase tracking-[0.1em] text-[#1f335c] group-hover:text-[#00afc0] transition-colors mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs font-light text-[#596575] leading-[1.6]">
                      {service.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6A. SPA & WELLNESS */}
      <section id="opt4-wellness" className="scroll-mt-16 py-10 sm:py-14 bg-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 aspect-[4/3] overflow-hidden bg-slate-100">
              <ImageWithFallback
                src="/images/opr/spa-jacuzzi.jpg"
                alt="Hot and cold plunge Jacuzzis inside the Ocean Paradise Spa sanctuary"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-sans text-2xl sm:text-[26px] font-normal uppercase tracking-[0.08em] text-[#1f335c]">
                {t.wellness.title}
              </h2>
              <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75]">
                {t.wellness.p1}
              </p>
              <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75]">
                {t.wellness.p2}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenWellnessModal}
                  className="min-h-[44px] text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 cursor-pointer"
                >
                  {t.common.discoverMore}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

interface Option4WeddingsSectionProps {
  onOpenWeddingsModal: () => void;
}

export const Option4WeddingsSection: React.FC<Option4WeddingsSectionProps> = ({
  onOpenWeddingsModal,
}) => {
  const { t } = useLanguage();

  return (
    <section id="opt4-weddings" className="scroll-mt-16 py-10 sm:py-14 bg-white">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 aspect-[4/3] overflow-hidden bg-slate-100">
            <ImageWithFallback
              src="/images/opr/weddings-1.jpg"
              alt="Beachfront wedding ceremony setup at Ocean Paradise Resort & Spa Zanzibar"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-sans text-2xl sm:text-[26px] font-normal uppercase tracking-[0.08em] text-[#1f335c]">
              {t.weddings.title}
            </h2>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75]">
              {t.weddings.p1}
            </p>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75]">
              {t.weddings.p2}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenWeddingsModal}
                className="min-h-[44px] text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 cursor-pointer"
              >
                {t.common.enquireNow}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
