import { Link } from 'react-router-dom';
import { Keyboard } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#08080C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3080FF] to-[#00D4A1] flex items-center justify-center text-white">
                <Keyboard className="w-4 h-4" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                WPM <span className="text-[#3080FF]">Meter</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Free, 100% browser-based typing speed test across 11 languages, Hindi exam layouts, and personalized AI drills.
            </p>
          </div>

          {/* Typing Tests */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Typing Tests
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-[#3080FF] transition-colors">
                  Multilingual Speed Test
                </Link>
              </li>
              <li>
                <Link to="/english-typing-test" className="hover:text-[#3080FF] transition-colors">
                  English Typing Test
                </Link>
              </li>
              <li>
                <Link to="/hindi-typing-test" className="hover:text-[#3080FF] transition-colors">
                  Hindi Typing Test
                </Link>
              </li>
              <li>
                <Link to="/typing-test-for-kids" className="hover:text-[#3080FF] transition-colors">
                  Typing Test for Kids
                </Link>
              </li>
            </ul>
          </div>

          {/* India Exam Presets */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              India Exam Presets
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/ssc-typing-test" className="hover:text-[#3080FF] transition-colors">
                  SSC Typing Test
                </Link>
              </li>
              <li>
                <Link to="/up-police-typing-test" className="hover:text-[#3080FF] transition-colors">
                  UP Police Typing Test
                </Link>
              </li>
              <li>
                <Link to="/high-court-typing-test" className="hover:text-[#3080FF] transition-colors">
                  High Court Typing Test
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Company */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Information &amp; Legal
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/about" className="hover:text-[#3080FF] transition-colors">
                  About WPM Meter
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#3080FF] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#3080FF] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#3080FF] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#3080FF] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; 2026 WPM Meter (wpmmeter.com). All rights reserved.</p>
          <p>Runs 100% locally in your browser · No sign-up required</p>
        </div>
      </div>
    </footer>
  );
}
