'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface ThemeToggleSwitchProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
  variant?: 'hero' | 'surface';
  reducedMotion?: boolean;
  className?: string;
}

export function ThemeToggleSwitch({
  theme,
  onToggle,
  variant = 'surface',
  reducedMotion: reducedMotionProp,
  className,
}: ThemeToggleSwitchProps) {
  const [detectedReducedMotion, setDetectedReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof reducedMotionProp === 'boolean') return;
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setDetectedReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setDetectedReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [reducedMotionProp]);

  const reducedMotion = reducedMotionProp ?? detectedReducedMotion;
  const isDark = theme === 'dark';

  const trackClasses =
    variant === 'hero'
      ? isDark
        ? 'bg-zinc-950 border-zinc-950 focus-visible:outline-zinc-950'
        : 'bg-zinc-950/15 border-zinc-950/20 hover:bg-zinc-950/20 focus-visible:outline-zinc-950'
      : isDark
        ? 'bg-zinc-900 border-zinc-700/80 hover:border-zinc-600 focus-visible:outline-blue-500'
        : 'bg-zinc-100 border-zinc-200 hover:bg-zinc-200/70 focus-visible:outline-blue-600';

  const sunTrackClasses =
    variant === 'hero'
      ? isDark
        ? 'text-zinc-500 opacity-70'
        : 'text-zinc-950 opacity-0'
      : isDark
        ? 'text-zinc-400 opacity-75'
        : 'text-zinc-900 opacity-0';

  const moonTrackClasses =
    variant === 'hero'
      ? isDark
        ? 'text-zinc-500 opacity-0'
        : 'text-zinc-950/75 opacity-80'
      : isDark
        ? 'text-zinc-500 opacity-0'
        : 'text-zinc-500 opacity-85';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={onToggle}
      className={cn(
        'relative inline-flex items-center w-[64px] h-9 p-1 rounded-full border transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2',
        trackClasses,
        className
      )}
    >
      {/* Track icons */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 flex items-center justify-between px-2.5"
      >
        <Sun
          className={cn(
            'w-3.5 h-3.5 transition-opacity duration-200',
            sunTrackClasses
          )}
        />
        <Moon
          className={cn(
            'w-3.5 h-3.5 transition-opacity duration-200',
            moonTrackClasses
          )}
        />
      </span>

      {/* Spring-gliding thumb */}
      <motion.span
        initial={false}
        animate={{ x: isDark ? 28 : 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 520, damping: 32, mass: 0.7 }
        }
        className={cn(
          'relative z-10 inline-flex items-center justify-center w-7 h-7 rounded-full shadow-md',
          isDark ? 'bg-[#FF5500] text-zinc-950' : 'bg-zinc-950 text-white'
        )}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </motion.span>
    </button>
  );
}
