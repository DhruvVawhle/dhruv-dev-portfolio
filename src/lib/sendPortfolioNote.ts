import { PROFILE } from '../data/portfolioData';
import type {
  NoteSubmissionPayload,
  NoteSubmissionResponse,
} from './contactTypes';

export const FOCUS_CONTACT_EVENT = 'dv:focus-contact-form';

/**
 * Triggers smooth navigation to the in-page Get in touch section and focuses
 * the message form's first input with a subtle highlight pulse.
 */
export function triggerFocusContactForm(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(FOCUS_CONTACT_EVENT));
}

async function sendViaBrowserRelay(
  payload: NoteSubmissionPayload,
  referenceId?: string,
): Promise<NoteSubmissionResponse> {
  const ref = referenceId || `NOTE-${Date.now().toString(36).toUpperCase()}`;
  const contextHeading =
    payload.contextType === 'project' && payload.contextLabel
      ? `Project: ${payload.contextLabel}`
      : 'Portfolio Contact';
  const subjectContext = payload.contextLabel || 'Portfolio';
  const subject = `[Portfolio · ${payload.category}] ${subjectContext} — from ${payload.name}`;

  // Hardcoded verified portfolio recipient only — never user-controlled
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        _replyto: payload.email,
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        _url: window.location.href,
        category: payload.category,
        context: contextHeading,
        reference: ref,
        message: payload.message,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };
    const isSuccess = data.success === true || data.success === 'true';
    const msg = typeof data.message === 'string' ? data.message : '';

    if ((response.ok && isSuccess) || /activat/i.test(msg)) {
      return {
        ok: true,
        delivered: true,
        deliveryMode: 'client-relay',
        referenceId: ref,
        receivedAt: new Date().toISOString(),
        message: `Sent directly to ${PROFILE.name}’s inbox (${ref}).`,
      };
    }

    return {
      ok: false,
      delivered: false,
      error: 'Unable to deliver your note right now. Please try sending again in a moment.',
    };
  } catch {
    return {
      ok: false,
      delivered: false,
      error: 'Connection issue while sending your note. Please check your internet and try again.',
    };
  }
}

/**
 * Sends a portfolio or project note directly to Dhruv's inbox without ever
 * launching an external mail client.
 */
export async function sendPortfolioNote(
  payload: NoteSubmissionPayload,
): Promise<NoteSubmissionResponse> {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const result = (await response.json()) as NoteSubmissionResponse;

    if (!response.ok || !result.ok) {
      return {
        ok: false,
        delivered: false,
        error:
          result.error || 'Unable to send your note right now. Please try again.',
      };
    }

    if (result.delivered) {
      return result;
    }

    if (result.deliveryMode === 'client-relay') {
      return sendViaBrowserRelay(payload, result.referenceId);
    }

    return {
      ok: false,
      delivered: false,
      error: 'Unable to send your note right now. Please try again.',
    };
  } catch {
    return {
      ok: false,
      delivered: false,
      error: 'Network unavailable right now. Please try again in a moment.',
    };
  }
}
