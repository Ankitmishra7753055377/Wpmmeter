import { Difficulty, LanguageCode, PassageItem, Topic } from '../../types/typing';
import {
  ENGLISH_UK_PASSAGES,
  ENGLISH_US_PASSAGES,
  HINDI_PASSAGES,
} from './englishAndHindi';
import { WORLD_LANGUAGE_PASSAGES } from './worldLanguages';

export const ALL_PASSAGES: PassageItem[] = [
  ...ENGLISH_US_PASSAGES,
  ...ENGLISH_UK_PASSAGES,
  ...HINDI_PASSAGES,
  ...WORLD_LANGUAGE_PASSAGES,
];

export const KIDS_PASSAGES: PassageItem[] = [
  {
    id: 'kids-1',
    language: 'en-US',
    topic: 'Stories',
    difficulty: 'Easy',
    kidsFriendly: true,
    text: 'A little red fox trotted across the sunny meadow looking for sweet berries by the brook. Along the way he met a friendly turtle carrying a shiny green leaf on his shell. Together they walked under the tall oak trees and watched puffy white clouds float across the blue sky.',
  },
  {
    id: 'kids-2',
    language: 'en-US',
    topic: 'Nature',
    difficulty: 'Easy',
    kidsFriendly: true,
    text: 'Honeybees dance in tiny circles to tell their friends where bright yellow sunflowers are blooming. Each bee carries sweet nectar back to the warm hive to share with the whole colony. Every garden grows stronger when birds, butterflies, and bees visit the flowers each morning.',
  },
  {
    id: 'kids-3',
    language: 'en-US',
    topic: 'Stories',
    difficulty: 'Easy',
    kidsFriendly: true,
    text: 'Maya built a cardboard rocket ship in her living room and painted silver stars on both wings. Her puppy Max hopped inside wearing a bright orange scarf as her brave co-pilot. They counted down from ten to one and zoomed off to explore the friendly planets of the Milky Way.',
  },
  {
    id: 'kids-4',
    language: 'en-US',
    topic: 'Nature',
    difficulty: 'Easy',
    kidsFriendly: true,
    text: 'Down by the sandy beach, gentle waves rolled over colorful shells and smooth round pebbles. A tiny crab scuttled sideways into a cool tide pool where little silver fish were hiding. Watching the ocean sparkle in the afternoon sun made everyone smile with wonder.',
  },
  {
    id: 'kids-5',
    language: 'en-US',
    topic: 'Stories',
    difficulty: 'Easy',
    kidsFriendly: true,
    text: 'Sam planted three pumpkin seeds in a sunny corner of the backyard and watered them every afternoon. Soon bright green sprouts peeked through the dark soil and stretched toward the warm sunlight. By October, giant orange pumpkins rested proudly among the curly vines.',
  },
  {
    id: 'kids-6',
    language: 'en-US',
    topic: 'Nature',
    difficulty: 'Easy',
    kidsFriendly: true,
    text: 'High in the cool forest, a snowy owl blinked its big golden eyes and listened to the soft evening breeze. Below the pine branches, fireflies blinked like tiny lanterns dancing above the clover. Nighttime in the woods is peaceful and full of gentle music.',
  },
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function getOfflinePassage(
  language: LanguageCode,
  topic: Topic,
  difficulty: Difficulty,
  excludeText?: string,
  kidsMode?: boolean
): PassageItem {
  if (kidsMode && (language === 'en-US' || language === 'en-GB')) {
    const kidsPool = KIDS_PASSAGES.filter((p) => p.text !== excludeText);
    if (kidsPool.length > 0) {
      return pickRandom(kidsPool);
    }
    return KIDS_PASSAGES[0];
  }

  const langPool = ALL_PASSAGES.filter((p) => p.language === language);
  const notSame = (arr: PassageItem[]) => {
    const filtered = excludeText ? arr.filter((p) => p.text !== excludeText) : arr;
    return filtered.length > 0 ? filtered : arr;
  };

  // 1. Exact language + topic + difficulty
  const exact = langPool.filter((p) => p.topic === topic && p.difficulty === difficulty);
  if (exact.length > 0) return pickRandom(notSame(exact));

  // 2. Exact language + topic
  const byTopic = langPool.filter((p) => p.topic === topic);
  if (byTopic.length > 0) return pickRandom(notSame(byTopic));

  // 3. Exact language + difficulty
  const byDifficulty = langPool.filter((p) => p.difficulty === difficulty);
  if (byDifficulty.length > 0) return pickRandom(notSame(byDifficulty));

  // 4. Any passage in the language
  if (langPool.length > 0) return pickRandom(notSame(langPool));

  return ENGLISH_US_PASSAGES[0];
}

/**
 * Ensures enough words exist for Words mode or long timed exams (e.g. 5, 10, 15 min).
 */
export function buildPassageForMode(
  primaryText: string,
  language: LanguageCode,
  topic: Topic,
  difficulty: Difficulty,
  minWords: number,
  exactWordCount?: number,
  kidsMode?: boolean
): string {
  const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
  let combined = clean(primaryText);
  let words = combined.split(' ');

  const pool =
    kidsMode && (language === 'en-US' || language === 'en-GB')
      ? KIDS_PASSAGES
      : ALL_PASSAGES.filter((p) => p.language === language);

  let guard = 0;
  const used = new Set<string>([combined]);
  while (words.length < minWords && pool.length > 0 && guard < 20) {
    guard++;
    const nextItem =
      pool.find((p) => p.topic === topic && !used.has(clean(p.text))) ||
      pool.find((p) => !used.has(clean(p.text))) ||
      pool[guard % pool.length];
    const nextClean = clean(nextItem.text);
    used.add(nextClean);
    combined = `${combined} ${nextClean}`;
    words = combined.split(' ');
  }

  if (exactWordCount && exactWordCount > 0) {
    return words.slice(0, exactWordCount).join(' ');
  }

  return combined;
}
