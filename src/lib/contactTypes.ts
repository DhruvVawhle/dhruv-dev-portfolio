export type NoteCategory =
  | 'General Inquiry'
  | 'Project Collaboration'
  | 'Feedback / Suggestion'
  | 'Report an Issue';

export const NOTE_CATEGORIES: readonly NoteCategory[] = [
  'General Inquiry',
  'Project Collaboration',
  'Feedback / Suggestion',
  'Report an Issue',
] as const;

export type NoteContextType = 'portfolio' | 'project';

export interface NoteSubmissionPayload {
  name: string;
  email: string;
  category: NoteCategory;
  message: string;
  contextType?: NoteContextType;
  contextId?: string;
  contextLabel?: string;
  /** Hidden anti-spam honeypot field — must stay empty for real visitors. */
  website?: string;
}

export interface NoteSubmissionResponse {
  ok: boolean;
  delivered?: boolean;
  deliveryMode?: 'smtp' | 'relay' | 'client-relay';
  referenceId?: string;
  receivedAt?: string;
  message?: string;
  error?: string;
}
