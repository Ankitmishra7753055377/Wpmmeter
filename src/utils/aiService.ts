import { LANGUAGE_MAP } from '../data/languages';
import { getOfflinePassage } from '../data/passages';
import {
  CoachFinding,
  CoachReport,
  Difficulty,
  IntervalSample,
  KeystrokeEvent,
  LanguageCode,
  Topic,
} from '../types/typing';

const GEMINI_ENDPOINT_BASE =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

function getClientGeminiKey(): string {
  try {
    const key = import.meta.env.VITE_GEMINI_API_KEY;
    if (!key || typeof key !== 'string') return '';
    const trimmed = key.trim();
    if (!trimmed || trimmed === 'MY_GEMINI_API_KEY') return '';
    return trimmed;
  } catch {
    return '';
  }
}

async function callGeminiClient(prompt: string, timeoutMs = 8500): Promise<string | null> {
  const apiKey = getClientGeminiKey();
  if (!apiKey) return null;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(
      `${GEMINI_ENDPOINT_BASE}?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.75,
            maxOutputTokens: 512,
          },
        }),
      }
    );

    if (!response.ok) return null;
    const data = await response.json();
    const text: string | undefined =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text || typeof text !== 'string') return null;
    return text.trim();
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export interface GeneratedPassageResponse {
  text: string;
  source: 'gemini' | 'offline';
}

/**
 * Generates a fresh natural passage via Gemini 2.5 Flash if VITE_GEMINI_API_KEY is available,
 * otherwise immediately and seamlessly serves a curated passage from the offline bank.
 */
export async function generatePassage(
  language: LanguageCode,
  topic: Topic,
  difficulty: Difficulty,
  excludeText?: string,
  kidsMode?: boolean
): Promise<GeneratedPassageResponse> {
  const langInfo = LANGUAGE_MAP[language];
  const audienceHint = kidsMode
    ? 'for young students aged 7 to 12 using simple, cheerful vocabulary and short sentences'
    : `at ${difficulty} typing difficulty`;

  const prompt = [
    `Write one natural, original typing practice passage in ${langInfo.name} (${langInfo.nativeName})`,
    `on the topic "${topic}" ${audienceHint}.`,
    'Length: 55 to 75 words as a single clean paragraph.',
    'Rules: Return ONLY plain text prose with standard punctuation. No title, no bullet points, no markdown, no quotation marks wrapping the whole text, no explanations.',
  ].join(' ');

  const aiRaw = await callGeminiClient(prompt);
  if (aiRaw) {
    const cleaned = aiRaw
      .replace(/^["'`]+|["'`]+$/g, '')
      .replace(/\r?\n+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (cleaned.split(' ').length >= 20) {
      return { text: cleaned, source: 'gemini' };
    }
  }

  const fallback = getOfflinePassage(language, topic, difficulty, excludeText, kidsMode);
  return { text: fallback.text, source: 'offline' };
}

interface TelemetrySummary {
  mistypedChars: Array<{ expected: string; count: number; commonWrong: string }>;
  mistypedWords: string[];
  slowTransitions: Array<{ pair: string; avgMs: number }>;
  slowWords: string[];
  pacingPattern: {
    label: string;
    detail: string;
    earlyWpm: number;
    midWpm: number;
    lateWpm: number;
  };
}

function analyzeKeystrokeTelemetry(
  passage: string,
  events: KeystrokeEvent[],
  intervalSamples: IntervalSample[],
  finalWpm: number
): TelemetrySummary {
  const words = passage.split(' ');
  const charErrors = new Map<string, { count: number; wrongs: Map<string, number> }>();
  const wordErrorCounts = new Map<number, number>();
  const transitionLatencies = new Map<string, number[]>();
  const wordLatencies = new Map<number, number[]>();

  for (const ev of events) {
    if (!ev.isCorrect && ev.expectedChar !== ' ') {
      const existing = charErrors.get(ev.expectedChar) || {
        count: 0,
        wrongs: new Map<string, number>(),
      };
      existing.count += 1;
      const wrongKey = ev.typedChar === ' ' ? 'Space' : ev.typedChar;
      existing.wrongs.set(wrongKey, (existing.wrongs.get(wrongKey) || 0) + 1);
      charErrors.set(ev.expectedChar, existing);

      wordErrorCounts.set(ev.wordIndex, (wordErrorCounts.get(ev.wordIndex) || 0) + 1);
    }

    // Track inter-key latency (ignore pauses > 2500ms as thinking breaks)
    if (ev.latencyMs > 30 && ev.latencyMs < 2500) {
      if (ev.prevChar && ev.prevChar !== ' ' && ev.expectedChar !== ' ') {
        const pair = `${ev.prevChar}${ev.expectedChar}`;
        const list = transitionLatencies.get(pair) || [];
        list.push(ev.latencyMs);
        transitionLatencies.set(pair, list);
      }
      const wList = wordLatencies.get(ev.wordIndex) || [];
      wList.push(ev.latencyMs);
      wordLatencies.set(ev.wordIndex, wList);
    }
  }

  const mistypedChars = Array.from(charErrors.entries())
    .map(([expected, info]) => {
      let commonWrong = '';
      let maxWrong = 0;
      info.wrongs.forEach((cnt, ch) => {
        if (cnt > maxWrong) {
          maxWrong = cnt;
          commonWrong = ch;
        }
      });
      return { expected, count: info.count, commonWrong };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const mistypedWords = Array.from(wordErrorCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([idx]) => words[idx])
    .filter((w): w is string => Boolean(w && w.length > 1))
    .slice(0, 5);

  const slowTransitions = Array.from(transitionLatencies.entries())
    .map(([pair, times]) => ({
      pair,
      avgMs: Math.round(times.reduce((a, b) => a + b, 0) / times.length),
    }))
    .sort((a, b) => b.avgMs - a.avgMs)
    .slice(0, 5);

  const slowWords = Array.from(wordLatencies.entries())
    .map(([idx, times]) => ({
      word: words[idx],
      avgMs: times.reduce((a, b) => a + b, 0) / times.length,
    }))
    .filter((item) => Boolean(item.word && item.word.length > 2))
    .sort((a, b) => b.avgMs - a.avgMs)
    .map((item) => item.word)
    .slice(0, 5);

  // Pacing pattern across early / middle / late thirds
  let earlyWpm = finalWpm;
  let midWpm = finalWpm;
  let lateWpm = finalWpm;

  if (intervalSamples.length >= 6) {
    const third = Math.floor(intervalSamples.length / 3);
    const avgSlice = (arr: IntervalSample[]) =>
      Math.round(arr.reduce((sum, s) => sum + s.wpm, 0) / Math.max(1, arr.length));
    earlyWpm = avgSlice(intervalSamples.slice(0, third));
    midWpm = avgSlice(intervalSamples.slice(third, third * 2));
    lateWpm = avgSlice(intervalSamples.slice(third * 2));
  }

  let label = 'Steady Pacing';
  let detail = `Your speed stayed balanced from start (${earlyWpm} WPM) through middle (${midWpm} WPM) to finish (${lateWpm} WPM).`;

  if (earlyWpm - lateWpm >= 6) {
    label = 'Late-Test Fatigue Drop';
    detail = `You started briskly at ${earlyWpm} WPM, then eased to ${lateWpm} WPM in the final third. A slightly calmer opening pace will preserve endurance.`;
  } else if (midWpm < earlyWpm - 5 && lateWpm > midWpm + 4) {
    label = 'Mid-Passage Dip & Recovery';
    detail = `Speed dipped to ${midWpm} WPM mid-test before recovering strongly to ${lateWpm} WPM at the finish.`;
  } else if (lateWpm - earlyWpm >= 5) {
    label = 'Strong Warm-Up Surge';
    detail = `You warmed up smoothly from ${earlyWpm} WPM early on to ${lateWpm} WPM in the closing stretch.`;
  }

  return {
    mistypedChars,
    mistypedWords,
    slowTransitions,
    slowWords,
    pacingPattern: { label, detail, earlyWpm, midWpm, lateWpm },
  };
}

function buildLocalPracticeDrill(
  language: LanguageCode,
  summary: TelemetrySummary,
  passage: string
): { drillPassage: string; drillFocusSummary: string } {
  const focusWords = Array.from(
    new Set([...summary.mistypedWords, ...summary.slowWords])
  )
    .map((w) => w.replace(/^[^\p{L}\p{M}]+|[^\p{L}\p{M}]+$/gu, ''))
    .filter((w) => w.length >= 2);

  const weakChars = summary.mistypedChars.map((m) => m.expected);

  // Pull words from the passage + offline bank in the same language that contain the weak chars
  const passageWords = passage
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);

  const offlineRef = getOfflinePassage(language, 'General', 'Medium').text.split(/\s+/);
  const candidatePool = Array.from(new Set([...passageWords, ...offlineRef]));

  const targetedFromPool =
    weakChars.length > 0
      ? candidatePool.filter((word) =>
          weakChars.some((ch) => word.toLowerCase().includes(ch.toLowerCase()))
        )
      : candidatePool;

  const drillWords: string[] = [];
  const seed = focusWords.length > 0 ? focusWords : targetedFromPool.slice(0, 8);

  // Interleave focus words with reinforcing words for ~36 words of realistic rhythm practice
  let i = 0;
  while (drillWords.length < 36) {
    if (seed.length > 0 && i % 2 === 0) {
      drillWords.push(seed[Math.floor(i / 2) % seed.length]);
    } else if (targetedFromPool.length > 0) {
      drillWords.push(targetedFromPool[i % targetedFromPool.length]);
    } else if (candidatePool.length > 0) {
      drillWords.push(candidatePool[i % candidatePool.length]);
    } else {
      break;
    }
    i++;
  }

  const focusLabel =
    focusWords.length > 0
      ? `Targeting weak words (${focusWords.slice(0, 4).join(', ')})`
      : weakChars.length > 0
      ? `Targeting key accuracy (${weakChars.slice(0, 4).join(', ')})`
      : `Targeting rhythm stability in ${LANGUAGE_MAP[language].name}`;

  return {
    drillPassage: drillWords.join(' '),
    drillFocusSummary: focusLabel,
  };
}

/**
 * Generates the post-test AI Coach Report:
 * - Always analyzes real per-keystroke timing, mistyped characters, substitutions, and pacing drops.
 * - Enhances narrative & custom drill with Gemini 2.5 Flash when VITE_GEMINI_API_KEY is available.
 * - Falls back seamlessly to the local deterministic analyzer when offline or without an API key.
 */
export async function generateCoachReport(params: {
  language: LanguageCode;
  passage: string;
  events: KeystrokeEvent[];
  intervalSamples: IntervalSample[];
  wpm: number;
  accuracy: number;
  consistency: number;
}): Promise<CoachReport> {
  const { language, passage, events, intervalSamples, wpm, accuracy, consistency } = params;
  const langInfo = LANGUAGE_MAP[language];
  const summary = analyzeKeystrokeTelemetry(passage, events, intervalSamples, wpm);
  const localDrill = buildLocalPracticeDrill(language, summary, passage);

  // Build deterministic local findings first (always ready & accurate)
  const finding1: CoachFinding =
    summary.mistypedChars.length > 0
      ? {
          title: 'Most Mistyped Characters & Words',
          metric: summary.mistypedChars
            .slice(0, 3)
            .map((m) => `"${m.expected}" (${m.count}x)`)
            .join(' · '),
          detail: `Highest error rate occurred on ${summary.mistypedChars
            .slice(0, 3)
            .map((m) => `'${m.expected}' (often struck '${m.commonWrong}')`)
            .join(', ')}${
            summary.mistypedWords.length > 0
              ? `, especially inside "${summary.mistypedWords.slice(0, 3).join('", "')}".`
              : '.'
          }`,
        }
      : {
          title: 'Most Mistyped Characters & Words',
          metric: `${accuracy}% Clean Accuracy`,
          detail:
            'Zero recurring character misses were detected in this session. Your finger placement remained disciplined across the passage.',
        };

  const finding2: CoachFinding =
    summary.slowTransitions.length > 0
      ? {
          title: 'Slowest Keys & Awkward Transitions',
          metric: summary.slowTransitions
            .slice(0, 3)
            .map((t) => `"${t.pair}" (${t.avgMs}ms)`)
            .join(' · '),
          detail: `Noticeable hesitation appeared on letter transitions ${summary.slowTransitions
            .slice(0, 3)
            .map((t) => `'${t.pair}' (${t.avgMs}ms)`)
            .join(', ')}${
            summary.slowWords.length > 0
              ? `, slowing down words like "${summary.slowWords.slice(0, 3).join('", "')}".`
              : '.'
          }`,
        }
      : {
          title: 'Slowest Keys & Awkward Transitions',
          metric: `${consistency}% Consistency`,
          detail:
            'Key-to-key intervals remained smooth with no severe hesitation spikes between consecutive letters.',
        };

  const finding3: CoachFinding = {
    title: 'Speed Drop & Pacing Pattern',
    metric: `${summary.pacingPattern.label} (${summary.pacingPattern.earlyWpm} → ${summary.pacingPattern.lateWpm} WPM)`,
    detail: summary.pacingPattern.detail,
  };

  // Attempt Gemini enhancement if VITE_GEMINI_API_KEY is configured
  const apiKey = getClientGeminiKey();
  if (apiKey) {
    const prompt = `You are a concise typing coach analyzing a completed ${langInfo.name} typing test.
Metrics: Net WPM=${wpm}, Accuracy=${accuracy}%, Consistency=${consistency}%.
Mistyped chars: ${JSON.stringify(summary.mistypedChars)}
Mistyped words: ${JSON.stringify(summary.mistypedWords)}
Slow letter transitions (ms): ${JSON.stringify(summary.slowTransitions)}
Slow words: ${JSON.stringify(summary.slowWords)}
Pacing: Early ${summary.pacingPattern.earlyWpm} WPM, Mid ${summary.pacingPattern.midWpm} WPM, Late ${summary.pacingPattern.lateWpm} WPM.

Return STRICT valid JSON only (no markdown fences) with this exact shape:
{
  "findings": [
    {"title": "Most Mistyped Characters & Words", "metric": "short metric", "detail": "1-2 actionable sentences"},
    {"title": "Slowest Keys & Awkward Transitions", "metric": "short metric", "detail": "1-2 actionable sentences"},
    {"title": "Speed Drop & Pacing Pattern", "metric": "short metric", "detail": "1-2 actionable sentences"}
  ],
  "drillFocusSummary": "short 6-10 word summary",
  "drillPassage": "A natural 35-45 word practice passage in ${langInfo.name} heavily featuring the user's weak characters, slow transitions, and mistyped words. Plain text only."
}`;

    const raw = await callGeminiClient(prompt, 9000);
    if (raw) {
      try {
        const jsonText = raw
          .replace(/^```json\s*/i, '')
          .replace(/^```\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        const parsed = JSON.parse(jsonText);
        if (
          Array.isArray(parsed?.findings) &&
          parsed.findings.length === 3 &&
          typeof parsed.drillPassage === 'string' &&
          parsed.drillPassage.trim().split(/\s+/).length >= 15
        ) {
          return {
            source: 'gemini',
            findings: [
              {
                title: String(parsed.findings[0].title || finding1.title),
                metric: String(parsed.findings[0].metric || finding1.metric),
                detail: String(parsed.findings[0].detail || finding1.detail),
              },
              {
                title: String(parsed.findings[1].title || finding2.title),
                metric: String(parsed.findings[1].metric || finding2.metric),
                detail: String(parsed.findings[1].detail || finding2.detail),
              },
              {
                title: String(parsed.findings[2].title || finding3.title),
                metric: String(parsed.findings[2].metric || finding3.metric),
                detail: String(parsed.findings[2].detail || finding3.detail),
              },
            ],
            drillPassage: parsed.drillPassage.replace(/\s+/g, ' ').trim(),
            drillFocusSummary: String(
              parsed.drillFocusSummary || localDrill.drillFocusSummary
            ),
          };
        }
      } catch {
        // Fall through cleanly to local telemetry report
      }
    }
  }

  return {
    source: 'local',
    findings: [finding1, finding2, finding3],
    drillPassage: localDrill.drillPassage,
    drillFocusSummary: localDrill.drillFocusSummary,
  };
}
