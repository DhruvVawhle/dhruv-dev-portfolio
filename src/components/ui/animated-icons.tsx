'use client';

// Animated stroke-draw icons inspired by AnimateIcons / Lucide (MIT)
import { cn } from '../../lib/utils';
import type { Variants } from 'motion/react';
import {
  LazyMotion,
  domMin,
  m,
  useAnimation,
  useReducedMotion,
} from 'motion/react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  type HTMLAttributes,
} from 'react';

export interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

export type LinkedinIconHandle = AnimatedIconHandle;
export type GithubIconHandle = AnimatedIconHandle;
export type MailIconHandle = AnimatedIconHandle;

export interface AnimatedIconProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    | 'color'
    | 'onDrag'
    | 'onDragStart'
    | 'onDragEnd'
    | 'onAnimationStart'
    | 'onAnimationEnd'
    | 'onAnimationIteration'
  > {
  size?: number;
  duration?: number;
  isAnimated?: boolean;
  color?: string;
}

function useStrokeIconAnimation(
  ref: React.ForwardedRef<AnimatedIconHandle>,
  {
    isAnimated,
    onMouseEnter,
    onMouseLeave,
  }: {
    isAnimated: boolean;
    onMouseEnter?: React.MouseEventHandler<HTMLDivElement>;
    onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
  },
) {
  const controls = useAnimation();
  const reduced = useReducedMotion();
  const isControlled = useRef(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => {
    isControlled.current = true;
    return {
      startAnimation: () =>
        reduced ? controls.start('normal') : controls.start('animate'),
      stopAnimation: () => controls.start('normal'),
    };
  });

  // Automatically trigger when hovering/focusing an enclosing <a> or <button>
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !isAnimated) return;
    const interactiveParent = el.closest('a, button');
    if (!interactiveParent) return;

    const onParentEnter = () => {
      if (reduced || isControlled.current) return;
      controls.start('animate');
    };
    const onParentLeave = () => {
      if (isControlled.current) return;
      controls.start('normal');
    };

    interactiveParent.addEventListener('mouseenter', onParentEnter);
    interactiveParent.addEventListener('mouseleave', onParentLeave);
    interactiveParent.addEventListener('focus', onParentEnter);
    interactiveParent.addEventListener('blur', onParentLeave);

    return () => {
      interactiveParent.removeEventListener('mouseenter', onParentEnter);
      interactiveParent.removeEventListener('mouseleave', onParentLeave);
      interactiveParent.removeEventListener('focus', onParentEnter);
      interactiveParent.removeEventListener('blur', onParentLeave);
    };
  }, [controls, isAnimated, reduced]);

  const handleEnter = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isAnimated || reduced) return;
      if (!isControlled.current && !wrapperRef.current?.closest('a, button')) {
        controls.start('animate');
      }
      onMouseEnter?.(e);
    },
    [controls, reduced, isAnimated, onMouseEnter],
  );

  const handleLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isControlled.current && !wrapperRef.current?.closest('a, button')) {
        controls.start('normal');
      }
      onMouseLeave?.(e);
    },
    [controls, onMouseLeave],
  );

  return { controls, wrapperRef, handleEnter, handleLeave };
}

function getStrokeVariants(duration: number): {
  iconVariants: Variants;
  mainPathVariants: Variants;
  secondaryVariants: Variants;
} {
  return {
    iconVariants: {
      normal: {
        scale: 1,
        rotate: 0,
      },
      animate: {
        scale: [1, 1.06, 1],
        rotate: 0,
        transition: {
          duration: 0.45 * duration,
          ease: 'easeOut',
        },
      },
    },
    mainPathVariants: {
      normal: {
        pathLength: 1,
        opacity: 1,
      },
      animate: {
        pathLength: [0.3, 1],
        opacity: [0.6, 1],
        transition: {
          duration: 0.6 * duration,
          ease: 'easeInOut',
        },
      },
    },
    secondaryVariants: {
      normal: {
        pathLength: 1,
        opacity: 1,
      },
      animate: {
        pathLength: [0, 1],
        opacity: [0, 1],
        transition: {
          duration: 0.45 * duration,
          delay: 0.12 * duration,
          ease: 'easeInOut',
        },
      },
    },
  };
}

const LinkedinIcon = forwardRef<LinkedinIconHandle, AnimatedIconProps>(
  (
    {
      onMouseEnter,
      onMouseLeave,
      className,
      size = 24,
      duration = 1,
      isAnimated = true,
      color,
      ...props
    },
    ref,
  ) => {
    const { controls, wrapperRef, handleEnter, handleLeave } =
      useStrokeIconAnimation(ref, { isAnimated, onMouseEnter, onMouseLeave });
    const { iconVariants, mainPathVariants, secondaryVariants } =
      getStrokeVariants(duration);

    return (
      <LazyMotion features={domMin} strict>
        <m.div
          ref={wrapperRef}
          className={cn('inline-flex items-center justify-center shrink-0', className)}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          aria-hidden="true"
          {...props}
          style={{ color, ...props.style }}
        >
          <m.svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={controls}
            initial="normal"
            variants={iconVariants}
          >
            <m.path
              d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
              variants={mainPathVariants}
            />
            <m.rect width="4" height="12" x="2" y="9" variants={secondaryVariants} />
            <m.circle cx="4" cy="4" r="2" variants={secondaryVariants} />
          </m.svg>
        </m.div>
      </LazyMotion>
    );
  },
);
LinkedinIcon.displayName = 'LinkedinIcon';

const GithubIcon = forwardRef<GithubIconHandle, AnimatedIconProps>(
  (
    {
      onMouseEnter,
      onMouseLeave,
      className,
      size = 24,
      duration = 1,
      isAnimated = true,
      color,
      ...props
    },
    ref,
  ) => {
    const { controls, wrapperRef, handleEnter, handleLeave } =
      useStrokeIconAnimation(ref, { isAnimated, onMouseEnter, onMouseLeave });
    const { iconVariants, mainPathVariants, secondaryVariants } =
      getStrokeVariants(duration);

    return (
      <LazyMotion features={domMin} strict>
        <m.div
          ref={wrapperRef}
          className={cn('inline-flex items-center justify-center shrink-0', className)}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          aria-hidden="true"
          {...props}
          style={{ color, ...props.style }}
        >
          <m.svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={controls}
            initial="normal"
            variants={iconVariants}
          >
            <m.path
              d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
              variants={mainPathVariants}
            />
            <m.path d="M9 18c-4.51 2-5-2-7-2" variants={secondaryVariants} />
          </m.svg>
        </m.div>
      </LazyMotion>
    );
  },
);
GithubIcon.displayName = 'GithubIcon';

const MailIcon = forwardRef<MailIconHandle, AnimatedIconProps>(
  (
    {
      onMouseEnter,
      onMouseLeave,
      className,
      size = 24,
      duration = 1,
      isAnimated = true,
      color,
      ...props
    },
    ref,
  ) => {
    const { controls, wrapperRef, handleEnter, handleLeave } =
      useStrokeIconAnimation(ref, { isAnimated, onMouseEnter, onMouseLeave });
    const { iconVariants, mainPathVariants, secondaryVariants } =
      getStrokeVariants(duration);

    return (
      <LazyMotion features={domMin} strict>
        <m.div
          ref={wrapperRef}
          className={cn('inline-flex items-center justify-center shrink-0', className)}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          aria-hidden="true"
          {...props}
          style={{ color, ...props.style }}
        >
          <m.svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={controls}
            initial="normal"
            variants={iconVariants}
          >
            <m.rect
              width="20"
              height="16"
              x="2"
              y="4"
              rx="2"
              variants={mainPathVariants}
            />
            <m.path
              d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
              variants={secondaryVariants}
            />
          </m.svg>
        </m.div>
      </LazyMotion>
    );
  },
);
MailIcon.displayName = 'MailIcon';

export type KineticArrowDirection = 'right' | 'up' | 'up-right';

export interface KineticArrowProps {
  direction?: KineticArrowDirection;
  size?: number;
  className?: string;
}

function ArrowGlyph({
  direction,
  size,
  className,
}: {
  direction: KineticArrowDirection;
  size: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      {direction === 'right' && (
        <>
          <path d="M2 8h11.2" />
          <path d="M9.2 3.8 13.4 8 9.2 12.2" />
        </>
      )}
      {direction === 'up' && (
        <>
          <path d="M8 14V2.8" />
          <path d="M3.8 6.8 8 2.6 12.2 6.8" />
        </>
      )}
      {direction === 'up-right' && (
        <>
          <path d="M3.4 12.6 12.4 3.6" />
          <path d="M5.6 3.4h7v7" />
        </>
      )}
    </svg>
  );
}

const SLIP_OUT: Record<KineticArrowDirection, string> = {
  right:
    'translate-x-0 group-hover:translate-x-[125%] group-focus-visible:translate-x-[125%]',
  up: 'translate-y-0 group-hover:-translate-y-[125%] group-focus-visible:-translate-y-[125%]',
  'up-right':
    'translate-x-0 translate-y-0 group-hover:translate-x-[120%] group-hover:-translate-y-[120%] group-focus-visible:translate-x-[120%] group-focus-visible:-translate-y-[120%]',
};

const SLIP_IN: Record<KineticArrowDirection, string> = {
  right:
    '-translate-x-[125%] group-hover:translate-x-0 group-focus-visible:translate-x-0',
  up: 'translate-y-[125%] group-hover:translate-y-0 group-focus-visible:translate-y-0',
  'up-right':
    '-translate-x-[120%] translate-y-[120%] group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0',
};

function KineticArrow({
  direction = 'right',
  size = 15,
  className,
}: KineticArrowProps) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={cn(
        'relative inline-flex items-center justify-center overflow-hidden shrink-0',
        className,
      )}
    >
      <ArrowGlyph
        direction={direction}
        size={size}
        className={cn(
          'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none motion-reduce:transform-none',
          SLIP_OUT[direction],
        )}
      />
      <ArrowGlyph
        direction={direction}
        size={size}
        className={cn(
          'absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:hidden',
          SLIP_IN[direction],
        )}
      />
    </span>
  );
}

export interface MenuMorphIconProps {
  open: boolean;
  className?: string;
}

/**
 * Precision two-stage GPU-composited hamburger-to-cross morph:
 * Open:  3 parallel bars collapse smoothly to center, then scissor into an X.
 * Close: X un-rotates smoothly to center line, then expands back into 3 parallel bars.
 */
function MenuMorphIcon({ open, className }: MenuMorphIconProps) {
  const reduced = useReducedMotion();
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const moveDur = reduced ? '0ms' : '200ms';
  const rotDur = reduced ? '0ms' : '220ms';
  const moveDelay = reduced ? '0ms' : open ? '0ms' : '125ms';
  const rotDelay = reduced ? '0ms' : open ? '125ms' : '0ms';
  const midDelay = reduced ? '0ms' : open ? '0ms' : '135ms';

  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex h-5 w-5 items-center justify-center',
        className,
      )}
    >
      {/* Top bar: outer translates vertically, inner rotates */}
      <span
        className="absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          transform: open ? 'translate3d(0, 0, 0)' : 'translate3d(0, -5.5px, 0)',
          transition: `transform ${moveDur} ${ease} ${moveDelay}`,
        }}
      >
        <span
          className="block h-[1.75px] w-[18px] rounded-full bg-current will-change-transform"
          style={{
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
            transition: `transform ${rotDur} ${ease} ${rotDelay}`,
          }}
        />
      </span>

      {/* Middle bar: smoothly contracts and fades as outer bars converge */}
      <span
        className="absolute block h-[1.75px] w-[18px] rounded-full bg-current will-change-transform"
        style={{
          transform: open ? 'scaleX(0)' : 'scaleX(1)',
          opacity: open ? 0 : 1,
          transition: reduced
            ? 'none'
            : `transform 170ms ${ease} ${midDelay}, opacity 140ms ease ${midDelay}`,
        }}
      />

      {/* Bottom bar: outer translates vertically, inner rotates */}
      <span
        className="absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          transform: open ? 'translate3d(0, 0, 0)' : 'translate3d(0, 5.5px, 0)',
          transition: `transform ${moveDur} ${ease} ${moveDelay}`,
        }}
      >
        <span
          className="block h-[1.75px] w-[18px] rounded-full bg-current will-change-transform"
          style={{
            transform: open ? 'rotate(-45deg)' : 'rotate(0deg)',
            transition: `transform ${rotDur} ${ease} ${rotDelay}`,
          }}
        />
      </span>
    </span>
  );
}

export interface OrigamiPaperPlaneProps {
  size?: number;
  className?: string;
  paperFill?: boolean;
}

/** Folded handmade origami paper plane icon with wing crease & keel detail. */
function OrigamiPaperPlane({
  size = 16,
  className,
  paperFill = false,
}: OrigamiPaperPlaneProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Upper folded wing */}
      <path
        d="M21.5 2.5L2.8 10.6c-.7.3-.65 1.3.08 1.53l6.62 2.07L21.5 2.5Z"
        fill={paperFill ? '#FFFFFF' : 'currentColor'}
        fillOpacity={paperFill ? 1 : 0.16}
        stroke={paperFill ? '#18181B' : 'currentColor'}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lower folded wing */}
      <path
        d="M21.5 2.5L13.7 21.2c-.28.68-1.26.64-1.5-.06l-2.7-6.94L21.5 2.5Z"
        fill={paperFill ? '#F4F4F5' : 'none'}
        stroke={paperFill ? '#18181B' : 'currentColor'}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Origami inner keel fold */}
      <path
        d="M9.5 14.2v4.6c0 .65.8.95 1.24.47l2.26-2.47"
        fill={paperFill ? '#D4D4D8' : 'none'}
        stroke={paperFill ? '#18181B' : 'currentColor'}
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface PaperPlaneLaunchOverlayProps {
  launchId: number;
  active: boolean;
}

// Continuous cubic-Bezier aerodynamic flight trajectory (in local px from plane origin)
const FLIGHT_P0 = { x: -12, y: 5 };
const FLIGHT_P1 = { x: 42, y: -4 };
const FLIGHT_P2 = { x: 116, y: -24 };
const FLIGHT_P3 = { x: 208, y: -110 };
// Natural nose angle of OrigamiPaperPlane SVG (pointing from tail to top-right nose)
const SVG_NOSE_ANGLE_DEG = -38.9;
// Launch start offset left of button center so plane takes off from the icon spot
const ORIGIN_OFFSET_X = -46;

function evalCubicBezier(t: number) {
  const u = 1 - t;
  const uu = u * u;
  const tt = t * t;
  const x =
    uu * u * FLIGHT_P0.x +
    3 * uu * t * FLIGHT_P1.x +
    3 * u * tt * FLIGHT_P2.x +
    tt * t * FLIGHT_P3.x;
  const y =
    uu * u * FLIGHT_P0.y +
    3 * uu * t * FLIGHT_P1.y +
    3 * u * tt * FLIGHT_P2.y +
    tt * t * FLIGHT_P3.y;

  // Exact analytic derivative for smooth tangent orientation on every display frame
  const dx =
    3 * uu * (FLIGHT_P1.x - FLIGHT_P0.x) +
    6 * u * t * (FLIGHT_P2.x - FLIGHT_P1.x) +
    3 * tt * (FLIGHT_P3.x - FLIGHT_P2.x);
  const dy =
    3 * uu * (FLIGHT_P1.y - FLIGHT_P0.y) +
    6 * u * t * (FLIGHT_P2.y - FLIGHT_P1.y) +
    3 * tt * (FLIGHT_P3.y - FLIGHT_P2.y);

  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI - SVG_NOSE_ANGLE_DEG;
  return { x, y, angleDeg };
}

/**
 * 120fps GPU-composited handmade paper plane launch:
 * Continuously evaluates a single unbroken cubic-Bezier aerodynamic arc and its
 * exact tangent angle via requestAnimationFrame, keeping the dashed air-stream
 * trail locked frame-for-frame behind the plane with zero keyframe hitches.
 */
function PaperPlaneLaunchOverlay({
  launchId,
  active,
}: PaperPlaneLaunchOverlayProps) {
  const reduced = useReducedMotion();
  const planeRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const trailSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!active || launchId <= 0 || reduced) return;

    const planeEl = planeRef.current;
    const trailEl = trailRef.current;
    const trailSvg = trailSvgRef.current;
    if (!planeEl || !trailEl || !trailSvg) return;

    const totalLength = trailEl.getTotalLength();
    trailEl.style.strokeDasharray = `${totalLength}`;
    trailEl.style.strokeDashoffset = `${totalLength}`;
    trailSvg.style.opacity = '0';

    const WINDUP_MS = 175;
    const FLIGHT_MS = 985;
    const TOTAL_MS = WINDUP_MS + FLIGHT_MS;
    const startAngle = evalCubicBezier(0).angleDeg;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;

      if (elapsed <= WINDUP_MS) {
        // Phase 1: gentle silky pull-back in the hand before releasing
        const p = elapsed / WINDUP_MS;
        const easeInOut = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        const x = ORIGIN_OFFSET_X + FLIGHT_P0.x * easeInOut;
        const y = FLIGHT_P0.y * easeInOut;
        const rot = startAngle * easeInOut;
        const sc = 0.96 - 0.06 * easeInOut;

        planeEl.style.opacity = '1';
        planeEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        trailSvg.style.opacity = '0';
      } else {
        // Phase 2: unbroken cubic-Bezier glide with exact tangent pitch
        const raw = Math.min(1, (elapsed - WINDUP_MS) / FLIGHT_MS);
        // Snappy hand-throw acceleration tapering into a smooth floating glide
        const s = 1 - (1 - raw) ** 2.15;
        const { x, y, angleDeg } = evalCubicBezier(s);

        // Subtle wing lift swell right after release, tapering gently into the distance
        const scaleCurve =
          raw < 0.25
            ? 0.9 + (raw / 0.25) * 0.28
            : 1.18 - ((raw - 0.25) / 0.75) * 0.62;
        const planeOpacity =
          raw < 0.76 ? 1 : Math.max(0, 1 - (raw - 0.76) / 0.24);

        planeEl.style.opacity = planeOpacity.toFixed(3);
        planeEl.style.transform = `translate3d(${(ORIGIN_OFFSET_X + x).toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angleDeg.toFixed(2)}deg) scale(${scaleCurve.toFixed(3)})`;

        // Synchronize the curved air-stream trail right behind the plane's tail
        const trailProgress = Math.max(0, s - 0.03);
        const tailFade = Math.sin(Math.PI * raw) * 0.78;
        trailEl.style.strokeDashoffset = `${(totalLength * (1 - trailProgress)).toFixed(2)}`;
        trailSvg.style.opacity = Math.max(0, tailFade).toFixed(3);
      }

      if (elapsed < TOTAL_MS) {
        rafId = requestAnimationFrame(tick);
      } else {
        planeEl.style.opacity = '0';
        trailSvg.style.opacity = '0';
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, launchId, reduced]);

  if (reduced || !active || launchId <= 0) return null;

  return (
    <div
      key={launchId}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-visible"
    >
      {/* Curved dashed air-stream trail matching the exact cubic-Bezier flight curve */}
      <svg
        ref={trailSvgRef}
        viewBox="0 0 260 150"
        fill="none"
        className="absolute left-1/2 top-1/2 -translate-x-[78px] -translate-y-[125px] w-[260px] h-[150px] overflow-visible text-orange-500/80 dark:text-orange-400/80 will-change-opacity"
        style={{ opacity: 0 }}
      >
        <defs>
          <mask id={`plane-trail-dash-${launchId}`}>
            <path
              ref={trailRef}
              d="M 20 130 C 74 121, 148 101, 240 15"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </mask>
        </defs>
        <path
          d="M 20 130 C 74 121, 148 101, 240 15"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray="4 6"
          mask={`url(#plane-trail-dash-${launchId})`}
        />
      </svg>

      {/* GPU-composited folded white origami paper plane */}
      <div
        ref={planeRef}
        className="absolute left-1/2 top-1/2 -ml-[11px] -mt-[11px] will-change-transform drop-shadow-[0_6px_12px_rgba(9,9,11,0.26)]"
        style={{
          opacity: 1,
          transform: `translate3d(${ORIGIN_OFFSET_X}px, 0px, 0)`,
        }}
      >
        <OrigamiPaperPlane size={22} paperFill />
      </div>
    </div>
  );
}

export {
  LinkedinIcon,
  GithubIcon,
  MailIcon,
  KineticArrow,
  MenuMorphIcon,
  OrigamiPaperPlane,
  PaperPlaneLaunchOverlay,
};
