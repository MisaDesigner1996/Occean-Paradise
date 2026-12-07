import React, { useMemo, useRef, useState } from 'react';
import { Calendar, ExternalLink, Pause, Play, Users } from 'lucide-react';
import { buildOfficialBookingUrl } from '../data/resortData';
import { LanguageCode, OPTION3_COPY } from './option3Data';

interface Option3HeroProps {
  lang: LanguageCode;
}

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  return formatIsoDate(dt);
}

export const Option3Hero: React.FC<Option3HeroProps> = ({ lang }) => {
  const t = OPTION3_COPY[lang].hero;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);

  const todayIso = useMemo(() => formatIsoDate(new Date()), []);
  const [checkIn, setCheckIn] = useState(() => addDays(todayIso, 14));
  const [checkOut, setCheckOut] = useState(() => addDays(todayIso, 19));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [childAges, setChildAges] = useState<number[]>([6, 8, 10]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const nights = useMemo(() => {
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const bookingUrl = useMemo(() => {
    if (!checkIn || !checkOut || nights <= 0) return '#opt3-booking';
    return buildOfficialBookingUrl({
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults,
      children,
      childAges,
      rooms: 1,
    });
  }, [checkIn, checkOut, nights, adults, children, childAges]);

  const handleCheckInChange = (val: string) => {
    setErrorMsg(null);
    setCheckIn(val);
    if (val && checkOut && val >= checkOut) {
      setCheckOut(addDays(val, 1));
    }
  };

  const toggleVideoPlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  return (
    <section id="opt3-hero" className="relative bg-[#0e1c36]">
      {/* Full-width background VIDEO */}
      <div className="relative w-full h-[46vh] min-h-[300px] sm:h-[58vh] lg:h-[74vh] lg:min-h-[520px] lg:max-h-[720px] overflow-hidden">
        <video
          ref={videoRef}
          src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4"
          poster="/images/opr/hero-aerial-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Aerial view of Ocean Paradise Resort & Spa Zanzibar swimming pool and makuti umbrellas"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/assets/aistudio/202392-918066367_tiny_b0cca69b.mp4" type="video/mp4" />
        </video>

        {/* Measured contrast scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#09152b]/85 via-[#09152b]/35 to-[#09152b]/20 pointer-events-none"
          aria-hidden="true"
        />

        {/* Video play/pause control */}
        <button
          type="button"
          onClick={toggleVideoPlayback}
          aria-label={videoPaused ? 'Play background video' : 'Pause background video'}
          className="absolute top-3 right-3 sm:top-5 sm:right-6 z-20 w-11 h-11 rounded-sm bg-[#09152b]/60 hover:bg-[#00afc0] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          {videoPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>

        {/* Short Tagline & Display Headline */}
        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-4 sm:px-8 lg:px-10 pb-10 sm:pb-14 lg:pb-24 flex flex-col justify-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#6ce6f2] mb-2">
              {t.tagline}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[52px] font-normal text-white leading-[1.12] text-balance drop-shadow-xs">
              {t.headline}
            </h1>
          </div>
        </div>
      </div>

      {/* Gulf Hotel-style Booking Widget: overlaps cleanly on desktop & sits compact right below video on mobile */}
      <div
        id="opt3-booking"
        className="relative z-20 bg-white lg:bg-transparent px-4 sm:px-8 lg:px-10 pb-4 lg:pb-0 lg:-mt-14"
      >
        <div className="max-w-[1280px] mx-auto -mt-5 lg:mt-0 bg-white border border-slate-200 shadow-lg rounded-sm p-3.5 sm:p-5">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5 items-end">
            <div>
              <label
                htmlFor="opt3-checkin"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1f335c] mb-1"
              >
                <Calendar className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
                <span>{t.checkIn}</span>
              </label>
              <input
                id="opt3-checkin"
                type="date"
                min={todayIso}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="w-full h-11 px-2.5 text-sm text-[#1e293b] bg-[#f7fafb] border border-slate-200 rounded-sm tabular-nums focus:outline-none focus:border-[#00afc0] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="opt3-checkout"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1f335c] mb-1"
              >
                <Calendar className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
                <span>{t.checkOut}</span>
              </label>
              <input
                id="opt3-checkout"
                type="date"
                min={addDays(checkIn || todayIso, 1)}
                value={checkOut}
                onChange={(e) => {
                  setErrorMsg(null);
                  setCheckOut(e.target.value);
                }}
                className="w-full h-11 px-2.5 text-sm text-[#1e293b] bg-[#f7fafb] border border-slate-200 rounded-sm tabular-nums focus:outline-none focus:border-[#00afc0] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="opt3-adults"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1f335c] mb-1"
              >
                <Users className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
                <span>{t.adults}</span>
              </label>
              <select
                id="opt3-adults"
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full h-11 px-2.5 text-sm text-[#1e293b] bg-[#f7fafb] border border-slate-200 rounded-sm tabular-nums focus:outline-none focus:border-[#00afc0] focus:bg-white"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {t.adults}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="opt3-children"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#1f335c] mb-1"
              >
                <Users className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
                <span>{t.children}</span>
              </label>
              <select
                id="opt3-children"
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full h-11 px-2.5 text-sm text-[#1e293b] bg-[#f7fafb] border border-slate-200 rounded-sm tabular-nums focus:outline-none focus:border-[#00afc0] focus:bg-white"
              >
                {[0, 1, 2, 3].map((n) => (
                  <option key={n} value={n}>
                    {n} {t.children}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <a
                href={bookingUrl}
                target={nights > 0 ? '_blank' : undefined}
                rel={nights > 0 ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!checkIn || !checkOut || nights <= 0) {
                    e.preventDefault();
                    setErrorMsg('Please select a check-out date after check-in.');
                  }
                }}
                className="w-full min-h-[44px] h-11 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>{t.checkAvailability}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {children > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs text-[#596575]">
              <span>Child ages at check-in:</span>
              {Array.from({ length: children }, (_, idx) => (
                <label key={idx} className="inline-flex items-center gap-1.5">
                  <span className="font-medium text-[#1f335c]">Child {idx + 1}</span>
                  <select
                    value={childAges[idx] ?? 6}
                    onChange={(e) => {
                      const next = [...childAges];
                      next[idx] = Number(e.target.value);
                      setChildAges(next);
                    }}
                    className="h-9 px-2 border border-slate-200 rounded-sm bg-[#f7fafb] text-[#1f335c] tabular-nums"
                  >
                    {Array.from({ length: 18 }, (_, age) => (
                      <option key={age} value={age}>
                        {age} yrs
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          )}

          <div className="mt-2.5 flex items-center justify-between text-xs text-[#596575] tabular-nums">
            <span>
              {nights > 0
                ? `${nights} ${t.nightsLabel} · Official Direct Rates`
                : 'Select check-in & check-out dates'}
            </span>
            {errorMsg && (
              <span role="alert" className="text-[#a92c3c] font-medium">
                {errorMsg}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
