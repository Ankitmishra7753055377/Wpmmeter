import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  RefreshCw,
  Shuffle,
  Sparkles,
  Target,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { CoachReport, TestResult } from '../types/typing';
import { downloadResultCardPng } from '../utils/resultCardCanvas';

interface ResultScreenProps {
  result: TestResult;
  coachReport: CoachReport | null;
  coachLoading: boolean;
  onRestart: () => void;
  onNewPassage: () => void;
  onStartDrill: (drillText: string) => void;
}

export function ResultScreen({
  result,
  coachReport,
  coachLoading,
  onRestart,
  onNewPassage,
  onStartDrill,
}: ResultScreenProps) {
  const [copied, setCopied] = useState(false);

  const formattedDate = new Date(result.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const handleCopyResult = async () => {
    const summaryText = [
      `WPM Meter Result — ${result.wpm} Net WPM`,
      `Accuracy: ${result.accuracy}% | Consistency: ${result.consistency}%`,
      `Characters: ${result.correctChars} correct / ${result.incorrectChars} incorrect`,
      `Mode: ${result.examName ? `${result.examName} (` : ''}${result.modeLabel}${result.examName ? ')' : ''} | Language: ${result.languageName}`,
      `Date: ${formattedDate} | https://wpmmeter.com`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy via textarea
      const ta = document.createElement('textarea');
      ta.value = summaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handlePracticeDrillClick = () => {
    if (coachReport?.drillPassage) {
      onStartDrill(coachReport.drillPassage);
    }
  };

  const findingIcons = [Target, Zap, TrendingDown];

  return (
    <div className="space-y-6">
      {/* Primary Metrics & Action Panel */}
      <div className="wpm-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="text-xs font-semibold text-[#00D4A1] tracking-wide">
              Test Complete · {result.modeLabel} · {result.languageName}
              {result.examName ? ` · ${result.examName}` : ''}
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-mono tabular-nums text-6xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
                {result.wpm}
              </span>
              <span className="text-lg sm:text-xl font-bold text-slate-600 dark:text-slate-300">
                Net WPM
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Raw speed {result.rawWpm} WPM · Completed on {formattedDate}
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#3080FF] hover:bg-[#256FE6] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Restart Test
            </button>
            <button
              type="button"
              onClick={onNewPassage}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-white/[0.12] bg-slate-50 dark:bg-[#18181F] hover:border-[#3080FF]/50 text-slate-800 dark:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              New Passage
            </button>
            <button
              type="button"
              onClick={handlePracticeDrillClick}
              disabled={!coachReport?.drillPassage}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00D4A1] hover:bg-[#00BD8F] text-[#050507] text-sm font-bold transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Practice AI Drill
            </button>
          </div>
        </div>

        {/* Detailed Stat Grid */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          <div className="wpm-surface-elevated rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Accuracy
            </div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#00D4A1]">
              {result.accuracy}%
            </div>
          </div>

          <div className="wpm-surface-elevated rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Consistency
            </div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-[#3080FF]">
              {result.consistency}%
            </div>
          </div>

          <div className="wpm-surface-elevated rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Characters
            </div>
            <div className="mt-1 font-mono tabular-nums text-xl font-bold text-slate-900 dark:text-white">
              <span className="text-[#00D4A1]">{result.correctChars}</span>
              <span className="text-slate-400 mx-1">/</span>
              <span className="text-[#EF4444]">{result.incorrectChars}</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Correct / Incorrect
            </div>
          </div>

          <div className="wpm-surface-elevated rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Duration / Mode
            </div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-white">
              {result.modeLabel}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {result.durationSeconds}s elapsed
            </div>
          </div>

          <div className="wpm-surface-elevated rounded-xl p-4 col-span-2 sm:col-span-1">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Language
            </div>
            <div className="mt-1 text-base font-bold text-slate-900 dark:text-white truncate">
              {result.languageName}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {result.hindiLayout
                ? `Layout: ${result.hindiLayout}`
                : `${result.difficulty} · ${result.topic}`}
            </div>
          </div>
        </div>
      </div>

      {/* Shareable Branded Result Card */}
      <div className="wpm-card rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Shareable Result Card
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Download as a crisp PNG image or copy your verified score summary.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => downloadResultCardPng(result)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3080FF] hover:bg-[#256FE6] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Image (PNG)
            </button>
            <button
              type="button"
              onClick={handleCopyResult}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-white/[0.12] bg-slate-50 dark:bg-[#18181F] hover:border-[#00D4A1]/60 text-slate-800 dark:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#00D4A1]" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Result
                </>
              )}
            </button>
          </div>
        </div>

        {/* Visual Branded Card Preview */}
        <div className="rounded-xl bg-[#0B0B10] border border-white/[0.1] p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3080FF] to-[#00D4A1]" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-base font-extrabold tracking-tight">
              WPM <span className="text-[#3080FF]">Meter</span>
            </div>
            <div className="text-xs text-slate-400">
              {result.languageName} · {result.modeLabel} · {formattedDate}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            <div>
              <div className="font-mono tabular-nums text-5xl font-extrabold bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
                {result.wpm}
              </div>
              <div className="text-xs font-semibold text-slate-300 mt-1">
                NET WORDS PER MINUTE
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 md:col-span-2">
              <div className="rounded-lg bg-[#16161E] border border-white/[0.07] p-3.5">
                <div className="text-[11px] text-slate-400">Accuracy</div>
                <div className="font-mono tabular-nums text-2xl font-bold text-[#00D4A1]">
                  {result.accuracy}%
                </div>
              </div>
              <div className="rounded-lg bg-[#16161E] border border-white/[0.07] p-3.5">
                <div className="text-[11px] text-slate-400">Consistency</div>
                <div className="font-mono tabular-nums text-2xl font-bold text-[#3080FF]">
                  {result.consistency}%
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-xs">
            <span className="text-slate-400">
              {result.correctChars} correct / {result.incorrectChars} incorrect chars
            </span>
            <span className="font-mono font-semibold text-[#00D4A1]">wpmmeter.com</span>
          </div>
        </div>
      </div>

      {/* AI Coach Report Section */}
      <div className="wpm-card rounded-2xl p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#3080FF]" />
              AI Coach Report &amp; Personal Practice Drill
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Generated from your keystroke latency, character substitutions, and interval pacing telemetry.
            </p>
          </div>
          {coachReport && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {coachReport.source === 'gemini'
                ? 'Powered by Gemini AI + Keystroke Telemetry'
                : 'Local Keystroke Telemetry Analysis'}
            </span>
          )}
        </div>

        {coachLoading || !coachReport ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-pulse">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-32 rounded-xl bg-slate-100 dark:bg-[#18181F] border border-slate-200 dark:border-white/[0.06]"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            {/* 3 Specific Findings */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {coachReport.findings.map((finding, idx) => {
                const Icon = findingIcons[idx] || Target;
                return (
                  <div
                    key={idx}
                    className="wpm-surface-elevated rounded-xl p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#3080FF]">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{finding.title}</span>
                      </div>
                      <div className="mt-2 font-mono text-sm font-bold text-slate-900 dark:text-white">
                        {finding.metric}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {finding.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Personal Practice Drill Box */}
            <div className="rounded-xl border border-[#3080FF]/25 bg-[#3080FF]/[0.05] dark:bg-[#3080FF]/[0.08] p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Personal Practice Drill
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {coachReport.drillFocusSummary}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onStartDrill(coachReport.drillPassage)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#00D4A1] hover:bg-[#00BD8F] text-[#050507] text-xs sm:text-sm font-bold transition-colors shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Start Personal Drill
                </button>
              </div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 font-mono bg-white/70 dark:bg-[#101015]/80 rounded-lg p-3.5 border border-slate-200/80 dark:border-white/[0.06]">
                {coachReport.drillPassage}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
