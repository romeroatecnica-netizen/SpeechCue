import { getLanguageMeta } from '../config/seo';
import { getLocaleBundle } from '../i18n';
import {
  ActMetrics,
  DurationSeconds,
  GeneratedSpeech,
  LanguageCode,
  SpeechInput,
} from '../types/speech';

function fillPlaceholders(
  template: string,
  values: {
    recipient: string;
    speaker: string;
    relationship: string;
    anecdote: string;
  }
): string {
  return template
    .replace(/\{recipient\}/g, values.recipient)
    .replace(/\{speaker\}/g, values.speaker)
    .replace(/\{relationship\}/g, values.relationship)
    .replace(/\{anecdote\}/g, values.anecdote);
}

/**
 * Counts spoken tokens accurately for both space-delimited scripts and CJK scripts.
 */
export function countSpokenUnits(text: string, lang: LanguageCode): number {
  const cleaned = text.replace(/\[[^\]]+\]/g, ' ').trim();
  if (!cleaned) return 0;

  const meta = getLanguageMeta(lang);
  if (meta.isCjk) {
    // Count CJK characters + alphanumeric words
    const cjkMatches = cleaned.match(/[\u4e00-\u9fff\u3040-\u30ff\u3400-\u4dbf]/g) ?? [];
    const latinWords = cleaned
      .replace(/[\u4e00-\u9fff\u3040-\u30ff\u3400-\u4dbf]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return cjkMatches.length + latinWords.length;
  }

  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function countPauseMarkers(text: string): number {
  const matches = text.match(/\[[^\]]+\]/g);
  return matches ? matches.length : 0;
}

export function estimateReadingSeconds(text: string, lang: LanguageCode): number {
  const meta = getLanguageMeta(lang);
  const units = countSpokenUnits(text, lang);
  const pauses = countPauseMarkers(text);
  if (units === 0) return 0;

  const baseSeconds = (units / meta.wordsPerMinute) * 60;
  const pauseSeconds = pauses * 1.8;
  return Math.max(5, Math.round(baseSeconds + pauseSeconds));
}

function pickByIndex<T>(list: T[], idx: number): T {
  return list[((idx % list.length) + list.length) % list.length];
}

/**
 * Deterministic 3-act speech, toast, and conversation generator.
 * Produces repeatable output for identical inputs and scales smoothly across 45s / 90s / 2m / 3m.
 */
export function generateDeterministicSpeech(
  input: SpeechInput,
  lang: LanguageCode
): GeneratedSpeech {
  const bundle = getLocaleBundle(lang);
  const tpl = bundle.templates;

  const recipient = input.recipientName.trim() || tpl.defaultNames.recipient;
  const speaker = input.speakerName.trim() || tpl.defaultNames.speaker;
  const relationship = input.relationship.trim() || tpl.defaultNames.relationship;
  const anecdote = input.anecdote.trim() || tpl.defaultNames.anecdote;

  const values = { recipient, speaker, relationship, anecdote };

  const openingsList = tpl.openings[input.occasion][input.tone];
  const coresList = tpl.cores[input.occasion][input.tone];
  const expansionsList = tpl.expansions[input.occasion][input.tone];
  const closingsList = tpl.closings[input.occasion][input.tone];

  // Fallback secondary tone pool for 120s/180s length scaling without repeating phrases
  const conversationalCores = tpl.cores[input.occasion].conversational;
  const sereneExpansions = tpl.expansions[input.occasion].serene;
  const emotionalExpansions = tpl.expansions[input.occasion].emotional;

  const v = input.variationIndex;
  const pause = input.includePauses ? ` ${tpl.pauseCue}` : '';
  const breathe = input.includePauses ? ` ${tpl.breatheCue}` : '';

  // Act 1: Opening Hook
  const openingRaw = fillPlaceholders(pickByIndex(openingsList, v), values);
  let opening = openingRaw;
  if (input.targetDurationSec >= 120) {
    const secondHook = fillPlaceholders(pickByIndex(openingsList, v + 1), values);
    if (secondHook !== openingRaw) {
      opening = `${openingRaw}${breathe} ${secondHook}`;
    }
  }
  opening = `${opening}${pause}`.trim();

  // Act 2: Core Story / Point (scales across 45s, 90s, 120s, 180s)
  const corePrimary = fillPlaceholders(pickByIndex(coresList, v), values);
  const expansionA = fillPlaceholders(pickByIndex(expansionsList, v), values);
  const expansionB = fillPlaceholders(
    pickByIndex(expansionsList, v + 1),
    values
  );

  const coreParts: string[] = [corePrimary];

  if (input.targetDurationSec >= 90) {
    coreParts.push(`${breathe.trim() ? breathe.trim() + ' ' : ''}${expansionA}`);
  }
  if (input.targetDurationSec >= 120) {
    const secondaryCore = fillPlaceholders(
      pickByIndex(conversationalCores, v + 1),
      values
    );
    if (!coreParts.includes(secondaryCore)) {
      coreParts.push(secondaryCore);
    }
    if (expansionB !== expansionA) {
      coreParts.push(expansionB);
    }
  }
  if (input.targetDurationSec >= 180) {
    const deepReflection = fillPlaceholders(
      pickByIndex(sereneExpansions, v),
      values
    );
    const warmReflection = fillPlaceholders(
      pickByIndex(emotionalExpansions, v + 1),
      values
    );
    if (!coreParts.includes(deepReflection)) {
      coreParts.push(`${breathe.trim() ? breathe.trim() + ' ' : ''}${deepReflection}`);
    }
    if (!coreParts.includes(warmReflection)) {
      coreParts.push(warmReflection);
    }
    // Add a second tailored bridge for full 3-minute pacing
    const bridgeCore = fillPlaceholders(pickByIndex(coresList, v + 1), values);
    if (bridgeCore !== corePrimary) {
      coreParts.push(bridgeCore);
    }
  }

  const core = `${coreParts.join(' ')}${pause}`.trim();

  // Act 3: Memorable Closing
  const closingPrimary = fillPlaceholders(pickByIndex(closingsList, v), values);
  let closing = closingPrimary;
  if (input.targetDurationSec >= 90) {
    const closingLead = fillPlaceholders(
      pickByIndex(expansionsList, v + 2),
      values
    );
    if (!core.includes(closingLead)) {
      closing = `${closingLead}${pause} ${closingPrimary}`;
    }
  }
  closing = closing.trim();

  const fullText = [opening, core, closing].join('\n\n');

  const openingWords = countSpokenUnits(opening, lang);
  const coreWords = countSpokenUnits(core, lang);
  const closingWords = countSpokenUnits(closing, lang);
  const totalWords = Math.max(1, openingWords + coreWords + closingWords);

  const openingSec = estimateReadingSeconds(opening, lang);
  const coreSec = estimateReadingSeconds(core, lang);
  const closingSec = estimateReadingSeconds(closing, lang);
  const estimatedSec = openingSec + coreSec + closingSec;

  const acts: [ActMetrics, ActMetrics, ActMetrics] = [
    {
      id: 'opening',
      words: openingWords,
      estimatedSec: openingSec,
      sharePercent: Math.round((openingWords / totalWords) * 100),
    },
    {
      id: 'core',
      words: coreWords,
      estimatedSec: coreSec,
      sharePercent: Math.round((coreWords / totalWords) * 100),
    },
    {
      id: 'closing',
      words: closingWords,
      estimatedSec: closingSec,
      sharePercent: Math.max(
        1,
        100 -
          Math.round((openingWords / totalWords) * 100) -
          Math.round((coreWords / totalWords) * 100)
      ),
    },
  ];

  const occasionLabel = bundle.occasions[input.occasion].shortLabel;
  const toneLabel = bundle.tones[input.tone].label;
  const title = `${occasionLabel} · ${toneLabel} — ${recipient}`;

  return {
    title,
    opening,
    core,
    closing,
    fullText,
    acts,
    totalWords,
    estimatedSec,
    pauseCount: countPauseMarkers(fullText),
  };
}

/**
 * Computes 3-act metrics from any freely edited text by splitting paragraphs cleanly
 * into Opening, Core, and Closing segments.
 */
export function computeEditedSpeechMetrics(
  text: string,
  lang: LanguageCode,
  targetDurationSec: DurationSeconds
): {
  acts: [ActMetrics, ActMetrics, ActMetrics];
  totalWords: number;
  estimatedSec: number;
  pauseCount: number;
  paceStatus: 'on_target' | 'slightly_long' | 'slightly_short';
} {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  let openingText = '';
  let coreText = '';
  let closingText = '';

  if (paragraphs.length >= 3) {
    openingText = paragraphs[0];
    closingText = paragraphs[paragraphs.length - 1];
    coreText = paragraphs.slice(1, -1).join('\n\n');
  } else if (paragraphs.length === 2) {
    openingText = paragraphs[0];
    coreText = paragraphs[1];
  } else if (paragraphs.length === 1) {
    const all = paragraphs[0];
    const len = all.length;
    openingText = all.slice(0, Math.round(len * 0.2));
    coreText = all.slice(Math.round(len * 0.2), Math.round(len * 0.78));
    closingText = all.slice(Math.round(len * 0.78));
  }

  const ow = countSpokenUnits(openingText, lang);
  const cw = countSpokenUnits(coreText, lang);
  const clw = countSpokenUnits(closingText, lang);
  const totalWords = ow + cw + clw;
  const safeTotal = Math.max(1, totalWords);

  const os = estimateReadingSeconds(openingText, lang);
  const cs = estimateReadingSeconds(coreText, lang);
  const cls = estimateReadingSeconds(closingText, lang);
  const estimatedSec = estimateReadingSeconds(text, lang);

  const oPct = totalWords === 0 ? 20 : Math.round((ow / safeTotal) * 100);
  const cPct = totalWords === 0 ? 55 : Math.round((cw / safeTotal) * 100);
  const clPct = totalWords === 0 ? 25 : Math.max(0, 100 - oPct - cPct);

  const ratio = estimatedSec / targetDurationSec;
  let paceStatus: 'on_target' | 'slightly_long' | 'slightly_short' = 'on_target';
  if (ratio > 1.18) paceStatus = 'slightly_long';
  else if (ratio < 0.78) paceStatus = 'slightly_short';

  return {
    acts: [
      { id: 'opening', words: ow, estimatedSec: os, sharePercent: oPct },
      { id: 'core', words: cw, estimatedSec: cs, sharePercent: cPct },
      { id: 'closing', words: clw, estimatedSec: cls, sharePercent: clPct },
    ],
    totalWords,
    estimatedSec,
    pauseCount: countPauseMarkers(text),
    paceStatus,
  };
}

export function formatMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
