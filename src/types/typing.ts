export type LanguageCode =
  | 'en-US'
  | 'en-GB'
  | 'hi'
  | 'es'
  | 'pt'
  | 'fr'
  | 'de'
  | 'ar'
  | 'id'
  | 'bn'
  | 'ur';

export type HindiLayout = 'mangal' | 'inscript' | 'krutidev';

export type TestModeType = 'time' | 'words';

export type TimeDurationSeconds = 60 | 120 | 180 | 300 | 600 | 900;

export type WordCountTarget = 25 | 50;

export type BackspaceMode = 'full' | 'word-only' | 'disabled';

export type Topic =
  | 'General'
  | 'Technology'
  | 'Sports'
  | 'Nature'
  | 'Business'
  | 'Stories'
  | 'Exam';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  shortLabel: string;
  rtl: boolean;
  fontClass: string;
}

export interface PassageItem {
  id: string;
  language: LanguageCode;
  topic: Topic;
  difficulty: Difficulty;
  kidsFriendly?: boolean;
  text: string;
}

export interface KeystrokeEvent {
  timestamp: number;
  latencyMs: number;
  expectedChar: string;
  typedChar: string;
  isCorrect: boolean;
  index: number;
  wordIndex: number;
  prevChar: string;
}

export interface IntervalSample {
  second: number;
  wpm: number;
}

export interface TestResult {
  id: string;
  wpm: number;
  rawWpm: number;
  accuracy: number;
  consistency: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  language: LanguageCode;
  languageName: string;
  hindiLayout?: HindiLayout;
  modeType: TestModeType;
  modeLabel: string;
  backspaceMode: BackspaceMode;
  durationSeconds: number;
  difficulty: Difficulty;
  topic: Topic;
  date: string; // ISO string
  examName?: string;
}

export interface CoachFinding {
  title: string;
  detail: string;
  metric: string;
}

export interface CoachReport {
  source: 'gemini' | 'local';
  findings: [CoachFinding, CoachFinding, CoachFinding];
  drillPassage: string;
  drillFocusSummary: string;
}

export interface ExamPresetConfig {
  id: 'ssc' | 'up-police' | 'high-court';
  name: string;
  durationSeconds: TimeDurationSeconds;
  durationLabel: string;
  backspaceMode: BackspaceMode;
  backspaceRuleLabel: string;
  lockBadgeText: string;
  allowedLanguages: LanguageCode[];
}
