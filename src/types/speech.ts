export type LanguageCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type OccasionId =
  | 'wedding'
  | 'funeral'
  | 'meal'
  | 'conversation'
  | 'milestone'
  | 'farewell';

export type ToneId =
  | 'emotional'
  | 'humorous'
  | 'sarcastic'
  | 'serene'
  | 'conversational';

export type DurationSeconds = 45 | 90 | 120 | 180;

export interface SpeechInput {
  occasion: OccasionId;
  tone: ToneId;
  recipientName: string;
  speakerName: string;
  relationship: string;
  anecdote: string;
  targetDurationSec: DurationSeconds;
  includePauses: boolean;
  variationIndex: number;
}

export interface ActMetrics {
  id: 'opening' | 'core' | 'closing';
  words: number;
  estimatedSec: number;
  sharePercent: number;
}

export interface GeneratedSpeech {
  title: string;
  opening: string;
  core: string;
  closing: string;
  fullText: string;
  acts: [ActMetrics, ActMetrics, ActMetrics];
  totalWords: number;
  estimatedSec: number;
  pauseCount: number;
}

export interface SavedDraft {
  id: string;
  title: string;
  language: LanguageCode;
  occasion: OccasionId;
  tone: ToneId;
  targetDurationSec: DurationSeconds;
  input: SpeechInput;
  text: string;
  notes: string;
  isFavorite: boolean;
  updatedAt: string;
}

export interface WorkspaceBackupPayload {
  schema: 'speechcue-backup-v1';
  exportedAt: string;
  language: LanguageCode;
  currentInput: SpeechInput;
  currentText: string;
  currentNotes: string;
  savedDrafts: SavedDraft[];
}
