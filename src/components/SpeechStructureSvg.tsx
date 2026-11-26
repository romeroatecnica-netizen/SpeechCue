import React from 'react';
import { ActMetrics } from '../types/speech';

interface SpeechStructureSvgProps {
  acts: [ActMetrics, ActMetrics, ActMetrics];
  pauseCount: number;
  labels: {
    title: string;
    subtitle: string;
    openingLabel: string;
    coreLabel: string;
    closingLabel: string;
    wordsUnit: string;
    secondsUnit: string;
    pauseMarkerLabel: string;
  };
}

export const SpeechStructureSvg: React.FC<SpeechStructureSvgProps> = ({
  acts,
  pauseCount,
  labels,
}) => {
  const [opening, core, closing] = acts;
  const totalPct = Math.max(1, opening.sharePercent + core.sharePercent + closing.sharePercent);

  const w1 = Math.max(14, Math.round((opening.sharePercent / totalPct) * 680));
  const w3 = Math.max(14, Math.round((closing.sharePercent / totalPct) * 680));
  const w2 = Math.max(40, 680 - w1 - w3);

  const x1 = 40;
  const x2 = x1 + w1;
  const x3 = x2 + w2;

  return (
    <section
      aria-label={labels.title}
      className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 no-print"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <h2 className="text-base font-semibold text-[#1E293B] tracking-tight">
            {labels.title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{labels.subtitle}</p>
        </div>
        <div className="text-xs text-slate-600 tabular-nums">
          <span>{labels.pauseMarkerLabel}: </span>
          <span className="font-semibold text-[#D97706]">{pauseCount}</span>
        </div>
      </div>

      {/* Responsive static SVG diagram (always LTR coordinates for geometric clarity) */}
      <div className="w-full overflow-hidden" dir="ltr">
        <svg
          viewBox="0 0 760 176"
          role="img"
          aria-label={labels.title}
          className="w-full h-auto block select-none"
        >
          <defs>
            <linearGradient id="speechArcFill" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.10" />
              <stop offset="55%" stopColor="#D97706" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0.10" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal baseline grid */}
          <line x1="40" y1="114" x2="720" y2="114" stroke="#E2E8F0" strokeWidth="1" />
          <line x1="40" y1="68" x2="720" y2="68" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="40" y1="28" x2="720" y2="28" stroke="#F1F5F9" strokeWidth="1" strokeDasharray="4 4" />

          {/* Area under the 3-act narrative cadence curve */}
          <path
            d={`M ${x1} 114 C ${x1 + w1 * 0.45} 98, ${x2 - 12} 76, ${x2} 66 C ${x2 + w2 * 0.4} 34, ${x2 + w2 * 0.72} 28, ${x3} 56 C ${x3 + w3 * 0.4} 78, ${x3 + w3 * 0.78} 86, 720 72 L 720 114 Z`}
            fill="url(#speechArcFill)"
          />

          {/* Narrative arc line */}
          <path
            d={`M ${x1} 114 C ${x1 + w1 * 0.45} 98, ${x2 - 12} 76, ${x2} 66 C ${x2 + w2 * 0.4} 34, ${x2 + w2 * 0.72} 28, ${x3} 56 C ${x3 + w3 * 0.4} 78, ${x3 + w3 * 0.78} 86, 720 72`}
            fill="none"
            stroke="#1E40AF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Act boundary dividers & pause beat diamonds */}
          <line x1={x2} y1="22" x2={x2} y2="122" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
          <line x1={x3} y1="22" x2={x3} y2="122" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />

          {/* Key beats */}
          <circle cx={x1} cy="114" r="4.5" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx={x2} cy="66" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx={x2 + w2 * 0.55} cy="34" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx={x3} cy="56" r="5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="720" cy="72" r="4.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />

          {/* Proportional 3-act bar */}
          <rect x={x1} y="124" width={w1 - 2} height="12" rx="3" fill="#1E40AF" />
          <rect x={x2 + 1} y="124" width={w2 - 3} height="12" rx="3" fill="#D97706" />
          <rect x={x3 + 1} y="124" width={w3 - 1} height="12" rx="3" fill="#1E293B" />

          {/* Percentage labels inside/under bars */}
          <text
            x={x1}
            y="156"
            fill="#1E40AF"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="Inter, system-ui, sans-serif"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {opening.sharePercent}% · {opening.words} {labels.wordsUnit} ({opening.estimatedSec}{labels.secondsUnit})
          </text>

          <text
            x={x2 + w2 / 2}
            y="156"
            textAnchor="middle"
            fill="#B45309"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="Inter, system-ui, sans-serif"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {core.sharePercent}% · {core.words} {labels.wordsUnit} ({core.estimatedSec}{labels.secondsUnit})
          </text>

          <text
            x="720"
            y="156"
            textAnchor="end"
            fill="#1E293B"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="Inter, system-ui, sans-serif"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {closing.sharePercent}% · {closing.words} {labels.wordsUnit} ({closing.estimatedSec}{labels.secondsUnit})
          </text>
        </svg>
      </div>

      {/* Crisp text legend matching SVG */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2 pt-3 border-t border-slate-100 text-xs">
        <div className="flex items-center justify-between sm:justify-start gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#1E40AF] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#1E293B] truncate">{labels.openingLabel}</span>
          <span className="text-slate-500 tabular-nums shrink-0">
            {opening.words} {labels.wordsUnit}
          </span>
        </div>
        <div className="flex items-center justify-between sm:justify-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#D97706] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#1E293B] truncate">{labels.coreLabel}</span>
          <span className="text-slate-500 tabular-nums shrink-0">
            {core.words} {labels.wordsUnit}
          </span>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#1E293B] shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#1E293B] truncate">{labels.closingLabel}</span>
          <span className="text-slate-500 tabular-nums shrink-0">
            {closing.words} {labels.wordsUnit}
          </span>
        </div>
      </div>
    </section>
  );
};
