import { isValidLanguageCode } from '../config/seo';
import { LanguageCode } from '../types/speech';
import { enBundle, esBundle } from './locales/en_es';
import { frBundle, deBundle } from './locales/fr_de';
import { ptBundle, arBundle } from './locales/pt_ar';
import { hiBundle, ruBundle } from './locales/hi_ru';
import { zhBundle, jaBundle } from './locales/zh_ja';
import { LocaleBundle } from './types';

export const LOCALE_BUNDLES: Record<LanguageCode, LocaleBundle> = {
  en: enBundle,
  es: esBundle,
  fr: frBundle,
  de: deBundle,
  pt: ptBundle,
  ar: arBundle,
  hi: hiBundle,
  ru: ruBundle,
  zh: zhBundle,
  ja: jaBundle,
};

export const LANGUAGE_STORAGE_KEY = 'speechcue_lang';

export function getLocaleBundle(lang: LanguageCode): LocaleBundle {
  return LOCALE_BUNDLES[lang] ?? LOCALE_BUNDLES.en;
}

export function detectInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase().split('-')[0];
  if (isValidLanguageCode(queryLang)) {
    return queryLang;
  }

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isValidLanguageCode(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }

  const navLangs = navigator.languages && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language];

  for (const candidate of navLangs) {
    if (!candidate) continue;
    const prefix = candidate.toLowerCase().split('-')[0];
    if (isValidLanguageCode(prefix)) {
      return prefix;
    }
  }

  return 'en';
}
