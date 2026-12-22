'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { Check, CheckCircle2, Copy, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import {
  NOTE_CATEGORIES,
  type NoteCategory,
} from '../../lib/contactTypes';
import { FOCUS_CONTACT_EVENT } from '../../lib/sendPortfolioNote';
import {
  MailIcon,
  OrigamiPaperPlane,
  PaperPlaneLaunchOverlay,
} from './animated-icons';
import { TextReveal } from './text-reveal';

export interface ContactSocialAction {
  id: string;
  name: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  category: NoteCategory;
  message: string;
  website?: string;
}

export interface ContactCardSectionProps {
  title?: string;
  mainMessage?: string;
  contactEmail: string;
  contactPhone?: string;
  socialLinks?: ContactSocialAction[];
  onSubmit?: (data: ContactFormPayload) => boolean | void | Promise<boolean | void>;
  onCopyEmail?: () => void;
  onCopyDraft?: (data: ContactFormPayload) => void;
  copiedEmail?: boolean;
  copiedDraft?: boolean;
  isSubmitting?: boolean;
  delivered?: boolean;
  statusMessage?: string | null;
  errorMessage?: string | null;
  className?: string;
}

export const ContactCardSection: React.FC<ContactCardSectionProps> = ({
  title = "Let's build something amazing together!",
  mainMessage = 'Reach out today.',
  contactEmail,
  socialLinks = [],
  onSubmit,
  onCopyEmail,
  onCopyDraft,
  copiedEmail = false,
  copiedDraft = false,
  isSubmitting = false,
  delivered = false,
  statusMessage = null,
  errorMessage = null,
  className,
}) => {
  const nameInputRef = React.useRef<HTMLInputElement>(null);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [category, setCategory] = React.useState<NoteCategory>('General Inquiry');
  const [message, setMessage] = React.useState('');
  const [website, setWebsite] = React.useState('');
  const [localError, setLocalError] = React.useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [highlightForm, setHighlightForm] = React.useState(false);
  const [launchId, setLaunchId] = React.useState(0);
  const [isLaunching, setIsLaunching] = React.useState(false);
  const launchTimerRef = React.useRef<number | null>(null);

  const focusNameInput = React.useCallback((delayMs = 0) => {
    const run = () => {
      const input = nameInputRef.current;
      if (!input) return;
      input.focus({ preventScroll: true });
      setHighlightForm(true);
      window.setTimeout(() => setHighlightForm(false), 1200);
    };
    if (delayMs > 0) {
      window.setTimeout(run, delayMs);
    } else {
      run();
    }
  }, []);

  React.useEffect(() => {
    const onFocusRequest = () => focusNameInput(520);
    window.addEventListener(FOCUS_CONTACT_EVENT, onFocusRequest);
    return () => window.removeEventListener(FOCUS_CONTACT_EVENT, onFocusRequest);
  }, [focusNameInput]);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  React.useEffect(() => {
    return () => {
      if (launchTimerRef.current) window.clearTimeout(launchTimerRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isLaunching) return;
    setLocalError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setLocalError('Please enter your name, email address, and a brief note.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setLocalError('Please enter a valid email address.');
      return;
    }

    // Launch the handmade origami paper plane immediately on throw
    if (launchTimerRef.current) window.clearTimeout(launchTimerRef.current);
    setLaunchId((prev) => prev + 1);
    setIsLaunching(true);
    launchTimerRef.current = window.setTimeout(() => {
      setIsLaunching(false);
    }, 1200);

    const shouldReset = await onSubmit?.({
      name: name.trim(),
      email: email.trim(),
      category,
      message: message.trim(),
      website,
    });

    if (shouldReset) {
      setName('');
      setEmail('');
      setCategory('General Inquiry');
      setMessage('');
      setWebsite('');
    }
  };

  const activeError = errorMessage || localError;

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden bg-[#D9D9DC] dark:bg-[#101014] py-10 sm:py-24 lg:py-28',
        className,
      )}
    >
      {/* Animated Sculptural Warm Orange / Amber / Gold 3D-Style Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Soft neutral architectural backdrop wash */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#CBCBD0] via-[#E5DDD5] to-[#F7D774] dark:from-[#121217] dark:via-[#1F1512] dark:to-[#2B170A]" />

        {/* Large primary warm sculptural orange sphere (upper-left) */}
        <div
          className="contact-orb-1 absolute -top-[18%] -left-[14%] w-[68vw] max-w-[820px] aspect-square rounded-full"
          style={{
            background:
              'radial-gradient(circle at 28% 26%, #FFF176 0%, #FFB020 28%, #FF6200 62%, #D93800 88%, rgba(160,34,0,0.85) 100%)',
            boxShadow:
              'inset -40px -40px 90px rgba(120, 24, 0, 0.32), 0 40px 100px rgba(255, 85, 0, 0.25)',
          }}
        />

        {/* Lower-left sweeping golden-amber sculptural horizon curve */}
        <div
          className="contact-orb-2 absolute -bottom-[38%] -left-[12%] w-[78vw] max-w-[960px] aspect-[1.25/1] rounded-[50%]"
          style={{
            background:
              'radial-gradient(ellipse at 35% 22%, #FFF380 0%, #FFC933 38%, #FF9E1B 74%, #E86A00 100%)',
            boxShadow:
              '0 -16px 50px rgba(120, 36, 0, 0.28), inset 0 24px 60px rgba(255, 255, 220, 0.45)',
          }}
        />

        {/* Center-right warm coral-orange curved sculptural ridge */}
        <div
          className="contact-orb-3 absolute -bottom-[26%] right-[4%] w-[56vw] max-w-[700px] aspect-square rounded-full"
          style={{
            background:
              'radial-gradient(circle at 38% 30%, #FFAE34 0%, #FF6B1A 52%, #E04800 85%, #9B2800 100%)',
            boxShadow: '0 -20px 60px rgba(0, 0, 0, 0.2)',
          }}
        />

        {/* Subtle dark mode veil so dark mode feels deep & luminous without harsh glare */}
        <div className="hidden dark:block absolute inset-0 bg-black/45" />
      </div>

      {/* Main 2-Column Content Container */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 lg:gap-12 items-end">
          {/* Left Column: Restrained Display Title */}
          <div className="lg:col-span-6 lg:pb-8 space-y-1.5 sm:space-y-4">
            <TextReveal
              as="h2"
              id="contact-heading"
              duration={0.8}
              stagger={0.08}
              className="font-display text-[1.7rem] sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.1] text-zinc-950 dark:text-white max-w-md"
            >
              {title}
            </TextReveal>
            <TextReveal
              as="p"
              delay={0.12}
              stagger={0.075}
              duration={0.74}
              className="text-[13px] sm:text-[15px] text-zinc-950/90 dark:text-zinc-200/90 max-w-md leading-snug sm:leading-relaxed"
            >
              Available for software engineering roles, full-stack work, and applied AI collaborations in Mumbai or remote.
            </TextReveal>
          </div>

          {/* Right Column: Elevated Floating Contact Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[24px] sm:rounded-[34px] lg:rounded-[36px] bg-white/96 dark:bg-[#111114]/96 backdrop-blur-md border border-black/[0.06] dark:border-zinc-800 shadow-[0_24px_70px_rgba(0,0,0,0.16)] p-4 sm:p-7 lg:p-8 overflow-hidden">
              {/* Subtle warm blush accent inside upper-right card corner (faithful to reference) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-10 w-36 h-36 rounded-full bg-orange-200/45 dark:bg-orange-500/12 blur-xl"
              />

              <div className="relative space-y-4 sm:space-y-6">
                {/* Card Header & Direct Contact Block */}
                <div className="space-y-2.5 sm:space-y-4">
                  <TextReveal
                    as="h3"
                    delay={0.1}
                    duration={0.74}
                    className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-zinc-50"
                  >
                    {mainMessage}
                  </TextReveal>

                  <div className="space-y-1 sm:space-y-1.5">
                    <p className="text-[11px] sm:text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Mail me at
                    </p>
                    <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-2.5">
                      <button
                        type="button"
                        onClick={() => focusNameInput(0)}
                        className="inline-flex items-center gap-1.5 sm:gap-2 text-[13.5px] sm:text-[15px] font-semibold text-zinc-950 dark:text-zinc-50 hover:text-[#E04600] dark:hover:text-[#FF7A33] transition-colors break-all sm:break-normal cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] rounded-sm"
                      >
                        <MailIcon size={16} />
                        <span>{contactEmail}</span>
                      </button>
                      {onCopyEmail && (
                        <button
                          type="button"
                          onClick={onCopyEmail}
                          className="inline-flex items-center gap-1 shrink-0 min-h-[32px] sm:min-h-0 px-2.5 sm:px-2 py-1 rounded-[8px] border border-zinc-200 dark:border-zinc-800 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3 h-3 text-[#E04600] dark:text-[#FF7A33]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {socialLinks.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-0.5 sm:pt-1">
                      <span className="text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-400 mr-0.5 sm:mr-1">
                        or
                      </span>
                      {socialLinks.map((social) => {
                        const buttonClasses =
                          'relative inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 text-zinc-800 dark:text-zinc-200 shadow-2xs hover:bg-zinc-950 hover:text-white hover:border-zinc-950 dark:hover:bg-[#FF5500] dark:hover:text-zinc-950 dark:hover:border-[#FF5500] hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-[#FF5500]';

                        return social.onClick ? (
                          <button
                            key={social.id}
                            type="button"
                            onClick={social.onClick}
                            aria-label={social.name}
                            className={`${buttonClasses} cursor-pointer`}
                          >
                            {social.icon}
                          </button>
                        ) : (
                          <a
                            key={social.id}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            className={buttonClasses}
                          >
                            {social.icon}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Hairline divider inside card */}
                <div className="h-px w-full bg-zinc-200/80 dark:bg-zinc-800/80" />

                {/* Structured Message Form */}
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4" noValidate>
                  {/* Hidden anti-spam honeypot */}
                  <div
                    className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
                    aria-hidden="true"
                  >
                    <label htmlFor="contact-website" aria-hidden="true">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      aria-hidden="true"
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <p className="hidden sm:block text-sm text-zinc-600 dark:text-zinc-400">
                    Leave a brief note or report directly to my inbox
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="space-y-1 sm:space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-[11.5px] sm:text-xs font-semibold text-zinc-900 dark:text-zinc-200"
                      >
                        Your name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        disabled={isSubmitting}
                        className={cn(
                          'w-full min-h-[44px] sm:min-h-0 px-3 py-2 sm:px-3.5 sm:py-2.5 text-base sm:text-sm rounded-[10px] sm:rounded-[12px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0E] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-all disabled:opacity-60',
                          highlightForm && 'ring-2 ring-[#FF5500]/65 border-[#FF5500] dark:border-[#FF5500]',
                        )}
                      />
                    </div>

                    <div className="space-y-1 sm:space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-[11.5px] sm:text-xs font-semibold text-zinc-900 dark:text-zinc-200"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        disabled={isSubmitting}
                        className="w-full min-h-[44px] sm:min-h-0 px-3 py-2 sm:px-3.5 sm:py-2.5 text-base sm:text-sm rounded-[10px] sm:rounded-[12px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0E] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-colors disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 sm:space-y-1.5">
                    <label
                      htmlFor="contact-category"
                      className="block text-[11.5px] sm:text-xs font-semibold text-zinc-900 dark:text-zinc-200"
                    >
                      Category
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as NoteCategory)}
                      disabled={isSubmitting}
                      className="w-full min-h-[44px] sm:min-h-0 px-3 py-2 sm:px-3.5 sm:py-2.5 text-base sm:text-sm rounded-[10px] sm:rounded-[12px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0E] text-zinc-950 dark:text-zinc-50 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {NOTE_CATEGORIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1 sm:space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11.5px] sm:text-xs font-semibold text-zinc-900 dark:text-zinc-200"
                    >
                      Note or message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your project idea, feedback, role, or issue..."
                      disabled={isSubmitting}
                      className="w-full min-h-[82px] sm:min-h-[106px] px-3 py-2 sm:px-3.5 sm:py-2.5 text-base sm:text-sm rounded-[10px] sm:rounded-[12px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0B0B0E] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-colors resize-y disabled:opacity-60"
                    />
                  </div>

                  {activeError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {activeError}
                    </p>
                  )}

                  {statusMessage && !isLaunching && !isSubmitting && (
                    <motion.div
                      role="status"
                      aria-live="polite"
                      aria-atomic="true"
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        'rounded-[10px] sm:rounded-[12px] border px-3.5 py-2.5 text-xs font-medium',
                        delivered
                          ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                          : 'border-orange-200 dark:border-orange-800/70 bg-orange-50/90 dark:bg-orange-950/35 text-zinc-900 dark:text-zinc-100',
                      )}
                    >
                      <div className="flex items-start gap-2">
                        {delivered ? (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : null}
                        <p className="leading-relaxed">{statusMessage}</p>
                      </div>
                    </motion.div>
                  )}

                  {/* Full-width Primary Dark CTA with handmade paper-plane throw animation */}
                  <div className="space-y-1.5 sm:space-y-2.5 pt-0.5 sm:pt-1">
                    <div className="relative overflow-visible">
                      <PaperPlaneLaunchOverlay
                        launchId={launchId}
                        active={isLaunching}
                      />

                      <button
                        type="submit"
                        disabled={isSubmitting || isLaunching}
                        className="group relative w-full min-h-[46px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-[10px] sm:rounded-[12px] bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-sm font-medium transition-colors cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white [-webkit-tap-highlight-color:transparent]"
                      >
                        {isLaunching ? (
                          <span>Sending note…</span>
                        ) : isSubmitting ? (
                          <>
                            <Loader2
                              className="w-3.5 h-3.5 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Sending note…</span>
                          </>
                        ) : (
                          <>
                            <motion.span
                              key={`plane-ready-${launchId}`}
                              initial={
                                launchId > 0 && !reducedMotion
                                  ? { opacity: 0, x: -10, y: 6, scale: 0.85 }
                                  : false
                              }
                              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                              transition={{
                                duration: 0.28,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="inline-flex items-center justify-center"
                            >
                              <OrigamiPaperPlane
                                size={16}
                                className="transition-transform duration-200 ease-out group-hover:-translate-x-0.5 group-hover:translate-y-0.5 group-hover:-rotate-12"
                              />
                            </motion.span>
                            <span>Send a note</span>
                          </>
                        )}
                      </button>
                    </div>

                    {onCopyDraft && (
                      <button
                        type="button"
                        onClick={() =>
                          onCopyDraft({
                            name: name.trim(),
                            email: email.trim(),
                            category,
                            message: message.trim(),
                          })
                        }
                        className="w-full min-h-[38px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 py-1 sm:py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#E04600] dark:text-[#FF7A33]" aria-hidden="true" />
                            <span>Formatted message copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Or copy formatted message to clipboard</span>
                          </>
                        )}
                      </button>
                    )}

                    {/* Persistent live region for screen reader submission and copy announcements */}
                    <p
                      role="status"
                      aria-live="polite"
                      aria-atomic="true"
                      className="sr-only"
                    >
                      {isSubmitting || isLaunching
                        ? 'Sending your note…'
                        : copiedEmail
                          ? 'Email address copied to clipboard.'
                          : copiedDraft
                            ? 'Formatted message copied to clipboard.'
                            : statusMessage || activeError || ''}
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCardSection;
