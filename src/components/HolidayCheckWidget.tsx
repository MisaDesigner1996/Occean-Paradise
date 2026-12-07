import React, { useState } from 'react';
import { Award } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';

const HOLIDAYCHECK_AWARD_IMG =
  'https://media-cdn.holidaycheck.com/awards/2026/standard_embedded_2x.png';

interface HolidayCheckWidgetProps {
  variant?: 'arch-badge' | 'light-card' | 'dark-tile';
  className?: string;
}

export const HolidayCheckWidget: React.FC<HolidayCheckWidgetProps> = ({
  variant = 'arch-badge',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const wrapperClass =
    variant === 'dark-tile'
      ? 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 shadow-2xs overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0'
      : variant === 'light-card'
        ? 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200 hover:border-[#003377] transition-colors overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0'
        : 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200/80 hover:border-[#003377] transition-colors overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0';

  if (imgFailed) {
    return (
      <a
        href={RESORT_CONTACT.holidaycheckUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="HolidayCheck Award 2026 — Ocean Paradise Resort & Spa Zanzibar"
        className={`${wrapperClass} flex-col gap-1 text-center ${className}`}
      >
        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#003377] text-[#FFCC00] flex items-center justify-center shrink-0">
          <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
        </span>
        <p className="text-[9px] font-semibold uppercase tracking-wide text-[#003377] leading-tight">
          HolidayCheck 2026
        </p>
        <p className="text-[10px] font-semibold text-[#1f335c] tabular-nums leading-tight">5.3 / 6</p>
      </a>
    );
  }

  const imgSizeClass = 'max-h-[82px] sm:max-h-[92px] max-w-[96px] sm:max-w-[112px] w-auto h-auto object-contain';

  return (
    <div className={`${wrapperClass} ${className}`}>
      <a
        href={RESORT_CONTACT.holidaycheckUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="HolidayCheck Award 2026 — Ocean Paradise Resort & Spa Zanzibar"
        className="inline-flex items-center justify-center"
      >
        <img
          src={HOLIDAYCHECK_AWARD_IMG}
          alt="HolidayCheck Award 2026"
          className={imgSizeClass}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      </a>
    </div>
  );
};
