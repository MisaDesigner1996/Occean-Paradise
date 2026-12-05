import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';

export interface HorizontalScrollBlockItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

interface Option4HorizontalScrollTemplateProps<T extends HorizontalScrollBlockItem> {
  sectionId: string;
  heading: string;
  paragraphs: string[];
  items: T[];
  regionLabel: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  cardClassName?: string;
  imageAspectClassName?: string;
  rowGapClassName?: string;
  textContainerClassName?: string;
  onSelectItem: (item: T) => void;
}

export function Option4HorizontalScrollTemplate<T extends HorizontalScrollBlockItem>({
  sectionId,
  heading,
  paragraphs,
  items,
  regionLabel,
  prevAriaLabel,
  nextAriaLabel,
  cardClassName = 'w-[72vw] max-w-[250px] sm:w-[260px]',
  imageAspectClassName = 'aspect-[3/4]',
  rowGapClassName = 'gap-5',
  textContainerClassName = '',
  onSelectItem,
}: Option4HorizontalScrollTemplateProps<T>) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollRow = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 310, behavior: 'smooth' });
  };

  return (
    <section
      id={sectionId}
      className="scroll-mt-16 py-12 sm:py-16 lg:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-sans text-2xl sm:text-[28px] font-normal uppercase tracking-[0.08em] text-[#1f335c]">
              {heading}
            </h2>
            {paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]"
              >
                {text}
              </p>
            ))}

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => scrollRow(-1)}
                aria-label={prevAriaLabel}
                className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(1)}
                aria-label={nextAriaLabel}
                className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 min-w-0">
            <div
              ref={scrollerRef}
              role="region"
              aria-label={regionLabel}
              className={`flex ${rowGapClassName} overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 no-scrollbar`}
            >
              {items.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectItem(item);
                  }}
                  className={`${cardClassName} shrink-0 snap-start text-left group block cursor-pointer`}
                >
                  <div className={`${imageAspectClassName} overflow-hidden bg-slate-100 mb-3.5`}>
                    <ImageWithFallback
                      src={item.image}
                      alt={`${item.title} at Ocean Paradise Resort & Spa Zanzibar`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className={textContainerClassName}>
                    <h3 className="font-sans text-[13px] font-normal uppercase tracking-[0.1em] text-[#1f335c] group-hover:text-[#00afc0] transition-colors mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs font-light text-[#596575] leading-[1.6]">
                      {item.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
