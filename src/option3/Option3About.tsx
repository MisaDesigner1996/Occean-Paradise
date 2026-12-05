import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Play, X } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LanguageCode, OPTION3_COPY } from './option3Data';
import { VideoPlayerModal } from './Option3Primitives';

interface Option3AboutProps {
  lang: LanguageCode;
}

export const Option3About: React.FC<Option3AboutProps> = ({ lang }) => {
  const t = OPTION3_COPY[lang].sections;
  const [readMoreOpen, setReadMoreOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <section id="opt3-about" className="py-8 sm:py-10 lg:py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Short intro text + Read more link */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1.5">
                {t.aboutKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-medium text-[#1f335c] leading-[1.15] text-balance mb-3">
                {t.aboutTitle}
              </h2>
              <p className="text-base text-[#394554] leading-relaxed mb-4">
                {t.aboutBody}
              </p>

              {/* Key facts row */}
              <div className="grid grid-cols-3 gap-4 py-3 mb-4 border-y border-slate-200">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#1f335c] tabular-nums">
                    98
                  </p>
                  <p className="text-xs text-[#596575]">Makuti Chalets</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#1f335c] tabular-nums">
                    6.5 ha
                  </p>
                  <p className="text-xs text-[#596575]">Coastal Gardens</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-[#1f335c] tabular-nums">
                    45 min
                  </p>
                  <p className="text-xs text-[#596575]">From ZNZ Airport</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReadMoreOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-2 text-base font-semibold text-[#1f335c] hover:text-[#00afc0] transition-colors cursor-pointer"
              >
                <span className="underline underline-offset-4 decoration-[#00afc0]">
                  {t.readMore}
                </span>
                <ArrowRight className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
              </button>
            </div>

            {/* Gulf Hotel style: 2 picture blocks + 1 video block with play button */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
              {/* Video block with Play Button */}
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                aria-label={t.watchFilm}
                className="col-span-2 group relative aspect-[16/9] overflow-hidden rounded-sm bg-[#132645] text-left cursor-pointer"
              >
                <ImageWithFallback
                  src="/images/opr/slide-1.jpg"
                  alt="Ocean Paradise Resort & Spa Zanzibar resort overview video"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#09152b]/70 via-[#09152b]/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#00afc0] group-hover:bg-[#1f335c] text-white flex items-center justify-center shadow-lg transition-colors">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute bottom-3 left-4 text-xs sm:text-sm font-medium text-white">
                  {t.watchFilm} · Pwani Mchangani
                </span>
              </button>

              {/* Picture block 1 */}
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-slate-100">
                <ImageWithFallback
                  src="/images/opr/resort-1.jpg"
                  alt="Makuti roof reception and swaying palms at Ocean Paradise Resort & Spa Zanzibar"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Picture block 2 */}
              <div className="aspect-[4/3] overflow-hidden rounded-sm bg-slate-100">
                <ImageWithFallback
                  src="/images/opr/beach-1.jpg"
                  alt="Private white sandy beach along Zanzibar's North East coast"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Read More Resort Story Modal */}
      {readMoreOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="opt3-about-modal-title"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setReadMoreOpen(false)}
        >
          <div
            className="bg-white max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-64 bg-slate-100">
              <ImageWithFallback
                src="/images/opr/resort-1.jpg"
                alt="Ocean Paradise Resort & Spa Zanzibar gardens"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Close resort overview"
                onClick={() => setReadMoreOpen(false)}
                className="absolute top-3 right-3 w-11 h-11 bg-white/95 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#00afc0] mb-1.5">
                {t.aboutKicker}
              </p>
              <h3
                id="opt3-about-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium text-[#1f335c] mb-3"
              >
                Ocean Paradise Resort &amp; Spa Zanzibar
              </h3>
              <div className="space-y-3 text-base text-[#394554] leading-relaxed mb-5">
                <p>
                  A warm smile and the traditional Swahili greeting of &ldquo;Jambo&rdquo; welcome
                  every guest arriving at reception, where an elevated terrace reveals sweeping
                  views across lush tropical gardens down to the white sandy beach and azure Indian
                  Ocean.
                </p>
                <p>
                  Designed like a peaceful Zanzibari coastal village, our 98 circular chalets feature
                  handcrafted pitched <em>makuti</em> thatched roofs, wide patio doors opening onto
                  private balconies or beachfront terraces, a cascading waterfall, and one of the
                  largest swimming pools in Zanzibar.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                <a
                  href={RESORT_CONTACT.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#008e9c] rounded-sm"
                >
                  <span>View Official Online Brochure</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setReadMoreOpen(false)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#1f335c] border border-slate-200 rounded-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <VideoPlayerModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="Ocean Paradise Resort & Spa Zanzibar — Resort Film"
        videoSrc="/videos/opr-resort-film.mp4"
        posterSrc="/images/opr/slide-1.jpg"
      />
    </>
  );
};
