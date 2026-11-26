import { DurationSeconds, LanguageCode, OccasionId, ToneId } from '../types/speech';

/**
 * Single source of truth for canonical URLs, hreflang links, OpenGraph, and JSON-LD.
 * Never use window.location.origin or preview hostnames here.
 */
export const CANONICAL_ORIGIN = 'https://speechcue.bastelar.com' as const;

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
  wordsPerMinute: number;
  isCjk?: boolean;
}

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', ogLocale: 'en_US', dir: 'ltr', wordsPerMinute: 132 },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', ogLocale: 'es_ES', dir: 'ltr', wordsPerMinute: 135 },
  { code: 'fr', nativeName: 'Français', englishName: 'French', ogLocale: 'fr_FR', dir: 'ltr', wordsPerMinute: 130 },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', ogLocale: 'de_DE', dir: 'ltr', wordsPerMinute: 122 },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', ogLocale: 'pt_PT', dir: 'ltr', wordsPerMinute: 134 },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', ogLocale: 'ar_AR', dir: 'rtl', wordsPerMinute: 118 },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', ogLocale: 'hi_IN', dir: 'ltr', wordsPerMinute: 128 },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', ogLocale: 'ru_RU', dir: 'ltr', wordsPerMinute: 120 },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', ogLocale: 'zh_CN', dir: 'ltr', wordsPerMinute: 210, isCjk: true },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', ogLocale: 'ja_JP', dir: 'ltr', wordsPerMinute: 230, isCjk: true },
] as const;

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0];
}

export function isValidLanguageCode(value: string | null | undefined): value is LanguageCode {
  if (!value) return false;
  return SUPPORTED_LANGUAGES.some((l) => l.code === value);
}

/**
 * Default language (en) resolves to clean root "/", all others to "/?lang=xx"
 * anchored strictly to CANONICAL_ORIGIN.
 */
export function getCanonicalUrl(lang: LanguageCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function getShareableDraftUrl(params: {
  lang: LanguageCode;
  occasion: OccasionId;
  tone: ToneId;
  duration: DurationSeconds;
}): string {
  const url = new URL(`${CANONICAL_ORIGIN}/`);
  if (params.lang !== 'en') {
    url.searchParams.set('lang', params.lang);
  }
  url.searchParams.set('occasion', params.occasion);
  url.searchParams.set('tone', params.tone);
  url.searchParams.set('dur', String(params.duration));
  return url.toString();
}

export interface SeoPayload {
  title: string;
  description: string;
  keywords: string;
  howToName: string;
  howToSteps: { name: string; text: string }[];
  faqItems: { question: string; answer: string }[];
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function syncHeadSeo(lang: LanguageCode, seo: SeoPayload): void {
  const meta = getLanguageMeta(lang);
  const canonicalUrl = getCanonicalUrl(lang);

  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;
  document.title = seo.title;

  setMetaContent('meta[name="description"]', seo.description);
  setMetaContent('meta[name="keywords"]', seo.keywords);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[property="og:title"]', seo.title);
  setMetaContent('meta[property="og:description"]', seo.description);
  setMetaContent('meta[property="og:locale"]', meta.ogLocale);
  setMetaContent('meta[name="twitter:title"]', seo.title);
  setMetaContent('meta[name="twitter:description"]', seo.description);

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }

  const jsonLdScript = document.getElementById('speechcue-jsonld');
  if (jsonLdScript) {
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'SpeechCue',
          url: canonicalUrl,
          applicationCategory: 'WritingApplication',
          operatingSystem: 'All',
          inLanguage: meta.code,
          description: seo.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'HowTo',
          name: seo.howToName,
          inLanguage: meta.code,
          step: seo.howToSteps.map((s) => ({
            '@type': 'HowToStep',
            name: s.name,
            text: s.text,
          })),
        },
        {
          '@type': 'FAQPage',
          inLanguage: meta.code,
          mainEntity: seo.faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };
    jsonLdScript.textContent = JSON.stringify(structuredData);
  }
}
