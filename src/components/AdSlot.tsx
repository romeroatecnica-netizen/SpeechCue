import React from 'react';

interface AdSlotProps {
  slotId: 'mid-editorial' | 'bottom-guide';
  sponsoredLabel: string;
  placeholderNote: string;
}

/**
 * Dedicated Media.net ad container with reserved min-height to prevent Cumulative Layout Shift (CLS).
 * Hidden automatically in @media print via `.no-print`.
 */
export const AdSlot: React.FC<AdSlotProps> = ({
  slotId,
  sponsoredLabel,
  placeholderNote,
}) => {
  return (
    <aside
      aria-label={sponsoredLabel}
      data-ad-slot={slotId}
      className="no-print my-8"
    >
      {/*
        Media.net Integration Slot: `${slotId}`
        Paste your Media.net asynchronous tag (<div id="YOUR_MNET_ID"></div> + script)
        inside the container below while keeping the reserved min-height.
      */}
      <div className="min-h-[104px] w-full bg-white border border-dashed border-[#CBD5E1] rounded-xl flex flex-col items-center justify-center px-4 py-4 text-center">
        <span className="text-[11px] font-medium tracking-wide text-slate-400">
          {sponsoredLabel}
        </span>
        <span className="text-xs text-slate-500 mt-1">{placeholderNote}</span>
      </div>
    </aside>
  );
};
