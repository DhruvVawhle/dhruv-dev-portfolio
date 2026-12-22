import { GithubIcon, LinkedinIcon, MailIcon } from './ui/animated-icons';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export function DVMonogram({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M10.50 6.00 H27.50 A26.00 26.00 0 0 1 27.50 58.00 H22.68 L30.86 48.26 A16.60 16.60 0 0 0 27.50 15.40 H19.90 V40.16 L33.14 24.38 L40.34 30.42 L17.20 58.00 H10.50 Z" />
    </svg>
  );
}

export function GitHubLogo({ className = 'w-4 h-4', size }: BrandLogoProps) {
  return (
    <GithubIcon
      size={size}
      className={size ? className : `${className} [&>svg]:w-full [&>svg]:h-full`}
    />
  );
}

export function LinkedInLogo({ className = 'w-4 h-4', size }: BrandLogoProps) {
  return (
    <LinkedinIcon
      size={size}
      className={size ? className : `${className} [&>svg]:w-full [&>svg]:h-full`}
    />
  );
}

export function MailLogo({ className = 'w-4 h-4', size }: BrandLogoProps) {
  return (
    <MailIcon
      size={size}
      className={size ? className : `${className} [&>svg]:w-full [&>svg]:h-full`}
    />
  );
}

export function PhoneLogo({ className = 'w-4 h-4' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

export function ResumeLogo({ className = 'w-4 h-4' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6 2a2.5 2.5 0 0 0-2.5 2.5v15A2.5 2.5 0 0 0 6 22h12a2.5 2.5 0 0 0 2.5-2.5V8.33a1.5 1.5 0 0 0-.44-1.06l-4.83-4.83A1.5 1.5 0 0 0 14.17 2H6Zm8 2.25 4.25 4.25H14V4.25ZM8 11.75a.85.85 0 0 1 .85-.85h6.3a.85.85 0 0 1 0 1.7h-6.3a.85.85 0 0 1-.85-.85Zm0 3.75a.85.85 0 0 1 .85-.85h6.3a.85.85 0 0 1 0 1.7h-6.3a.85.85 0 0 1-.85-.85Zm.85 2.9a.85.85 0 0 0 0 1.7h3.8a.85.85 0 0 0 0-1.7h-3.8Z"
      />
    </svg>
  );
}
