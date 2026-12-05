import React, { useMemo, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useLanguage } from '../i18n/LanguageContext';
import { OPT4_HIGHLIGHT_BLOCKS, ResortHighlightBlock } from './option4HighlightsData';

interface Option4HighlightScrollSectionProps {
  blocks?: ResortHighlightBlock[];
  onSelectBlock: (block: ResortHighlightBlock) => void;
  onExploreAllRooms?: () => void;
}

export const Option4HighlightScrollSection: React.FC<Option4HighlightScrollSectionProps> = ({
  blocks = OPT4_HIGHLIGHT_BLOCKS,
  onSelectBlock,
  onExploreAllRooms,
}) => {
  const { t } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);

  const localizedBlocks = useMemo(
    () =>
      blocks.map((block) => {
        const localized = t.roomsSection.items[block.id];
        return localized
          ? { ...block, title: localized.title, description: localized.description }
          : block;
      }),
    [blocks, t.roomsSection.items]
  );

  const scrollRow = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <section
      id="opt4-highlights"
      className="scroll-mt-16 py-12 sm:py-16 lg:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-sans text-2xl sm:text-[28px] font-normal uppercase tracking-[0.08em] text-[#1f335c]">
              {t.roomsSection.title}
            </h2>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]">
              {t.roomsSection.description}
            </p>

            {onExploreAllRooms && (
              <div>
                <button
                  type="button"
                  onClick={onExploreAllRooms}
                  className="text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 cursor-pointer"
                >
                  {t.roomsSection.viewAllLink}
                </button>
              </div>
            )}

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => scrollRow(-1)}
                aria-label="Scroll rooms left"
                className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(1)}
                aria-label="Scroll rooms right"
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
              aria-label="Rooms and suites horizontal showcase"
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 no-scrollbar"
            >
              {localizedBlocks.map((block) => (
                <a
                  key={block.id}
                  href={block.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectBlock(block);
                  }}
                  className="w-[72vw] max-w-[250px] sm:w-[260px] shrink-0 snap-start text-left group block cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-slate-100 mb-3.5">
                    <ImageWithFallback
                      src={block.image}
                      alt={`${block.title} at Ocean Paradise Resort & Spa Zanzibar`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="font-sans text-[13px] font-normal uppercase tracking-[0.1em] text-[#1f335c] group-hover:text-[#00afc0] transition-colors mb-1">
                    {block.title}
                  </h3>
                  <p className="text-xs font-light text-[#596575] leading-[1.6]">
                    {block.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
