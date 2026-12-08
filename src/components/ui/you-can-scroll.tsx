'use client';

import * as React from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { cn } from '../../lib/utils';

export interface ScrollVerbItem {
  word: string;
  detail: string;
  tag?: string;
}

export interface YouCanScrollProps {
  prefix: string;
  items: ScrollVerbItem[];
  heading?: string;
  subheading?: string;
  outro?: string;
  startHue?: number;
  endHue?: number;
  className?: string;
}

interface ScrollWordRowProps {
  item: ScrollVerbItem;
  index: number;
  total: number;
  hue: number;
  scrollProgress: MotionValue<number>;
  isActive: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
  onSelect: (index: number) => void;
  onHoverChange: (index: number | null) => void;
}

const ScrollWordRow: React.FC<ScrollWordRowProps> = ({
  item,
  index,
  total,
  hue,
  scrollProgress,
  isActive,
  isHovered,
  reducedMotion,
  onSelect,
  onHoverChange,
}) => {
  const step = total > 1 ? 1 / (total - 1) : 1;
  const center = index * step;

  const opacity = useTransform(scrollProgress, (latest) => {
    if (reducedMotion) return 1;
    const dist = Math.abs(latest - center);
    if (dist <= step * 0.42) return 1;
    if (dist >= step * 2.2) return 0.18;
    const t = (dist - step * 0.42) / (step * 1.78);
    return 1 - t * 0.82;
  });

  const scale = useTransform(scrollProgress, (latest) => {
    if (reducedMotion) return 1;
    const dist = Math.abs(latest - center);
    if (dist <= step * 0.42) return 1;
    if (dist >= step * 2) return 0.96;
    const t = (dist - step * 0.42) / (step * 1.58);
    return 1 - t * 0.04;
  });

  const isHighlighted = isActive || isHovered;

  return (
    <motion.li
      style={{
        opacity,
        scale,
        ['--word-hue' as string]: hue,
      }}
      className={cn(
        'flex items-center origin-left will-change-transform',
        isHovered && '!opacity-100 !scale-100',
      )}
    >
      <button
        type="button"
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') onHoverChange(index);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== 'touch') onHoverChange(null);
        }}
        onFocus={() => onSelect(index)}
        onClick={() => onSelect(index)}
        aria-pressed={isActive}
        className={cn(
          'group block p-0 text-left font-display text-[1.35rem] sm:text-3xl md:text-[2.35rem] lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.16] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm select-none',
          isHighlighted
            ? 'text-[oklch(50%_0.22_var(--word-hue))] dark:text-[oklch(76%_0.19_var(--word-hue))]'
            : 'text-zinc-900 dark:text-zinc-100',
        )}
      >
        <span className="inline-block transition-transform duration-200 md:group-hover:translate-x-1">
          {item.word}
        </span>
      </button>
    </motion.li>
  );
};

export const YouCanScroll: React.FC<YouCanScrollProps> = ({
  prefix,
  items,
  heading,
  subheading,
  outro,
  startHue = 225,
  endHue = 375,
  className,
}) => {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLUListElement>(null);
  const stickyInnerRef = React.useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = React.useState(0);
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const [desktopTravel, setDesktopTravel] = React.useState(0);
  const [mobileWordTravel, setMobileWordTravel] = React.useState(0);
  const [isDesktop, setIsDesktop] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const update = () => {
      setReducedMotion(mqMotion.matches);
      setIsDesktop(mqDesktop.matches);
    };
    update();
    mqMotion.addEventListener('change', update);
    mqDesktop.addEventListener('change', update);
    return () => {
      mqMotion.removeEventListener('change', update);
      mqDesktop.removeEventListener('change', update);
    };
  }, []);

  // Measure vertical travel so "I like to" glides smoothly alongside every verb
  // on both mobile (first-to-last verb baseline) and tablet/desktop.
  React.useEffect(() => {
    const trackEl = trackRef.current;
    const listEl = listRef.current;
    const stickyEl = stickyInnerRef.current;
    if (!trackEl || !listEl || !stickyEl) return;

    let rafId = 0;
    const measure = () => {
      const nextDesktop = Math.max(
        0,
        listEl.offsetHeight - stickyEl.offsetHeight,
      );
      setDesktopTravel((prev) => (prev === nextDesktop ? prev : nextDesktop));

      const firstItem = listEl.firstElementChild as HTMLElement | null;
      const lastItem = listEl.lastElementChild as HTMLElement | null;
      const nextMobile =
        firstItem && lastItem
          ? Math.max(0, lastItem.offsetTop - firstItem.offsetTop)
          : 0;
      setMobileWordTravel((prev) => (prev === nextMobile ? prev : nextMobile));
    };
    const scheduleMeasure = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    measure();
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(trackEl);
    ro.observe(listEl);
    ro.observe(stickyEl);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(scheduleMeasure);
    }
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [items.length]);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 48%', 'end 52%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 340,
    damping: 38,
    mass: 0.24,
  });

  const maxTravel = isDesktop ? desktopTravel : mobileWordTravel;

  const prefixY = useTransform(
    smoothProgress,
    [0, 1],
    [0, !reducedMotion ? maxTravel : 0],
  );

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (items.length <= 1) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const idx = Math.round(clamped * (items.length - 1));
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const displayIndex = hoveredIndex ?? activeIndex;
  const activeItem = items[displayIndex] ?? items[0];
  const hueStep =
    items.length > 1 ? (endHue - startHue) / (items.length - 1) : 0;

  return (
    <div className={cn('w-full', className)}>
      {(heading || subheading) && (
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-16 lg:mb-20">
          {heading && (
            <h2
              id="about-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {subheading}
            </p>
          )}
        </div>
      )}

      {/* Signature Centered Two-Column Scroll-Driven Typography Stage (Mobile + Desktop) */}
      <div
        ref={trackRef}
        className="relative grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3.5 sm:gap-8 md:gap-10 lg:gap-16 items-start max-w-[1040px] mx-auto pb-24 md:pb-0"
      >
        {/* Left Column: Centered left-side prefix gliding smoothly alongside every verb */}
        <div className="text-right">
          <motion.div
            ref={stickyInnerRef}
            style={{ y: prefixY }}
            className="space-y-2 sm:space-y-3.5 md:pr-2 will-change-transform"
          >
            <p
              aria-hidden="true"
              className="font-display text-[1.35rem] sm:text-3xl md:text-[2.35rem] lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.16] whitespace-nowrap text-zinc-950 dark:text-zinc-50 select-none"
            >
              {prefix}
            </p>

            {activeItem && (
              <div
                aria-live="polite"
                className="max-w-[165px] sm:max-w-xs md:max-w-sm ml-auto min-h-[3.5rem] sm:min-h-[4rem] space-y-1"
              >
                {activeItem.tag && (
                  <p className="text-[11px] sm:text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {activeItem.tag}
                  </p>
                )}
                <p className="text-[11.5px] sm:text-sm text-zinc-600 dark:text-zinc-300 leading-[1.48] sm:leading-relaxed">
                  {activeItem.detail}
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Right Column: Scroll-Highlighted Vertical Verb Stack */}
        <ul
          ref={listRef}
          aria-label={prefix}
          className="flex flex-col gap-3 sm:gap-2.5 md:gap-3 list-none p-0 m-0"
        >
          {items.map((item, idx) => {
            const hue = (startHue + hueStep * idx) % 360;
            return (
              <ScrollWordRow
                key={item.word}
                item={item}
                index={idx}
                total={items.length}
                hue={hue}
                scrollProgress={smoothProgress}
                isActive={displayIndex === idx}
                isHovered={hoveredIndex === idx}
                reducedMotion={reducedMotion}
                onSelect={(selected) => {
                  setActiveIndex(selected);
                  setHoveredIndex(null);
                }}
                onHoverChange={(next) => {
                  if (isDesktop) setHoveredIndex(next);
                }}
              />
            );
          })}
        </ul>
      </div>

      {outro && (
        <p className="mt-14 sm:mt-16 text-center max-w-xl mx-auto text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {outro}
        </p>
      )}
    </div>
  );
};

export default YouCanScroll;
