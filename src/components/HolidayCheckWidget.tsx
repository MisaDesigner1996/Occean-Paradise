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

  if (imgFailed) {
    return (
      <a
        href={RESORT_CONTACT.holidaycheckUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="HolidayCheck Award 2026 — Ocean Paradise Resort & Spa Zanzibar"
        className={`inline-flex items-center gap-2.5 px-3 py-2 bg-white border border-slate-200 hover:border-[#003377] rounded-sm text-left transition-colors ${className}`}
      >
        <span className="w-8 h-8 rounded-full bg-[#003377] text-[#FFCC00] flex items-center justify-center shrink-0">
          <Award className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#003377]">
            HolidayCheck Award 2026
          </p>
          <p className="text-[11px] font-semibold text-[#1f335c] tabular-nums">5.3 / 6</p>
        </div>
      </a>
    );
  }

  const wrapperClass =
    variant === 'dark-tile'
      ? 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 shadow-2xs h-[116px] w-[116px] shrink-0'
      : variant === 'light-card'
        ? 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200 hover:border-[#003377] transition-colors h-[116px] w-[116px] shrink-0'
        : 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200/80 hover:border-[#003377] transition-colors h-[116px] w-[116px] shrink-0';

  const imgSizeClass = 'max-h-[100px] w-auto object-contain';

  return (
    <div className={`${wrapperClass} ${className}`}>
      <a
        href={RESORT_CONTACT.holidaycheckUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="HolidayCheck Award 2026 — Ocean Paradise Resort & Spa Zanzibar"
        className="inline-block"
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
