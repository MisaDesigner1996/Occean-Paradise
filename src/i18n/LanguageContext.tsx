import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DE_DICTIONARY } from './locales/de';
import { EN_GB_DICTIONARY } from './locales/enGB';
import { FR_DICTIONARY } from './locales/fr';
import { LanguageMetadata, SiteDictionary, SiteLanguage } from './types';

export const DEFAULT_LANGUAGE: SiteLanguage = 'en-GB';

/**
 * Scalable language registry.
 * To add another language (e.g. 'es' or 'it'), add its locale file in ./locales/
 * and register its metadata & dictionary here.
 */
export const SUPPORTED_LANGUAGES: LanguageMetadata[] = [
  {
    code: 'en-GB',
    shortCode: 'EN',
    nativeName: 'British English',
    englishName: 'British English',
    regionLabel: 'UK',
  },
  {
    code: 'de',
    shortCode: 'DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    regionLabel: 'DE',
  },
  {
    code: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    regionLabel: 'FR',
  },
];

const DICTIONARIES: Record<SiteLanguage, SiteDictionary> = {
  'en-GB': EN_GB_DICTIONARY,
  de: DE_DICTIONARY,
  fr: FR_DICTIONARY,
};

const STORAGE_KEY = 'opr_site_language_v1';

interface LanguageContextValue {
  language: SiteLanguage;
  setLanguage: (lang: SiteLanguage) => void;
  t: SiteDictionary;
  currentLanguageMeta: LanguageMetadata;
  supportedLanguages: LanguageMetadata[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolveInitialLanguage(): SiteLanguage {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as SiteLanguage | null;
    if (saved && saved in DICTIONARIES) {
      return saved;
    }
  } catch {
    // ignore storage failures
  }
  return DEFAULT_LANGUAGE;
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SiteLanguage>(resolveInitialLanguage);

  const setLanguage = (next: SiteLanguage) => {
    setLanguageState(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage failures
      }
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    const currentLanguageMeta =
      SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0];
    return {
      language,
      setLanguage,
      t: DICTIONARIES[language] ?? DICTIONARIES[DEFAULT_LANGUAGE],
      currentLanguageMeta,
      supportedLanguages: SUPPORTED_LANGUAGES,
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      language: DEFAULT_LANGUAGE,
      setLanguage: () => {},
      t: DICTIONARIES[DEFAULT_LANGUAGE],
      currentLanguageMeta: SUPPORTED_LANGUAGES[0],
      supportedLanguages: SUPPORTED_LANGUAGES,
    };
  }
  return ctx;
}
