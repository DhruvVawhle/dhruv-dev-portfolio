'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(' ');
}

export interface FlowSectionProps {
  id?: string;
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  'aria-label'?: string;
  dataScrollOffset?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  id,
  className,
  innerClassName,
  style = {},
  children,
  'aria-label': ariaLabel,
  dataScrollOffset,
}) => (
  <section
    id={id}
    data-flow-section
    data-scroll-offset={dataScrollOffset}
    aria-label={ariaLabel}
    className={cx(
      'relative min-h-[calc(100svh-4rem)] w-full overflow-visible scroll-mt-16',
      className,
    )}
  >
    <div
      data-flow-inner
      className={cx(
        'flow-art-container relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center shadow-[0_-20px_60px_rgba(0,0,0,0.22)]',
        innerClassName,
      )}
      style={{ transformOrigin: 'bottom left', ...style }}
    >
      {children}
    </div>
  </section>
);

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
  id?: string;
  /** When true, the first panel also swings in from the angled start -> 0deg (useful when FlowArt starts mid-page). */
  rotateFirst?: boolean;
  /** Starting rotation angle in degrees on desktop viewports (>= 1024px). Defaults to 35deg. */
  desktopAngle?: number;
}

const childCount = (children: React.ReactNode) => React.Children.count(children);

const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  id,
  rotateFirst = false,
  desktopAngle = 35,
  'aria-label': ariaLabel = 'Story scroll',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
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
      const container = containerRef.current;
      if (!container || reducedMotion) return;

      const sections = Array.from(
        container.querySelectorAll<HTMLElement>('[data-flow-section]'),
      );
      if (sections.length === 0) return;

      const mm = gsap.matchMedia();

      const setupFlow = (startRotation: number, endPoint: string) => {
        sections.forEach((section, i) => {
          gsap.set(section, { zIndex: i + 1 });

          const inner = section.querySelector<HTMLElement>('.flow-art-container');
          if (!inner) return;

          if (rotateFirst || i > 0) {
            gsap.fromTo(
              inner,
              { rotation: startRotation, transformOrigin: 'bottom left' },
              {
                rotation: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top bottom',
                  end: endPoint,
                  scrub: true,
                  invalidateOnRefresh: true,
                  onUpdate: (self) => {
                    // Clear transform + will-change once settled flat at 0deg so nested
                    // position: sticky stages (like CardDeal) stick natively to the viewport.
                    if (self.progress >= 0.999) {
                      gsap.set(inner, { clearProps: 'transform,willChange' });
                    } else if (inner.style.willChange !== 'transform') {
                      inner.style.willChange = 'transform';
                    }
                  },
                },
              },
            );
          }

          if (i < sections.length - 1) {
            ScrollTrigger.create({
              trigger: section,
              start: 'bottom bottom',
              end: 'bottom top',
              pin: true,
              pinSpacing: false,
              invalidateOnRefresh: true,
            });
          }
        });

        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };

      mm.add('(min-width: 1024px)', () => {
        setupFlow(desktopAngle, 'top 30%');
      });

      mm.add('(min-width: 768px) and (max-width: 1023px)', () => {
        setupFlow(Math.round(desktopAngle * 0.52), 'top 42%');
      });

      mm.add('(min-width: 640px) and (max-width: 767px)', () => {
        setupFlow(Math.round(desktopAngle * 0.24), 'top 55%');
      });

      mm.add('(max-width: 639px)', () => {
        setupFlow(desktopAngle, 'top 30%');
      });

      // Keep ScrollTrigger coordinates synced whenever sections resize (with equality guard)
      let rafId = 0;
      let mobileDebounceId = 0;
      let lastSignature = sections
        .map((s) => `${s.offsetHeight}`)
        .join(',');

      const commitRefresh = () => {
        const nextSignature = sections
          .map((s) => `${s.offsetHeight}`)
          .join(',');
        if (nextSignature === lastSignature) return;
        lastSignature = nextSignature;
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        window.dispatchEvent(new Event('portfolio:layout-change'));
      };

      const scheduleRefresh = () => {
        if (window.matchMedia('(max-width: 639px)').matches) {
          if (mobileDebounceId) window.clearTimeout(mobileDebounceId);
          mobileDebounceId = window.setTimeout(() => {
            mobileDebounceId = 0;
            commitRefresh();
          }, 620);
          return;
        }
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          commitRefresh();
        });
      };

      const ro = new ResizeObserver(scheduleRefresh);
      sections.forEach((s) => ro.observe(s));

      if (typeof document !== 'undefined' && document.fonts?.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        });
      }

      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        if (mobileDebounceId) window.clearTimeout(mobileDebounceId);
        ro.disconnect();
        mm.revert();
        sections.forEach((section) => {
          const inner = section.querySelector<HTMLElement>('.flow-art-container');
          if (inner) gsap.set(inner, { clearProps: 'transform,willChange' });
        });
      };
    },
    {
      scope: containerRef,
      dependencies: [childCount(children), reducedMotion, rotateFirst, desktopAngle],
    },
  );

  return (
    <div
      id={id}
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className={cx('relative isolate w-full overflow-x-clip', className)}
    >
      {children}
    </div>
  );
};

export default FlowArt;
