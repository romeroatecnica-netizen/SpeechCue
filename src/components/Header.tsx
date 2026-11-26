import React from 'react';
import { Globe, BookOpen } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../config/seo';
import { LanguageCode } from '../types/speech';

interface HeaderProps {
  lang: LanguageCode;
  onLanguageChange: (nextLang: LanguageCode) => void;
  onOpenReadingMode: () => void;
  navLabels: {
    generator: string;
    savedDrafts: string;
    guide: string;
    faq: string;
    readingMode: string;
  };
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageChange,
  onOpenReadingMode,
  navLabels,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0] no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#1E293B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] rounded"
        >
          SpeechCue
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#generator"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.generator}
          </a>
          <a
            href="#saved-drafts"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.savedDrafts}
          </a>
          <a
            href="#speaking-guide"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.guide}
          </a>
          <a
            href="#faq"
            className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.faq}
          </a>
        </nav>

        {/* Zone 3: Language selector + Primary Reading View action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <label className="relative flex items-center">
            <Globe
              className="w-4 h-4 text-slate-500 absolute start-2.5 pointer-events-none"
              aria-hidden="true"
            />
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="appearance-none bg-[#F8FAFC] border border-[#E2E8F0] hover:border-slate-300 text-[#1E293B] text-xs font-medium rounded-lg ps-8 pe-6 py-2 min-h-[40px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] whitespace-nowrap"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeName}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onOpenReadingMode}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] focus-visible:ring-offset-2"
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{navLabels.readingMode}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
