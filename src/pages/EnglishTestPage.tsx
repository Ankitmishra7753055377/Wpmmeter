import { Layout } from '../components/Layout';
import { TypingEngine } from '../components/TypingEngine';

export function EnglishTestPage() {
  return (
    <Layout
      title="English Typing Test (US & UK) — Free Online WPM Speed Test | WPM Meter"
      description="Take a free English typing speed test in US or UK English on WPM Meter. Check Net WPM, accuracy, consistency, and view official English typing benchmarks."
      route="/english-typing-test"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
        <section className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            English{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              Typing Test
            </span>{' '}
            (US &amp; UK)
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Practice English touch typing with curated US and UK passages, timed drills, word-count sprints, and real-time accuracy analysis.
          </p>
        </section>

        <TypingEngine
          defaultLanguage="en-US"
          allowedLanguages={['en-US', 'en-GB']}
          defaultTopic="General"
          defaultDifficulty="Medium"
        />

        {/* Benchmarks & Tips */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="wpm-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              English Typing Speed Benchmarks
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-white/[0.08] text-sm">
              {[
                { level: 'Beginner', range: '20 – 30 WPM', note: 'Learning home-row placement and reducing look-downs.' },
                { level: 'Exam Qualifying', range: '35 – 45 WPM', note: 'Meets standard SSC CGL/CHSL and office clerical requirements.' },
                { level: 'Proficient Professional', range: '50 – 70 WPM', note: 'Smooth daily productivity with 95%+ accuracy.' },
                { level: 'Advanced / Fast Typist', range: '75 – 100+ WPM', note: 'Consistent rhythm, strong look-ahead reading, minimal corrections.' },
              ].map((row) => (
                <div key={row.level} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{row.level}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{row.note}</div>
                  </div>
                  <div className="font-mono font-bold text-[#3080FF] shrink-0">
                    {row.range}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="wpm-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Practical Tips to Improve English WPM
            </h2>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>
                <strong className="text-slate-900 dark:text-white">Prioritize 96%+ accuracy first:</strong>{' '}
                Every mistyped word costs double time when correcting. Clean rhythm builds faster Net WPM than rushed bursts.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Keep fingers anchored on ASDF / JKL;:</strong>{' '}
                Use the tactile bumps on F and J to return to home position without glancing down at the keys.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Read one word ahead:</strong>{' '}
                Let your eyes scan the next word while your fingers complete the current word to eliminate pauses between spaces.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Use your AI Coach Personal Drill:</strong>{' '}
                After each test, practice the custom drill built around your slowest letter pairs and mistyped words.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
}
