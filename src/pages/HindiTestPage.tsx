import { Layout } from '../components/Layout';
import { TypingEngine } from '../components/TypingEngine';

export function HindiTestPage() {
  return (
    <Layout
      title="Hindi Typing Test Online — Kruti Dev, Mangal & Inscript | WPM Meter"
      description="Free Hindi typing speed test supporting Kruti Dev (Remington), Mangal (Unicode), and Inscript keyboard layouts with live on-screen Devanagari key guide."
      route="/hindi-typing-test"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
        <section className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Hindi{' '}
            <span className="bg-gradient-to-r from-[#3080FF] to-[#00D4A1] bg-clip-text text-transparent">
              Typing Test
            </span>{' '}
            (Kruti Dev · Mangal · Inscript)
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Type seamlessly in Devanagari using physical Kruti Dev (Remington) or Inscript keystrokes—no font installation required—or use standard Mangal Unicode input with our live interactive keyboard guide below.
          </p>
        </section>

        <TypingEngine
          defaultLanguage="hi"
          allowedLanguages={['hi', 'en-US', 'en-GB']}
          defaultTopic="General"
          defaultDifficulty="Medium"
        />

        {/* Hindi Typing Guide */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="wpm-card rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Kruti Dev (Remington)
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Ideal for state government exams across Uttar Pradesh, Rajasthan, Madhya Pradesh, and Bihar. Physical QWERTY keys (such as <code className="font-mono text-[#00D4A1]">k → ा</code>, <code className="font-mono text-[#00D4A1]">d → क</code>, <code className="font-mono text-[#00D4A1]">f → ि</code>, <code className="font-mono text-[#00D4A1]">s → े</code>, <code className="font-mono text-[#00D4A1]">h → ी</code>) convert automatically to accurate Unicode Devanagari.
            </p>
          </div>

          <div className="wpm-card rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Inscript Layout
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              The official Government of India standard layout used in SSC and central recruitment skill tests. Vowels and matras sit cleanly on the left hand while consonants are logically grouped on the right hand.
            </p>
          </div>

          <div className="wpm-card rounded-xl p-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Mangal (Unicode)
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Standard Unicode Devanagari input compatible with Windows Hindi IME, phonetic keyboards, and mobile Hindi keyboards. Follow the highlighted keys on the diagram above to master matras and conjuncts.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
