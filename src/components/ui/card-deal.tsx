"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useLenisScroll } from "./lenis-scroll";

export type DealCard = {
  /** The card's face. Rendered once inside a single GPU-composited 3D sheet. */
  content: ReactNode;
  /** What screen readers hear for this card. */
  label: string;
};

type Props = {
  cards: DealCard[];
  /** Grid columns on wider screens. Phones get one, full width, and scroll through it. */
  columns?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Optional card height ratio on narrow mobile viewports (<640px). Falls back to `aspect`. */
  mobileAspect?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** Height of the section, in screens. More is slower. */
  length?: number;
  /** Accent light color for the cobalt flight sweep and pointer glow. */
  tint?: string;
  /** Share of the screen kept free above and below the grid. */
  headroom?: number;
  footroom?: number;
  /** Minimum top clearance in pixels so pinned headers or navbars never collide with the card grid. */
  minHeadroomPx?: number;
  /** Minimum top clearance in pixels on narrow mobile viewports (<640px). */
  mobileMinHeadroomPx?: number;
  /** Optional key that triggers a smooth re-deal wave when the deck changes while already in view. */
  dealKey?: string;
  /** Optional backdrop layers inside the pinned screen. Elements marked with `data-bloom`, `data-footfade`,
   *  or `data-intro` are animated directly via GPU transform and opacity with zero CSS-variable style invalidation. */
  children?: ReactNode;
  /** Optional interactive layer rendered above the 3D cards (e.g. section heading and category tabs). */
  overlay?: ReactNode;
  className?: string;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Pure GPU-composited 3D card-dealing showcase.
 * Every animated element (cards, cobalt flight sweep, tilt shading, rising bloom, intro prompt,
 * and pointer-tracking glow orb) updates strictly via compositor `transform` and `opacity`
 * inside a single Lenis-synced animation tick for locked 60-120fps scrolling.
 */
export function CardDeal({
  cards,
  columns = 3,
  aspect = 0.84,
  mobileAspect,
  radius = 22,
  length = 2.0,
  tint = "#0a45ff",
  headroom = 0.27,
  footroom = 0.08,
  minHeadroomPx = 210,
  mobileMinHeadroomPx = 184,
  dealKey,
  children,
  overlay,
  className = "",
}: Props) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const prevDealKey = useRef<string | undefined>(dealKey);
  const { subscribe: subscribeLenis, isSmoothActive } = useLenisScroll();
  const smoothActiveRef = useRef(isSmoothActive);
  smoothActiveRef.current = isSmoothActive;

  const settings = useRef({
    columns,
    aspect,
    mobileAspect,
    length,
    headroom,
    footroom,
    minHeadroomPx,
    mobileMinHeadroomPx,
  });

  useEffect(() => {
    settings.current = {
      columns,
      aspect,
      mobileAspect,
      length,
      headroom,
      footroom,
      minHeadroomPx,
      mobileMinHeadroomPx,
    };
  });

  useEffect(() => {
    const sec = section.current;
    const pane = panel.current;
    if (!sec || !pane) return;

    const cardEls = [...pane.querySelectorAll<HTMLDivElement>("[data-card]")];
    const sweepEls = cardEls.map((el) =>
      el.querySelector<HTMLDivElement>("[data-sweep]"),
    );
    const shadeEls = cardEls.map((el) =>
      el.querySelector<HTMLSpanElement>("[data-shade]"),
    );
    const light = pane.querySelector<HTMLDivElement>("[data-light]");
    const bloom = pane.querySelector<HTMLElement>("[data-bloom]");
    const footfade = pane.querySelector<HTMLElement>("[data-footfade]");
    const intro = pane.querySelector<HTMLElement>("[data-intro]");

    const isCrawler =
      typeof navigator !== "undefined" &&
      /bot|crawl|spider|googlebot|bingbot|applebot|duckduckbot|yandex|slurp|baiduspider|oai-searchbot|gptbot|claudebot|perplexitybot/i.test(
        navigator.userAgent || "",
      );
    const reduced =
      isCrawler || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = cardEls.length;
    let raf = 0;
    let then = performance.now();

    const isDeckSwitch =
      prevDealKey.current !== undefined && prevDealKey.current !== dealKey;
    prevDealKey.current = dealKey;

    let P = -1;
    let redealProgress = isDeckSwitch && !reduced ? 0.04 : -1;
    let W = 0;
    let H = 0;
    let isMobile = false;
    let size = { w: 0, h: 0 };
    let grid: { x: number; y: number }[] = [];
    let overflow = 0;
    let side: number[] = [];
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0 };

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const {
        columns: cfgCols,
        aspect: cfgAspect,
        mobileAspect: cfgMobileAspect,
        length: cfgLength,
        headroom: cfgHeadroom,
        footroom: cfgFootroom,
        minHeadroomPx: cfgMinHead,
        mobileMinHeadroomPx: cfgMobileMinHead,
      } = settings.current;

      const phone = W < 640;
      isMobile = W < 768;
      const cols = phone ? 1 : Math.min(cfgCols, Math.max(1, n));
      const rows = Math.ceil(n / cols);
      const activeAspect = phone && cfgMobileAspect ? cfgMobileAspect : cfgAspect;
      const gap = phone ? 14 : Math.min(22, Math.max(14, W * 0.015));
      const availW = Math.min(W * 0.9, 1120);
      const topClearance = Math.max(
        H * cfgHeadroom,
        phone ? cfgMobileMinHead : cfgMinHead,
      );
      const bottomClearance = H * cfgFootroom;
      const availH = Math.max(220, H - topClearance - bottomClearance);

      const w = phone
        ? Math.min(availW, 500)
        : Math.min(
            (availW - gap * (cols - 1)) / cols,
            (availH - gap * (rows - 1)) / rows / activeAspect,
          );
      size = { w, h: w * activeAspect };
      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = topClearance + Math.max(0, (availH - totalH) / 2) - H / 2;

      side = cardEls.map((_, i) =>
        cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1,
      );
      grid = cardEls.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          x: -totalW / 2 + c * (w + gap) + w / 2,
          y: top + r * (size.h + gap) + size.h / 2,
        };
      });
      box = { x: -totalW / 2, y: top, w: totalW, h: totalH };

      cardEls.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      pane.style.perspective = `${Math.max(1000, W * 1.15)}px`;

      const nextHeight = `calc(${cfgLength} * 100svh + ${Math.round(overflow * 1.4)}px)`;
      if (sec.style.height !== nextHeight) {
        sec.style.height = nextHeight;
        window.dispatchEvent(new Event("portfolio:layout-change"));
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - then) / 1000));
      then = now;

      const rect = sec.getBoundingClientRect();
      const target = reduced
        ? 1
        : clamp(-rect.top / Math.max(1, rect.height - H));

      if (redealProgress >= 0) {
        if (target < 0.14) {
          redealProgress = -1;
          P = target;
        } else {
          redealProgress = Math.min(target, redealProgress + dt * 1.65);
          P = redealProgress;
          if (Math.abs(target - redealProgress) < 0.003) {
            redealProgress = -1;
          }
        }
      } else if (P < 0 || smoothActiveRef.current) {
        // Lenis already provides smooth momentum; tracking target 1:1 removes all double-damping lag.
        P = target;
      } else {
        P += (target - P) * (1 - Math.exp(-dt * 14));
        if (Math.abs(target - P) < 0.0008) P = target;
      }

      const START = isMobile ? 0.01 : 0.015;
      const END = 0.8;
      const FLIGHT = isMobile
        ? n > 1
          ? 0.28
          : 0.32
        : n > 1
          ? (END - START) / (1 + (n - 1) * 0.28)
          : 0.7;
      const STEP = isMobile ? 0.14 : FLIGHT * 0.28;
      const panStart = isMobile ? 0.22 : START + FLIGHT * 0.75;
      const pt = clamp((P - panStart) / (0.94 - panStart));
      const pan = overflow * smooth(pt);

      let landed = 0;

      for (let i = 0; i < n; i++) {
        const el = cardEls[i];
        const g = { x: grid[i].x, y: grid[i].y - pan };
        const s = side[i];
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);

        if (t <= 0) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          continue;
        }

        // Smooth cubic-out Bezier glide from lower corner into the grid cell
        const e = 1 - (1 - t) ** 1.65;
        const u = 1 - e;
        const fromX = g.x + s * W * (isMobile ? 0.06 : 0.18);
        const fromY = H / 2 + size.h * (isMobile ? 0.45 : 0.65) + H * 0.06;
        const viaX = g.x + s * W * (isMobile ? 0.01 : 0.025);
        const viaY = g.y + H * (isMobile ? 0.14 : 0.24);

        const x = u * u * fromX + 2 * u * e * viaX + e * e * g.x;
        const y = u * u * fromY + 2 * u * e * viaY + e * e * g.y;
        const z = Math.sin(Math.PI * t) * (isMobile ? 28 : 95);

        const v = (1 - t) ** 1.55;
        const tiltScale = isMobile ? 0.35 : 1;
        const rx = 24 * v * tiltScale;
        const ry = -s * 42 * v ** 1.2 * tiltScale;
        const rz = -s * 24 * v ** 1.15 * tiltScale;
        const sc = (isMobile ? 0.94 : 0.88) + (isMobile ? 0.06 : 0.12) * e;

        el.style.visibility = "visible";
        el.style.pointerEvents = t > (isMobile ? 0.35 : 0.65) ? "auto" : "none";
        el.style.opacity = String(Math.min(1, t * 4.5).toFixed(3));
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale3d(${sc.toFixed(4)}, ${sc.toFixed(4)}, 1)`;

        // Very brief GPU cobalt glint during early flight (desktop/tablet only; clears completely before cards settle)
        const sweep = sweepEls[i];
        if (sweep) {
          if (reduced || isMobile) {
            sweep.style.opacity = "0";
          } else {
            const fill =
              smooth(clamp(t / 0.2)) *
              (1 - smooth(clamp((t - 0.34) / 0.28)));
            if (fill <= 0.002) {
              sweep.style.opacity = "0";
            } else {
              const sweepScale = 0.22 + fill * 1.15;
              sweep.style.opacity = (fill * 0.72).toFixed(3);
              sweep.style.transform = `scale3d(${sweepScale.toFixed(3)}, ${sweepScale.toFixed(3)}, 1)`;
            }
          }
        }

        // Subtle directional depth shading while tilted (desktop/tablet only)
        const shade = shadeEls[i];
        if (shade) {
          if (reduced || isMobile) {
            shade.style.opacity = "0";
          } else {
            const face =
              Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
            shade.style.opacity = (0.3 * (1 - face * face)).toFixed(3);
          }
        }

        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      }

      // Animate backdrop cobalt bloom strictly via GPU transform + opacity
      if (bloom) {
        const bloomOpacity = 0.1 + landed * 0.9;
        const bloomY = (1 - landed) * 16;
        bloom.style.opacity = bloomOpacity.toFixed(3);
        bloom.style.transform = `translate3d(0, ${bloomY.toFixed(2)}%, 0)`;
      }

      // Gentle bottom edge fade once cards settle
      if (footfade) {
        const fadeOp = clamp((landed - 0.65) * 2.8);
        footfade.style.opacity = fadeOp.toFixed(3);
      }

      // Intro headline lifts & fades via pure GPU transform + opacity (zero blur filter cost)
      if (intro) {
        const introOp = clamp(1 - (P - 0.01) * 12);
        const introY = clamp(P - 0.01, 0, 0.1) * -280;
        intro.style.opacity = introOp.toFixed(3);
        intro.style.transform = `translate3d(0, ${introY.toFixed(1)}px, 0)`;
      }

      // GPU-translated pointer glow orb behind the grid gaps (zero radial-gradient repaint)
      const k = 1 - Math.exp(-dt * 8);
      glow.x += (glow.tx - glow.x) * k;
      glow.y += (glow.ty - glow.y) * k;
      if (light) {
        light.style.opacity = landed.toFixed(3);
        light.style.transform = `translate3d(${(W / 2 + glow.x).toFixed(1)}px, ${(H / 2 + glow.y).toFixed(1)}px, 0) translate3d(-50%, -50%, 0)`;
      }

      const moving =
        redealProgress >= 0 ||
        Math.abs(target - P) > 1e-4 ||
        Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (visible && moving) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) wake();
      },
      { rootMargin: "200px" },
    );
    io.observe(sec);

    // Single unified wakeup path — never runs twice in the same display frame
    const unsubscribeLenis = subscribeLenis(wake);
    addEventListener("scroll", wake, { passive: true });

    layout();
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        layout();
        wake();
      });
    });
    ro.observe(pane);

    const onMove = (e: PointerEvent) => {
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = box.y + box.h / 2;
      wake();
    };
    onLeave();
    wake();

    pane.addEventListener("pointermove", onMove, { passive: true });
    pane.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      io.disconnect();
      unsubscribeLenis();
      removeEventListener("scroll", wake);
      ro.disconnect();
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
    };
  }, [cards.length, columns, aspect, mobileAspect, dealKey, subscribeLenis]);

  return (
    <section
      ref={section}
      className={`relative ${className}`}
      style={{ height: `calc(${length} * 100svh)` }}
    >
      <div
        ref={panel}
        className="sticky top-0 h-svh overflow-hidden"
        style={
          {
            "--tint": tint,
            "--radius": `${radius}px`,
          } as CSSProperties
        }
      >
        {children}

        {/* Pre-rasterized GPU-composited pointer glow orb (moved strictly via translate3d) */}
        <div
          data-light
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[68vmax] w-[68vmax] rounded-full will-change-transform"
          style={{
            opacity: 0,
            background: `radial-gradient(circle, color-mix(in srgb, ${tint} 85%, white) 0%, color-mix(in srgb, ${tint} 42%, transparent) 38%, transparent 70%)`,
          }}
        />

        {overlay && (
          <div className="pointer-events-none absolute inset-0 z-30">
            {overlay}
          </div>
        )}

        {/* Pure GPU 3D card stage */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0 [transform-style:preserve-3d]">
          {cards.map((card, i) => (
            <div
              key={`${dealKey ?? "deck"}-${i}`}
              data-card
              className="absolute top-0 left-0 overflow-hidden will-change-transform [backface-visibility:hidden] shadow-[0_24px_60px_rgba(2,6,28,0.42)]"
              style={{
                borderRadius: "var(--radius)",
              }}
            >
              {/* Single editorial card face */}
              <div className="relative h-full w-full">{card.content}</div>

              {/* GPU cobalt light sweep overlay anchored at top-right corner (desktop/tablet only) */}
              <div
                data-sweep
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute -top-[15%] -right-[15%] h-[130%] w-[130%] rounded-full will-change-transform"
                style={{
                  opacity: 0,
                  transformOrigin: "100% 0%",
                  background: `radial-gradient(circle at 75% 25%, ${tint} 0%, color-mix(in srgb, ${tint} 88%, #3b82f6) 58%, transparent 82%)`,
                }}
              />

              {/* Directional depth shading while tilted in flight (desktop/tablet only) */}
              <span
                data-shade
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-0 bg-[#040a26]"
                style={{ opacity: 0 }}
              />
            </div>
          ))}
        </div>

        <ul className="sr-only">
          {cards.map((c, i) => (
            <li key={i}>{c.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CardDeal;
