'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollZoomProps {
  children: React.ReactNode;
  className?: string;
  /** Starting scale for the focal stage on desktop (>= 1024px). Defaults to 0.58. */
  desktopFromScale?: number;
  /** Resting exit scale as the section leaves the top of the viewport. Defaults to 0.82. */
  exitScale?: number;
}

/**
 * Scroll-driven zoom-on-scroll stage controller synced with Lenis + GSAP ScrollTrigger.
 * Triggers are measured on untransformed wrapper nodes (`data-zoom-header-trigger`,
 * `data-zoom-stage-trigger`) so scaled children never distort bounding-box math.
 */
export const ScrollZoom: React.FC<ScrollZoomProps> = ({
  children,
  className,
  desktopFromScale = 0.58,
  exitScale = 0.82,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || reducedMotion) return;

      const headerTrigger =
        root.querySelector<HTMLElement>('[data-zoom-header-trigger]') ?? root;
      const headerEl = root.querySelector<HTMLElement>('[data-zoom-header]');
      const stageTrigger =
        root.querySelector<HTMLElement>('[data-zoom-stage-trigger]') ?? root;
      const enterEl = root.querySelector<HTMLElement>('[data-zoom-stage-enter]');
      const exitEl = root.querySelector<HTMLElement>('[data-zoom-stage-exit]');
      const backdropEl = root.querySelector<HTMLElement>('[data-zoom-backdrop]');
      const itemEls = Array.from(
        root.querySelectorAll<HTMLElement>('[data-zoom-item]'),
      );

      const mm = gsap.matchMedia();

      const setupZoom = ({
        fromScale,
        stageEnd,
        exitToScale,
        spreadPx,
        isStackedMobile,
      }: {
        fromScale: number;
        stageEnd: string;
        exitToScale: number;
        spreadPx: number;
        isStackedMobile: boolean;
      }) => {
        if (headerEl) {
          gsap.fromTo(
            headerEl,
            {
              scale: Math.min(0.92, fromScale + 0.24),
              y: 26,
              opacity: 0.4,
              transformOrigin: '50% 50%',
            },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: headerTrigger,
                start: 'top 96%',
                end: 'top 46%',
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (enterEl) {
          gsap.fromTo(
            enterEl,
            {
              scale: fromScale,
              y: isStackedMobile ? 24 : 36,
              opacity: 0.85,
              transformOrigin: '50% 45%',
            },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: stageTrigger,
                start: 'top 98%',
                end: stageEnd,
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        if (backdropEl) {
          gsap.fromTo(
            backdropEl,
            {
              scale: 1.4,
              transformOrigin: '50% 50%',
            },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: stageTrigger,
                start: 'top 98%',
                end: stageEnd,
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        itemEls.forEach((item, index) => {
          const isCenterLead = itemEls.length === 3 && index === 1;
          const xOffset = isStackedMobile
            ? 0
            : index === 0
            ? spreadPx
            : index === 2
            ? -spreadPx
            : 0;
          const yOffset = isStackedMobile ? 18 : isCenterLead ? 10 : 22;

          gsap.fromTo(
            item,
            {
              scale: isCenterLead ? 0.94 : 0.86,
              x: xOffset,
              y: yOffset,
              transformOrigin: '50% 65%',
            },
            {
              scale: 1,
              x: 0,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: stageTrigger,
                start: 'top 96%',
                end: stageEnd,
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        if (exitEl) {
          gsap.fromTo(
            exitEl,
            {
              scale: 1,
              y: 0,
              opacity: 1,
              transformOrigin: '50% 62%',
            },
            {
              scale: exitToScale,
              y: -24,
              opacity: 0.4,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: stageTrigger,
                start: isStackedMobile ? 'bottom 34%' : 'bottom 42%',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };

      mm.add('(min-width: 1024px)', () => {
        setupZoom({
          fromScale: desktopFromScale,
          stageEnd: 'center 52%',
          exitToScale: exitScale,
          spreadPx: 28,
          isStackedMobile: false,
        });
      });

      mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
        setupZoom({
          fromScale: Math.min(0.84, desktopFromScale + 0.1),
          stageEnd: 'center 54%',
          exitToScale: Math.max(0.86, exitScale + 0.04),
          spreadPx: 18,
          isStackedMobile: false,
        });
      });

      mm.add('(max-width: 767px)', () => {
        setupZoom({
          fromScale: Math.min(0.86, desktopFromScale + 0.18),
          stageEnd: 'top 28%',
          exitToScale: 0.9,
          spreadPx: 0,
          isStackedMobile: true,
        });
      });

      let rafId = 0;
      let lastHeight = root.offsetHeight;

      const scheduleRefresh = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          const nextHeight = root.offsetHeight;
          if (Math.abs(nextHeight - lastHeight) < 2) return;
          lastHeight = nextHeight;
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      };

      const ro = new ResizeObserver(scheduleRefresh);
      ro.observe(root);

      const onLayoutChange = () => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };
      window.addEventListener('portfolio:layout-change', onLayoutChange);

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        ro.disconnect();
        window.removeEventListener('portfolio:layout-change', onLayoutChange);
        mm.revert();
        [headerEl, enterEl, exitEl, backdropEl, ...itemEls].forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'transform,opacity,willChange' });
        });
      };
    },
    {
      scope: rootRef,
      dependencies: [reducedMotion, desktopFromScale, exitScale],
    },
  );

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
};

export default ScrollZoom;
