import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Play, X } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { RESORT_CONTACT } from '../data/resortData';

interface HorizontalScrollRowProps {
  children: React.ReactNode;
  ariaLabel: string;
  desktopArrows?: boolean;
}

export const HorizontalScrollRow: React.FC<HorizontalScrollRowProps> = ({
  children,
  ariaLabel,
  desktopArrows = true,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {desktopArrows && (
        <div className="hidden lg:flex items-center gap-2 justify-end mb-3 max-w-[1400px] mx-auto px-8">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label={`Scroll ${ariaLabel} left`}
            className="w-11 h-11 border border-slate-200 bg-white hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors rounded-sm cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label={`Scroll ${ariaLabel} right`}
            className="w-11 h-11 border border-slate-200 bg-white hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors rounded-sm cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      <div
        ref={scrollerRef}
        aria-label={ariaLabel}
        className="flex gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-pl-4 sm:scroll-pl-8 lg:scroll-pl-10 px-4 sm:px-8 lg:px-10 pb-2 no-scrollbar max-w-[1440px] mx-auto"
      >
        {children}
      </div>
    </div>
  );
};

interface ResortCardProps {
  image: string;
  alt: string;
  meta: string;
  title: string;
  description: string;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  isPrimaryAccent?: boolean;
  cardWidthClass?: string;
}

export const ResortCard: React.FC<ResortCardProps> = ({
  image,
  alt,
  meta,
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  isPrimaryAccent = false,
  cardWidthClass = 'w-[77vw] max-w-[295px] sm:w-[320px] lg:w-[340px]',
}) => {
  return (
    <article
      className={`${cardWidthClass} shrink-0 snap-start bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col`}
    >
      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={image}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <p className="text-xs font-medium text-[#596575] mb-1.5 tabular-nums truncate">
          {meta}
        </p>
        <h3 className="font-display text-xl sm:text-[22px] font-medium text-[#1f335c] leading-snug mb-2">
          {title}
        </h3>
        <p className="text-base text-[#394554] leading-relaxed mb-4 flex-1 line-clamp-3">
          {description}
        </p>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {secondaryActionLabel && onSecondaryAction ? (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="min-h-[44px] px-2 inline-flex items-center text-sm font-medium text-[#1f335c] hover:text-[#00afc0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {secondaryActionLabel}
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onPrimaryAction}
            className={`min-h-[44px] px-4 inline-flex items-center justify-center text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isPrimaryAccent
                ? 'bg-[#00afc0] hover:bg-[#008e9c] text-white'
                : 'bg-[#1f335c] hover:bg-[#00afc0] text-white'
            }`}
          >
            {primaryActionLabel}
          </button>
        </div>
      </div>
    </article>
  );
};

interface VideoPlayerModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  videoSrc: string;
  posterSrc: string;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  open,
  onClose,
  title,
  videoSrc,
  posterSrc,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-[#081523]/88 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#0e1c36] w-full max-w-3xl rounded-sm overflow-hidden shadow-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <Play className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
            <h3 className="font-display text-lg font-medium truncate">{title}</h3>
          </div>
          <button
            type="button"
            aria-label="Close video player"
            onClick={onClose}
            className="w-11 h-11 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-video bg-black">
          <video
            src={videoSrc}
            poster={posterSrc}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-[#132645] text-xs text-white/85">
          <span>Ocean Paradise Resort &amp; Spa · Pwani Mchangani, Zanzibar</span>
          <a
            href={RESORT_CONTACT.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#5ee0ec] hover:text-white font-semibold min-h-[36px]"
          >
            <span>Watch Full Film on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
