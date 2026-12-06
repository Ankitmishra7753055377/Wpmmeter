import { Layout } from '../components/Layout';
import { TypingEngine } from '../components/TypingEngine';
import { ExamPresetConfig } from '../types/typing';

const UP_POLICE_PRESET: ExamPresetConfig = {
  id: 'up-police',
  name: 'UP Police Typing Test',
  durationSeconds: 900,
  durationLabel: '15 min',
  backspaceMode: 'word-only',
  backspaceRuleLabel: 'Word-Only Backspace (Exam Standard)',
  lockBadgeText:
    'Duration is locked to 15 minutes with exam-standard current-word backspace rules. Supports Hindi (Mangal / Inscript / Kruti Dev) and English.',
  allowedLanguages: ['hi', 'en-US', 'en-GB'],
};

export function UpPoliceExamPage() {
  return (
    <Layout
      title="UP Police Typing Test (Computer Operator / SI / ASI) — 15 Min Preset | WPM Meter"
      description="Practice UP Police Computer Operator, SI, and ASI typing tests online with locked 15-minute duration, 25 WPM Hindi / 30 WPM English targets, and 85% accuracy rule."
      route="/up-police-typing-test"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
        <section className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            UP Police{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              Typing Test
            </span>{' '}
            (Computer Operator / SI / ASI)
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Built for Uttar Pradesh Police recruitment typing exams with locked 15-minute timer, current-word backspace discipline, and full Hindi Inscript, Mangal &amp; Kruti Dev support.
          </p>
        </section>

        <TypingEngine
          defaultLanguage="hi"
          examPreset={UP_POLICE_PRESET}
          defaultTopic="Exam"
          defaultDifficulty="Medium"
        />

        {/* Exam Pattern Info Box */}
        <section className="mt-10 wpm-card rounded-2xl p-6 sm:p-7">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            UP Police Computer Operator / SI / ASI Typing Rules
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Test Duration</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#3080FF]">15 Minutes</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Hindi Requirement</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#00D4A1]">25 WPM</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Inscript / Mangal / Kruti Dev</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">English Requirement</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#00D4A1]">30 WPM</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Standard QWERTY</div>
            </div>
            <div className="wpm-surface-elevated rounded-xl p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Minimum Accuracy</div>
              <div className="mt-1 font-mono text-xl font-bold text-[#F99C00]">85% Min</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Qualifying accuracy rule</div>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-white">85% Accuracy Threshold:</strong>{' '}
              Candidates must achieve at least 85% accuracy alongside the minimum speed (25 WPM in Hindi and 30 WPM in English) to qualify in UPPRPB skill tests.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Word-Lock Discipline:</strong>{' '}
              This preset enforces Word-only backspace so you can fix typos within the active word while training yourself never to backtrack across submitted words.
            </li>
          </ul>
        </section>
      </div>
    </Layout>
  );
}
