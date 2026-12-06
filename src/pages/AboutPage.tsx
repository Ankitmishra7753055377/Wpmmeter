import { Globe, Keyboard, Lock, Sparkles } from 'lucide-react';
import { Layout } from '../components/Layout';

export function AboutPage() {
  return (
    <Layout
      title="About WPM Meter — Free 100% Client-Side Multilingual Typing Platform"
      description="Learn about WPM Meter's mission, 100% client-side privacy architecture, 11-language support, Hindi exam keyboard layouts, and AI Coach features."
      route="/about"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-6 space-y-8">
        <section>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            About{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              WPM Meter
            </span>
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            WPM Meter (wpmmeter.com) is built with one straightforward mission: to provide a fast, accurate, and completely free typing speed platform for learners, professionals, students, and competitive exam aspirants worldwide—without paywalls, forced accounts, or intrusive tracking.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="wpm-card rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#3080FF]/12 text-[#3080FF] flex items-center justify-center mb-3">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              100% Client-Side Privacy Architecture
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Every keystroke timer, consistency calculation, Hindi key mapper, PNG result card generator, and progress chart runs locally in your browser. Your test history is stored strictly in your own device&apos;s <code className="font-mono text-xs">localStorage</code>—never uploaded to any backend database.
            </p>
          </div>

          <div className="wpm-card rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#00D4A1]/12 text-[#00D4A1] flex items-center justify-center mb-3">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              11 Languages &amp; Native RTL Support
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Practice seamlessly across English (US &amp; UK), Hindi, Spanish, Portuguese, French, German, Arabic, Indonesian, Bengali, and Urdu. Arabic and Urdu automatically switch to right-to-left typography with authentic Nastaliq and Arabic scripts.
            </p>
          </div>

          <div className="wpm-card rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#F99C00]/12 text-[#F99C00] flex items-center justify-center mb-3">
              <Keyboard className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Hindi Exam Layouts &amp; Government Presets
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Built-in physical QWERTY-to-Kruti Dev (Remington), Inscript, and Mangal Unicode support with an interactive keyboard guide—paired with locked exam presets for SSC, UP Police, and High Court skill tests.
            </p>
          </div>

          <div className="wpm-card rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#3080FF]/12 text-[#3080FF] flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              AI Passages, Adaptive Mode &amp; AI Coach
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Generate fresh topic-specific passages, let Adaptive Mode tune difficulty automatically from your past results, and receive a personalized post-test Coach Report with a custom drill targeting your exact weak keys and slow transitions.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
