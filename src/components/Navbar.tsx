import { useState, useEffect, useMemo } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { DVMonogram } from './BrandMarkIcons';
import { CurvedMenu, type CurvedNavItem } from './ui/curved-menu';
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
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const mobileNavItems: CurvedNavItem[] = useMemo(
    () =>
      NAV_LINKS.map((link) => ({
        heading: link.label,
        href: link.href,
        onClick:
          link.href === '#contact'
            ? (e) => {
                e.preventDefault();
                triggerFocusContactForm();
              }
            : undefined,
      })),
    [],
  );

  const mobileMenuFooter = (
    <div className="px-8 sm:px-14 pt-4 pb-6 space-y-4">
      <div className="flex items-center justify-between gap-4 py-3 border-y border-zinc-950/15 dark:border-zinc-50/15">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-snug">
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

      <div className="flex items-center justify-between gap-4">
        <a
          href={PROFILE.links.liveResume}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 text-sm font-medium rounded-full bg-zinc-950 text-white hover:bg-blue-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white transition-colors whitespace-nowrap"
        >
          Resume
        </a>

        <nav aria-label="Social links" className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-zinc-950 dark:hover:border-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/90 dark:bg-[#09090B]/90 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Geometric DV Monogram Logo */}
          <a
            href="#top"
            aria-label="Dhruv Vawhle — Back to top"
            onClick={() => setMobileOpen(false)}
            className="group inline-flex items-center justify-center shrink-0 p-1 text-zinc-950 dark:text-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-md"
          >
            <DVMonogram className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-200 ease-out group-hover:scale-105" />
          </a>

          {/* Zone 2: Clean Single-Line Nav Links (Desktop only) */}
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

          {/* Zone 3: Desktop Primary Action (+ spacer reserving slot for mobile CurvedMenu button) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.links.liveResume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-full bg-zinc-950 text-white hover:bg-blue-700 hover:shadow-[0_6px_18px_rgba(29,78,216,0.28)] hover:-translate-y-0.5 active:translate-y-0 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Resume
            </a>

            <div aria-hidden="true" className="md:hidden w-11 h-11 shrink-0" />
          </div>
        </div>
      </header>

      {/* Mobile-only Curved Menu Header & Elastic SVG Drawer (never rendered on desktop) */}
      <CurvedMenu
        className="md:hidden"
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        navItems={mobileNavItems}
        footer={mobileMenuFooter}
      />
    </>
  );
}
