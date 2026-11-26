import React, { useRef, useState } from 'react';
import { Download, Upload, Star, Trash2, FolderOpen } from 'lucide-react';
import { SavedDraft } from '../types/speech';
import { LocaleBundle } from '../i18n/types';
import { formatMmSs } from '../engine/speechGenerator';

interface SavedDraftsPanelProps {
  drafts: SavedDraft[];
  onLoadDraft: (draft: SavedDraft) => void;
  onDeleteDraft: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onExportJson: () => void;
  onImportJsonFile: (file: File) => void;
  importNotice: { type: 'success' | 'error'; text: string } | null;
  bundle: LocaleBundle;
}

export const SavedDraftsPanel: React.FC<SavedDraftsPanelProps> = ({
  drafts,
  onLoadDraft,
  onDeleteDraft,
  onToggleFavorite,
  onExportJson,
  onImportJsonFile,
  importNotice,
  bundle,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'favorites'>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filtered =
    filterMode === 'favorites' ? drafts.filter((d) => d.isFavorite) : drafts;

  return (
    <section
      id="saved-drafts"
      aria-labelledby="saved-drafts-heading"
      className="no-print bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-baseline gap-2.5">
          <h2
            id="saved-drafts-heading"
            className="text-lg font-semibold text-[#1E293B] tracking-tight"
          >
            {bundle.draftsPanel.title}
          </h2>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            ({drafts.length})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented filter buttons */}
          <div className="flex items-center gap-1 p-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'all'
                  ? 'bg-white text-[#1E293B] shadow-xs'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              {bundle.draftsPanel.favoriteFilterAll}
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('favorites')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                filterMode === 'favorites'
                  ? 'bg-white text-[#1E293B] shadow-xs'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              {bundle.draftsPanel.favoriteFilterOnly}
            </button>
          </div>

          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-[#1E293B] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{bundle.draftsPanel.exportJsonBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-[#1E293B] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{bundle.draftsPanel.importJsonBtn}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                onImportJsonFile(file);
                e.target.value = '';
              }
            }}
          />
        </div>
      </div>

      {importNotice && (
        <div
          role="status"
          className={`mt-4 px-4 py-2.5 rounded-lg text-xs font-medium border ${
            importNotice.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {importNotice.text}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500 py-8 text-center">
          {bundle.draftsPanel.emptyState}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          {filtered.map((draft) => {
            const occasionLabel =
              bundle.occasions[draft.occasion]?.shortLabel ?? draft.occasion;
            const toneLabel = bundle.tones[draft.tone]?.label ?? draft.tone;
            return (
              <article
                key={draft.id}
                className="flex flex-col justify-between p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]/60 hover:bg-white transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#1E293B] line-clamp-1">
                      {draft.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(draft.id)}
                      aria-label={
                        draft.isFavorite
                          ? bundle.controls.favoritedBtn
                          : bundle.controls.favoriteBtn
                      }
                      className="p-1 text-slate-400 hover:text-[#D97706] cursor-pointer shrink-0"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          draft.isFavorite
                            ? 'fill-[#D97706] text-[#D97706]'
                            : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Unboxed typographic metadata */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 mt-1 tabular-nums">
                    <span>{occasionLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{toneLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatMmSs(draft.targetDurationSec)}</span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mt-2.5 leading-relaxed">
                    {draft.text}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-200/70">
                  <button
                    type="button"
                    onClick={() => onLoadDraft(draft)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1E40AF] hover:bg-[#1E40AF]/10 rounded-md cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{bundle.draftsPanel.loadBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteDraft(draft.id)}
                    aria-label={bundle.draftsPanel.deleteBtn}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-md cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{bundle.draftsPanel.deleteBtn}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
