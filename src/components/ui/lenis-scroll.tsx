'use client';

import * as React from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type LenisScrollListener = (state: {
  scroll: number;
  limit: number;
  progress: number;
  velocity: number;
}) => void;

interface LenisContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
  subscribe: (listener: LenisScrollListener) => () => void;
  resize: () => void;
  isSmoothActive: boolean;
}

const LenisContext = React.createContext<LenisContextValue>({
  scrollTo: () => {},
  subscribe: () => () => {},
  resize: () => {},
  isSmoothActive: false,
});

export function useLenisScroll() {
  return React.useContext(LenisContext);
}

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  locked?: boolean;
}

function getStaticDocumentTop(el: HTMLElement): number {
  const anchorEl = el.parentElement?.classList.contains('pin-spacer')
    ? el.parentElement
    : el;
  let top = 0;
  let current: HTMLElement | null = anchorEl;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top;
}

function getTargetScrollY(target: HTMLElement, offset: number): number {
  const staticTop = getStaticDocumentTop(target);
  return Math.max(0, staticTop + offset);
}

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
  children,
  locked = false,
}) => {
  const lenisRef = React.useRef<Lenis | null>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const listenersRef = React.useRef<Set<LenisScrollListener>>(new Set());
  const lockedRef = React.useRef(locked);
  const heldDirectionRef = React.useRef<-1 | 0 | 1>(0);
  const holdStartTimeRef = React.useRef(0);
  const keyboardTargetRef = React.useRef<number | null>(null);
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    lockedRef.current = locked;
    if (locked) {
      heldDirectionRef.current = 0;
      keyboardTargetRef.current = null;
    }
  }, [locked]);

  React.useEffect(() => {
    const isCrawler =
      typeof navigator !== 'undefined' &&
      /bot|crawl|spider|googlebot|bingbot|applebot|duckduckbot|yandex|slurp|baiduspider|oai-searchbot|gptbot|claudebot|perplexitybot/i.test(
        navigator.userAgent || '',
      );
    if (isCrawler) {
      setReducedMotion(true);
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const subscribe = React.useCallback((listener: LenisScrollListener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const resize = React.useCallback(() => {
    lenisRef.current?.resize();
    ScrollTrigger.refresh();
  }, []);

  const navigateToElement = React.useCallback(
    (
      destination: HTMLElement,
      options?: { offset?: number; duration?: number; immediate?: boolean },
    ) => {
      const headerHeight =
        document.querySelector('header')?.getBoundingClientRect().height ?? 64;
      const customOffsetAttr = destination.dataset.scrollOffset;
      const defaultOffset =
        customOffsetAttr !== undefined
          ? Number(customOffsetAttr)
          : destination.id === 'top' || destination.id === 'main-content'
          ? 0
          : -headerHeight;
      const offset = options?.offset ?? defaultOffset;
      const targetY =
        destination.id === 'top' ? 0 : getTargetScrollY(destination, offset);

      keyboardTargetRef.current = null;

      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        lenis.resize();
        lenis.scrollTo(targetY, {
          duration: options?.duration ?? 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          immediate: options?.immediate ?? false,
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [reducedMotion],
  );

  // Initialize Lenis synced 1:1 with GSAP Ticker, ScrollTrigger, and dynamic document height.
  // On mobile touch devices, skip Lenis rAF overhead and rely on native touch scroll + passive listener.
  React.useEffect(() => {
    if (reducedMotion) return;

    const isMobileTouch = window.matchMedia(
      '(pointer: coarse) and (max-width: 767px)',
    ).matches;
    const isMobileViewport = window.matchMedia('(max-width: 639px)').matches;

    let lenis: Lenis | null = null;
    let onGsapTick: ((time: number) => void) | null = null;
    let onNativeScroll: (() => void) | null = null;
    let nativeScrollRaf = 0;

    const velocityEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scroll-velocity]'),
    );
    const skewSetters = isMobileTouch
      ? []
      : velocityEls.map((el) =>
          gsap.quickTo(el, 'skewY', { duration: 0.3, ease: 'power3.out' }),
        );

    let resetTimer: number | undefined;

    const onVirtualScroll = () => {
      // Hand off smoothly to wheel/touch input if keyboard scroll had a pending target
      keyboardTargetRef.current = null;
    };

    const onLenisScroll = ({
      scroll,
      limit,
      progress,
      velocity,
    }: {
      scroll: number;
      limit: number;
      progress: number;
      velocity: number;
    }) => {
      if (lenis?.isScrolling === 'native') {
        keyboardTargetRef.current = null;
      }

      ScrollTrigger.update();

      if (progressBarRef.current) {
        const clamped = Math.max(0, Math.min(1, progress));
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
      }

      if (listenersRef.current.size > 0) {
        listenersRef.current.forEach((fn) =>
          fn({ scroll, limit, progress, velocity }),
        );
      }

      if (skewSetters.length > 0) {
        const clampedSkew = Math.max(-1.6, Math.min(1.6, velocity * 0.04));
        skewSetters.forEach((setSkew) => setSkew(clampedSkew));

        if (resetTimer !== undefined) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          skewSetters.forEach((setSkew) => setSkew(0));
        }, 100);
      }
    };

    if (!isMobileTouch) {
      lenis = new Lenis({
        lerp: isMobileViewport ? 0.09 : 0.11,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: isMobileViewport ? 0.78 : 1.0,
        touchMultiplier: isMobileViewport ? 1.0 : 1.4,
        autoRaf: false,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', onLenisScroll);
      lenis.on('virtual-scroll', onVirtualScroll);

      onGsapTick = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(onGsapTick);
      gsap.ticker.lagSmoothing(0);
    } else {
      let prevScroll = window.scrollY;
      const syncNativeScroll = () => {
        nativeScrollRaf = 0;
        const scroll = window.scrollY;
        const limit = Math.max(
          1,
          document.documentElement.scrollHeight -
            (window.innerHeight || document.documentElement.clientHeight),
        );
        const progress = Math.max(0, Math.min(1, scroll / limit));
        const velocity = scroll - prevScroll;
        prevScroll = scroll;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress})`;
        }

        if (listenersRef.current.size > 0) {
          listenersRef.current.forEach((fn) =>
            fn({ scroll, limit, progress, velocity }),
          );
        }
      };

      onNativeScroll = () => {
        if (!nativeScrollRaf) {
          nativeScrollRaf = window.requestAnimationFrame(syncNativeScroll);
        }
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      syncNativeScroll();
    }

    // Keep Lenis bounds and ScrollTrigger coordinates synced whenever sections resize
    // (e.g. CardDeal height updates, tab switches, project filters, or lazy images)
    let resizeRaf = 0;
    let mobileRefreshTimer = 0;
    let lastScrollHeight = document.documentElement.scrollHeight;
    const scheduleSync = () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        const nextHeight = document.documentElement.scrollHeight;
        lenis?.resize();
        if (Math.abs(nextHeight - lastScrollHeight) > 2) {
          lastScrollHeight = nextHeight;
          if (window.matchMedia('(max-width: 639px)').matches) {
            if (mobileRefreshTimer) window.clearTimeout(mobileRefreshTimer);
            mobileRefreshTimer = window.setTimeout(() => {
              mobileRefreshTimer = 0;
              ScrollTrigger.refresh();
            }, 380);
          } else {
            ScrollTrigger.refresh();
          }
        }
      });
    };

    const bodyResizeObserver = new ResizeObserver(scheduleSync);
    bodyResizeObserver.observe(document.body);
    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('portfolio:layout-change', scheduleSync);

    // Register Lenis-synced scrub parallax animations
    const ctx = gsap.context(() => {
      const parallaxEls = Array.from(
        document.querySelectorAll<HTMLElement>('[data-scroll-parallax]'),
      );

      parallaxEls.forEach((el) => {
        const distance = Number(el.dataset.scrollParallax ?? '28');
        gsap.fromTo(
          el,
          { y: distance },
          {
            y: -distance,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    });

    // Transform-immune scroll-reveal controller (works reliably inside pinned/rotated FlowSections & on anchor jumps)
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scroll-reveal]'),
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.scrollDelay ?? '0');
          const yOffset = Number(el.dataset.scrollY ?? '28');

          if (entry.isIntersecting || entry.boundingClientRect.top < vh * 0.92) {
            if (el.dataset.revealed !== 'true') {
              el.dataset.revealed = 'true';
              gsap.to(el, {
                y: 0,
                opacity: 1,
                duration: 0.72,
                delay,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'willChange',
              });
            }
          } else if (entry.boundingClientRect.top > vh + 24) {
            el.dataset.revealed = 'false';
            gsap.set(el, { y: yOffset, opacity: 0, willChange: 'transform, opacity' });
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -6% 0px',
      },
    );

    revealEls.forEach((el) => {
      const yOffset = Number(el.dataset.scrollY ?? '28');
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;

      if (rect.top <= vh * 0.94) {
        el.dataset.revealed = 'true';
        gsap.set(el, { y: 0, opacity: 1 });
      } else {
        el.dataset.revealed = 'false';
        gsap.set(el, { y: yOffset, opacity: 0, willChange: 'transform, opacity' });
      }

      revealObserver.observe(el);
    });

    const refreshTimer = window.setTimeout(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      if (nativeScrollRaf) window.cancelAnimationFrame(nativeScrollRaf);
      if (mobileRefreshTimer) window.clearTimeout(mobileRefreshTimer);
      if (resetTimer !== undefined) window.clearTimeout(resetTimer);
      if (onNativeScroll) window.removeEventListener('scroll', onNativeScroll);
      bodyResizeObserver.disconnect();
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('portfolio:layout-change', scheduleSync);
      revealObserver.disconnect();
      revealEls.forEach((el) => {
        gsap.killTweensOf(el);
        delete el.dataset.revealed;
        el.style.opacity = '';
        el.style.transform = '';
        el.style.willChange = '';
      });
      ctx.revert();
      if (onGsapTick) gsap.ticker.remove(onGsapTick);
      if (lenis) {
        lenis.off('scroll', onLenisScroll);
        lenis.off('virtual-scroll', onVirtualScroll);
        lenis.destroy();
      }
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Smooth continuous keyboard scrolling (ArrowUp, ArrowDown, PageUp, PageDown, Space, Home, End)
  React.useEffect(() => {
    let holdRafId = 0;
    let lastFrameTime = 0;

    const getMaxScroll = () => {
      const domLimit = Math.max(
        0,
        document.documentElement.scrollHeight -
          (window.innerHeight || document.documentElement.clientHeight),
      );
      const lenis = lenisRef.current;
      if (lenis && lenis.limit > 0) {
        return Math.max(lenis.limit, domLimit);
      }
      return domLimit;
    };

    const clampScroll = (value: number) =>
      Math.max(0, Math.min(getMaxScroll(), value));

    const getBaseScroll = () => {
      if (keyboardTargetRef.current !== null) {
        return keyboardTargetRef.current;
      }
      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        return lenis.targetScroll;
      }
      return window.scrollY;
    };

    const applyKeyboardScroll = (
      targetY: number,
      mode: 'lerp' | 'jump' | 'boundary',
    ) => {
      const clamped = clampScroll(targetY);
      keyboardTargetRef.current = clamped;

      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        if (mode === 'boundary') {
          lenis.scrollTo(clamped, {
            duration: 0.9,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            onComplete: () => {
              if (heldDirectionRef.current === 0) {
                keyboardTargetRef.current = null;
              }
            },
          });
        } else {
          lenis.scrollTo(clamped, {
            lerp: mode === 'lerp' ? 0.14 : 0.12,
          });
        }
      } else {
        window.scrollTo({
          top: clamped,
          behavior: 'auto',
        });
        keyboardTargetRef.current = null;
      }
    };

    const isElementInteractiveOrEditable = (el: HTMLElement | null) => {
      if (!el) return false;
      const tag = el.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        el.isContentEditable
      ) {
        return true;
      }
      if (
        el.closest(
          '[data-lenis-prevent], [role="tablist"], [role="menu"], [role="listbox"], [role="slider"], [role="combobox"], [contenteditable="true"]',
        )
      ) {
        return true;
      }
      return false;
    };

    const hasScrollableAncestor = (el: HTMLElement | null) => {
      let current = el;
      while (current && current !== document.body && current !== document.documentElement) {
        if (current.scrollHeight > current.clientHeight + 8) {
          const overflowY = window.getComputedStyle(current).overflowY;
          if (overflowY === 'auto' || overflowY === 'scroll') {
            return true;
          }
        }
        current = current.parentElement;
      }
      return false;
    };

    const isSpaceActivationTarget = (el: HTMLElement | null) => {
      if (!el) return false;
      return Boolean(
        el.closest(
          'button, a[href], summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]',
        ),
      );
    };

    const stopHold = () => {
      heldDirectionRef.current = 0;
      if (holdRafId) {
        window.cancelAnimationFrame(holdRafId);
        holdRafId = 0;
      }
      lastFrameTime = 0;
    };

    const stepHoldFrame = (now: number) => {
      const dir = heldDirectionRef.current;
      if (dir === 0 || lockedRef.current) {
        stopHold();
        return;
      }

      if (lastFrameTime === 0) {
        lastFrameTime = now;
      }
      const dt = Math.min(0.05, Math.max(0.004, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      const elapsed = now - holdStartTimeRef.current;
      // Gentle ramp after initial tap so holding ArrowUp/ArrowDown glides like a smooth wheel
      if (elapsed > 140) {
        const ramp = Math.min(1, 0.48 + ((elapsed - 140) / 220) * 0.52);
        const speedPxPerSec = 1080;
        const delta = dir * speedPxPerSec * ramp * dt;
        const nextY = getBaseScroll() + delta;
        applyKeyboardScroll(nextY, 'lerp');
      }

      holdRafId = window.requestAnimationFrame(stepHoldFrame);
    };

    const startHold = (dir: -1 | 1) => {
      if (heldDirectionRef.current === dir && holdRafId) return;
      heldDirectionRef.current = dir;
      holdStartTimeRef.current = performance.now();
      lastFrameTime = 0;
      if (!holdRafId) {
        holdRafId = window.requestAnimationFrame(stepHoldFrame);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        lockedRef.current
      ) {
        return;
      }

      const key = e.key;
      const isScrollKey =
        key === 'ArrowDown' ||
        key === 'ArrowUp' ||
        key === 'PageDown' ||
        key === 'PageUp' ||
        key === 'Home' ||
        key === 'End' ||
        key === ' ';

      if (!isScrollKey) return;

      if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
        return;
      }

      const targetEl = e.target as HTMLElement | null;
      const activeEl = document.activeElement as HTMLElement | null;

      if (
        isElementInteractiveOrEditable(targetEl) ||
        isElementInteractiveOrEditable(activeEl) ||
        hasScrollableAncestor(targetEl) ||
        hasScrollableAncestor(activeEl)
      ) {
        return;
      }

      if (
        key === ' ' &&
        (isSpaceActivationTarget(targetEl) || isSpaceActivationTarget(activeEl))
      ) {
        return;
      }

      if (key === 'ArrowDown' || key === 'ArrowUp') {
        e.preventDefault();
        const dir: -1 | 1 = key === 'ArrowDown' ? 1 : -1;
        if (!e.repeat) {
          applyKeyboardScroll(getBaseScroll() + dir * 115, 'lerp');
          startHold(dir);
        } else if (heldDirectionRef.current !== dir) {
          startHold(dir);
        }
        return;
      }

      if (key === 'PageDown' || key === 'PageUp' || key === ' ') {
        e.preventDefault();
        stopHold();
        const dir: -1 | 1 =
          key === 'PageUp' || (key === ' ' && e.shiftKey) ? -1 : 1;
        const vh =
          window.innerHeight || document.documentElement.clientHeight || 800;
        const pageStep = Math.max(260, Math.round(vh * 0.85));
        applyKeyboardScroll(getBaseScroll() + dir * pageStep, 'jump');
        return;
      }

      if (key === 'Home' || key === 'End') {
        e.preventDefault();
        stopHold();
        const targetY = key === 'Home' ? 0 : getMaxScroll();
        applyKeyboardScroll(targetY, 'boundary');
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (
        (e.key === 'ArrowDown' && heldDirectionRef.current === 1) ||
        (e.key === 'ArrowUp' && heldDirectionRef.current === -1)
      ) {
        stopHold();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopHold();
      }
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', stopHold);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopHold();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', stopHold);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion]);

  // Capture-phase interception for all in-page #anchor links
  React.useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const destination = document.querySelector<HTMLElement>(href);
      if (!destination) return;

      e.preventDefault();
      navigateToElement(destination);

      if (window.history?.replaceState) {
        window.history.replaceState(null, '', href);
      }
    };

    document.addEventListener('click', onDocumentClick, { capture: true });
    return () => {
      document.removeEventListener('click', onDocumentClick, { capture: true });
    };
  }, [navigateToElement]);

  // Pause Lenis cleanly while modals or slide-over drawers are open
  React.useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
      lenis.resize();
    }
  }, [locked]);

  const scrollTo = React.useCallback<LenisContextValue['scrollTo']>(
    (target, options) => {
      keyboardTargetRef.current = null;
      if (typeof target === 'number') {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(target, {
            duration: options?.duration ?? 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            immediate: options?.immediate ?? false,
          });
        } else {
          window.scrollTo({
            top: target,
            behavior: reducedMotion ? 'auto' : 'smooth',
          });
        }
        return;
      }

      const el =
        typeof target === 'string'
          ? document.querySelector<HTMLElement>(target)
          : target;
      if (!el) return;
      navigateToElement(el, options);
    },
    [navigateToElement, reducedMotion],
  );

  const value = React.useMemo(
    () => ({
      scrollTo,
      subscribe,
      resize,
      isSmoothActive: !reducedMotion,
    }),
    [scrollTo, subscribe, resize, reducedMotion],
  );

  return (
    <LenisContext.Provider value={value}>
      {/* Hairline Lenis scroll-progress indicator pinned flush to top edge */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-50 h-[2px] pointer-events-none bg-transparent"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#FF5500] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      )}
      {children}
    </LenisContext.Provider>
  );
};

export default SmoothScrollProvider;
