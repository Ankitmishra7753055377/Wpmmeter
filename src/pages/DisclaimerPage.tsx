import { Layout } from '../components/Layout';

export function DisclaimerPage() {
  return (
    <Layout
      title="Disclaimer — WPM Meter (wpmmeter.com)"
      description="Official disclaimer for WPM Meter noting independent educational practice tool status for SSC, UP Police, High Court, and other government typing exams."
      route="/disclaimer"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-6">
        <article className="wpm-card rounded-2xl p-6 sm:p-10 space-y-6">
          <header>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Disclaimer
            </h1>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Website: https://wpmmeter.com
            </p>
          </header>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              1. Independent Practice Tool — No Government Affiliation
            </h2>
            <p>
              WPM Meter (<strong>wpmmeter.com</strong>) is an independent educational and typing practice website. We are <strong>not</strong> affiliated with, endorsed by, sponsored by, or officially connected to the Staff Selection Commission (SSC), Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB), any High Court of India, or any central or state government authority.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              2. Official Exam Rules Verification
            </h2>
            <p>
              While our exam presets (SSC Typing Test, UP Police Typing Test, and High Court Typing Test) are carefully configured using widely published examination patterns—including durations, speed benchmarks, accuracy thresholds, and backspace conditions—official recruiting bodies may revise typing criteria, software interfaces, or error evaluation formulas in any recruitment cycle. Candidates should always verify the latest official notification issued by the respective examination authority.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              3. Accuracy of AI-Generated Passages &amp; Coaching Reports
            </h2>
            <p>
              Practice passages and AI Coach drills generated via client-side AI or our built-in offline passage bank are intended solely for keyboard training and speed improvement. Results and downloadable score cards represent self-practice benchmarks and do not constitute official typing certificates.
            </p>
          </section>
        </article>
      </div>
    </Layout>
  );
}
