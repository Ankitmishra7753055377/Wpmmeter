import { ArrowUpRight, Calculator, ImageIcon } from 'lucide-react';

export function NetworkSection() {
  return (
    <section
      aria-labelledby="network-tools-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14"
    >
      <div className="mb-6">
        <h2
          id="network-tools-heading"
          className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          More Free Tools From Our Network
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <a
          href="https://resizeformphoto.in"
          target="_blank"
          rel="noopener noreferrer"
          className="wpm-card wpm-card-interactive rounded-xl p-6 flex items-start justify-between gap-4 group"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#3080FF]/12 text-[#3080FF] flex items-center justify-center shrink-0">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#3080FF] transition-colors">
                ResizeFormPhoto
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Resize your photo to exact KB for online forms — free, no sign-up.
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#3080FF] shrink-0 mt-1 transition-colors" />
        </a>

        <a
          href="https://ankitmishra7753055377.github.io/Payhours/"
          target="_blank"
          rel="noopener noreferrer"
          className="wpm-card wpm-card-interactive rounded-xl p-6 flex items-start justify-between gap-4 group"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-[#00D4A1]/12 text-[#00D4A1] flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#00D4A1] transition-colors">
                PayHours
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Free work hours &amp; pay calculators — time card, overtime, paycheck and more.
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#00D4A1] shrink-0 mt-1 transition-colors" />
        </a>
      </div>
    </section>
  );
}
