import React, { useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../i18n/LanguageContext';

const TRIPADVISOR_WIDGET_IMG =
  'https://static.tacdn.com/img2/travelers_choice/widgets/tchotel_2026_L.png';

const TRIPADVISOR_WIDGET_SCRIPT =
  'https://www.jscache.com/wejs?wtype=certificateOfExcellence&uniq=109&locationId=480085&lang=en_US&year=2026&display_version=2';

const TripAdvisorOwlMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#34E0A1" />
    <path
      d="M9.5 14.5c3.2-1.8 7-2.5 10.5-2.5s7.3.7 10.5 2.5l-1.4 1.6c-2.6-1-5.8-1.5-9.1-1.5s-6.5.5-9.1 1.5l-1.4-1.6z"
      fill="#0A2E20"
    />
    <circle cx="14.2" cy="21" r="5.3" fill="#ffffff" stroke="#0A2E20" strokeWidth="1.8" />
    <circle cx="25.8" cy="21" r="5.3" fill="#ffffff" stroke="#0A2E20" strokeWidth="1.8" />
    <circle cx="14.2" cy="21" r="2.2" fill="#0A2E20" />
    <circle cx="25.8" cy="21" r="2.2" fill="#0A2E20" />
    <circle cx="14.9" cy="20.2" r="0.7" fill="#ffffff" />
    <circle cx="26.5" cy="20.2" r="0.7" fill="#ffffff" />
    <path d="M18.3 23.8L20 28.4l1.7-4.6c-.5-.3-1.1-.5-1.7-.5s-1.2.2-1.7.5z" fill="#0A2E20" />
  </svg>
);

interface TripAdvisorWidgetProps {
  variant?: 'arch-badge' | 'light-card' | 'dark-tile';
  className?: string;
}

export const TripAdvisorWidget: React.FC<TripAdvisorWidgetProps> = ({
  variant = 'arch-badge',
  className = '',
}) => {
  const { t } = useLanguage();
  const ta = t.footer.tripadvisor;
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const existing = document.getElementById('ta-coe-wejs-109');
    if (existing) {
      existing.remove();
    }

    const script = document.createElement('script');
    script.id = 'ta-coe-wejs-109';
    script.async = true;
    script.src = TRIPADVISOR_WIDGET_SCRIPT;
    script.setAttribute('data-loadtrk', '');
    script.onload = function () {
      (script as HTMLScriptElement & { loadtrk?: boolean }).loadtrk = true;
    };

    const host = containerRef.current?.parentElement || document.body;
    host.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  const wrapperClass =
    variant === 'dark-tile'
      ? 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 shadow-2xs overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0'
      : variant === 'light-card'
        ? 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200 hover:border-[#00AA6C] transition-colors overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0'
        : 'inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200/80 hover:border-[#00AA6C] transition-colors overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0';

  if (imgFailed) {
    return (
      <a
        href={RESORT_CONTACT.tripadvisorUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`TripAdvisor ${ta.certificateTitle} — ${ta.ratingText}`}
        className={`${wrapperClass} flex-col gap-1 text-center ${className}`}
      >
        <TripAdvisorOwlMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
        <p className="inline-flex items-center justify-center gap-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#00AA6C] leading-tight">
          <Award className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
          <span>{ta.certificateTitle}</span>
        </p>
        <p className="text-[10px] font-semibold text-[#1f335c] leading-tight">
          TripAdvisor
        </p>
      </a>
    );
  }

  const imgSizeClass = 'max-h-[82px] sm:max-h-[92px] max-w-[96px] sm:max-w-[112px] w-auto h-auto object-contain';

  return (
    <div className={`${wrapperClass} ${className}`}>
      <div
        ref={containerRef}
        id="TA_certificateOfExcellence109"
        className="TA_certificateOfExcellence !w-full !h-full !max-w-full !max-h-full !min-w-0 !min-h-0 !m-0 !p-0 !border-0 !bg-transparent flex items-center justify-center overflow-hidden [&_*]:!max-w-full [&_*]:!max-h-full [&_div]:!w-full [&_div]:!h-full [&_div]:!m-0 [&_div]:!p-0 [&_div]:!border-0 [&_div]:!bg-transparent [&_div]:!flex [&_div]:!items-center [&_div]:!justify-center [&_ul]:!m-0 [&_ul]:!p-0 [&_ul]:!list-none [&_li]:!m-0 [&_li]:!p-0 [&_img]:!max-h-[82px] sm:[&_img]:!max-h-[92px] [&_img]:!max-w-[96px] sm:[&_img]:!max-w-[112px] [&_img]:!w-auto [&_img]:!h-auto [&_img]:!object-contain"
      >
        <ul id="IjxuHQoHlV" className="TA_links Rf4ddqs2w list-none !m-0 !p-0 flex items-center justify-center">
          <li id="2Kglcb" className="U48wPIxQUd3 !m-0 !p-0 flex items-center justify-center">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={RESORT_CONTACT.tripadvisorUrl}
              aria-label={`TripAdvisor ${ta.certificateTitle}`}
              className="inline-flex items-center justify-center"
            >
              <img
                src={TRIPADVISOR_WIDGET_IMG}
                alt="TripAdvisor"
                className={`widCOEImg ${imgSizeClass}`}
                id="CDSWIDCOELOGO"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
              />
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
