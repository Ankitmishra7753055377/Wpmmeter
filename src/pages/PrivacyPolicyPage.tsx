import { Layout } from '../components/Layout';

export function PrivacyPolicyPage() {
  return (
    <Layout
      title="Privacy Policy — WPM Meter (wpmmeter.com)"
      description="Privacy Policy for WPM Meter detailing browser localStorage usage, zero server-side personal data collection, and Google AdSense cookies."
      route="/privacy-policy"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-6">
        <article className="wpm-card rounded-2xl p-6 sm:p-10 space-y-6">
          <header>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Effective Date: January 1, 2026 · Website: https://wpmmeter.com
            </p>
          </header>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              1. Zero Server-Side Personal Data Collection
            </h2>
            <p>
              WPM Meter (<strong>wpmmeter.com</strong>) operates as a 100% client-side web application. We do not operate user accounts, login forms, or backend databases, and we do not collect, store, sell, or transmit your typing passages, keystroke logs, or personal scores to our servers.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              2. Browser localStorage Usage
            </h2>
            <p>
              To show your personal progress chart, calculate adaptive difficulty, and remember your Light or Dark theme preference, WPM Meter stores data locally inside your web browser&apos;s <code className="font-mono text-xs">localStorage</code> (such as WPM, accuracy, consistency, language, test mode, and date). You remain in complete control of this data and may erase it at any time using the &ldquo;Clear History&rdquo; button on the Home page or through your browser settings.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              3. Google AdSense &amp; Third-Party Cookies
            </h2>
            <p>
              WPM Meter uses Google AdSense to keep our typing tests completely free. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to wpmmeter.com or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this site and/or other sites on the Internet.
            </p>
            <p>
              Users may opt out of personalized advertising by visiting{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3080FF] underline hover:opacity-80"
              >
                Google Ads Settings
              </a>{' '}
              or visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3080FF] underline hover:opacity-80"
              >
                aboutads.info
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              4. Contact Form Submissions
            </h2>
            <p>
              When you voluntarily submit the Contact Us form on wpmmeter.com, your name, email address, subject, and message are transmitted via FormSubmit strictly so we can reply to your inquiry. We do not add contact inquiries to marketing lists.
            </p>
          </section>

          <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              5. Policy Updates
            </h2>
            <p>
              We may update this Privacy Policy periodically to reflect improvements to WPM Meter or regulatory updates. Any revisions will be posted directly on this page with an updated effective date.
            </p>
          </section>
        </article>
      </div>
    </Layout>
  );
}
