import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Keyboard, Menu, Moon, Sun, X } from 'lucide-react';
import { loadTheme, saveTheme } from '../utils/storage';

export function Header() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => loadTheme());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [examsOpen, setExamsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    setMobileOpen(false);
    setExamsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExamsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isExamActive = [
    '/ssc-typing-test',
    '/up-police-typing-test',
    '/high-court-typing-test',
  ].includes(location.pathname);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
      isActive
        ? 'text-[#3080FF]'
        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
    }`;

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-[#050507]/80"
      style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3080FF] rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3080FF] to-[#00D4A1] flex items-center justify-center text-white shadow-sm">
            <Keyboard className="w-4 h-4" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
            WPM <span className="text-[#3080FF]">Meter</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/english-typing-test" className={navLinkClass}>
            English Test
          </NavLink>
          <NavLink to="/hindi-typing-test" className={navLinkClass}>
            Hindi Test
          </NavLink>

          {/* India Exams Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setExamsOpen((v) => !v)}
              aria-expanded={examsOpen}
              className={`flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                isExamActive
                  ? 'text-[#3080FF]'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <span>India Exams</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  examsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {examsOpen && (
              <div className="absolute left-0 mt-3 w-56 rounded-xl wpm-card p-1.5 z-50">
                <Link
                  to="/ssc-typing-test"
                  className="block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    SSC Typing Test
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    15 min · CGL / CHSL preset
                  </div>
                </Link>
                <Link
                  to="/up-police-typing-test"
                  className="block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    UP Police Typing Test
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    15 min · 85% accuracy rule
                  </div>
                </Link>
                <Link
                  to="/high-court-typing-test"
                  className="block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    High Court Typing Test
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    10 min · Zero backspace
                  </div>
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/typing-test-for-kids" className={navLinkClass}>
            Kids Test
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right Controls: Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-10 h-10 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-slate-100/80 dark:bg-[#14141A] text-slate-700 dark:text-slate-200 hover:border-[#3080FF]/60 hover:text-[#3080FF] flex items-center justify-center transition-colors duration-200 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-slate-100/80 dark:bg-[#14141A] text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#0B0B0F] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/english-typing-test"
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              English Typing Test
            </NavLink>
            <NavLink
              to="/hindi-typing-test"
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              Hindi Typing Test
            </NavLink>

            <div className="pt-2 pb-1 px-3 text-xs font-semibold text-slate-400 dark:text-slate-500">
              India Exam Presets
            </div>
            <NavLink
              to="/ssc-typing-test"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium pl-5 ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              SSC Typing Test (15 min)
            </NavLink>
            <NavLink
              to="/up-police-typing-test"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium pl-5 ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              UP Police Typing Test (15 min)
            </NavLink>
            <NavLink
              to="/high-court-typing-test"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium pl-5 ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              High Court Typing Test (10 min)
            </NavLink>

            <div className="my-1 border-t border-slate-200 dark:border-white/[0.06]" />
            <NavLink
              to="/typing-test-for-kids"
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              Kids Typing Test
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#3080FF]/10 text-[#3080FF]'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.05]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
