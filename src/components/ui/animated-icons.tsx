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

export { LinkedinIcon, GithubIcon, MailIcon, KineticArrow };
