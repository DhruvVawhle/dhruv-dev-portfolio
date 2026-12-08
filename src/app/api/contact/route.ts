import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { PROFILE } from '../../../data/portfolioData';
import { getSiteUrl } from '../../../lib/seo';
import {
  NOTE_CATEGORIES,
  type NoteCategory,
  type NoteContextType,
  type NoteSubmissionResponse,
} from '../../../lib/contactTypes';

export const runtime = 'nodejs';

const EMAIL_RE = /^[^\s@<>",;\\]+@[^\s@<>",;\\]+\.[^\s@<>",;\\]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 1000;

const ipHits = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  if (ipHits.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of ipHits.entries()) {
      const recent = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
      if (recent.length === 0) ipHits.delete(key);
      else ipHits.set(key, recent);
    }
  }
  const existing = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (existing.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, existing);
    return true;
  }
  existing.push(now);
  ipHits.set(ip, existing);
  return false;
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n\t\u0000-\u001F\u007F]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIstTimestamp(date: Date): string {
  try {
    return (
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(date) + ' IST'
    );
  } catch {
    return date.toISOString();
  }
}

function buildHtmlEmail(params: {
  referenceId: string;
  timestampIst: string;
  category: NoteCategory;
  contextHeading: string;
  name: string;
  email: string;
  message: string;
}): string {
  const safeRef = escapeHtml(params.referenceId);
  const safeTime = escapeHtml(params.timestampIst);
  const safeCategory = escapeHtml(params.category);
  const safeContext = escapeHtml(params.contextHeading);
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeMessageHtml = escapeHtml(params.message).replace(/\r?\n/g, '<br />');

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:14px;overflow:hidden;">
      <tr>
        <td style="background:#09090b;color:#fafafa;padding:20px 24px;">
          <div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#ff7a33;font-weight:700;">
            ${safeCategory}
          </div>
          <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;font-weight:700;color:#ffffff;">
            New Portfolio Note &middot; ${safeContext}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:22px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;margin-bottom:18px;font-size:13px;">
            <tr>
              <td style="padding:6px 0;color:#71717a;width:110px;vertical-align:top;">From</td>
              <td style="padding:6px 0;color:#09090b;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#71717a;vertical-align:top;">Reply-To</td>
              <td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#0a45ff;text-decoration:none;font-weight:600;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#71717a;vertical-align:top;">Context</td>
              <td style="padding:6px 0;color:#18181b;font-weight:500;">${safeContext}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;color:#71717a;vertical-align:top;">Reference</td>
              <td style="padding:6px 0;color:#52525b;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;">${safeRef} &middot; ${safeTime}</td>
            </tr>
          </table>
          <div style="border-top:1px solid #e4e4e7;padding-top:16px;">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#71717a;margin-bottom:8px;">
              Message
            </div>
            <div style="font-size:14px;line-height:1.65;color:#18181b;">
              ${safeMessageHtml}
            </div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background:#fafafa;border-top:1px solid #e4e4e7;font-size:11px;color:#71717a;">
          Sent from your portfolio contact &amp; project reporter. Hit Reply in Gmail to respond directly to ${safeName}.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendViaFormSubmitRelay(params: {
  recipientEmail: string;
  name: string;
  email: string;
  subject: string;
  category: NoteCategory;
  contextHeading: string;
  referenceId: string;
  timestampIst: string;
  message: string;
}): Promise<{ delivered: boolean; needsActivation?: boolean }> {
  const siteUrl = getSiteUrl();
  // Always target the fixed FormSubmit AJAX host with server-verified recipient only
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(params.recipientEmail)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: siteUrl,
        Referer: `${siteUrl}/`,
      },
      body: JSON.stringify({
        name: params.name,
        email: params.email,
        _replyto: params.email,
        _subject: params.subject,
        _template: 'table',
        _captcha: 'false',
        _url: `${siteUrl}/`,
        category: params.category,
        context: params.contextHeading,
        reference: params.referenceId,
        submitted_at: params.timestampIst,
        message: params.message,
      }),
      signal: AbortSignal.timeout(12_000),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      console.warn('[contact-api] Direct relay returned non-JSON status:', response.status);
      return { delivered: false };
    }

    const data = (await response.json()) as {
      success?: boolean | string;
      message?: string;
    };
    const isSuccess = data.success === true || data.success === 'true';
    const msg = typeof data.message === 'string' ? data.message : '';

    if (response.ok && isSuccess) {
      return { delivered: true };
    }

    if (/activat/i.test(msg)) {
      console.warn(
        '[contact-api] FormSubmit sent a one-time activation email to the inbox; click Activate Form in Gmail to complete setup.',
      );
      return { delivered: true, needsActivation: true };
    }

    console.warn('[contact-api] Direct relay rejected request:', response.status);
    return { delivered: false };
  } catch (err: unknown) {
    const reason = err instanceof Error ? err.name : 'RELAY_ERROR';
    console.warn('[contact-api] Direct relay request error:', reason);
    return { delivered: false };
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      category?: unknown;
      message?: unknown;
      contextType?: unknown;
      contextId?: unknown;
      contextLabel?: unknown;
      website?: unknown;
    };

    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    const referenceId = `NOTE-${Date.now().toString(36).toUpperCase()}`;
    const receivedDate = new Date();
    const receivedAt = receivedDate.toISOString();

    // Silently accept bot submissions without invoking SMTP
    if (honeypot) {
      return NextResponse.json<NoteSubmissionResponse>(
        {
          ok: true,
          delivered: true,
          deliveryMode: 'smtp',
          referenceId,
          receivedAt,
        },
        { status: 200 },
      );
    }

    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp, Date.now())) {
      return NextResponse.json<NoteSubmissionResponse>(
        {
          ok: false,
          error: 'Too many notes sent recently. Please wait a few minutes and try again.',
        },
        { status: 429 },
      );
    }

    const rawName = typeof body.name === 'string' ? body.name.trim() : '';
    const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
    const rawCategory = typeof body.category === 'string' ? body.category.trim() : '';
    const rawContextType = typeof body.contextType === 'string' ? body.contextType.trim() : '';
    const rawContextLabel =
      typeof body.contextLabel === 'string' ? body.contextLabel.trim() : '';

    if (!rawName || !rawEmail || !rawMessage) {
      return NextResponse.json<NoteSubmissionResponse>(
        {
          ok: false,
          error: 'Please enter your name, email address, and a brief note.',
        },
        { status: 400 },
      );
    }

    if (rawName.length > 120 || rawEmail.length > 200 || rawMessage.length > 4000) {
      return NextResponse.json<NoteSubmissionResponse>(
        { ok: false, error: 'Input exceeds maximum allowed length.' },
        { status: 400 },
      );
    }

    const name = sanitizeHeader(rawName);
    const email = sanitizeHeader(rawEmail);

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json<NoteSubmissionResponse>(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 },
      );
    }

    const category: NoteCategory = NOTE_CATEGORIES.includes(rawCategory as NoteCategory)
      ? (rawCategory as NoteCategory)
      : 'General Inquiry';

    const contextType: NoteContextType =
      rawContextType === 'project' ? 'project' : 'portfolio';
    const cleanContextLabel = sanitizeHeader(rawContextLabel).slice(0, 160);
    const contextHeading =
      contextType === 'project' && cleanContextLabel
        ? `Project: ${cleanContextLabel}`
        : 'Portfolio Contact';

    const smtpUser = process.env.GMAIL_SMTP_USER?.trim() || PROFILE.email;
    const smtpPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
    const recipientEmail =
      sanitizeHeader(process.env.CONTACT_RECIPIENT_EMAIL?.trim() || '') ||
      smtpUser ||
      PROFILE.email;

    const timestampIst = formatIstTimestamp(receivedDate);
    const subjectContext = cleanContextLabel || 'Portfolio';
    const subject = `[Portfolio · ${category}] ${subjectContext} — from ${name}`;

    // Primary path: direct Gmail SMTP when GMAIL_APP_PASSWORD is configured
    if (smtpPass) {
      const textBody = [
        `New Portfolio Note (${referenceId})`,
        `Time: ${timestampIst}`,
        `Category: ${category}`,
        `Context: ${contextHeading}`,
        `From: ${name} <${email}>`,
        '',
        rawMessage,
      ].join('\n');

      const htmlBody = buildHtmlEmail({
        referenceId,
        timestampIst,
        category,
        contextHeading,
        name,
        email,
        message: rawMessage,
      });

      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      });

      try {
        await transporter.sendMail({
          from: `"Portfolio · ${name.replace(/"/g, '')}" <${smtpUser}>`,
          to: recipientEmail,
          replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
          subject,
          text: textBody,
          html: htmlBody,
        });

        return NextResponse.json<NoteSubmissionResponse>(
          {
            ok: true,
            delivered: true,
            deliveryMode: 'smtp',
            referenceId,
            receivedAt,
            message: `Sent directly to ${PROFILE.name}’s inbox (${referenceId}).`,
          },
          { status: 200 },
        );
      } catch (err: unknown) {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code?: unknown }).code)
            : 'SMTP_ERROR';
        console.error('[contact-api] Gmail SMTP send failed; falling back to direct relay:', code);
      }
    }

    // Automatic zero-key backup path: server-side FormSubmit AJAX relay
    const relayResult = await sendViaFormSubmitRelay({
      recipientEmail,
      name,
      email,
      subject,
      category,
      contextHeading,
      referenceId,
      timestampIst,
      message: rawMessage,
    });

    if (relayResult.delivered) {
      return NextResponse.json<NoteSubmissionResponse>(
        {
          ok: true,
          delivered: true,
          deliveryMode: 'relay',
          referenceId,
          receivedAt,
          message: `Sent directly to ${PROFILE.name}’s inbox (${referenceId}).`,
        },
        { status: 200 },
      );
    }

    // Final seamless in-page handoff if serverless IP is challenged by relay WAF
    return NextResponse.json<NoteSubmissionResponse>(
      {
        ok: true,
        delivered: false,
        deliveryMode: 'client-relay',
        referenceId,
        receivedAt,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json<NoteSubmissionResponse>(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    );
  }
}
