import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { DVMonogram } from './BrandMarkIcons';
import { ThemeToggleSwitch } from './ui/theme-toggle-switch';
import { triggerFocusContactForm } from '../lib/sendPortfolioNote';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#track-record' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/90 dark:bg-[#09090B]/90 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Geometric DV Monogram Logo */}
        <a
          href="#top"
          aria-label="Dhruv Vawhle — Home"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center justify-center shrink-0 p-1 text-zinc-950 dark:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-md"
        >
          <DVMonogram className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-200 ease-out group-hover:scale-105" />
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={
                link.href === '#contact'
                  ? (e) => {
                      e.preventDefault();
                      triggerFocusContactForm();
                    }
                  : undefined
              }
              className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:-bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-blue-600 dark:after:bg-blue-400 after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.links.liveResume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-full bg-zinc-950 text-white hover:bg-blue-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-5 py-5 space-y-5 shadow-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (link.href === '#contact') {
                    e.preventDefault();
                    triggerFocusContactForm();
                  }
                }}
                className="py-3 text-base font-medium text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 border-b border-zinc-100 dark:border-zinc-800/80 last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Dedicated Appearance Row with Spring-Sliding Theme Switch */}
          <div className="flex items-center justify-between gap-4 min-h-[48px] py-3 border-y border-zinc-100 dark:border-zinc-800/80">
            <div className="flex flex-col">
              <span className="text-base font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                Appearance
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {theme === 'dark' ? 'Dark mode' : 'Light mode'}
              </span>
            </div>

            <ThemeToggleSwitch
              theme={theme}
              onToggle={onToggleTheme}
              variant="surface"
            />
          </div>

          <div className="pt-1">
            <a
              href={PROFILE.links.liveResume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-full bg-zinc-950 text-white hover:bg-blue-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
