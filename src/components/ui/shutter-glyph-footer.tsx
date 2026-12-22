'use client';

import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { FileText } from 'lucide-react';
import { cn } from '../../lib/utils';
import { GitHubLogo, LinkedInLogo, MailLogo } from '../BrandMarkIcons';
import { KineticArrow } from './animated-icons';
import { MaskedLine, TextReveal } from './text-reveal';
import { triggerFocusContactForm } from '../../lib/sendPortfolioNote';

export interface ShutterFooterLink {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

export interface ShutterGlyphFooterProps {
  wordmarkLeft?: string;
  wordmarkRight?: string;
  copyrightName: string;
  email: string;
  cityLabel?: string;
  navLinks: ShutterFooterLink[];
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl?: string;
  onDirectContact?: () => void;
  onBackToTop?: () => void;
  legalBarRef?: React.Ref<HTMLDivElement>;
  className?: string;
}

function formatMumbaiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
      .format(new Date())
      .toUpperCase();
  } catch {
    return 'IST';
  }
}

const BLADE_ANGLES = [0, 60, 120, 180, 240, 300];

/**
 * Interactive 6-blade mechanical camera shutter aperture glyph embedded
 * directly inside the monumental geometric SVG wordmark.
 */
interface ShutterApertureSvgProps {
  cx: number;
  cy: number;
  radius: number;
  pointerX: number; // normalized -1..1 relative to glyph
  pointerY: number; // normalized -1..1 relative to glyph
  isHoveringFooter: boolean;
  isSnapping: boolean;
  reducedMotion: boolean;
  onSnap: () => void;
}

const ShutterApertureGlyph: React.FC<ShutterApertureSvgProps> = ({
  cx,
  cy,
  radius,
  pointerX,
  pointerY,
  isHoveringFooter,
  isSnapping,
  reducedMotion,
  onSnap,
}) => {
  const clipId = React.useId();

  // Pointer angle around the shutter center
  const targetAngle = React.useMemo(() => {
    if (reducedMotion || !isHoveringFooter) return 0;
    const rad = Math.atan2(pointerY, pointerX);
    return (rad * 180) / Math.PI;
  }, [pointerX, pointerY, isHoveringFooter, reducedMotion]);

  // Proximity-driven iris dilation: closer cursor opens the aperture wider
  const targetBladeRotation = React.useMemo(() => {
    if (reducedMotion) return 22;
    if (isSnapping) return 4; // mechanical snap shut
    if (!isHoveringFooter) return 18;
    const dist = Math.min(1.4, Math.hypot(pointerX, pointerY));
    // Closer to the glyph = wider open (up to 38deg), farther = tighter (12deg)
    return 12 + (1 - Math.min(1, dist / 1.35)) * 28;
  }, [pointerX, pointerY, isHoveringFooter, isSnapping, reducedMotion]);

  const ringAngleMv = useMotionValue(0);
  const bladeAngleMv = useMotionValue(18);

  React.useEffect(() => {
    ringAngleMv.set(targetAngle);
  }, [targetAngle, ringAngleMv]);

  React.useEffect(() => {
    bladeAngleMv.set(targetBladeRotation);
  }, [targetBladeRotation, bladeAngleMv]);

  const smoothRingAngle = useSpring(ringAngleMv, {
    stiffness: 110,
    damping: 20,
    mass: 0.6,
  });

  const smoothBladeAngle = useSpring(bladeAngleMv, {
    stiffness: isSnapping ? 420 : 160,
    damping: isSnapping ? 26 : 22,
    mass: 0.45,
  });

  // Subtle iris pupil shift following cursor coordinates
  const pupilOffsetX = reducedMotion || !isHoveringFooter ? 0 : pointerX * 3.5;
  const pupilOffsetY = reducedMotion || !isHoveringFooter ? 0 : pointerY * 3.5;

  const coreScale = useTransform(smoothBladeAngle, [4, 40], [0.22, 1.0]);

  const innerR = radius * 0.84;

  return (
    <g
      transform={`translate(${cx}, ${cy})`}
      role="button"
      tabIndex={0}
      aria-label="Trigger camera shutter glyph animation"
      onClick={onSnap}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSnap();
        }
      }}
      className="cursor-pointer focus:outline-none"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="0" cy="0" r={innerR} />
        </clipPath>
      </defs>

      {/* Outer precision bezel ring */}
      <circle
        cx="0"
        cy="0"
        r={radius}
        fill="#09090B"
        stroke="currentColor"
        strokeWidth={radius * 0.14}
      />

      {/* Precision tick notches on bezel */}
      {[0, 90, 180, 270].map((deg) => (
        <line
          key={deg}
          x1="0"
          y1={-radius * 0.96}
          x2="0"
          y2={-radius * 0.84}
          stroke="#FF5500"
          strokeWidth={2.2}
          strokeLinecap="round"
          transform={`rotate(${deg})`}
        />
      ))}

      {/* Luminous orange aperture cavity behind the blades */}
      <circle cx="0" cy="0" r={innerR} fill="#FF5500" />

      {/* Mechanical 6-blade shutter assembly tracking pointer rotation & proximity */}
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          style={{
            rotate: smoothRingAngle,
          }}
        >
          {BLADE_ANGLES.map((baseDeg) => (
            <g key={baseDeg} transform={`rotate(${baseDeg})`}>
              {/* Hinge positioned near outer rim so pivoting opens/closes the central iris */}
              <g transform={`translate(${innerR * 0.88}, 0)`}>
                <motion.path
                  d={`M 0 ${-innerR * 0.15} L ${-innerR * 1.12} ${-innerR * 0.62} L ${-innerR * 1.18} ${innerR * 0.56} L 0 ${innerR * 0.22} Z`}
                  fill="#18181B"
                  stroke="#FAFAFA"
                  strokeOpacity="0.26"
                  strokeWidth="1.4"
                  style={{
                    rotate: smoothBladeAngle,
                    originX: '0px',
                    originY: '0px',
                  }}
                />
              </g>
            </g>
          ))}
        </motion.g>
      </g>

      {/* Center optical focal dot subtly tracking pointer */}
      <motion.circle
        cx={pupilOffsetX}
        cy={pupilOffsetY}
        r={radius * 0.16}
        fill="#09090B"
        stroke="#FAFAFA"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        style={{ scale: coreScale }}
      />
    </g>
  );
};

export const ShutterGlyphFooter: React.FC<ShutterGlyphFooterProps> = ({
  wordmarkLeft = 'DHRUV',
  wordmarkRight = 'VAWHLE',
  copyrightName,
  email,
  cityLabel = 'Mumbai, India',
  navLinks,
  githubUrl,
  linkedinUrl,
  resumeUrl,
  onDirectContact,
  onBackToTop,
  legalBarRef,
  className,
}) => {
  const handleDirectContact = () => {
    if (onDirectContact) {
      onDirectContact();
    } else {
      triggerFocusContactForm();
    }
  };
  const footerRef = React.useRef<HTMLElement>(null);
  const wordmarkRef = React.useRef<HTMLDivElement>(null);

  const [pointer, setPointer] = React.useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = React.useState(false);
  const [isSnapping, setIsSnapping] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [mumbaiTime, setMumbaiTime] = React.useState<string>('--:--');

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  React.useEffect(() => {
    setMumbaiTime(formatMumbaiTime());
    const intervalId = window.setInterval(() => {
      setMumbaiTime(formatMumbaiTime());
    }, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const target = wordmarkRef.current ?? footerRef.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    // Shutter sits at cx = 574 / 1260 inside the viewBox
    const shutterCenterX = rect.left + rect.width * (574 / 1260);
    const shutterCenterY = rect.top + rect.height * 0.54;
    const normX = Math.max(
      -1,
      Math.min(1, (e.clientX - shutterCenterX) / (rect.width * 0.5)),
    );
    const normY = Math.max(
      -1,
      Math.min(1, (e.clientY - shutterCenterY) / Math.max(180, rect.height)),
    );
    setPointer({ x: normX, y: normY });
    if (!isHovering) setIsHovering(true);
  };

  const triggerShutterSnap = () => {
    if (isSnapping) return;
    setIsSnapping(true);
    window.setTimeout(() => {
      setIsSnapping(false);
    }, 220);
  };

  return (
    <footer
      ref={footerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovering(true)}
      onPointerLeave={() => {
        setIsHovering(false);
        setPointer({ x: 0, y: 0 });
      }}
      className={cn(
        'w-full bg-[#09090B] dark:bg-[#050507] text-zinc-100 pt-5 sm:pt-10 pb-6 sm:pb-8 overflow-hidden select-none',
        className,
      )}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Compact Mobile Layout (< 768px): Identity + Connect on left, Navigation on right */}
        <div className="md:hidden border-y border-white/10 py-4 flex items-stretch justify-between gap-4">
          {/* Left: Identity, Live IST Clock, Direct Email & Connect Icons */}
          <div className="flex flex-col justify-between gap-3 min-w-0 flex-1">
            <div className="space-y-0.5">
              <TextReveal
                as="p"
                duration={0.74}
                className="font-display text-lg font-semibold tracking-tight text-white"
              >
                {copyrightName}
              </TextReveal>
              <MaskedLine delay={0.08} duration={0.7}>
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-zinc-400">
                  <span>{cityLabel}</span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <time className="font-mono tabular-nums text-zinc-300">
                    {mumbaiTime} IST
                  </time>
                </div>
              </MaskedLine>
            </div>

            <MaskedLine delay={0.14} duration={0.7}>
              <button
                type="button"
                onClick={handleDirectContact}
                className="group inline-flex items-center gap-1.5 w-fit max-w-full text-[13px] font-medium text-zinc-100 hover:text-[#FF5500] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] rounded-sm"
              >
                <MailLogo className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#FF5500] transition-colors duration-150 shrink-0" />
                <span className="border-b border-white/25 group-hover:border-[#FF5500] pb-0.5 transition-colors duration-150 truncate">
                  {email}
                </span>
              </button>
            </MaskedLine>

            <nav aria-label="Social links" className="flex items-center gap-2 pt-0.5">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 active:bg-[#FF5500] active:border-[#FF5500] active:text-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
              >
                <GitHubLogo className="w-[16px] h-[16px]" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 active:bg-[#FF5500] active:border-[#FF5500] active:text-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
              >
                <LinkedInLogo className="w-4 h-4" />
              </a>

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Resume PDF (opens in a new tab)"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 active:bg-[#FF5500] active:border-[#FF5500] active:text-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </nav>
          </div>

          {/* Right: Navigation Section on the right side */}
          <div className="flex flex-col justify-between items-end text-right shrink-0 pl-4 border-l border-white/10">
            <MaskedLine delay={0.05} duration={0.68}>
              <p className="text-[11px] font-medium text-zinc-400">Navigation</p>
            </MaskedLine>
            <ul className="flex flex-col items-end gap-1 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.onClick ? (
                    <button
                      type="button"
                      onClick={link.onClick}
                      className="inline-flex items-center justify-end min-h-[38px] text-sm font-medium text-zinc-200 active:text-[#FF5500] whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] rounded-sm"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="inline-flex items-center justify-end min-h-[38px] text-sm font-medium text-zinc-200 active:text-[#FF5500] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] rounded-sm"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tablet & Desktop (>= 768px): Traditional order — Identity left, Navigation center, Connect right */}
        <div className="hidden md:grid md:grid-cols-[auto_1fr_auto] border-y border-white/10 divide-x divide-white/10">
          {/* Cell 1: Identity, Live Mumbai IST Clock & Direct Email — tightly fitted */}
          <div className="py-6 pr-6 lg:pr-10 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <TextReveal
                as="p"
                duration={0.74}
                className="font-display text-xl lg:text-2xl font-semibold tracking-tight text-white whitespace-nowrap"
              >
                {copyrightName}
              </TextReveal>
              <div className="flex items-center gap-x-2 text-xs text-zinc-400 whitespace-nowrap">
                <span>{cityLabel}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <time className="font-mono tabular-nums text-zinc-300">
                  {mumbaiTime} IST
                </time>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDirectContact}
              className="group inline-flex items-center gap-2 w-fit text-sm lg:text-[15px] font-medium text-zinc-100 hover:text-[#FF5500] whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] rounded-sm"
            >
              <MailLogo className="w-4 h-4 text-zinc-400 group-hover:text-[#FF5500] transition-colors duration-150 shrink-0" />
              <span className="border-b border-white/25 group-hover:border-[#FF5500] pb-0.5 transition-colors duration-150">
                {email}
              </span>
            </button>
          </div>

          {/* Cell 2: Navigation Index in the center section */}
          <div className="py-6 px-6 lg:px-10 flex flex-col justify-between gap-4">
            <p className="text-xs font-medium text-zinc-400">Navigation</p>
            <ul className="grid grid-cols-2 lg:flex lg:items-center lg:justify-between gap-x-6 gap-y-2.5 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.onClick ? (
                    <button
                      type="button"
                      onClick={link.onClick}
                      className="relative inline-flex items-center text-sm lg:text-[15px] font-medium text-zinc-200 hover:text-white whitespace-nowrap transition-colors duration-150 cursor-pointer after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-[#FF5500] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] rounded-sm"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="relative inline-flex items-center text-sm lg:text-[15px] font-medium text-zinc-200 hover:text-white whitespace-nowrap transition-colors duration-150 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-[#FF5500] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5500] rounded-sm"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Cell 3: Direct Connect Icon Links on the right side */}
          <div className="py-6 pl-6 lg:pl-10 flex flex-col justify-between gap-4">
            <p className="text-xs font-medium text-zinc-400">Connect</p>
            <nav aria-label="Social links" className="flex items-center gap-2.5">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 hover:bg-[#FF5500] hover:border-[#FF5500] hover:text-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
              >
                <GitHubLogo className="w-[17px] h-[17px]" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 hover:bg-[#FF5500] hover:border-[#FF5500] hover:text-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
              >
                <LinkedInLogo className="w-4 h-4" />
              </a>

              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Resume PDF (opens in a new tab)"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/[0.03] text-zinc-200 hover:bg-[#FF5500] hover:border-[#FF5500] hover:text-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </nav>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Monumental Wordmark with Interactive Shutter Glyph */}
      <div
        ref={wordmarkRef}
        role="group"
        aria-label={`${wordmarkLeft} ${wordmarkRight} interactive shutter wordmark`}
        className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 mt-6 sm:mt-10 lg:mt-12"
      >
        <svg
          viewBox="0 0 1260 174"
          className="w-full h-auto text-white overflow-visible"
        >
          {/* Left Wordmark Segment */}
          <text
            x="510"
            y="146"
            textAnchor="end"
            fill="currentColor"
            aria-hidden="true"
            className="font-display font-bold tracking-[-0.04em]"
            style={{ fontSize: '142px' }}
          >
            {wordmarkLeft}
          </text>

          {/* Center Embedded Pointer-Tracking Mechanical Shutter Glyph */}
          <ShutterApertureGlyph
            cx={574}
            cy={95}
            radius={52}
            pointerX={pointer.x}
            pointerY={pointer.y}
            isHoveringFooter={isHovering}
            isSnapping={isSnapping}
            reducedMotion={reducedMotion}
            onSnap={triggerShutterSnap}
          />

          {/* Right Wordmark Segment */}
          <text
            x="638"
            y="146"
            textAnchor="start"
            fill="currentColor"
            aria-hidden="true"
            className="font-display font-bold tracking-[-0.04em]"
            style={{ fontSize: '142px' }}
          >
            {wordmarkRight}
          </text>
        </svg>
      </div>

      {/* Quiet Bottom Legal Bar — inline Back to top on mobile, left-anchored copyright on tablet/desktop */}
      <div
        ref={legalBarRef}
        className="max-w-[1200px] mx-auto px-5 sm:px-8 mt-4 sm:mt-6 pt-3 flex items-center justify-between gap-3 sm:justify-start text-left text-[11px] sm:text-xs text-zinc-400"
      >
        <span className="leading-snug">
          © 2026 {copyrightName.trim()}. All rights reserved.
        </span>

        {onBackToTop && (
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Scroll back to the top of the portfolio"
            className="sm:hidden group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 hover:bg-[#FF5500] hover:border-[#FF5500] hover:text-zinc-950 active:bg-[#FF5500] active:border-[#FF5500] active:text-zinc-950 active:scale-[0.97] text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
          >
            <KineticArrow direction="up" size={14} />
            <span>Back to top</span>
          </button>
        )}
      </div>
    </footer>
  );
};

export default ShutterGlyphFooter;
