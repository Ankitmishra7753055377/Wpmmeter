import { Layout } from '../components/Layout';
import { TypingEngine } from '../components/TypingEngine';
import { ExamPresetConfig } from '../types/typing';

const SSC_PRESET: ExamPresetConfig = {
  id: 'ssc',
  name: 'SSC CGL / CHSL Typing Test',
  durationSeconds: 900,
  durationLabel: '15 min',
  backspaceMode: 'full',
  backspaceRuleLabel: 'Full Backspace Allowed (Official SSC Rule)',
  lockBadgeText:
    'Duration is locked to 15 minutes with official SSC full-backspace editing enabled. Switch between English and Hindi (Mangal / Inscript / Kruti Dev) anytime.',
  allowedLanguages: ['en-US', 'en-GB', 'hi'],
};

export function SscExamPage() {
  return (
    <Layout
      title="SSC Typing Test (CGL / CHSL) — 15 Min Official Preset | WPM Meter"
      description="Practice for SSC CGL and SSC CHSL typing tests with locked 15-minute duration, English and Hindi (Mangal, Inscript, Kruti Dev) modes, and official error guidelines."
      route="/ssc-typing-test"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
        <section className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            SSC{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              Typing Test
            </span>{' '}
            (CGL / CHSL)
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Simulate the official 15-minute SSC skill test environment with English and Hindi (Mangal, Inscript, and Kruti Dev) support.
          </p>
        </section>

        <TypingEngine
          defaultLanguage="en-US"
          examPreset={SSC_PRESET}
          defaultTopic="Exam"
          defaultDifficulty="Medium"
        />

        {/* Exam Pattern Info Box */}
        <section className="mt-10 wpm-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            SSC CGL / CHSL Official Typing Exam Pattern
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Test Duration</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#3080FF]">15 Minutes</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">English Benchmark</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#00D4A1]">35 WPM</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">~1750 Key Depressions</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Hindi Benchmark</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#00D4A1]">30 WPM</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">~1500 Key Depressions</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Backspace Policy</div>
              <div className="mt-1 text-base font-bold text-[#F99C00]">Allowed</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Corrections permitted</div>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-white">Key Depression Standard:</strong>{' '}
              SSC calculates 1 word as 5 key depressions. 1750 depressions in 10 minutes (or 2000 depressions in 15 minutes for DEST) require consistent speed without skipping lines.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Error Calculation Guidelines:</strong>{' '}
              Full mistakes (omissions, substitutions, additions) and half mistakes (spacing, capitalization, punctuation errors) determine the final error percentage. Most unreserved posts permit 5%–7% maximum error depending on post category.
            </li>
          </ul>
        </section>
      </div>
    </Layout>
  );
}
