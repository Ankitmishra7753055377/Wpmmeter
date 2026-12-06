import { Difficulty, LanguageCode, LanguageOption, Topic } from '../types/typing';

export const LANGUAGES: LanguageOption[] = [
  {
    code: 'en-US',
    name: 'English (US)',
    nativeName: 'English (US)',
    shortLabel: 'EN-US',
    rtl: false,
    fontClass: 'font-script-latin',
  },
  {
    code: 'en-GB',
    name: 'English (UK)',
    nativeName: 'English (UK)',
    shortLabel: 'EN-GB',
    rtl: false,
    fontClass: 'font-script-latin',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    shortLabel: 'HI',
    rtl: false,
    fontClass: 'font-script-devanagari',
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    shortLabel: 'ES',
    rtl: false,
    fontClass: 'font-script-latin',
  },
  {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    shortLabel: 'PT',
    rtl: false,
    fontClass: 'font-script-latin',
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    shortLabel: 'FR',
    rtl: false,
    fontClass: 'font-script-latin',
  },
  {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    shortLabel: 'DE',
    rtl: false,
    fontClass: 'font-script-latin',
  },
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    shortLabel: 'AR',
    rtl: true,
    fontClass: 'font-script-arabic',
  },
  {
    code: 'id',
    name: 'Indonesian',
    nativeName: 'Bahasa Indonesia',
    shortLabel: 'ID',
    rtl: false,
    fontClass: 'font-script-latin',
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    shortLabel: 'BN',
    rtl: false,
    fontClass: 'font-script-bengali',
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    shortLabel: 'UR',
    rtl: true,
    fontClass: 'font-script-urdu',
  },
];

export const LANGUAGE_MAP: Record<LanguageCode, LanguageOption> = LANGUAGES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<LanguageCode, LanguageOption>
);

export const TOPICS: Topic[] = [
  'General',
  'Technology',
  'Sports',
  'Nature',
  'Business',
  'Stories',
  'Exam',
];

export const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];
