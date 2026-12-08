import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Send,
  X,
} from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolioData';
import {
  NOTE_CATEGORIES,
  type NoteCategory,
  type NoteSubmissionResponse,
} from '../lib/contactTypes';

interface ProjectReportNoteProps {
  project: ProjectItem;
  onClose: () => void;
  onNotify?: (message: string) => void;
}

export default function ProjectReportNote({
  project,
  onClose,
  onNotify,
}: ProjectReportNoteProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<NoteCategory>('Report an Issue');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const contextLabel = `${project.title} (${project.category})`;

  useEffect(() => {
    setErrorMessage(null);
    setStatusMessage(null);
    setDelivered(false);
    setMailtoHref(null);
    setCopied(false);
    setCategory('Report an Issue');
    setMessage('');
  }, [project.id]);

  const formatPlainNote = (
    senderName: string,
    senderEmail: string,
    noteCategory: NoteCategory,
    noteMessage: string,
  ) =>
    `Hi Dhruv,\n\nCategory: ${noteCategory}\nProject: ${contextLabel}\n\n${noteMessage}\n\n— ${senderName || 'Visitor'}${senderEmail ? ` (${senderEmail})` : ''}`;

  const buildMailto = (
    senderName: string,
    senderEmail: string,
    noteCategory: NoteCategory,
    noteMessage: string,
  ) => {
    const subject = encodeURIComponent(
      `[Portfolio · ${noteCategory}] ${project.title} — from ${senderName}`,
    );
    const body = encodeURIComponent(
      formatPlainNote(senderName, senderEmail, noteCategory, noteMessage),
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);
    setStatusMessage(null);
    setDelivered(false);
    setMailtoHref(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please enter your name, email address, and note.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          category,
          message: trimmedMessage,
          contextType: 'project',
          contextId: project.id,
          contextLabel,
          website,
        }),
      });
      const result = (await response.json()) as NoteSubmissionResponse;

      if (!response.ok || !result.ok) {
        setErrorMessage(
          result.error || 'Unable to send your note right now. Please try again.',
        );
        setMailtoHref(buildMailto(trimmedName, trimmedEmail, category, trimmedMessage));
        return;
      }

      if (result.delivered) {
        setDelivered(true);
        setStatusMessage(
          result.message ||
            `Sent directly to ${PROFILE.name}’s inbox${result.referenceId ? ` (${result.referenceId})` : ''}.`,
        );
        setName('');
        setEmail('');
        setMessage('');
        setWebsite('');
        onNotify?.(`Note about ${project.title} sent to Dhruv’s inbox`);
        return;
      }

      setMailtoHref(buildMailto(trimmedName, trimmedEmail, category, trimmedMessage));
      setStatusMessage(
        result.message ||
          `Your note is ready to send. Open the pre-filled email below to reach ${PROFILE.name} directly.`,
      );
    } catch {
      setMailtoHref(buildMailto(trimmedName, trimmedEmail, category, trimmedMessage));
      setErrorMessage(
        'Network unavailable right now. Use the mail draft or copy button below.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!message.trim()) {
      setErrorMessage('Write a brief note first to copy it.');
      return;
    }
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: [Portfolio · ${category}] ${project.title} — from ${name.trim() || 'Visitor'}\n\n${formatPlainNote(name.trim(), email.trim(), category, message.trim())}`,
      );
      setCopied(true);
      onNotify?.('Formatted project note copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.('Copy unavailable in this browser context');
    }
  };

  return (
    <div
      aria-label={`Send a note or report about ${project.title}`}
      className="rounded-[26px] sm:rounded-[30px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-[#17171B] p-4 sm:p-5 space-y-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <h3 className="font-display text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Report or send a note
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Tagged context:{' '}
            <span className="font-mono font-medium text-zinc-900 dark:text-zinc-200">
              {project.title} · {project.category}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close report note form"
          className="inline-flex items-center justify-center w-8 h-8 rounded-[10px] border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {/* Hidden anti-spam honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={`report-website-${project.id}`}>Website</label>
          <input
            id={`report-website-${project.id}`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label
              htmlFor={`report-name-${project.id}`}
              className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200"
            >
              Your name
            </label>
            <input
              id={`report-name-${project.id}`}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              disabled={isSubmitting}
              className="w-full px-3 py-2 text-sm rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D10] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-colors disabled:opacity-60"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor={`report-email-${project.id}`}
              className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200"
            >
              Your email
            </label>
            <input
              id={`report-email-${project.id}`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={isSubmitting}
              className="w-full px-3 py-2 text-sm rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D10] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-colors disabled:opacity-60"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label
            htmlFor={`report-category-${project.id}`}
            className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200"
          >
            Category
          </label>
          <select
            id={`report-category-${project.id}`}
            value={category}
            onChange={(e) => setCategory(e.target.value as NoteCategory)}
            disabled={isSubmitting}
            className="w-full px-3 py-2 text-sm rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D10] text-zinc-950 dark:text-zinc-50 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {NOTE_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label
            htmlFor={`report-message-${project.id}`}
            className="block text-xs font-semibold text-zinc-900 dark:text-zinc-200"
          >
            Note or issue details
          </label>
          <textarea
            id={`report-message-${project.id}`}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Share a note, feedback, or broken link report about ${project.title}...`}
            disabled={isSubmitting}
            className="w-full px-3 py-2 text-sm rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D10] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-300 transition-colors resize-y disabled:opacity-60"
          />
        </div>

        {errorMessage && (
          <div role="alert" className="space-y-1.5">
            <p className="text-xs font-medium text-red-600 dark:text-red-400">
              {errorMessage}
            </p>
            {mailtoHref && !delivered && !statusMessage && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C23D00] dark:text-[#FF8547] hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open pre-filled email in your mail app</span>
              </a>
            )}
          </div>
        )}

        {statusMessage && (
          <div
            role="status"
            className={
              delivered
                ? 'rounded-[10px] border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-950/40 px-3 py-2.5 text-xs font-medium text-emerald-900 dark:text-emerald-200 space-y-1.5'
                : 'rounded-[10px] border border-orange-200 dark:border-orange-800/70 bg-orange-50/90 dark:bg-orange-950/35 px-3 py-2.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 space-y-2'
            }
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
            {mailtoHref && !delivered && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#C23D00] dark:text-[#FF8547] hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open pre-filled email in your mail app</span>
              </a>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-zinc-950 hover:bg-blue-700 dark:bg-zinc-50 dark:hover:bg-blue-500 text-white dark:text-zinc-950 dark:hover:text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                <span>Sending…</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send directly to Dhruv</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-[10px] border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#E04600] dark:text-[#FF7A33]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy note</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
