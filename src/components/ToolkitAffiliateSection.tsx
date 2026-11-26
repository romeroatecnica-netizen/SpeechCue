import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AffiliateItemCopy } from '../i18n/types';

interface ToolkitAffiliateSectionProps {
  title: string;
  subtitle: string;
  disclosure: string;
  items: AffiliateItemCopy[];
}

export const ToolkitAffiliateSection: React.FC<ToolkitAffiliateSectionProps> = ({
  title,
  subtitle,
  disclosure,
  items,
}) => {
  return (
    <section
      aria-labelledby="speaker-toolkit-heading"
      className="no-print bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-slate-100">
        <div>
          <h2
            id="speaker-toolkit-heading"
            className="text-xl font-bold text-[#1E293B] tracking-tight"
          >
            {title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
        </div>
        <span className="text-xs text-slate-500">{disclosure}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
        {items.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="group flex flex-col justify-between p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:bg-white hover:border-[#1E40AF]/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
          >
            <div>
              <div className="text-xs font-medium text-[#D97706] mb-1.5">
                {item.category}
              </div>
              <h3 className="text-sm font-semibold text-[#1E293B] group-hover:text-[#1E40AF] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-2">
                {item.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/70 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
              <span>{item.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
