'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Check } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SmoothScrollProvider from './components/ui/lenis-scroll';
import FlowArt, { FlowSection } from './components/ui/story-scroll';
import { ProjectItem } from './data/portfolioData';
import { getCertificateById } from './data/certificatesData';
import {
  CapabilitiesSectionSkeleton,
  ContactSectionSkeleton,
  CredentialsSectionSkeleton,
  ProjectsSectionSkeleton,
  TrackRecordSectionSkeleton,
} from './components/SectionSkeletons';

const ProjectsSection = dynamic(() => import('./components/ProjectsSection'), {
  loading: () => <ProjectsSectionSkeleton />,
});
const CapabilitiesSection = dynamic(
  () => import('./components/CapabilitiesSection'),
  {
    loading: () => <CapabilitiesSectionSkeleton />,
  },
);
const TrackRecordSection = dynamic(
  () => import('./components/TrackRecordSection'),
  {
    loading: () => <TrackRecordSectionSkeleton />,
  },
);
const CredentialsSection = dynamic(
  () => import('./components/CredentialsSection'),
  {
    loading: () => <CredentialsSectionSkeleton />,
  },
);
const ContactSection = dynamic(() => import('./components/ContactSection'), {
  loading: () => <ContactSectionSkeleton />,
});
const ProjectDrawer = dynamic(() => import('./components/ProjectDrawer'), {
  ssr: false,
});
const CertificateModal = dynamic(() => import('./components/CertificateModal'), {
  ssr: false,
});

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('dv-portfolio-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [themeReady, setThemeReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [selectedCertificateId, setSelectedCertificateId] = useState<
    string | null
  >(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const selectedCertificate = getCertificateById(selectedCertificateId);

  useEffect(() => {
    setTheme(getInitialTheme());
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('dv-portfolio-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme, themeReady]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Keyboard shortcut: press 'T' to toggle light/dark mode when not typing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 't' || e.key === 'T') {
        toggleTheme();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleTheme]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <SmoothScrollProvider
      locked={Boolean(selectedProject) || Boolean(selectedCertificate)}
    >
      <div className="min-h-screen overflow-x-clip bg-zinc-50 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50 transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main
        id="main-content"
        tabIndex={-1}
        aria-label="Dhruv Vawhle Software Engineering Portfolio"
        className="relative w-full focus:outline-none"
      >
        {/* Hero — Standard Document Flow */}
        <section
          id="top"
          aria-label="Introduction"
          className="relative w-full min-h-[calc(100svh-4rem)] flex flex-col justify-center bg-[#FF5500] text-zinc-950 dark:bg-[#E04600] dark:text-zinc-950 scroll-mt-16"
        >
          <HeroSection theme={theme} onToggleTheme={toggleTheme} />
        </section>

        {/* About Me — Editorial Photo Spread & Verb Spotlight */}
        <section
          id="about"
          aria-label="About Me"
          className="relative w-full bg-[#F3F2EE] text-zinc-950 dark:bg-[#131318] dark:text-zinc-50 scroll-mt-16"
        >
          <AboutSection />
        </section>

        {/* Selected Work & Tech Stack — 35° Story-Scroll Transition Stage */}
        <FlowArt
          rotateFirst
          desktopAngle={35}
          aria-label="Selected Work and Tech Stack"
          className="bg-[#F3F2EE] dark:bg-[#131318]"
        >
          <FlowSection
            id="work"
            aria-label="Selected Work"
            innerClassName="bg-white text-zinc-950 dark:bg-[#111114] dark:text-zinc-50 border-t border-zinc-200/80 dark:border-zinc-800/80 justify-start"
          >
            <ProjectsSection onSelectProject={setSelectedProject} />
          </FlowSection>

          <FlowSection
            id="capabilities"
            aria-label="Tech Stack"
            innerClassName="bg-[#09090B] text-zinc-50"
          >
            <CapabilitiesSection />
          </FlowSection>
        </FlowArt>

        {/* Experience — Pure GPU 3D CardDeal Stage */}
        <section
          id="track-record"
          data-scroll-offset="0"
          aria-label="Experience"
          className="relative z-15 w-full bg-[#040a26] text-white"
        >
          <TrackRecordSection
            onSelectCertificate={setSelectedCertificateId}
          />
        </section>

        {/* Credentials & Certifications — Interactive Frosted-Glass Folders */}
        <section
          id="credentials"
          aria-label="Credentials"
          className="relative z-20 w-full bg-white text-zinc-950 dark:bg-[#111114] dark:text-zinc-50 border-t border-zinc-200/80 dark:border-zinc-800/80 scroll-mt-16"
        >
          <CredentialsSection
            theme={theme}
            onSelectCertificate={setSelectedCertificateId}
          />
        </section>

        {/* Contact & Footer — Standard Document Flow */}
        <section
          id="contact"
          aria-label="Start a Conversation"
          className="relative z-20 w-full bg-zinc-50 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50 scroll-mt-16"
        >
          <ContactSection onNotify={showToast} />
        </section>
      </main>

      {/* Interactive Slide-Over Case Study Drawer (loaded on demand) */}
      {selectedProject && (
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNotify={showToast}
        />
      )}

      {/* Single-Certificate PDF & Multi-Codec Image Viewer Modal (loaded on demand) */}
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificateId(null)}
        />
      )}

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 text-xs sm:text-sm font-medium shadow-lg"
        >
          <Check
            className="w-4 h-4 text-blue-400 dark:text-blue-600"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
        </div>
      )}
      </div>
    </SmoothScrollProvider>
  );
}
