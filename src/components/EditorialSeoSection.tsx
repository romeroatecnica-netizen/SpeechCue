import React, { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { GuideSectionCopy } from '../i18n/types';

interface EditorialSeoSectionProps {
  mainTitle: string;
  mainLead: string;
  sections: GuideSectionCopy[];
  faqTitle: string;
  faqItems: { question: string; answer: string }[];
  privacyBanner: string;
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({
  mainTitle,
  mainLead,
  sections,
  faqTitle,
  faqItems,
  privacyBanner,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id="speaking-guide"
      aria-labelledby="editorial-guide-title"
      className="no-print space-y-10"
    >
      {/* Editorial Writing & Rehearsal Guide */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-8">
        <div className="max-w-3xl">
          <h2
            id="editorial-guide-title"
            className="text-2xl sm:text-3xl font-bold text-[#1E293B] tracking-tight text-balance"
          >
            {mainTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2.5">
            {mainLead}
          </p>
        </div>

        <div className="space-y-8 pt-2">
          {sections.map((sec) => (
            <div key={sec.title} className="pt-6 border-t border-slate-100">
              <h3 className="text-lg font-semibold text-[#1E293B] tracking-tight">
                {sec.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-4">{sec.lead}</p>
              <div
                className={`grid grid-cols-1 gap-5 ${
                  sec.cards.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
                }`}
              >
                {sec.cards.map((card) => (
                  <article
                    key={card.heading}
                    className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]"
                  >
                    <h4 className="text-sm font-semibold text-[#1E40AF]">
                      {card.heading}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {card.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Expandable FAQ */}
        <div id="faq" className="pt-6 border-t border-slate-200">
          <h3 className="text-xl font-bold text-[#1E293B] tracking-tight mb-4">
            {faqTitle}
          </h3>
          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg overflow-hidden bg-white">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-4 sm:px-5 py-4 text-start flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF]"
                  >
                    <span className="text-sm font-semibold text-[#1E293B]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 text-sm text-slate-600 leading-relaxed bg-[#F8FAFC]/50">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparent Client-Side Privacy Notice */}
        <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-3">
          <ShieldCheck
            className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {privacyBanner}
          </p>
        </div>
      </div>
    </section>
  );
};
