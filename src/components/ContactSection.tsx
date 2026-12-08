import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  GitHubLogo,
  LinkedInLogo,
  PhoneLogo,
  ResumeLogo,
} from './BrandMarkIcons';
import ContactCardSection, {
  type ContactFormPayload,
  type ContactSocialAction,
} from './ui/contact';
import ShutterGlyphFooter, {
  type ShutterFooterLink,
} from './ui/shutter-glyph-footer';
import { KineticArrow } from './ui/animated-icons';
import { useLenisScroll } from './ui/lenis-scroll';
import type { NoteSubmissionResponse } from '../lib/contactTypes';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export default function ContactSection({
  onNotify,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contactCardRef = useRef<HTMLDivElement>(null);
  const legalBarRef = useRef<HTMLDivElement>(null);
  const { scrollTo, subscribe } = useLenisScroll();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(
    null,
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [mailtoFallbackHref, setMailtoFallbackHref] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Desktop (>= 640px): reveal the floating right-side Back to top button as Contact nears its end.
  // Mobile (< 640px): show across Contact and top of Footer, handing off to the inline footer button once visible.
  useEffect(() => {
    let legalBarIntersecting = false;

    const updateVisibility = () => {
      const cardEl = contactCardRef.current;
      const sectionEl = sectionRef.current;
      if (!cardEl || !sectionEl) return;

      const vh =
        window.visualViewport?.height ||
        window.innerHeight ||
        document.documentElement.clientHeight;
      const vw =
        window.visualViewport?.width ||
        window.innerWidth ||
        document.documentElement.clientWidth;
      const isMobileViewport = vw < 640;

      if (isMobileViewport) {
        const sectionRect = sectionEl.getBoundingClientRect();
        const cardRect = cardEl.getBoundingClientRect();
        const legalRect = legalBarRef.current?.getBoundingClientRect();

        const enteredContact = cardRect.top <= vh * 0.78;
        const stillInContactOrFooter = sectionRect.bottom > 80;
        const legalBarVisible = Boolean(
          legalBarIntersecting ||
            (legalRect && legalRect.top <= vh - 4 && legalRect.bottom >= 0),
        );

        setShowBackToTop(
          enteredContact && stillInContactOrFooter && !legalBarVisible,
        );
        return;
      }

      const rect = cardEl.getBoundingClientRect();
      setShowBackToTop(rect.bottom <= vh * 1.08);
    };

    let legalObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined' && legalBarRef.current) {
      legalObserver = new IntersectionObserver(
        (entries) => {
          legalBarIntersecting = entries.some((entry) => entry.isIntersecting);
          updateVisibility();
        },
        { threshold: 0.05 },
      );
      legalObserver.observe(legalBarRef.current);
    }

    updateVisibility();
    const unsubscribeLenis = subscribe(() => updateVisibility());
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    window.visualViewport?.addEventListener('resize', updateVisibility);

    return () => {
      legalObserver?.disconnect();
      unsubscribeLenis();
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
      window.visualViewport?.removeEventListener('resize', updateVisibility);
    };
  }, [subscribe]);

  const handleBackToTop = () => {
    scrollTo(0, { duration: 1.15, immediate: reducedMotion });
  };

  const handleCopy = async (
    value: string,
    field: 'email' | 'phone' | 'draft',
    toastLabel: string,
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(toastLabel);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      onNotify('Copy unavailable in this browser context');
    }
  };

  const formatBody = (data: ContactFormPayload) => {
    return `Hi Dhruv,\n\nCategory: ${data.category}\nContext: Portfolio Contact\n\n${data.message}\n\n— ${data.name || 'Visitor'}${data.email ? ` (${data.email})` : ''}`;
  };

  const buildMailtoHref = (data: ContactFormPayload) => {
    const subject = encodeURIComponent(
      `[Portfolio · ${data.category}] Note from ${data.name}`,
    );
    const body = encodeURIComponent(formatBody(data));
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleFormSubmit = async (data: ContactFormPayload): Promise<boolean> => {
    setErrorMessage(null);
    setStatusMessage(null);
    setDelivered(false);
    setMailtoFallbackHref(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          contextType: 'portfolio',
          contextLabel: 'Portfolio Contact',
        }),
      });
      const result = (await response.json()) as NoteSubmissionResponse;

      if (!response.ok || !result.ok) {
        setErrorMessage(
          result.error || 'Unable to send your note right now. Please try again.',
        );
        setMailtoFallbackHref(buildMailtoHref(data));
        return false;
      }

      if (result.delivered) {
        setDelivered(true);
        setStatusMessage(
          result.message ||
            `Sent directly to ${PROFILE.name}’s inbox${result.referenceId ? ` (${result.referenceId})` : ''}.`,
        );
        onNotify('Note sent directly to Dhruv’s inbox');
        return true;
      }

      setMailtoFallbackHref(buildMailtoHref(data));
      setStatusMessage(
        result.message ||
          'Note prepared. Add GMAIL_APP_PASSWORD in Secrets for automatic delivery, or open the draft below.',
      );
      return false;
    } catch {
      setMailtoFallbackHref(buildMailtoHref(data));
      setErrorMessage(
        'Network unavailable right now. You can open the pre-filled email draft or copy your note below.',
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDraft = (data: ContactFormPayload) => {
    if (!data.message.trim()) {
      setErrorMessage('Write a brief note first to copy it.');
      return;
    }
    setErrorMessage(null);
    handleCopy(
      `To: ${PROFILE.email}\nSubject: [Portfolio · ${data.category}] Note from ${data.name || 'Visitor'}\n\n${formatBody(data)}`,
      'draft',
      'Formatted note copied to clipboard',
    );
  };

  const socialLinks: ContactSocialAction[] = [
    {
      id: 'github',
      name: 'GitHub',
      href: PROFILE.links.github,
      icon: <GitHubLogo className="w-[18px] h-[18px]" />,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      href: PROFILE.links.linkedin,
      icon: <LinkedInLogo className="w-4 h-4" />,
    },
    {
      id: 'phone',
      name: copiedField === 'phone' ? 'Copied number' : 'Copy phone',
      onClick: () =>
        handleCopy(PROFILE.phone, 'phone', `Copied ${PROFILE.phone}`),
      icon:
        copiedField === 'phone' ? (
          <Check className="w-[17px] h-[17px]" aria-hidden="true" />
        ) : (
          <PhoneLogo className="w-[17px] h-[17px]" />
        ),
    },
    {
      id: 'resume',
      name: 'Resume',
      href: PROFILE.links.liveResume,
      icon: <ResumeLogo className="w-[17px] h-[17px]" />,
    },
  ];

  const footerNavLinks: ShutterFooterLink[] = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#track-record' },
    { label: 'Credentials', href: '#credentials' },
  ];

  return (
    <div
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="w-full min-h-screen flex flex-col justify-between"
    >
      <div ref={contactCardRef} className="flex-1 flex flex-col">
        <ContactCardSection
          title="Get in touch"
          mainMessage="Send a note"
          contactEmail={PROFILE.email}
          contactPhone={PROFILE.phone}
          socialLinks={socialLinks}
          onSubmit={handleFormSubmit}
          onCopyEmail={() =>
            handleCopy(PROFILE.email, 'email', 'Email copied to clipboard')
          }
          onCopyDraft={handleCopyDraft}
          copiedEmail={copiedField === 'email'}
          copiedDraft={copiedField === 'draft'}
          isSubmitting={isSubmitting}
          delivered={delivered}
          mailtoFallbackHref={mailtoFallbackHref}
          statusMessage={statusMessage}
          errorMessage={errorMessage}
          className="flex-1 flex flex-col justify-center"
        />
      </div>

      {/* Interactive Animated Wordmark Footer with Mechanical Shutter Glyph */}
      <ShutterGlyphFooter
        wordmarkLeft="DHRUV"
        wordmarkRight="VAWHLE"
        copyrightName={PROFILE.name}
        email={PROFILE.email}
        cityLabel="Mumbai, India"
        navLinks={footerNavLinks}
        githubUrl={PROFILE.links.github}
        linkedinUrl={PROFILE.links.linkedin}
        resumeUrl={PROFILE.links.liveResume}
        onBackToTop={handleBackToTop}
        legalBarRef={legalBarRef}
      />

      {/* Persistent Right-Side Back to Top Button (desktop: Contact end through copyright; mobile: Contact/Footer until inline button appears) */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="floating-right-back-to-top"
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to the top of the portfolio"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 group inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white text-zinc-950 border border-black/10 hover:bg-[#FF5500] hover:text-zinc-950 hover:border-[#FF5500] active:bg-[#FF5500] active:border-[#FF5500] active:scale-[0.97] shadow-[0_10px_28px_rgba(0,0,0,0.34)] text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
          >
            <KineticArrow direction="up" size={15} />
            <span>Back to top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
