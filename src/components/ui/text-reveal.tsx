'use client';

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cn } from '../../lib/utils';

const EASE_EDITORIAL = 'cubic-bezier(0.22, 1, 0.36, 1)';
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const CRAWLER_UA_RE =
  /bot|crawl|spider|googlebot|bingbot|applebot|duckduckbot|yandex|slurp|baiduspider|oai-searchbot|gptbot|claudebot|perplexitybot/i;

function isSearchCrawler(): boolean {
  if (typeof navigator === 'undefined') return false;
  return CRAWLER_UA_RE.test(navigator.userAgent || '');
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isSearchCrawler()) {
      setReduced(true);
      return;
    }
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface UseRevealTriggerOptions {
  immediate: boolean;
  reducedMotion: boolean;
  threshold: number;
  rootMargin: string;
}

function useRevealTrigger(
  ref: React.RefObject<HTMLElement | null>,
  { immediate, reducedMotion, threshold, rootMargin }: UseRevealTriggerOptions
): boolean {
  const [isRevealed, setIsRevealed] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setIsRevealed(true);
      return;
    }
    if (isRevealed) return;

    if (immediate) {
      let frame2 = 0;
      const frame1 = window.requestAnimationFrame(() => {
        frame2 = window.requestAnimationFrame(() => {
          setIsRevealed(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(frame1);
        if (frame2) window.cancelAnimationFrame(frame2);
      };
    }

    const node = ref.current;
    if (!node) return;

    let done = false;
    const trigger = () => {
      if (done) return;
      done = true;
      setIsRevealed(true);
    };

    const isMobile =
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 767px)').matches;
    const effectiveRootMargin =
      rootMargin === '0px 0px -4% 0px'
        ? isMobile
          ? '0px 0px -14% 0px'
          : '0px 0px -8% 0px'
        : rootMargin;

    const checkRect = () => {
      if (done || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      const viewportH =
        window.innerHeight || document.documentElement.clientHeight;
      const viewportW =
        window.innerWidth || document.documentElement.clientWidth;
      const triggerRatio = viewportW < 768 ? 0.84 : 0.9;
      const inHorizontalView = rect.right > 0 && rect.left < viewportW;
      if (inHorizontalView && rect.top < viewportH * triggerRatio && rect.bottom > 16) {
        trigger();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  const rect = entry.boundingClientRect;
                  const viewportH =
                    window.innerHeight || document.documentElement.clientHeight;
                  const viewportW =
                    window.innerWidth || document.documentElement.clientWidth;
                  const triggerRatio = viewportW < 768 ? 0.86 : 0.92;
                  if (rect.top < viewportH * triggerRatio && rect.bottom > 8) {
                    trigger();
                    observer.disconnect();
                    break;
                  }
                }
              }
            },
            { threshold, rootMargin: effectiveRootMargin }
          )
        : null;

    observer?.observe(node);

    // Secondary scroll/touch/resize check ensures reliable one-shot triggers on
    // mobile momentum scrolling and inside GSAP-transformed containers (FlowArt / ScrollZoom).
    let rafId = 0;
    const scheduleCheck = () => {
      if (done || rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkRect();
      });
    };

    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('touchmove', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });
    window.addEventListener('orientationchange', scheduleCheck, { passive: true });
    scheduleCheck();

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('touchmove', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      window.removeEventListener('orientationchange', scheduleCheck);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [immediate, isRevealed, reducedMotion, ref, rootMargin, threshold]);

  return isRevealed;
}

function useSettledAfterReveal(
  isRevealed: boolean,
  reducedMotion: boolean,
  totalSeconds: number
): boolean {
  const [settled, setSettled] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setSettled(true);
      return;
    }
    if (!isRevealed || settled) return;
    const ms = Math.max(0, Math.ceil((totalSeconds + 0.12) * 1000));
    const timer = window.setTimeout(() => setSettled(true), ms);
    return () => window.clearTimeout(timer);
  }, [isRevealed, reducedMotion, settled, totalSeconds]);

  return settled;
}

export interface TextRevealProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  id?: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
  yOffset?: string;
  threshold?: number;
  rootMargin?: string;
}

export function TextReveal({
  children,
  as = 'div',
  id,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.085,
  duration = 0.78,
  immediate = false,
  yOffset = '112%',
  threshold = 0.08,
  rootMargin = '0px 0px -4% 0px',
}: TextRevealProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const probeRef = useRef<HTMLSpanElement | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [lines, setLines] = useState<string[] | null>(null);

  const reducedMotion = usePrefersReducedMotion();
  const isRevealed = useRevealTrigger(hostRef, {
    immediate,
    reducedMotion,
    threshold,
    rootMargin,
  });

  const paragraphs = useMemo(() => {
    return children.split('\n').map((para) =>
      para
        .trim()
        .split(/\s+/)
        .filter(Boolean)
    );
  }, [children]);

  const measureLines = useMemo(
    () => () => {
      const probe = probeRef.current;
      if (!probe) return;
      if (probe.getBoundingClientRect().width === 0) return;

      const wordNodes = probe.querySelectorAll<HTMLSpanElement>('[data-tr-word]');
      if (!wordNodes.length) {
        setLines([children]);
        return;
      }

      const nextLines: string[] = [];
      let currentWords: string[] = [];
      let currentTop: number | null = null;
      let currentParaIdx = -1;

      wordNodes.forEach((node) => {
        const paraIdx = Number(node.dataset.trPara ?? 0);
        const top = node.offsetTop;
        const text = node.textContent ?? '';

        if (currentTop === null) {
          currentTop = top;
          currentParaIdx = paraIdx;
          currentWords = [text];
          return;
        }

        const isNewParagraph = paraIdx !== currentParaIdx;
        const isNewVisualLine = Math.abs(top - currentTop) > 3;

        if (isNewParagraph || isNewVisualLine) {
          if (currentWords.length) {
            nextLines.push(currentWords.join(' '));
          }
          currentWords = [text];
          currentTop = top;
          currentParaIdx = paraIdx;
        } else {
          currentWords.push(text);
        }
      });

      if (currentWords.length) {
        nextLines.push(currentWords.join(' '));
      }

      setLines((prev) => {
        if (
          prev &&
          prev.length === nextLines.length &&
          prev.every((line, idx) => line === nextLines[idx])
        ) {
          return prev;
        }
        return nextLines;
      });
    },
    [children]
  );

  useIsomorphicLayoutEffect(() => {
    setIsMounted(true);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!isMounted) return;
    measureLines();
  }, [isMounted, measureLines]);

  useEffect(() => {
    if (!isMounted) return;
    const host = hostRef.current;
    if (!host) return;

    let rafId = 0;
    const scheduleMeasure = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measureLines();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleMeasure)
        : null;
    resizeObserver?.observe(host);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) scheduleMeasure();
      });
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isMounted, measureLines]);

  const activeLines = lines ?? [children];
  const totalSeconds =
    delay + Math.max(0, activeLines.length - 1) * stagger + duration;
  const isSettled = useSettledAfterReveal(isRevealed, reducedMotion, totalSeconds);

  const Tag = as;

  if (!isMounted || reducedMotion || isSettled) {
    return (
      <Tag
        ref={hostRef as never}
        id={id}
        className={cn(as === 'span' ? 'relative inline-block' : 'relative', className)}
      >
        {children}
      </Tag>
    );
  }

  const isMultiLine = activeLines.length > 1;

  return (
    <Tag
      ref={hostRef as never}
      id={id}
      className={cn(as === 'span' ? 'relative inline-block' : 'relative', className)}
    >
      {isMultiLine && <span className="sr-only">{children}</span>}

      {/* Temporary hidden typography probe unmounted immediately after measuring visual lines */}
      {lines === null && (
        <span
          ref={probeRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute inset-x-0 top-0 block select-none"
        >
          {paragraphs.map((words, paraIdx) => (
            <span key={paraIdx} className="block">
              {words.map((word, wordIdx) => (
                <React.Fragment key={`${paraIdx}-${wordIdx}`}>
                  <span data-tr-word="" data-tr-para={paraIdx} className="inline">
                    {word}
                  </span>
                  {wordIdx < words.length - 1 ? ' ' : null}
                </React.Fragment>
              ))}
            </span>
          ))}
        </span>
      )}

      {/* Visible editorial line-by-line baseline mask reveal */}
      <span aria-hidden={isMultiLine || undefined} className="block">
        {activeLines.map((line, index) => (
          <span
            key={`${index}-${line}`}
            className={cn(
              'block pb-[0.14em] -mb-[0.14em] pt-[0.04em] -mt-[0.04em]',
              isSettled ? 'overflow-visible' : 'overflow-hidden'
            )}
          >
            <span
              className={cn(
                'block',
                !isSettled && !reducedMotion && 'will-change-transform',
                lineClassName
              )}
              style={{
                transform: isRevealed
                  ? 'translate3d(0, 0%, 0)'
                  : `translate3d(0, ${yOffset}, 0)`,
                opacity: isRevealed ? 1 : 0.001,
                transitionProperty: 'transform, opacity',
                transitionDuration: `${duration}s, ${Math.min(duration * 0.65, 0.48)}s`,
                transitionTimingFunction: `${EASE_EDITORIAL}, ${EASE_EDITORIAL}`,
                transitionDelay: `${delay + index * stagger}s`,
              }}
            >
              {line}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

export interface MaskedLineProps {
  children: React.ReactNode;
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  innerClassName?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  yOffset?: string;
  threshold?: number;
  rootMargin?: string;
}

export function MaskedLine({
  children,
  as = 'span',
  className,
  innerClassName,
  delay = 0,
  duration = 0.78,
  immediate = false,
  yOffset = '112%',
  threshold = 0.08,
  rootMargin = '0px 0px -4% 0px',
}: MaskedLineProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const isRevealed = useRevealTrigger(ref, {
    immediate,
    reducedMotion,
    threshold,
    rootMargin,
  });
  const isSettled = useSettledAfterReveal(
    isRevealed,
    reducedMotion,
    delay + duration
  );

  useIsomorphicLayoutEffect(() => {
    setIsMounted(true);
  }, []);

  const Tag = as;
  const applyMaskAnimation = isMounted && !reducedMotion;

  return (
    <Tag
      ref={ref as never}
      className={cn(
        'block pb-[0.14em] -mb-[0.14em] pt-[0.04em] -mt-[0.04em]',
        !applyMaskAnimation || isSettled ? 'overflow-visible' : 'overflow-hidden',
        className
      )}
    >
      <span
        className={cn(
          'block',
          applyMaskAnimation && !isSettled && 'will-change-transform',
          innerClassName
        )}
        style={
          !applyMaskAnimation
            ? undefined
            : {
                transform: isRevealed
                  ? 'translate3d(0, 0%, 0)'
                  : `translate3d(0, ${yOffset}, 0)`,
                opacity: isRevealed ? 1 : 0.001,
                transitionProperty: 'transform, opacity',
                transitionDuration: `${duration}s, ${Math.min(duration * 0.65, 0.48)}s`,
                transitionTimingFunction: `${EASE_EDITORIAL}, ${EASE_EDITORIAL}`,
                transitionDelay: `${delay}s`,
              }
        }
      >
        {children}
      </span>
    </Tag>
  );
}
