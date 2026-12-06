import { Award, Sparkles, Star } from 'lucide-react';
import { Layout } from '../components/Layout';
import { TypingEngine } from '../components/TypingEngine';

export function KidsTestPage() {
  return (
    <Layout
      title="Typing Test for Kids — Fun, Free & Easy Typing Practice | WPM Meter"
      description="Kid-friendly online typing speed test with larger easy-to-read text, fun nature and story passages, and encouraging badges to help kids build typing skills."
      route="/typing-test-for-kids"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
        <section className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Typing Test for{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              Kids
            </span>
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Big, clear letters, fun adventure &amp; nature stories, and cheerful milestone badges to make learning the keyboard exciting and stress-free!
          </p>
        </section>

        <TypingEngine
          defaultLanguage="en-US"
          allowedLanguages={['en-US', 'en-GB']}
          defaultTopic="Stories"
          defaultDifficulty="Easy"
          kidsMode
        />

        {/* Encouraging Badges & Kid Tips */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="wpm-card rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#00D4A1]/15 text-[#00D4A1] flex items-center justify-center mb-3">
              <Star className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Home Row Heroes
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Rest your left fingers on A-S-D-F and right fingers on J-K-L-; — feel the little bumps on F and J so your hands always know where home is!
            </p>
          </div>

          <div className="wpm-card rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#3080FF]/15 text-[#3080FF] flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Accuracy Beats Speed
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Watch the letters turn bright teal as you type them correctly. Going smooth and steady helps you climb from 15 WPM to 40+ WPM!
            </p>
          </div>

          <div className="wpm-card rounded-xl p-6">
            <div className="w-10 h-10 rounded-lg bg-[#F99C00]/15 text-[#F99C00] flex items-center justify-center mb-3">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              10 Minutes a Day
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Try two short 1-minute story sprints each day and try to beat your own Best WPM badge on the Home page progress chart.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
