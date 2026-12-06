import { Difficulty, TestResult } from '../types/typing';

const HISTORY_KEY = 'wpmmeter_history';
const THEME_KEY = 'wpmmeter_theme';
const ADAPTIVE_KEY = 'wpmmeter_adaptive';
const MAX_HISTORY_ITEMS = 100;

export function loadHistory(): TestResult[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTestResult(result: TestResult): TestResult[] {
  const existing = loadHistory();
  const updated = [...existing, result].slice(-MAX_HISTORY_ITEMS);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
}

export function loadTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: 'dark' | 'light'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

export function loadAdaptiveMode(): boolean {
  try {
    return localStorage.getItem(ADAPTIVE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveAdaptiveMode(enabled: boolean): void {
  try {
    localStorage.setItem(ADAPTIVE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore
  }
}

export interface AdaptiveDecision {
  difficulty: Difficulty;
  adjusted: 'up' | 'down' | 'steady';
  reason: string;
}

/**
 * Inspects previous test results in localStorage and dynamically adjusts difficulty:
 * - Easy -> Medium -> Hard when accuracy >= 94% and WPM improves (or exceeds recent baseline)
 * - Steps down a level if accuracy falls below 88%
 */
export function computeAdaptiveDifficulty(
  history: TestResult[],
  fallbackDifficulty: Difficulty = 'Medium'
): AdaptiveDecision {
  if (history.length === 0) {
    return {
      difficulty: fallbackDifficulty,
      adjusted: 'steady',
      reason: 'Adaptive Mode ready — complete your first test to calibrate difficulty.',
    };
  }

  const latest = history[history.length - 1];
  const previous = history.length >= 2 ? history[history.length - 2] : null;
  const currentLevel: Difficulty = latest.difficulty || fallbackDifficulty;

  // Step down if accuracy < 88%
  if (latest.accuracy < 88) {
    const nextLevel: Difficulty =
      currentLevel === 'Hard' ? 'Medium' : 'Easy';
    if (nextLevel !== currentLevel) {
      return {
        difficulty: nextLevel,
        adjusted: 'down',
        reason: `Stepped down to ${nextLevel} (last accuracy ${latest.accuracy}% < 88%) to rebuild precision.`,
      };
    }
    return {
      difficulty: 'Easy',
      adjusted: 'steady',
      reason: `Keeping Easy difficulty (last accuracy ${latest.accuracy}% < 88%) for clean accuracy focus.`,
    };
  }

  // Step up if accuracy >= 94% and WPM improved (or strong first run >= 35 WPM)
  const wpmImproved = previous ? latest.wpm >= previous.wpm : latest.wpm >= 35;
  if (latest.accuracy >= 94 && wpmImproved) {
    const nextLevel: Difficulty =
      currentLevel === 'Easy' ? 'Medium' : 'Hard';
    if (nextLevel !== currentLevel) {
      return {
        difficulty: nextLevel,
        adjusted: 'up',
        reason: `Leveled up to ${nextLevel} (${latest.accuracy}% accuracy & ${latest.wpm} WPM improvement).`,
      };
    }
    return {
      difficulty: 'Hard',
      adjusted: 'steady',
      reason: `Holding Hard difficulty (${latest.accuracy}% accuracy at ${latest.wpm} WPM).`,
    };
  }

  return {
    difficulty: currentLevel,
    adjusted: 'steady',
    reason: `Holding ${currentLevel} difficulty (last run: ${latest.wpm} WPM, ${latest.accuracy}% accuracy).`,
  };
}
