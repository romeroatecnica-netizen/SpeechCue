import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Printer, X } from 'lucide-react';
import { formatMmSs } from '../engine/speechGenerator';

interface ReadingModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  text: string;
  targetDurationSec: number;
  metaSummary: string;
  onPrint: () => void;
  labels: {
    title: string;
    closeBtn: string;
    fontSizeLabel: string;
    timerLabel: string;
    targetLabel: string;
    startTimer: string;
    pauseTimer: string;
    resetTimer: string;
    printFromModal: string;
    rehearsalTip: string;
  };
}

export const ReadingModeModal: React.FC<ReadingModeModalProps> = ({
  isOpen,
  onClose,
  title,
  text,
  targetDurationSec,
  metaSummary,
  onPrint,
  labels,
}) => {
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setRunning(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  if (!isOpen) return null;

  const fontSizeClass =
    fontScale === 'sm'
      ? 'text-base leading-relaxed'
      : fontScale === 'lg'
        ? 'text-xl sm:text-2xl leading-relaxed'
        : 'text-lg sm:text-xl leading-relaxed';

  const paragraphs = text.split(/\n{2,}/).filter((p) => p.trim().length > 0);
  const isOverTarget = elapsedSec > targetDurationSec;

  const renderHighlightedCueText = (paragraph: string) => {
    const parts = paragraph.split(/(\[[^\]]+\])/g);
    return parts.map((part, idx) => {
      if (part.startsWith('[') && part.endsWith(']')) {
        return (
          <span
            key={idx}
            className="mx-1 font-medium text-[#D97706] underline decoration-[#D97706]/40 underline-offset-4"
          >
            {part}
          </span>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 no-print"
    >
      <div className="bg-white border border-[#E2E8F0] rounded-xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-xl overflow-hidden">
        {/* Top bar */}
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC]">
          <div>
            <h2 className="text-base font-semibold text-[#1E293B]">{labels.title}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{metaSummary}</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg">
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontScale(sz)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    fontScale === sz
                      ? 'bg-[#1E293B] text-white'
                      : 'text-slate-600 hover:text-[#1E293B]'
                  }`}
                >
                  {sz.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={labels.closeBtn}
              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{labels.closeBtn}</span>
            </button>
          </div>
        </div>

        {/* Rehearsal Stopwatch Toolbar */}
        <div className="px-5 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-white">
          <div className="flex items-center gap-4 text-sm tabular-nums">
            <div>
              <span className="text-slate-500 text-xs">{labels.timerLabel}: </span>
              <span
                className={`font-semibold text-base ${
                  isOverTarget ? 'text-[#D97706]' : 'text-[#1E40AF]'
                }`}
              >
                {formatMmSs(elapsedSec)}
              </span>
            </div>
            <span className="text-slate-300">/</span>
            <div>
              <span className="text-slate-500 text-xs">{labels.targetLabel}: </span>
              <span className="font-medium text-[#1E293B]">
                {formatMmSs(targetDurationSec)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg cursor-pointer"
            >
              {running ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{labels.pauseTimer}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{labels.startTimer}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setElapsedSec(0);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{labels.resetTimer}</span>
            </button>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1E293B] bg-[#F8FAFC] border border-[#E2E8F0] hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{labels.printFromModal}</span>
            </button>
          </div>
        </div>

        {/* Clean Reading Sheet */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 bg-white flex-1">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E293B] border-b border-slate-100 pb-4">
            {title}
          </h3>
          <div className={`space-y-5 text-[#1E293B] max-w-[65ch] ${fontSizeClass}`}>
            {paragraphs.map((p, i) => (
              <p key={i}>{renderHighlightedCueText(p)}</p>
            ))}
          </div>
        </div>

        {/* Footer tip */}
        <div className="px-5 py-3 border-t border-[#E2E8F0] bg-[#F8FAFC] text-xs text-slate-600">
          {labels.rehearsalTip}
        </div>
      </div>
    </div>
  );
};
