import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Globe,
  Keyboard,
  Scale,
  Shield,
  Smile,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { ProgressSection } from '../components/ProgressSection';
import { TypingEngine } from '../components/TypingEngine';
import { LANGUAGES } from '../data/languages';
import { TestResult } from '../types/typing';
import { clearHistory, loadHistory } from '../utils/storage';

export function HomePage() {
  const [history, setHistory] = useState<TestResult[]>(() => loadHistory());

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <Layout
      title="WPM Meter — Free Multilingual Typing Speed Test & India Exam Practice"
      description="Test your typing speed online for free with WPM Meter. Practice in 11 languages including English, Hindi (Kruti Dev, Mangal, Inscript), SSC, UP Police, and High Court exam modes with AI Coach."
      route="/"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
        {/* Hero Header */}
        <section className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] [text-wrap:balance]">
            Master Your{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              Typing Speed
            </span>{' '}
            Across 11 Languages
          </h1>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Measure real-time Net WPM, accuracy, and consistency right in your browser. Includes Hindi Kruti Dev, Mangal &amp; Inscript keyboards, official India exam presets, AI passages, and personalized coaching drills.
          </p>
        </section>

        {/* Full Multilingual Typing Test Engine */}
        <TypingEngine onResultSaved={(updated) => setHistory(updated)} />

        {/* Your Progress Chart & History */}
        <ProgressSection history={history} onClearHistory={handleClearHistory} />

        {/* Quick Cards: India Exam Presets, Languages, and Kids Mode */}
        <section className="mt-14 space-y-10">
          {/* India Exam Presets */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  India Government Exam Presets
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Official exam timers and backspace conditions locked automatically for authentic practice.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link
                to="/ssc-typing-test"
                className="wpm-card wpm-card-interactive rounded-xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-10 h-10 rounded-lg bg-[#3080FF]/12 text-[#3080FF] flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#F99C00]">
                      15 min · Locked
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#3080FF] transition-colors">
                    SSC Typing Test
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    SSC CGL &amp; CHSL pattern · 35 WPM English / 30 WPM Hindi with Mangal, Inscript &amp; Kruti Dev support.
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3080FF]">
                  Start SSC Preset <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                to="/up-police-typing-test"
                className="wpm-card wpm-card-interactive rounded-xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-10 h-10 rounded-lg bg-[#00D4A1]/12 text-[#00D4A1] flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#F99C00]">
                      15 min · 85% Acc
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#00D4A1] transition-colors">
                    UP Police Typing Test
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Computer Operator, SI &amp; ASI benchmark · 25 WPM Hindi / 30 WPM English with exam-grade backspace rule.
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D4A1]">
                  Start UP Police Preset <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>

              <Link
                to="/high-court-typing-test"
                className="wpm-card wpm-card-interactive rounded-xl p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-10 h-10 rounded-lg bg-[#F99C00]/12 text-[#F99C00] flex items-center justify-center">
                      <Scale className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#F99C00]">
                      10 min · No Bksp
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#F99C00] transition-colors">
                    High Court Typing Test
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    RO / ARO &amp; Junior Assistant rules · Strict 10-minute session with Backspace completely disabled.
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F99C00]">
                  Start High Court Preset <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </div>
          </div>

          {/* Dedicated Modes & Languages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <Link
              to="/english-typing-test"
              className="wpm-card wpm-card-interactive rounded-xl p-6 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#3080FF]/12 text-[#3080FF] flex items-center justify-center mb-3">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#3080FF] transition-colors">
                English Typing Test (US &amp; UK)
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Practice with authentic US and UK English passages, speed benchmarks, and accuracy guidance.
              </p>
            </Link>

            <Link
              to="/hindi-typing-test"
              className="wpm-card wpm-card-interactive rounded-xl p-6 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#00D4A1]/12 text-[#00D4A1] flex items-center justify-center mb-3">
                <Keyboard className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#00D4A1] transition-colors">
                Hindi Typing Test (Kruti Dev / Mangal / Inscript)
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Real-time physical QWERTY key mapping with live on-screen Devanagari keyboard highlighting.
              </p>
            </Link>

            <Link
              to="/typing-test-for-kids"
              className="wpm-card wpm-card-interactive rounded-xl p-6 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#F99C00]/12 text-[#F99C00] flex items-center justify-center mb-3">
                <Smile className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#F99C00] transition-colors">
                Typing Test for Kids
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Larger friendly text, encouraging milestone badges, and fun Easy stories &amp; nature passages.
              </p>
            </Link>
          </div>

          {/* 11 Supported Languages Overview Card */}
          <div className="wpm-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              11 Supported Languages (Including Full RTL Arabic &amp; Urdu)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Switch anytime in the language menu above — Arabic and Urdu automatically enable right-to-left typography.
            </p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.code}
                  className="wpm-surface-elevated rounded-lg px-3 py-2.5 text-left"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {lang.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {lang.nativeName}
                    {lang.rtl ? ' · RTL' : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
