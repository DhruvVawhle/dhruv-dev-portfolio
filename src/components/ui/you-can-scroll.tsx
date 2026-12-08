'use client';

import * as React from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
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
  activeIndex: number;
  hue: number;
  isActive: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
  onSelect: (index: number) => void;
  onHoverChange: (index: number | null) => void;
}

const ScrollWordRow: React.FC<ScrollWordRowProps> = ({
  item,
  index,
  activeIndex,
  hue,
  isActive,
  isHovered,
  reducedMotion,
  onSelect,
  onHoverChange,
}) => {
  const isHighlighted = isActive || isHovered;
  const distance = Math.abs(index - activeIndex);

  const opacityClass =
    reducedMotion || isHighlighted
      ? 'opacity-100'
      : distance === 1
        ? 'opacity-45'
        : distance === 2
          ? 'opacity-28'
          : 'opacity-18';

  return (
    <li
      style={{ ['--word-hue' as string]: hue }}
      className={cn(
        'flex items-center origin-left transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        opacityClass,
        !reducedMotion && !isHighlighted && distance >= 2 ? 'scale-[0.97]' : 'scale-100',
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
          'group block p-0 text-left font-display text-[1.65rem] sm:text-3xl md:text-[2.5rem] lg:text-[2.9rem] font-semibold tracking-[-0.025em] leading-[1.16] whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm select-none [-webkit-tap-highlight-color:transparent]',
          isHighlighted
            ? 'text-[oklch(50%_0.22_var(--word-hue))] dark:text-[oklch(76%_0.19_var(--word-hue))]'
            : 'text-zinc-900 dark:text-zinc-100',
        )}
      >
        <span className="inline-block transition-transform duration-200 md:group-hover:translate-x-1">
          {item.word}
        </span>
      </button>
    </li>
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
  const [verbOffsets, setVerbOffsets] = React.useState<number[]>([]);
  const [captionReserve, setCaptionReserve] = React.useState(0);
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

  // Measure the exact vertical offset of every single verb <li> relative to the first item
  // so "I like to" locks pixel-for-pixel onto the active verb's baseline with zero gap or drift.
  React.useEffect(() => {
    const trackEl = trackRef.current;
    const listEl = listRef.current;
    const stickyEl = stickyInnerRef.current;
    if (!trackEl || !listEl || !stickyEl) return;

    let rafId = 0;
    const measure = () => {
      const children = Array.from(listEl.children) as HTMLElement[];
      if (children.length === 0) return;

      const baseTop = children[0].offsetTop;
      const nextOffsets = children.map((child) => child.offsetTop - baseTop);
      const lastItem = children[children.length - 1];
      const nextReserve = Math.max(
        0,
        stickyEl.offsetHeight - lastItem.offsetHeight,
      );

      setVerbOffsets((prev) =>
        prev.length === nextOffsets.length &&
        prev.every((v, i) => v === nextOffsets[i])
          ? prev
          : nextOffsets,
      );
      setCaptionReserve((prev) => (prev === nextReserve ? prev : nextReserve));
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

  // 1:1 viewport-center scroll tracking: each verb becomes active right as it passes
  // through the center of the screen, locking "I like to" cleanly onto that exact row.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 48%', 'end 58%'],
  });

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
  const targetPrefixY = !reducedMotion ? (verbOffsets[displayIndex] ?? 0) : 0;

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
        style={{
          paddingBottom:
            captionReserve > 0 ? `${captionReserve + 8}px` : undefined,
        }}
        className="relative grid grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 sm:gap-8 md:gap-10 lg:gap-16 items-start max-w-[1040px] mx-auto"
      >
        {/* Left Column: Prefix locks cleanly onto the exact baseline of the active verb */}
        <div className="text-right">
          <motion.div
            ref={stickyInnerRef}
            initial={false}
            animate={{ y: targetPrefixY }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
            className="sm:space-y-3 md:pr-2 will-change-transform"
          >
            <p
              aria-hidden="true"
              className="font-display text-[1.65rem] sm:text-3xl md:text-[2.5rem] lg:text-[2.9rem] font-semibold tracking-[-0.025em] leading-[1.16] whitespace-nowrap text-zinc-950 dark:text-zinc-50 select-none"
            >
              {prefix}
            </p>

            {/* Tablet & Desktop inline caption gliding directly under "I like to" */}
            {activeItem && (
              <div
                aria-live="polite"
                className="hidden sm:block max-w-[280px] md:max-w-[340px] ml-auto min-h-[4rem] space-y-1"
              >
                {activeItem.tag && (
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
                    {activeItem.tag}
                  </p>
                )}
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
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
          className="flex flex-col gap-2.5 sm:gap-2.5 md:gap-3 list-none p-0 m-0"
        >
          {items.map((item, idx) => {
            const hue = (startHue + hueStep * idx) % 360;
            return (
              <ScrollWordRow
                key={item.word}
                item={item}
                index={idx}
                activeIndex={displayIndex}
                hue={hue}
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

      {/* Mobile-only clean full-width active capability readout (comfortable 14px text, zero blank overhang) */}
      {activeItem && (
        <div
          aria-live="polite"
          className="sm:hidden mt-7 pt-5 border-t border-zinc-950/10 dark:border-white/10 text-center max-w-sm mx-auto min-h-[4.75rem] space-y-1.5"
        >
          {activeItem.tag && (
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
              {activeItem.tag}
            </p>
          )}
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {activeItem.detail}
          </p>
        </div>
      )}

      {outro && (
        <p className="mt-14 sm:mt-16 text-center max-w-xl mx-auto text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {outro}
        </p>
      )}
    </div>
  );
};

export default YouCanScroll;
