import React, { useState } from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { AFFILIATE_PRODUCTS, buildAmazonEsUrl } from '../config/affiliate';
import { AffiliateItemCopy } from '../i18n/types';

interface ToolkitAffiliateSectionProps {
  title: string;
  subtitle: string;
  disclosure: string;
  priceNote: string;
  items: AffiliateItemCopy[];
}

export const ToolkitAffiliateSection: React.FC<ToolkitAffiliateSectionProps> = ({
  title,
  subtitle,
  disclosure,
  priceNote,
  items,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
        <span className="text-xs text-slate-500">Amazon.es</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
        {items.map((item) => {
          const spec =
            AFFILIATE_PRODUCTS.find((p) => p.id === item.id) ?? AFFILIATE_PRODUCTS[0];
          const href = buildAmazonEsUrl(spec.searchQuery);
          const imgFailed = !!failedImages[item.id];

          return (
            <a
              key={item.id}
              href={href}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:bg-white hover:border-[#1E40AF]/40 transition-colors overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
            >
              <div>
                {/* 4:3 Studio Product Thumbnail */}
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-[#E2E8F0]">
                  {imgFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 p-4 text-center">
                      <ShoppingBag className="w-6 h-6 mb-1.5 text-slate-400" aria-hidden="true" />
                      <span className="text-xs font-medium text-slate-600">
                        {item.title}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={spec.imagePath}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <span className="text-xs font-medium text-[#D97706] truncate">
                      {item.category}
                    </span>
                    <span className="text-sm font-bold text-[#1E293B] tabular-nums shrink-0">
                      ~{spec.indicativePrice}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-[#1E293B] group-hover:text-[#1E40AF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4">
                <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] text-slate-400">Amazon.es</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Legal Affiliate Disclosure + Indicative Price Notice */}
      <p className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
        {disclosure} · {priceNote}
      </p>
    </section>
  );
};
