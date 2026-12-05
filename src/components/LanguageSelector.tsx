import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SiteLanguage } from '../i18n/types';

interface LanguageSelectorProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'light',
  className = '',
}) => {
  const { language, setLanguage, currentLanguageMeta, supportedLanguages, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelect = (code: SiteLanguage) => {
    setLanguage(code);
    setOpen(false);
  };

  const isDark = variant === 'dark';

  return (
    <div ref={containerRef} className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.common.languageLabel}: ${currentLanguageMeta.nativeName}`}
        className={`min-h-[38px] h-[38px] px-2.5 sm:px-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase rounded-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00afc0] ${
          isDark
            ? 'bg-white/10 hover:bg-white/20 text-white border-white/25 backdrop-blur-xs'
            : 'bg-white hover:bg-[#f7fafb] text-[#1f335c] border-slate-200 hover:border-[#00afc0]'
        }`}
      >
        <Globe
          className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-[#6ce6f2]' : 'text-[#00afc0]'}`}
          aria-hidden="true"
        />
        <span>{currentLanguageMeta.shortCode}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.common.languageLabel}
          className="absolute right-0 top-full mt-2 w-56 bg-white text-[#1e293b] border border-slate-200 shadow-xl rounded-sm py-1.5 z-[70]"
        >
          {supportedLanguages.map((lang) => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(lang.code)}
                className={`w-full min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#f7fafb] text-[#1f335c] font-semibold'
                    : 'text-[#394554] hover:bg-[#f7fafb] hover:text-[#00afc0]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="w-6 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#00afc0] shrink-0">
                    {lang.regionLabel}
                  </span>
                  <span className="truncate">{lang.nativeName}</span>
                </span>
                {isSelected && (
                  <Check className="w-4 h-4 text-[#00afc0] shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
