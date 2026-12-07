import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const TRUSTYOU_WIDGET_SRC =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/trust_score.html?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3&size=xl&scale=5';

const TRUSTYOU_META_REVIEW_SRC =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/meta_review.html?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3&display=full&scale=5';

const TRUSTYOU_IFRAME_RESIZER_SRC =
  'https://cdn.trustyou.com/v2/hotel/widget-ui/shared/iframeResizer/4.3.2/iframeResizer.min.js';

declare global {
  interface Window {
    iFrameResize?: (options?: Record<string, unknown>, target?: HTMLElement | string) => void;
  }
}

interface TrustYouWidgetProps {
  variant?: 'arch-badge' | 'light-card' | 'dark-tile';
  className?: string;
}

export const TrustYouWidget: React.FC<TrustYouWidgetProps> = ({
  variant = 'arch-badge',
  className = '',
}) => {
  const { t } = useLanguage();
  const [popupOpen, setPopupOpen] = useState(false);
  const metaIframeRef = useRef<HTMLIFrameElement>(null);

  const runIframeResizer = () => {
    if (typeof window !== 'undefined' && typeof window.iFrameResize === 'function' && metaIframeRef.current) {
      try {
        window.iFrameResize({ checkOrigin: false, log: false }, metaIframeRef.current);
      } catch {
        // Fallback height handles sizing if cross-origin resize is blocked
      }
    }
  };

  useEffect(() => {
    if (!popupOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPopupOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const existingScript = document.getElementById('trustyou-iframe-resizer');
    if (existingScript) {
      runIframeResizer();
    } else {
      const script = document.createElement('script');
      script.id = 'trustyou-iframe-resizer';
      script.async = true;
      script.src = TRUSTYOU_IFRAME_RESIZER_SRC;
      script.onload = () => {
        runIframeResizer();
      };
      document.body.appendChild(script);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [popupOpen]);

  const wrapperClass =
    variant === 'dark-tile'
      ? 'relative inline-flex items-center justify-center bg-white rounded-sm p-1.5 shadow-2xs overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0 group'
      : variant === 'light-card'
        ? 'relative inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200 hover:border-[#00afc0] transition-colors overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0 group'
        : 'relative inline-flex items-center justify-center bg-white rounded-sm p-1.5 border border-slate-200/80 hover:border-[#00afc0] transition-colors overflow-hidden w-[112px] h-[96px] sm:w-[128px] sm:h-[108px] shrink-0 group';

  return (
    <>
      <div className={`${wrapperClass} ${className}`}>
        <div className="w-[100px] h-[84px] sm:w-[116px] sm:h-[96px] overflow-hidden flex items-center justify-center">
          <iframe
            title="TrustYou Verified Guest Review Score — Ocean Paradise Resort & Spa Zanzibar"
            src={TRUSTYOU_WIDGET_SRC}
            scrolling="no"
            height={144}
            width={170}
            loading="lazy"
            className="border-0 block w-[170px] h-[144px] shrink-0 scale-[0.58] sm:scale-[0.665] pointer-events-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setPopupOpen(true)}
          aria-label="Open TrustYou Verified Guest Reviews"
          title="View TrustYou Verified Guest Reviews"
          className="absolute inset-0 z-10 w-full h-full bg-transparent hover:bg-[#00afc0]/5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00afc0] cursor-pointer transition-colors"
        />
      </div>

      {popupOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="trustyou-popup-title"
          className="fixed inset-0 z-50 bg-[#081523]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPopupOpen(false)}
        >
          <div
            className="bg-white max-w-3xl w-full rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#1f335c] text-white flex items-center justify-between gap-4 shrink-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6ce6f2]">
                  TrustYou Meta-Review
                </p>
                <h3
                  id="trustyou-popup-title"
                  className="font-sans text-base sm:text-lg font-normal tracking-wide text-white"
                >
                  Ocean Paradise Resort &amp; Spa Zanzibar
                </h3>
              </div>
              <button
                type="button"
                aria-label={t.common.close}
                onClick={() => setPopupOpen(false)}
                className="w-10 h-10 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center rounded-xs transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-white">
              <iframe
                ref={metaIframeRef}
                title="TrustYou Verified Meta-Review — Ocean Paradise Resort & Spa Zanzibar"
                src={TRUSTYOU_META_REVIEW_SRC}
                scrolling="no"
                width="100%"
                onLoad={runIframeResizer}
                className="w-full min-h-[620px] border-0 block"
              />
            </div>

            <div className="px-5 py-3 bg-[#f7fafb] border-t border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <a
                href={TRUSTYOU_META_REVIEW_SRC}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f335c] hover:text-[#00afc0] transition-colors"
              >
                <span>TrustYou</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setPopupOpen(false)}
                className="min-h-[40px] px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#1f335c] hover:bg-[#00afc0] text-white rounded-xs transition-colors cursor-pointer"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
