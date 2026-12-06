import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Globe,
  Keyboard,
  Loader2,
  Lock,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { DIFFICULTIES, LANGUAGE_MAP, LANGUAGES, TOPICS } from '../data/languages';
import { buildPassageForMode, getOfflinePassage } from '../data/passages';
import {
  BackspaceMode,
  CoachReport,
  Difficulty,
  ExamPresetConfig,
  HindiLayout,
  IntervalSample,
  KeystrokeEvent,
  LanguageCode,
  TestModeType,
  TestResult,
  TimeDurationSeconds,
  Topic,
  WordCountTarget,
} from '../types/typing';
import { generateCoachReport, generatePassage } from '../utils/aiService';
import {
  applyKrutiDevComposition,
  HINDI_LAYOUT_INFO,
  mapPhysicalKeyToHindi,
} from '../utils/hindiKeyboards';
import {
  computeAdaptiveDifficulty,
  loadAdaptiveMode,
  loadHistory,
  saveAdaptiveMode,
  saveTestResult,
} from '../utils/storage';
import { HindiKeyboardDiagram } from './HindiKeyboardDiagram';
import { ResultScreen } from './ResultScreen';

interface TypingEngineProps {
  defaultLanguage?: LanguageCode;
  allowedLanguages?: LanguageCode[];
  defaultTopic?: Topic;
  defaultDifficulty?: Difficulty;
  examPreset?: ExamPresetConfig;
  kidsMode?: boolean;
  onResultSaved?: (history: TestResult[]) => void;
}

const TIME_OPTIONS: { seconds: TimeDurationSeconds; label: string }[] = [
  { seconds: 60, label: '1 min' },
  { seconds: 120, label: '2 min' },
  { seconds: 180, label: '3 min' },
  { seconds: 300, label: '5 min' },
];

const WORD_OPTIONS: WordCountTarget[] = [25, 50];

const BACKSPACE_OPTIONS: { value: BackspaceMode; label: string }[] = [
  { value: 'full', label: 'Full' },
  { value: 'word-only', label: 'Word-only' },
  { value: 'disabled', label: 'Disabled (Exam)' },
];

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function TypingEngine({
  defaultLanguage = 'en-US',
  allowedLanguages,
  defaultTopic = 'General',
  defaultDifficulty = 'Medium',
  examPreset,
  kidsMode = false,
  onResultSaved,
}: TypingEngineProps) {
  const selectableLanguages = useMemo(() => {
    if (examPreset?.allowedLanguages) {
      return LANGUAGES.filter((l) => examPreset.allowedLanguages.includes(l.code));
    }
    if (allowedLanguages && allowedLanguages.length > 0) {
      return LANGUAGES.filter((l) => allowedLanguages.includes(l.code));
    }
    return LANGUAGES;
  }, [allowedLanguages, examPreset]);

  const [language, setLanguage] = useState<LanguageCode>(defaultLanguage);
  const [hindiLayout, setHindiLayout] = useState<HindiLayout>('krutidev');

  // Mode & rules
  const [modeType, setModeType] = useState<TestModeType>('time');
  const [timeDuration, setTimeDuration] = useState<TimeDurationSeconds>(
    examPreset ? examPreset.durationSeconds : 60
  );
  const [wordTarget, setWordTarget] = useState<WordCountTarget>(25);
  const [backspaceMode, setBackspaceMode] = useState<BackspaceMode>(
    examPreset ? examPreset.backspaceMode : 'full'
  );

  // AI Passage & Adaptive Mode controls
  const [topic, setTopic] = useState<Topic>(
    examPreset ? 'Exam' : kidsMode ? 'Stories' : defaultTopic
  );
  const [adaptiveMode, setAdaptiveMode] = useState<boolean>(() =>
    examPreset || kidsMode ? false : loadAdaptiveMode()
  );
  const [adaptiveBadge, setAdaptiveBadge] = useState<string>('');
  const [difficulty, setDifficulty] = useState<Difficulty>(() => {
    if (kidsMode) return 'Easy';
    if (!examPreset && loadAdaptiveMode()) {
      return computeAdaptiveDifficulty(loadHistory(), defaultDifficulty).difficulty;
    }
    return defaultDifficulty;
  });

  // Passage state
  const [passage, setPassage] = useState<string>(() => {
    const initial = getOfflinePassage(
      defaultLanguage,
      examPreset ? 'Exam' : kidsMode ? 'Stories' : defaultTopic,
      kidsMode ? 'Easy' : defaultDifficulty,
      undefined,
      kidsMode
    );
    const minWords = examPreset ? 180 : 65;
    return buildPassageForMode(
      initial.text,
      defaultLanguage,
      examPreset ? 'Exam' : kidsMode ? 'Stories' : defaultTopic,
      kidsMode ? 'Easy' : defaultDifficulty,
      minWords,
      undefined,
      kidsMode
    );
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [passageNotice, setPassageNotice] = useState<string>('');
  const [isDrillActive, setIsDrillActive] = useState(false);

  // Active Typing state
  const [status, setStatus] = useState<'idle' | 'running' | 'finished'>('idle');
  const [typed, setTyped] = useState<string>('');
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(
    examPreset ? examPreset.durationSeconds : 60
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Hindi keyboard visual feedback state
  const [pressedCode, setPressedCode] = useState<string | null>(null);
  const [shiftActive, setShiftActive] = useState<boolean>(false);
  const [pendingKrutiShortI, setPendingKrutiShortI] = useState<boolean>(false);

  // Result & AI Coach state
  const [finalResult, setFinalResult] = useState<TestResult | null>(null);
  const [coachReport, setCoachReport] = useState<CoachReport | null>(null);
  const [coachLoading, setCoachLoading] = useState<boolean>(false);

  // Refs for low-latency recording & scrolling
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const passageContainerRef = useRef<HTMLDivElement>(null);
  const activeCharRef = useRef<HTMLSpanElement>(null);
  const startTimeRef = useRef<number | null>(null);
  const lastKeyTimeRef = useRef<number | null>(null);
  const keystrokeEventsRef = useRef<KeystrokeEvent[]>([]);
  const intervalSamplesRef = useRef<IntervalSample[]>([]);
  const typedRef = useRef<string>('');
  const passageRef = useRef<string>(passage);
  const finishedRef = useRef<boolean>(false);
  const pendingShortIRef = useRef<boolean>(false);

  useEffect(() => {
    typedRef.current = typed;
  }, [typed]);

  useEffect(() => {
    passageRef.current = passage;
  }, [passage]);

  const langInfo = LANGUAGE_MAP[language];

  // Calculate adaptive badge on mount & when toggled
  useEffect(() => {
    if (adaptiveMode && !examPreset && !kidsMode) {
      const decision = computeAdaptiveDifficulty(loadHistory(), difficulty);
      setDifficulty(decision.difficulty);
      setAdaptiveBadge(decision.reason);
    } else {
      setAdaptiveBadge('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adaptiveMode]);

  const preparePassage = useCallback(
    (
      rawText: string,
      targetLang: LanguageCode,
      targetTopic: Topic,
      targetDiff: Difficulty,
      targetMode: TestModeType,
      targetDuration: TimeDurationSeconds,
      targetWords: WordCountTarget,
      keepExact = false
    ) => {
      if (keepExact) {
        return rawText.replace(/\s+/g, ' ').trim();
      }
      if (targetMode === 'words') {
        return buildPassageForMode(
          rawText,
          targetLang,
          targetTopic,
          targetDiff,
          targetWords,
          targetWords,
          kidsMode
        );
      }
      const minWords =
        targetDuration >= 600 ? 220 : targetDuration >= 180 ? 130 : 75;
      return buildPassageForMode(
        rawText,
        targetLang,
        targetTopic,
        targetDiff,
        minWords,
        undefined,
        kidsMode
      );
    },
    [kidsMode]
  );

  const resetSession = useCallback(
    (nextPassage?: string, focusAfter = true, customDrill = false) => {
      finishedRef.current = false;
      startTimeRef.current = null;
      lastKeyTimeRef.current = null;
      keystrokeEventsRef.current = [];
      intervalSamplesRef.current = [];
      pendingShortIRef.current = false;
      setPendingKrutiShortI(false);
      setTyped('');
      typedRef.current = '';
      setStatus('idle');
      setElapsedSeconds(0);
      setTimeLeft(examPreset ? examPreset.durationSeconds : timeDuration);
      setFinalResult(null);
      setCoachReport(null);
      setCoachLoading(false);
      setIsDrillActive(customDrill);
      if (nextPassage !== undefined) {
        setPassage(nextPassage);
        passageRef.current = nextPassage;
      }
      if (passageContainerRef.current) {
        passageContainerRef.current.scrollTop = 0;
      }
      if (focusAfter) {
        window.setTimeout(() => inputRef.current?.focus(), 20);
      }
    },
    [examPreset, timeDuration]
  );

  // Load fresh offline passage when language, mode, duration, word target, or difficulty changes
  const loadFreshOfflinePassage = useCallback(
    (
      nextLang = language,
      nextTopic = topic,
      nextDiff = difficulty,
      nextMode = modeType,
      nextDur = timeDuration,
      nextWords = wordTarget
    ) => {
      const picked = getOfflinePassage(
        nextLang,
        nextTopic,
        nextDiff,
        passageRef.current,
        kidsMode
      );
      const built = preparePassage(
        picked.text,
        nextLang,
        nextTopic,
        nextDiff,
        nextMode,
        nextDur,
        nextWords
      );
      setPassageNotice('');
      resetSession(built, true, false);
    },
    [difficulty, kidsMode, language, modeType, preparePassage, resetSession, timeDuration, topic, wordTarget]
  );

  // AI Passage Generator handler
  const handleGenerateAiPassage = async () => {
    setIsGenerating(true);
    setPassageNotice('');
    try {
      const res = await generatePassage(
        language,
        topic,
        difficulty,
        passageRef.current,
        kidsMode
      );
      const built = preparePassage(
        res.text,
        language,
        topic,
        difficulty,
        modeType,
        timeDuration,
        wordTarget
      );
      setPassageNotice(
        res.source === 'gemini'
          ? 'Fresh AI passage generated'
          : 'Loaded curated offline passage'
      );
      resetSession(built, true, false);
    } finally {
      setIsGenerating(false);
    }
  };

  // Auto-focus typing input on initial mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Compute live metrics
  const { correctChars, incorrectChars } = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === passage[i]) {
        correct++;
      } else {
        incorrect++;
      }
    }
    return { correctChars: correct, incorrectChars: incorrect };
  }, [typed, passage]);

  const liveAccuracy =
    typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;

  const liveWpm = useMemo(() => {
    if (status === 'idle' || elapsedSeconds <= 0) return 0;
    const mins = elapsedSeconds / 60;
    return Math.max(0, Math.round(correctChars / 5 / mins));
  }, [correctChars, elapsedSeconds, status]);

  const totalWordsInPassage = useMemo(
    () => passage.trim().split(/\s+/).filter(Boolean).length,
    [passage]
  );

  const completedWordsCount = useMemo(() => {
    if (!typed) return 0;
    const trimmed = typed.trim();
    if (!trimmed) return 0;
    const spaces = (typed.match(/ /g) || []).length;
    if (typed.length >= passage.length) return totalWordsInPassage;
    return Math.min(totalWordsInPassage, spaces);
  }, [passage.length, totalWordsInPassage, typed]);

  // Finish test & compute final stats + AI Coach Report
  const finishTest = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setStatus('finished');

    const now = Date.now();
    const actualElapsedSec = startTimeRef.current
      ? Math.max(1, Math.round((now - startTimeRef.current) / 1000))
      : Math.max(1, elapsedSeconds);
    const elapsedMin = actualElapsedSec / 60;

    const currentTyped = typedRef.current;
    const currentPassage = passageRef.current;
    let finalCorrect = 0;
    let finalIncorrect = 0;
    for (let i = 0; i < currentTyped.length; i++) {
      if (currentTyped[i] === currentPassage[i]) {
        finalCorrect++;
      } else {
        finalIncorrect++;
      }
    }

    const netWpm = Math.max(0, Math.round(finalCorrect / 5 / elapsedMin));
    const rawWpm = Math.max(0, Math.round(currentTyped.length / 5 / elapsedMin));
    const accuracy =
      currentTyped.length > 0
        ? Math.round((finalCorrect / currentTyped.length) * 100)
        : 100;

    // Consistency score from interval WPM stability
    const samples = intervalSamplesRef.current;
    let consistency = 100;
    if (samples.length >= 3) {
      const values = samples.map((s) => s.wpm);
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      if (mean > 0) {
        const variance =
          values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
        const stdDev = Math.sqrt(variance);
        const cv = stdDev / mean;
        consistency = Math.round(Math.max(15, Math.min(100, (1 - cv) * 100)));
      } else {
        consistency = 0;
      }
    } else if (keystrokeEventsRef.current.length >= 4) {
      const latencies = keystrokeEventsRef.current
        .map((e) => e.latencyMs)
        .filter((l) => l > 20 && l < 2000);
      if (latencies.length >= 3) {
        const mean = latencies.reduce((a, b) => a + b, 0) / latencies.length;
        const variance =
          latencies.reduce((sum, v) => sum + (v - mean) ** 2, 0) / latencies.length;
        const cv = Math.sqrt(variance) / Math.max(1, mean);
        consistency = Math.round(Math.max(25, Math.min(100, (1 - cv * 0.65) * 100)));
      }
    }

    const effectiveDuration = examPreset ? examPreset.durationSeconds : timeDuration;
    const modeLabel = examPreset
      ? `${examPreset.durationLabel} Exam`
      : isDrillActive
      ? 'AI Practice Drill'
      : modeType === 'time'
      ? `${Math.round(effectiveDuration / 60)} min`
      : `${wordTarget} words`;

    const resultObj: TestResult = {
      id: `${now}-${Math.random().toString(36).slice(2, 7)}`,
      wpm: netWpm,
      rawWpm,
      accuracy,
      consistency,
      correctChars: finalCorrect,
      incorrectChars: finalIncorrect,
      totalChars: currentTyped.length,
      language,
      languageName: LANGUAGE_MAP[language].name,
      hindiLayout: language === 'hi' ? hindiLayout : undefined,
      modeType: examPreset ? 'time' : modeType,
      modeLabel,
      backspaceMode: examPreset ? examPreset.backspaceMode : backspaceMode,
      durationSeconds: actualElapsedSec,
      difficulty,
      topic,
      date: new Date(now).toISOString(),
      examName: examPreset?.name,
    };

    setFinalResult(resultObj);
    const updatedHistory = saveTestResult(resultObj);
    onResultSaved?.(updatedHistory);

    // Update Adaptive Mode recommendation for next test
    if (adaptiveMode && !examPreset && !kidsMode) {
      const decision = computeAdaptiveDifficulty(updatedHistory, difficulty);
      setDifficulty(decision.difficulty);
      setAdaptiveBadge(decision.reason);
    }

    // Generate AI Coach Report
    setCoachLoading(true);
    generateCoachReport({
      language,
      passage: currentPassage,
      events: keystrokeEventsRef.current,
      intervalSamples: intervalSamplesRef.current,
      wpm: netWpm,
      accuracy,
      consistency,
    })
      .then((report) => setCoachReport(report))
      .finally(() => setCoachLoading(false));
  }, [
    adaptiveMode,
    backspaceMode,
    difficulty,
    elapsedSeconds,
    examPreset,
    hindiLayout,
    isDrillActive,
    kidsMode,
    language,
    modeType,
    onResultSaved,
    timeDuration,
    topic,
    wordTarget,
  ]);

  // Countdown & interval WPM sampling timer
  useEffect(() => {
    if (status !== 'running') return;

    const timer = window.setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setElapsedSeconds(elapsed);

      // Record interval WPM sample for Consistency & Pacing analysis
      if (elapsed > 0) {
        const curTyped = typedRef.current;
        const curPassage = passageRef.current;
        let ok = 0;
        for (let i = 0; i < curTyped.length; i++) {
          if (curTyped[i] === curPassage[i]) ok++;
        }
        const instantWpm = Math.max(0, Math.round(ok / 5 / (elapsed / 60)));
        intervalSamplesRef.current.push({ second: elapsed, wpm: instantWpm });
      }

      if (modeType === 'time' && !isDrillActive) {
        const totalDur = examPreset ? examPreset.durationSeconds : timeDuration;
        const remaining = totalDur - elapsed;
        setTimeLeft(Math.max(0, remaining));
        if (remaining <= 0) {
          finishTest();
        }
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [examPreset, finishTest, isDrillActive, modeType, status, timeDuration]);

  // Smooth auto-scroll passage container as lines are completed
  useEffect(() => {
    const container = passageContainerRef.current;
    const activeEl = activeCharRef.current;
    if (!container || !activeEl) return;

    const elTop = activeEl.offsetTop;
    const targetScroll = Math.max(0, elTop - container.clientHeight * 0.36);
    container.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  }, [typed.length]);

  // Seamless passage extension in Time mode so fast typists never hit the end
  useEffect(() => {
    if (status !== 'running' || modeType !== 'time' || isDrillActive) return;
    if (passage.length - typed.length < 90) {
      const extra = getOfflinePassage(
        language,
        topic,
        difficulty,
        passage.slice(-200),
        kidsMode
      );
      setPassage((prev) => `${prev} ${extra.text.replace(/\s+/g, ' ').trim()}`);
    }
  }, [difficulty, isDrillActive, kidsMode, language, modeType, passage, status, topic, typed.length]);

  // Core helper to append typed character(s) and record keystroke telemetry
  const applyTypedUpdate = useCallback(
    (nextTyped: string) => {
      if (finishedRef.current) return;

      const prevTyped = typedRef.current;
      const effectiveBackspace = examPreset ? examPreset.backspaceMode : backspaceMode;

      // Enforce backspace restrictions
      if (nextTyped.length < prevTyped.length) {
        if (effectiveBackspace === 'disabled') {
          return;
        }
        if (effectiveBackspace === 'word-only') {
          const lastSpaceIdx = prevTyped.lastIndexOf(' ');
          if (lastSpaceIdx !== -1 && nextTyped.length <= lastSpaceIdx) {
            return;
          }
        }
      }

      // Start timer on very first keystroke
      const now = Date.now();
      if (status === 'idle' && nextTyped.length > 0) {
        startTimeRef.current = now;
        lastKeyTimeRef.current = now;
        setStatus('running');
      }

      // Record newly added characters for AI Coach telemetry
      if (nextTyped.length > prevTyped.length) {
        const added = nextTyped.slice(prevTyped.length);
        const curPassage = passageRef.current;
        for (let offset = 0; offset < added.length; offset++) {
          const idx = prevTyped.length + offset;
          const typedChar = added[offset];
          const expectedChar = curPassage[idx] ?? '';
          const latencyMs = lastKeyTimeRef.current ? now - lastKeyTimeRef.current : 0;
          lastKeyTimeRef.current = now;
          const wordIndex = curPassage.slice(0, idx).split(' ').length - 1;
          const prevChar = idx > 0 ? curPassage[idx - 1] : '';

          keystrokeEventsRef.current.push({
            timestamp: now,
            latencyMs,
            expectedChar,
            typedChar,
            isCorrect: typedChar === expectedChar,
            index: idx,
            wordIndex,
            prevChar,
          });
        }
      }

      const capped = nextTyped.slice(0, passageRef.current.length);
      setTyped(capped);
      typedRef.current = capped;

      // Finish immediately in Words mode or AI Drill when passage completes
      if (
        (modeType === 'words' || isDrillActive) &&
        capped.length >= passageRef.current.length
      ) {
        finishTest();
      }
    },
    [backspaceMode, examPreset, finishTest, isDrillActive, modeType, status]
  );

  // Insert Devanagari character(s) from physical Hindi layout or virtual keyboard click
  const insertHindiInput = useCallback(
    (mapped: string) => {
      const curTyped = typedRef.current;
      const curPassage = passageRef.current;
      const curIdx = curTyped.length;

      if (language === 'hi' && hindiLayout === 'krutidev') {
        // Smart Kruti Dev chhoti 'i' (f -> ि) reordering for Remington muscle memory
        if (mapped === 'ि') {
          if (curPassage[curIdx] === 'ि') {
            applyTypedUpdate(curTyped + 'ि');
            return;
          }
          if (curPassage[curIdx + 1] === 'ि') {
            pendingShortIRef.current = true;
            setPendingKrutiShortI(true);
            return;
          }
        }

        if (pendingShortIRef.current) {
          pendingShortIRef.current = false;
          setPendingKrutiShortI(false);
          applyTypedUpdate(curTyped + mapped + 'ि');
          return;
        }

        const composed = applyKrutiDevComposition(curTyped, mapped);
        applyTypedUpdate(composed);
        return;
      }

      applyTypedUpdate(curTyped + mapped);
    },
    [applyTypedUpdate, hindiLayout, language]
  );

  // Physical keyDown interception (backspace rules + Hindi Inscript/Kruti Dev + keyboard diagram highlight)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Shift') {
      setShiftActive(true);
    }

    // Visual pressed-key flash for Hindi keyboard diagram
    if (language === 'hi') {
      setPressedCode(e.code);
      window.setTimeout(() => {
        setPressedCode((cur) => (cur === e.code ? null : cur));
      }, 140);
    }

    // Ignore browser shortcuts (Ctrl/Cmd/Alt)
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const effectiveBackspace = examPreset ? examPreset.backspaceMode : backspaceMode;

    // Backspace / Delete enforcement
    if (e.key === 'Backspace' || e.key === 'Delete') {
      if (effectiveBackspace === 'disabled') {
        e.preventDefault();
        return;
      }
      if (e.key === 'Delete') {
        e.preventDefault();
        return;
      }
      if (pendingShortIRef.current) {
        e.preventDefault();
        pendingShortIRef.current = false;
        setPendingKrutiShortI(false);
        return;
      }
      if (effectiveBackspace === 'word-only') {
        const lastSpace = typedRef.current.lastIndexOf(' ');
        if (lastSpace !== -1 && typedRef.current.length - 1 <= lastSpace) {
          e.preventDefault();
          return;
        }
      }
      // For Inscript / Kruti Dev, handle backspace deterministically
      if (language === 'hi' && hindiLayout !== 'mangal') {
        e.preventDefault();
        if (typedRef.current.length > 0) {
          applyTypedUpdate(typedRef.current.slice(0, -1));
        }
      }
      return;
    }

    // Prevent Enter from inserting newlines
    if (e.key === 'Enter') {
      e.preventDefault();
      return;
    }

    // Hindi physical QWERTY mapping for Inscript & Kruti Dev
    if (language === 'hi' && hindiLayout !== 'mangal') {
      const mapped = mapPhysicalKeyToHindi(e.code, e.shiftKey, hindiLayout);
      if (mapped !== null) {
        e.preventDefault();
        insertHindiInput(mapped);
      }
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Shift') {
      setShiftActive(false);
    }
  };

  // Kids mode encouraging milestone badge
  const kidsMilestone = useMemo(() => {
    if (!kidsMode || status === 'idle') return null;
    const progressPct = Math.round((typed.length / Math.max(1, passage.length)) * 100);
    if (progressPct >= 80) return { label: 'Almost There, Champion!', color: 'text-[#00D4A1]' };
    if (progressPct >= 50) return { label: 'Halfway Superstar!', color: 'text-[#3080FF]' };
    if (progressPct >= 20) return { label: 'Awesome Rhythm!', color: 'text-[#F99C00]' };
    return { label: 'Great Start — Keep Going!', color: 'text-[#00D4A1]' };
  }, [kidsMode, passage.length, status, typed.length]);

  const handleStartPersonalDrill = (drillText: string) => {
    setPassageNotice('Personal AI Drill loaded');
    resetSession(drillText, true, true);
  };

  if (status === 'finished' && finalResult) {
    return (
      <ResultScreen
        result={finalResult}
        coachReport={coachReport}
        coachLoading={coachLoading}
        onRestart={() => resetSession(passage, true, isDrillActive)}
        onNewPassage={() => loadFreshOfflinePassage()}
        onStartDrill={handleStartPersonalDrill}
      />
    );
  }

  const nextExpectedChar = passage[typed.length];

  return (
    <div className="space-y-4">
      {/* Exam Preset Lock Banner */}
      {examPreset && (
        <div className="wpm-card rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-[#F99C00]/40 dark:border-[#F99C00]/35">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#F99C00]/15 text-[#F99C00] flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#F99C00]">
                Official Exam Rules Locked — {examPreset.name}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {examPreset.lockBadgeText}
              </div>
            </div>
          </div>
          <div className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
            {examPreset.durationLabel} · {examPreset.backspaceRuleLabel}
          </div>
        </div>
      )}

      {/* Top Controls Bar: Language, Mode, Duration, Backspace */}
      <div className="wpm-card rounded-xl p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#3080FF] shrink-0" />
            <label htmlFor="language-select" className="sr-only">
              Select Language
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => {
                const nextLang = e.target.value as LanguageCode;
                setLanguage(nextLang);
                loadFreshOfflinePassage(nextLang, topic, difficulty, modeType, timeDuration, wordTarget);
              }}
              className="rounded-lg border border-slate-200 dark:border-white/[0.12] bg-slate-50 dark:bg-[#18181F] px-3 py-1.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3080FF] cursor-pointer"
            >
              {selectableLanguages.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.name}
                  {opt.nativeName !== opt.name ? ` (${opt.nativeName})` : ''}
                </option>
              ))}
            </select>
            {langInfo.rtl && (
              <span className="text-xs font-semibold text-[#00D4A1]">RTL Active</span>
            )}
          </div>

          {/* Mode & Duration Selector (Hidden/Locked in Exam Preset) */}
          {!examPreset ? (
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#18181F] border border-slate-200/80 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => {
                    setModeType('time');
                    loadFreshOfflinePassage(language, topic, difficulty, 'time', timeDuration, wordTarget);
                  }}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    modeType === 'time'
                      ? 'bg-[#3080FF] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Time
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModeType('words');
                    loadFreshOfflinePassage(language, topic, difficulty, 'words', timeDuration, wordTarget);
                  }}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    modeType === 'words'
                      ? 'bg-[#3080FF] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Words
                </button>
              </div>

              {modeType === 'time' ? (
                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#18181F] border border-slate-200/80 dark:border-white/[0.08]">
                  {TIME_OPTIONS.map((opt) => (
                    <button
                      key={opt.seconds}
                      type="button"
                      onClick={() => {
                        setTimeDuration(opt.seconds);
                        setTimeLeft(opt.seconds);
                        loadFreshOfflinePassage(language, topic, difficulty, 'time', opt.seconds, wordTarget);
                      }}
                      className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        timeDuration === opt.seconds
                          ? 'bg-white dark:bg-[#242430] text-[#3080FF] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#18181F] border border-slate-200/80 dark:border-white/[0.08]">
                  {WORD_OPTIONS.map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => {
                        setWordTarget(count);
                        loadFreshOfflinePassage(language, topic, difficulty, 'words', timeDuration, count);
                      }}
                      className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        wordTarget === count
                          ? 'bg-white dark:bg-[#242430] text-[#3080FF] shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {count} words
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <Lock className="w-3.5 h-3.5 text-[#F99C00]" />
              <span>Duration Locked: {examPreset.durationLabel}</span>
            </div>
          )}

          {/* Backspace Mode Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Backspace:
            </span>
            {examPreset ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F99C00]/12 border border-[#F99C00]/30 text-xs font-semibold text-[#F99C00]">
                <Lock className="w-3 h-3" />
                {examPreset.backspaceRuleLabel}
              </span>
            ) : (
              <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#18181F] border border-slate-200/80 dark:border-white/[0.08]">
                {BACKSPACE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setBackspaceMode(opt.value)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      backspaceMode === opt.value
                        ? opt.value === 'disabled'
                          ? 'bg-[#F99C00] text-[#050507]'
                          : 'bg-white dark:bg-[#242430] text-[#00D4A1] shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Hindi Keyboard Layout Switcher (Visible whenever Hindi is active) */}
        {language === 'hi' && (
          <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Keyboard className="w-4 h-4 text-[#00D4A1]" />
              <span>Hindi Keyboard Mode:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['mangal', 'inscript', 'krutidev'] as HindiLayout[]).map((layoutKey) => {
                const info = HINDI_LAYOUT_INFO[layoutKey];
                const active = hindiLayout === layoutKey;
                return (
                  <button
                    key={layoutKey}
                    type="button"
                    onClick={() => {
                      setHindiLayout(layoutKey);
                      pendingShortIRef.current = false;
                      setPendingKrutiShortI(false);
                      inputRef.current?.focus();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#3080FF] text-white border-[#3080FF]'
                        : 'border-slate-200 dark:border-white/[0.1] bg-slate-50 dark:bg-[#18181F] text-slate-700 dark:text-slate-300 hover:border-[#3080FF]/50'
                    }`}
                  >
                    {info.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* AI Passage Generator & Adaptive Mode Row */}
        <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="topic-select"
                className="text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                Topic:
              </label>
              <select
                id="topic-select"
                value={topic}
                onChange={(e) => {
                  const nextTopic = e.target.value as Topic;
                  setTopic(nextTopic);
                  loadFreshOfflinePassage(language, nextTopic, difficulty, modeType, timeDuration, wordTarget);
                }}
                className="rounded-lg border border-slate-200 dark:border-white/[0.12] bg-slate-50 dark:bg-[#18181F] px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3080FF] cursor-pointer"
              >
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label
                htmlFor="difficulty-select"
                className="text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                Difficulty:
              </label>
              <select
                id="difficulty-select"
                value={difficulty}
                disabled={adaptiveMode}
                onChange={(e) => {
                  const nextDiff = e.target.value as Difficulty;
                  setDifficulty(nextDiff);
                  loadFreshOfflinePassage(language, topic, nextDiff, modeType, timeDuration, wordTarget);
                }}
                className="rounded-lg border border-slate-200 dark:border-white/[0.12] bg-slate-50 dark:bg-[#18181F] px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3080FF] disabled:opacity-60 cursor-pointer"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleGenerateAiPassage}
              disabled={isGenerating}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#3080FF] hover:bg-[#256FE6] text-white text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              {isGenerating ? 'Generating...' : 'Generate AI Passage'}
            </button>
          </div>

          {/* Adaptive Mode Switch */}
          {!examPreset && !kidsMode && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                role="switch"
                aria-checked={adaptiveMode}
                onClick={() => {
                  const next = !adaptiveMode;
                  setAdaptiveMode(next);
                  saveAdaptiveMode(next);
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <span
                  className={`w-9 h-5 rounded-full relative transition-colors duration-200 ${
                    adaptiveMode ? 'bg-[#00D4A1]' : 'bg-slate-300 dark:bg-white/15'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
                      adaptiveMode ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </span>
                <span>Adaptive Mode</span>
              </button>
            </div>
          )}
        </div>

        {/* Adaptive Mode Adjustment Explanation / Passage Status */}
        {(adaptiveBadge || passageNotice || isDrillActive) && (
          <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
            {adaptiveBadge && (
              <span className="inline-flex items-center gap-1.5 text-[#00D4A1] font-medium">
                <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                {adaptiveBadge}
              </span>
            )}
            {passageNotice && (
              <span className="text-slate-500 dark:text-slate-400">
                {passageNotice}
              </span>
            )}
            {isDrillActive && (
              <span className="text-[#3080FF] font-semibold">
                Personal AI Drill Active — complete the passage to finish
              </span>
            )}
          </div>
        )}
      </div>

      {/* Live Telemetry Bar */}
      <div className="wpm-card rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6 sm:gap-10">
          <div>
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Live Net WPM
            </div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#3080FF]">
              {liveWpm}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Live Accuracy
            </div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-extrabold text-[#00D4A1]">
              {liveAccuracy}%
            </div>
          </div>

          <div>
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {modeType === 'time' && !isDrillActive ? 'Time Remaining' : 'Word Progress'}
            </div>
            <div
              className={`font-mono tabular-nums text-2xl sm:text-3xl font-extrabold ${
                modeType === 'time' && !isDrillActive && timeLeft <= 10 && status === 'running'
                  ? 'text-[#EF4444]'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {modeType === 'time' && !isDrillActive
                ? formatTime(timeLeft)
                : `${completedWordsCount} / ${totalWordsInPassage}`}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {kidsMilestone && (
            <span className={`inline-flex items-center gap-1.5 text-sm font-bold ${kidsMilestone.color}`}>
              <Award className="w-4 h-4" />
              {kidsMilestone.label}
            </span>
          )}

          {pendingKrutiShortI && (
            <span className="text-xs font-semibold text-[#F99C00]">
              ि queued — type consonant
            </span>
          )}

          <button
            type="button"
            onClick={() => resetSession(passage, true, isDrillActive)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/[0.12] bg-slate-50 dark:bg-[#18181F] hover:border-[#3080FF]/50 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Raised Typing Card */}
      <div
        onClick={() => inputRef.current?.focus()}
        className={`wpm-card rounded-2xl p-6 sm:p-8 relative cursor-text transition-all ${
          isFocused
            ? 'ring-2 ring-[#3080FF]/45 border-[#3080FF]/50'
            : 'hover:border-[#3080FF]/35'
        }`}
      >
        {/* Offscreen accessible textarea supporting IME (Mangal/Arabic/Urdu/Bengali) + Mobile + Desktop */}
        <textarea
          ref={inputRef}
          value={typed}
          onChange={(e) => {
            // In Hindi Inscript/Kruti Dev, physical keys are handled in onKeyDown;
            // still allow mobile virtual keyboards or paste fallback cleanly if input changed
            if (language === 'hi' && hindiLayout !== 'mangal') {
              return;
            }
            applyTypedUpdate(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onPaste={(e) => e.preventDefault()}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Typing test input"
          className="sr-only"
        />

        {/* Start Prompt / Focus Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
          {status === 'idle' ? (
            <span className="font-medium text-[#3080FF]">
              {isFocused
                ? 'Ready — start typing now. Timer begins on your very first keystroke.'
                : 'Click inside this card and start typing — timer starts on your first keystroke.'}
            </span>
          ) : (
            <span className="text-slate-500 dark:text-slate-400">
              {isFocused ? 'Typing in progress…' : 'Paused focus — click here to resume typing'}
            </span>
          )}

          {(examPreset?.backspaceMode === 'disabled' || backspaceMode === 'disabled') && (
            <span className="inline-flex items-center gap-1 text-[#F99C00] font-semibold">
              <ShieldAlert className="w-3.5 h-3.5" />
              Backspace Disabled
            </span>
          )}
        </div>

        {/* Scrollable Passage Viewport */}
        <div
          ref={passageContainerRef}
          dir={langInfo.rtl ? 'rtl' : 'ltr'}
          className={`passage-scroll relative overflow-y-auto select-none leading-relaxed tracking-wide ${
            langInfo.fontClass
          } ${
            kidsMode
              ? 'max-h-[240px] text-2xl sm:text-[28px] leading-[1.85]'
              : language === 'ur'
              ? 'max-h-[260px] text-2xl sm:text-[26px]'
              : language === 'hi' || language === 'bn' || language === 'ar'
              ? 'max-h-[220px] text-xl sm:text-2xl leading-[2]'
              : 'max-h-[210px] text-lg sm:text-[22px] leading-[1.85]'
          }`}
        >
          {passage.split('').map((char, idx) => {
            const isTyped = idx < typed.length;
            const isCurrent = idx === typed.length;
            const isCorrect = isTyped && typed[idx] === char;
            const isIncorrect = isTyped && typed[idx] !== char;

            let charClass = 'text-slate-400 dark:text-slate-500';
            if (isCorrect) {
              charClass = 'text-[#00D4A1]';
            } else if (isIncorrect) {
              charClass =
                'text-[#EF4444] bg-[#EF4444]/15 rounded-[3px]';
            } else if (isCurrent) {
              charClass =
                'text-slate-900 dark:text-white bg-[#3080FF]/20 rounded-[3px] relative';
            }

            return (
              <span
                key={idx}
                ref={isCurrent ? activeCharRef : undefined}
                className={`${charClass} transition-colors duration-75`}
              >
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className={`typing-caret absolute top-0.5 bottom-0.5 w-[2.5px] bg-[#3080FF] rounded-full ${
                      langInfo.rtl ? 'right-0' : 'left-0'
                    }`}
                  />
                )}
                {char === ' ' && isIncorrect ? '·' : char}
              </span>
            );
          })}
        </div>

        {/* Bottom Progress Hairline */}
        <div className="mt-5 h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-white/[0.06] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#3080FF] to-[#00D4A1] transition-all duration-150"
            style={{
              width: `${Math.min(
                100,
                Math.round((typed.length / Math.max(1, passage.length)) * 100)
              )}%`,
            }}
          />
        </div>
      </div>

      {/* Interactive On-Screen Hindi Keyboard Diagram (Rendered whenever Hindi is active) */}
      {language === 'hi' && (
        <HindiKeyboardDiagram
          layout={hindiLayout}
          nextChar={nextExpectedChar}
          pressedCode={pressedCode}
          shiftActive={shiftActive}
          onVirtualKeyPress={(ch) => {
            inputRef.current?.focus();
            insertHindiInput(ch);
          }}
        />
      )}
    </div>
  );
}
