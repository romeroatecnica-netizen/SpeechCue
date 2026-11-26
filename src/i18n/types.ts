import { DurationSeconds, OccasionId, ToneId } from '../types/speech';
import { SeoPayload } from '../config/seo';

export interface OccasionCopy {
  label: string;
  shortLabel: string;
  description: string;
  defaultRecipientPlaceholder: string;
  defaultRelationshipPlaceholder: string;
  defaultAnecdotePlaceholder: string;
}

export interface ToneCopy {
  label: string;
  nuanceSummary: string;
}

export interface GuideSectionCopy {
  title: string;
  lead: string;
  cards: {
    heading: string;
    body: string;
  }[];
}

export interface AffiliateItemCopy {
  title: string;
  category: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface LocaleSpeechTemplates {
  pauseCue: string;
  breatheCue: string;
  actHeaders: {
    opening: string;
    core: string;
    closing: string;
  };
  defaultNames: {
    recipient: string;
    speaker: string;
    relationship: string;
    anecdote: string;
  };
  /**
   * 3 opening hook variants per occasion + tone flavor
   */
  openings: Record<OccasionId, Record<ToneId, string[]>>;
  /**
   * Core story / point frames with placeholders: {recipient}, {speaker}, {relationship}, {anecdote}
   */
  cores: Record<OccasionId, Record<ToneId, string[]>>;
  /**
   * Extra elaboration sentences inserted proportionally for 90s, 120s, and 180s targets
   */
  expansions: Record<OccasionId, Record<ToneId, string[]>>;
  /**
   * Closing sentences per occasion + tone
   */
  closings: Record<OccasionId, Record<ToneId, string[]>>;
}

export interface LocaleBundle {
  seo: SeoPayload;
  nav: {
    generator: string;
    savedDrafts: string;
    guide: string;
    faq: string;
    readingMode: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    privacyBadge: string;
  };
  controls: {
    sectionTitle: string;
    occasionLabel: string;
    toneLabel: string;
    contextNoteLabel: string;
    recipientLabel: string;
    speakerLabel: string;
    relationshipLabel: string;
    anecdoteLabel: string;
    durationLabel: string;
    pauseToggleLabel: string;
    regenerateBtn: string;
    resetDraftBtn: string;
    saveDraftBtn: string;
    favoriteBtn: string;
    favoritedBtn: string;
    durations: Record<DurationSeconds, string>;
  };
  occasions: Record<OccasionId, OccasionCopy>;
  tones: Record<ToneId, ToneCopy>;
  /**
   * Context-appropriateness guidance per occasion x tone
   */
  contextNotes: Record<OccasionId, Record<ToneId, string>>;
  diagram: {
    title: string;
    subtitle: string;
    openingLabel: string;
    coreLabel: string;
    closingLabel: string;
    wordsUnit: string;
    secondsUnit: string;
    pauseMarkerLabel: string;
  };
  editor: {
    title: string;
    draftTitlePlaceholder: string;
    customBadge: string;
    generatedBadge: string;
    wordsLabel: string;
    readingTimeLabel: string;
    targetLabel: string;
    paceOnTarget: string;
    paceSlightlyLong: string;
    paceSlightlyShort: string;
    copyTextBtn: string;
    copiedBtn: string;
    copyLinkBtn: string;
    linkCopiedBtn: string;
    printBtn: string;
    readingViewBtn: string;
    speakerNotesLabel: string;
    speakerNotesPlaceholder: string;
  };
  readingModal: {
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
  draftsPanel: {
    title: string;
    emptyState: string;
    loadBtn: string;
    deleteBtn: string;
    favoriteFilterAll: string;
    favoriteFilterOnly: string;
    exportJsonBtn: string;
    importJsonBtn: string;
    importSuccess: string;
    importError: string;
    savedToast: string;
  };
  ads: {
    sponsoredLabel: string;
    midSlotNote: string;
    bottomSlotNote: string;
  };
  toolkit: {
    title: string;
    subtitle: string;
    disclosure: string;
    items: AffiliateItemCopy[];
  };
  guide: {
    mainTitle: string;
    mainLead: string;
    sections: GuideSectionCopy[];
    faqTitle: string;
    privacyBanner: string;
  };
  footer: {
    tagline: string;
    canonicalLabel: string;
    localNotice: string;
  };
  templates: LocaleSpeechTemplates;
}
