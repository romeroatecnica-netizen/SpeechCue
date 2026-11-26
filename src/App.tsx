import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Link2,
  Printer,
  RefreshCw,
  RotateCcw,
  BookmarkPlus,
  BookOpen,
  Info,
} from 'lucide-react';
import {
  CANONICAL_ORIGIN,
  getCanonicalUrl,
  getShareableDraftUrl,
  syncHeadSeo,
} from './config/seo';
import {
  detectInitialLanguage,
  getLocaleBundle,
  LANGUAGE_STORAGE_KEY,
} from './i18n';
import {
  computeEditedSpeechMetrics,
  formatMmSs,
  generateDeterministicSpeech,
} from './engine/speechGenerator';
import {
  DurationSeconds,
  LanguageCode,
  OccasionId,
  SavedDraft,
  SpeechInput,
  ToneId,
  WorkspaceBackupPayload,
} from './types/speech';
import { Header } from './components/Header';
import { SpeechStructureSvg } from './components/SpeechStructureSvg';
import { ReadingModeModal } from './components/ReadingModeModal';
import { SavedDraftsPanel } from './components/SavedDraftsPanel';
import { AdSlot } from './components/AdSlot';
import { ToolkitAffiliateSection } from './components/ToolkitAffiliateSection';
import { EditorialSeoSection } from './components/EditorialSeoSection';

const WORKSPACE_STORAGE_KEY = 'speechcue_workspace_v1';
const DRAFTS_STORAGE_KEY = 'speechcue_saved_drafts_v1';

const OCCASION_IDS: readonly OccasionId[] = [
  'wedding',
  'funeral',
  'meal',
  'conversation',
  'milestone',
  'farewell',
];

const TONE_IDS: readonly ToneId[] = [
  'emotional',
  'humorous',
  'sarcastic',
  'serene',
  'conversational',
];

const DURATION_OPTIONS: readonly DurationSeconds[] = [45, 90, 120, 180];

const DEFAULT_INPUT: SpeechInput = {
  occasion: 'wedding',
  tone: 'emotional',
  recipientName: '',
  speakerName: '',
  relationship: '',
  anecdote: '',
  targetDurationSec: 90,
  includePauses: true,
  variationIndex: 0,
};

function isValidOccasion(v: string | null): v is OccasionId {
  return !!v && (OCCASION_IDS as readonly string[]).includes(v);
}

function isValidTone(v: string | null): v is ToneId {
  return !!v && (TONE_IDS as readonly string[]).includes(v);
}

function isValidDuration(v: string | null): v is string {
  return v === '45' || v === '90' || v === '120' || v === '180';
}

function loadInitialWorkspace(): {
  input: SpeechInput;
  editedText: string | null;
  customTitle: string;
  notes: string;
} {
  if (typeof window === 'undefined') {
    return { input: DEFAULT_INPUT, editedText: null, customTitle: '', notes: '' };
  }

  let baseInput: SpeechInput = { ...DEFAULT_INPUT };
  let editedText: string | null = null;
  let customTitle = '';
  let notes = '';

  try {
    const raw = window.localStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.input) {
        baseInput = {
          ...DEFAULT_INPUT,
          ...parsed.input,
        };
      }
      if (typeof parsed.editedText === 'string') {
        editedText = parsed.editedText;
      }
      if (typeof parsed.customTitle === 'string') {
        customTitle = parsed.customTitle;
      }
      if (typeof parsed.notes === 'string') {
        notes = parsed.notes;
      }
    }
  } catch {
    // Ignore malformed localStorage
  }

  // Deep-link query parameters override defaults cleanly
  const params = new URLSearchParams(window.location.search);
  const qOcc = params.get('occasion');
  const qTone = params.get('tone');
  const qDur = params.get('dur');

  let hasQueryOverride = false;
  if (isValidOccasion(qOcc)) {
    baseInput.occasion = qOcc;
    hasQueryOverride = true;
  }
  if (isValidTone(qTone)) {
    baseInput.tone = qTone;
    hasQueryOverride = true;
  }
  if (isValidDuration(qDur)) {
    baseInput.targetDurationSec = Number(qDur) as DurationSeconds;
    hasQueryOverride = true;
  }

  if (hasQueryOverride) {
    editedText = null;
  }

  return { input: baseInput, editedText, customTitle, notes };
}

function loadSavedDrafts(): SavedDraft[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DRAFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => detectInitialLanguage());
  const initialWs = useMemo(() => loadInitialWorkspace(), []);

  const [input, setInput] = useState<SpeechInput>(initialWs.input);
  const [editedText, setEditedText] = useState<string | null>(initialWs.editedText);
  const [customTitle, setCustomTitle] = useState<string>(initialWs.customTitle);
  const [notes, setNotes] = useState<string>(initialWs.notes);
  const [savedDrafts, setSavedDrafts] = useState<SavedDraft[]>(() => loadSavedDrafts());

  const [readingModalOpen, setReadingModalOpen] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [saveToast, setSaveToast] = useState(false);
  const [importNotice, setImportNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const bundle = useMemo(() => getLocaleBundle(lang), [lang]);

  // Sync SEO head tags, HTML lang/dir, canonical link & localized JSON-LD
  useEffect(() => {
    syncHeadSeo(lang, bundle.seo);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, bundle.seo]);

  // Persist current workspace locally
  useEffect(() => {
    try {
      window.localStorage.setItem(
        WORKSPACE_STORAGE_KEY,
        JSON.stringify({ input, editedText, customTitle, notes })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [input, editedText, customTitle, notes]);

  // Persist saved drafts locally
  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(savedDrafts));
    } catch {
      // Ignore storage write errors
    }
  }, [savedDrafts]);

  const generated = useMemo(
    () => generateDeterministicSpeech(input, lang),
    [input, lang]
  );

  const activeText = editedText !== null ? editedText : generated.fullText;
  const activeTitle = customTitle.trim() || generated.title;
  const isManualEdit = editedText !== null;

  const liveMetrics = useMemo(
    () => computeEditedSpeechMetrics(activeText, lang, input.targetDurationSec),
    [activeText, lang, input.targetDurationSec]
  );

  const handleLanguageChange = (nextLang: LanguageCode) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  };

  const updateInput = <K extends keyof SpeechInput>(key: K, value: SpeechInput[K]) => {
    setInput((prev) => ({ ...prev, [key]: value }));
    // Clear manual override when structural parameters change so user sees fresh draft
    if (
      key === 'occasion' ||
      key === 'tone' ||
      key === 'targetDurationSec' ||
      key === 'includePauses' ||
      key === 'variationIndex'
    ) {
      setEditedText(null);
    }
  };

  const handleVaryDraft = () => {
    setInput((prev) => ({ ...prev, variationIndex: prev.variationIndex + 1 }));
    setEditedText(null);
  };

  const handleRestoreGenerated = () => {
    setEditedText(null);
  };

  const handleSaveDraft = () => {
    const newDraft: SavedDraft = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: activeTitle,
      language: lang,
      occasion: input.occasion,
      tone: input.tone,
      targetDurationSec: input.targetDurationSec,
      input: { ...input },
      text: activeText,
      notes,
      isFavorite: false,
      updatedAt: new Date().toISOString(),
    };
    setSavedDrafts((prev) => [newDraft, ...prev]);
    setSaveToast(true);
    window.setTimeout(() => setSaveToast(false), 2600);
  };

  const handleLoadDraft = (draft: SavedDraft) => {
    setInput({ ...draft.input });
    setEditedText(draft.text);
    setCustomTitle(draft.title);
    setNotes(draft.notes);
    const el = document.getElementById('generator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteDraft = (id: string) => {
    setSavedDrafts((prev) => prev.filter((d) => d.id !== id));
  };

  const handleToggleFavorite = (id: string) => {
    setSavedDrafts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, isFavorite: !d.isFavorite } : d))
    );
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopiedText(true);
      window.setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyShareLink = async () => {
    const shareUrl = getShareableDraftUrl({
      lang,
      occasion: input.occasion,
      tone: input.tone,
      duration: input.targetDurationSec,
    });
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportJson = () => {
    const payload: WorkspaceBackupPayload = {
      schema: 'speechcue-backup-v1',
      exportedAt: new Date().toISOString(),
      language: lang,
      currentInput: input,
      currentText: activeText,
      currentNotes: notes,
      savedDrafts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `speechcue-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJsonFile = async (file: File) => {
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw) as Partial<WorkspaceBackupPayload>;
      if (!parsed || parsed.schema !== 'speechcue-backup-v1') {
        throw new Error('Invalid schema');
      }
      if (Array.isArray(parsed.savedDrafts)) {
        setSavedDrafts(parsed.savedDrafts);
      }
      if (parsed.currentInput) {
        setInput({ ...DEFAULT_INPUT, ...parsed.currentInput });
      }
      if (typeof parsed.currentText === 'string') {
        setEditedText(parsed.currentText);
      }
      if (typeof parsed.currentNotes === 'string') {
        setNotes(parsed.currentNotes);
      }
      setImportNotice({ type: 'success', text: bundle.draftsPanel.importSuccess });
    } catch {
      setImportNotice({ type: 'error', text: bundle.draftsPanel.importError });
    }
    window.setTimeout(() => setImportNotice(null), 4000);
  };

  const currentOccasionCopy = bundle.occasions[input.occasion];
  const currentContextAdvice = bundle.contextNotes[input.occasion][input.tone];
  const metaSummary = `${currentOccasionCopy.shortLabel} · ${bundle.tones[input.tone].label} · ${formatMmSs(liveMetrics.estimatedSec)}`;

  const paceBannerText =
    liveMetrics.paceStatus === 'slightly_long'
      ? bundle.editor.paceSlightlyLong
      : liveMetrics.paceStatus === 'slightly_short'
        ? bundle.editor.paceSlightlyShort
        : bundle.editor.paceOnTarget;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      <Header
        lang={lang}
        onLanguageChange={handleLanguageChange}
        onOpenReadingMode={() => setReadingModalOpen(true)}
        navLabels={bundle.nav}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {/* Editorial Hero Header */}
        <section className="no-print max-w-4xl">
          <div className="text-xs font-semibold tracking-wide text-[#D97706] mb-2">
            {bundle.hero.kicker}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#1E293B] leading-[1.15] text-balance">
            {bundle.hero.h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-3 max-w-3xl">
            {bundle.hero.subtitle}
          </p>
          <p className="text-xs text-slate-500 mt-3">{bundle.hero.privacyBadge}</p>
        </section>

        {/* Primary Workspace: 2-Column Editorial Studio */}
        <section
          id="generator"
          aria-label={bundle.controls.sectionTitle}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Controls & Personalization */}
          <div className="no-print lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-6">
            <h2 className="text-base font-semibold text-[#1E293B] tracking-tight border-b border-slate-100 pb-3">
              {bundle.controls.sectionTitle}
            </h2>

            {/* Occasion Grid */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                {bundle.controls.occasionLabel}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {OCCASION_IDS.map((occId) => {
                  const active = input.occasion === occId;
                  return (
                    <button
                      key={occId}
                      type="button"
                      onClick={() => updateInput('occasion', occId)}
                      className={`text-start px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer min-h-[42px] ${
                        active
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-[#F8FAFC] text-[#1E293B] border-[#E2E8F0] hover:border-slate-300'
                      }`}
                    >
                      <span className="block truncate">
                        {bundle.occasions[occId].label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {currentOccasionCopy.description}
              </p>
            </div>

            {/* Tone Selector */}
            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                {bundle.controls.toneLabel}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {TONE_IDS.map((toneId) => {
                  const active = input.tone === toneId;
                  return (
                    <button
                      key={toneId}
                      type="button"
                      onClick={() => updateInput('tone', toneId)}
                      className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[38px] ${
                        active
                          ? 'bg-[#1E293B] text-white border-[#1E293B]'
                          : 'bg-[#F8FAFC] text-[#1E293B] border-[#E2E8F0] hover:border-slate-300'
                      }`}
                    >
                      {bundle.tones[toneId].label}
                    </button>
                  );
                })}
              </div>

              {/* Context-appropriateness guidance */}
              <div className="mt-3 p-3.5 rounded-lg bg-amber-50/70 border border-amber-200/80 flex items-start gap-2.5">
                <Info
                  className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-slate-700">
                  <span className="font-semibold text-[#B45309]">
                    {bundle.controls.contextNoteLabel}:{' '}
                  </span>
                  <span>{currentContextAdvice}</span>
                </div>
              </div>
            </div>

            {/* Personalization Inputs */}
            <div className="space-y-3.5 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-medium text-slate-700 mb-1">
                    {bundle.controls.recipientLabel}
                  </span>
                  <input
                    type="text"
                    value={input.recipientName}
                    onChange={(e) => updateInput('recipientName', e.target.value)}
                    placeholder={currentOccasionCopy.defaultRecipientPlaceholder}
                    className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#1E40AF]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-slate-700 mb-1">
                    {bundle.controls.speakerLabel}
                  </span>
                  <input
                    type="text"
                    value={input.speakerName}
                    onChange={(e) => updateInput('speakerName', e.target.value)}
                    placeholder={bundle.templates.defaultNames.speaker}
                    className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#1E40AF]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-medium text-slate-700 mb-1">
                  {bundle.controls.relationshipLabel}
                </span>
                <input
                  type="text"
                  value={input.relationship}
                  onChange={(e) => updateInput('relationship', e.target.value)}
                  placeholder={currentOccasionCopy.defaultRelationshipPlaceholder}
                  className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#1E40AF]"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-slate-700 mb-1">
                  {bundle.controls.anecdoteLabel}
                </span>
                <textarea
                  rows={2}
                  value={input.anecdote}
                  onChange={(e) => updateInput('anecdote', e.target.value)}
                  placeholder={currentOccasionCopy.defaultAnecdotePlaceholder}
                  className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#1E40AF] resize-y"
                />
              </label>
            </div>

            {/* Target Duration & Pauses */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <span className="block text-xs font-semibold text-slate-700">
                {bundle.controls.durationLabel}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {DURATION_OPTIONS.map((sec) => {
                  const active = input.targetDurationSec === sec;
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => updateInput('targetDurationSec', sec)}
                      className={`px-3 py-2 rounded-lg border text-xs font-medium tabular-nums transition-colors cursor-pointer text-start ${
                        active
                          ? 'bg-[#1E40AF]/10 text-[#1E40AF] border-[#1E40AF]'
                          : 'bg-[#F8FAFC] text-slate-700 border-[#E2E8F0] hover:border-slate-300'
                      }`}
                    >
                      {bundle.controls.durations[sec]}
                    </button>
                  );
                })}
              </div>

              <label className="inline-flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={input.includePauses}
                  onChange={(e) => updateInput('includePauses', e.target.checked)}
                  className="w-4 h-4 accent-[#1E40AF] rounded cursor-pointer"
                />
                <span className="text-xs font-medium text-slate-700">
                  {bundle.controls.pauseToggleLabel}
                </span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleVaryDraft}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{bundle.controls.regenerateBtn}</span>
              </button>

              {isManualEdit && (
                <button
                  type="button"
                  onClick={handleRestoreGenerated}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[40px] text-xs font-medium text-slate-700 bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{bundle.controls.resetDraftBtn}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleSaveDraft}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] text-xs font-semibold text-[#1E293B] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookmarkPlus className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                <span>{bundle.controls.saveDraftBtn}</span>
              </button>
            </div>

            {saveToast && (
              <p role="status" className="text-xs font-medium text-emerald-700">
                {bundle.draftsPanel.savedToast}
              </p>
            )}
          </div>

          {/* Right Column: Static 3-Act SVG + Direct Script Editor & Print Sheet */}
          <div className="lg:col-span-7 space-y-6">
            <SpeechStructureSvg
              acts={liveMetrics.acts}
              pauseCount={liveMetrics.pauseCount}
              labels={bundle.diagram}
            />

            {/* Screen Editor Card */}
            <section
              aria-labelledby="editor-heading"
              className="no-print bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <h2
                  id="editor-heading"
                  className="text-base font-semibold text-[#1E293B] tracking-tight"
                >
                  {bundle.editor.title}
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  {isManualEdit
                    ? bundle.editor.customBadge
                    : bundle.editor.generatedBadge}
                </span>
              </div>

              {/* Draft Title */}
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder={generated.title || bundle.editor.draftTitlePlaceholder}
                aria-label={bundle.editor.draftTitlePlaceholder}
                className="w-full px-3.5 py-2 text-sm font-semibold text-[#1E293B] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#1E40AF]"
              />

              {/* Live Metrics Strip (tabular-nums) */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs tabular-nums">
                <div className="flex flex-wrap items-center gap-4">
                  <div>
                    <span className="text-slate-500">{bundle.editor.wordsLabel}: </span>
                    <span className="font-semibold text-[#1E293B]">
                      {liveMetrics.totalWords}
                    </span>
                  </div>
                  <span className="text-slate-300" aria-hidden="true">
                    /
                  </span>
                  <div>
                    <span className="text-slate-500">
                      {bundle.editor.readingTimeLabel}:{' '}
                    </span>
                    <span className="font-semibold text-[#1E40AF]">
                      {formatMmSs(liveMetrics.estimatedSec)}
                    </span>
                  </div>
                  <span className="text-slate-300" aria-hidden="true">
                    /
                  </span>
                  <div>
                    <span className="text-slate-500">{bundle.editor.targetLabel}: </span>
                    <span className="font-semibold text-[#1E293B]">
                      {formatMmSs(input.targetDurationSec)}
                    </span>
                  </div>
                </div>

                <span
                  className={`font-medium ${
                    liveMetrics.paceStatus === 'on_target'
                      ? 'text-emerald-700'
                      : 'text-[#B45309]'
                  }`}
                >
                  {paceBannerText}
                </span>
              </div>

              {/* Direct Script Editor */}
              <textarea
                rows={11}
                value={activeText}
                onChange={(e) => setEditedText(e.target.value)}
                aria-label={bundle.editor.title}
                className="w-full px-4 py-3.5 text-[15px] sm:text-base leading-[1.75] text-[#1E293B] bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#1E40AF] resize-y"
              />

              {/* Editor Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#1E293B] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedText ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copiedText
                        ? bundle.editor.copiedBtn
                        : bundle.editor.copyTextBtn}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#1E293B] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copiedLink
                        ? bundle.editor.linkCopiedBtn
                        : bundle.editor.copyLinkBtn}
                    </span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setReadingModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-[#1E40AF] bg-[#1E40AF]/10 hover:bg-[#1E40AF]/15 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{bundle.editor.readingViewBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#1E293B] bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{bundle.editor.printBtn}</span>
                  </button>
                </div>
              </div>

              {/* Private Podium / Rehearsal Notes */}
              <div className="pt-3 border-t border-slate-100">
                <label className="block">
                  <span className="block text-xs font-medium text-slate-600 mb-1.5">
                    {bundle.editor.speakerNotesLabel}
                  </span>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={bundle.editor.speakerNotesPlaceholder}
                    className="w-full px-3.5 py-2 text-xs text-slate-700 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg focus:outline-none focus:bg-white focus:border-[#1E40AF]"
                  />
                </label>
              </div>
            </section>
          </div>
        </section>

        {/* Print-Only Clean Podium Sheet (@media print) */}
        <article className="hidden print-only print-sheet">
          <header className="mb-6 pb-4 border-b border-slate-300">
            <h1 className="text-2xl font-bold text-slate-900">{activeTitle}</h1>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              {metaSummary} · {liveMetrics.totalWords} {bundle.diagram.wordsUnit}
            </p>
          </header>
          <div className="space-y-5 text-[13pt] leading-[1.8] text-slate-900">
            {activeText
              .split(/\n{2,}/)
              .filter((p) => p.trim().length > 0)
              .map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
          </div>
          {notes.trim() && (
            <footer className="mt-8 pt-4 border-t border-slate-300 text-xs text-slate-700">
              <strong>{bundle.editor.speakerNotesLabel}:</strong> {notes}
            </footer>
          )}
        </article>

        {/* Saved Drafts & JSON Export/Import */}
        <SavedDraftsPanel
          drafts={savedDrafts}
          onLoadDraft={handleLoadDraft}
          onDeleteDraft={handleDeleteDraft}
          onToggleFavorite={handleToggleFavorite}
          onExportJson={handleExportJson}
          onImportJsonFile={handleImportJsonFile}
          importNotice={importNotice}
          bundle={bundle}
        />

        {/* Media.net Mid Placement (Zero-CLS reserved container) */}
        <AdSlot
          slotId="mid-editorial"
          sponsoredLabel={bundle.ads.sponsoredLabel}
          placeholderNote={bundle.ads.midSlotNote}
        />

        {/* Competitive Editorial SEO Guide & FAQ */}
        <EditorialSeoSection
          mainTitle={bundle.guide.mainTitle}
          mainLead={bundle.guide.mainLead}
          sections={bundle.guide.sections}
          faqTitle={bundle.guide.faqTitle}
          faqItems={bundle.seo.faqItems}
          privacyBanner={bundle.guide.privacyBanner}
        />

        {/* Contextual Speaker & Rehearsal Affiliate Toolkit */}
        <ToolkitAffiliateSection
          title={bundle.toolkit.title}
          subtitle={bundle.toolkit.subtitle}
          disclosure={bundle.toolkit.disclosure}
          items={bundle.toolkit.items}
        />

        {/* Media.net Bottom Placement */}
        <AdSlot
          slotId="bottom-guide"
          sponsoredLabel={bundle.ads.sponsoredLabel}
          placeholderNote={bundle.ads.bottomSlotNote}
        />
      </main>

      <footer className="no-print border-t border-[#E2E8F0] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-[#1E293B]">
              {bundle.footer.tagline}
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{bundle.footer.localNotice}</span>
          </div>
          <div>
            <span>{bundle.footer.canonicalLabel}: </span>
            <a
              href={getCanonicalUrl(lang)}
              className="text-[#1E40AF] hover:underline font-medium"
            >
              {CANONICAL_ORIGIN}
            </a>
          </div>
        </div>
      </footer>

      <ReadingModeModal
        isOpen={readingModalOpen}
        onClose={() => setReadingModalOpen(false)}
        title={activeTitle}
        text={activeText}
        targetDurationSec={input.targetDurationSec}
        metaSummary={metaSummary}
        onPrint={handlePrint}
        labels={bundle.readingModal}
      />
    </div>
  );
}
