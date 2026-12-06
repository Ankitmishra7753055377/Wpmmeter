import { Layout } from '../components/Layout';
import { TypingEngine } from '../components/TypingEngine';
import { ExamPresetConfig } from '../types/typing';

const HIGH_COURT_PRESET: ExamPresetConfig = {
  id: 'high-court',
  name: 'High Court RO / ARO / Junior Assistant Typing Test',
  durationSeconds: 600,
  durationLabel: '10 min',
  backspaceMode: 'disabled',
  backspaceRuleLabel: 'Disabled Backspace (Strict Zero-Backspace Mode)',
  lockBadgeText:
    'Duration is locked to 10 minutes and Backspace / Delete keys are completely disabled to mirror strict High Court skill tests.',
  allowedLanguages: ['en-US', 'en-GB', 'hi'],
};

export function HighCourtExamPage() {
  return (
    <Layout
      title="High Court Typing Test (RO / ARO / Junior Assistant) — Zero Backspace | WPM Meter"
      description="Prepare for High Court RO, ARO, and Junior Assistant typing exams with locked 10-minute timer and strict disabled-backspace exam mode in English and Hindi."
      route="/high-court-typing-test"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
        <section className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            High Court{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              Typing Test
            </span>{' '}
            (RO / ARO / Junior Assistant)
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Strict zero-backspace 10-minute practice environment designed for Allahabad, Rajasthan, Patna, and Delhi High Court typing examinations.
          </p>
        </section>

        <TypingEngine
          defaultLanguage="en-US"
          examPreset={HIGH_COURT_PRESET}
          defaultTopic="Exam"
          defaultDifficulty="Hard"
        />

        {/* Exam Pattern Info Box */}
        <section className="mt-10 wpm-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            High Court RO / ARO &amp; Junior Assistant Typing Rules
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Test Duration</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#3080FF]">10 Minutes</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Target Speed</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#00D4A1]">30 – 40 WPM</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">25–30 WPM Hindi / 30–40 English</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Backspace Rule</div>
              <div className="mt-1 text-base font-bold text-[#F99C00]">Disabled</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Zero-backspace exam mode</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Accuracy Standard</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#00D4A1]">90%+ Target</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Strict error deduction</div>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-white">Disabled Backspace Condition:</strong>{' '}
              Many High Court computer typing tests disable Backspace and Delete completely—making calm first-strike accuracy essential.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Exam Strategy:</strong>{' '}
              Slow down by 10% during the first two minutes to lock in clean rhythm. Avoid double spaces and pay close attention to punctuation and capitalization.
            </li>
          </ul>
        </section>
      </div>
    </Layout>
  );
}
