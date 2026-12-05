import React, { useMemo, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  HeartHandshake,
  PhoneCall,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ContactInfoIconKey,
  ContactInfoScrollBlockItem,
  OPT4_CONTACT_INFO_BLOCKS,
} from './option4ContactInfoScrollData';

interface Option4ContactInfoScrollSectionProps {
  items?: ContactInfoScrollBlockItem[];
  onSelectContactInfoBlock: (item: ContactInfoScrollBlockItem) => void;
}

const ICON_MAP: Record<ContactInfoIconKey, React.ComponentType<{ className?: string }>> = {
  contact: PhoneCall,
  community: HeartHandshake,
  services: Compass,
  brochure: BookOpen,
};

export const Option4ContactInfoScrollSection: React.FC<
  Option4ContactInfoScrollSectionProps
> = ({ items = OPT4_CONTACT_INFO_BLOCKS, onSelectContactInfoBlock }) => {
  const { t } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);

  const localizedItems = useMemo(
    () =>
      items.map((item) => {
        const localized = t.tellMeMore.items[item.id];
        return localized ? { ...item, ...localized } : item;
      }),
    [items, t.tellMeMore.items]
  );

  const scrollRow = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="opt4-contact-info-scroll"
      className="scroll-mt-16 py-12 sm:py-16 bg-[#f7fafb] border-y border-slate-100 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Top Header Row: Title & Intro on left, Horizontal Scroll Arrows on right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl space-y-2">
            <h2 className="font-sans text-2xl sm:text-[28px] font-normal uppercase tracking-[0.08em] text-[#1f335c]">
              {t.tellMeMore.title}
            </h2>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]">
              {t.tellMeMore.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label="Scroll contact and information left"
              className="w-10 h-10 rounded-full bg-white border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label="Scroll contact and information right"
              className="w-10 h-10 rounded-full bg-white border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Distinct Icon-Led Horizontal Scrolling Cards Row */}
        <div
          ref={scrollerRef}
          role="region"
          aria-label="Contact and resort information horizontal cards"
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 no-scrollbar"
        >
          {localizedItems.map((item) => {
            const IconComponent = ICON_MAP[item.iconKey];
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectContactInfoBlock(item);
                }}
                className="w-[78vw] max-w-[320px] sm:w-[320px] shrink-0 snap-start bg-white border border-slate-200/90 hover:border-[#00afc0] rounded-sm p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left group cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <span className="w-12 h-12 rounded-sm bg-[#f7fafb] border border-slate-200/80 group-hover:bg-[#00afc0] group-hover:border-[#00afc0] text-[#1f335c] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                      <IconComponent className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#00afc0] pt-1">
                      {item.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-sans text-sm font-medium uppercase tracking-[0.12em] text-[#1f335c] group-hover:text-[#00afc0] transition-colors mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] font-light text-[#596575] leading-[1.7] mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-[#1f335c] group-hover:text-[#00afc0] transition-colors">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
