'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  type Variants,
} from 'motion/react';
import { Github, Linkedin } from 'lucide-react';
import { MenuMorphIcon } from './animated-icons';

export interface CurvedNavItem {
  heading: string;
  href: string;
  subheading?: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

interface NavLinkProps extends CurvedNavItem {
  setIsActive: (isActive: boolean) => void;
  index: number;
}

interface CurvedNavbarProps {
  setIsActive: (isActive: boolean) => void;
  navItems: CurvedNavItem[];
  footer?: React.ReactNode;
}

export interface CurvedMenuProps {
  navItems?: CurvedNavItem[];
  footer?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const EASE_CURVE = [0.76, 0, 0.24, 1] as const;

const MENU_SLIDE_ANIMATION: Variants = {
  initial: { x: 'calc(100% + 100px)' },
  enter: {
    x: '0%',
    transition: { duration: 0.78, ease: EASE_CURVE },
  },
  exit: {
    x: 'calc(100% + 100px)',
    transition: { duration: 0.72, ease: EASE_CURVE },
  },
};

const defaultNavItems: CurvedNavItem[] = [
  { heading: 'About', href: '#about' },
  { heading: 'Work', href: '#work' },
  { heading: 'Experience', href: '#track-record' },
  { heading: 'Credentials', href: '#credentials' },
  { heading: 'Contact', href: '#contact' },
];

const DefaultFooter: React.FC = () => {
  return (
    <div className="flex w-full items-center justify-between text-sm text-zinc-950 dark:text-zinc-50 px-8 sm:px-14 py-5 border-t border-zinc-950/15 dark:border-zinc-50/15">
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="p-2 hover:opacity-70 transition-opacity"
      >
        <Linkedin size={22} />
      </a>
      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="p-2 hover:opacity-70 transition-opacity"
      >
        <Github size={22} />
      </a>
    </div>
  );
};

const NavLink: React.FC<NavLinkProps> = ({
  heading,
  href,
  external,
  onClick,
  setIsActive,
  index,
}) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  ) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsActive(false);
    onClick?.(e);
  };

  const linkProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <motion.div
      initial="initial"
      whileHover="whileHover"
      className="group relative flex items-center justify-between border-b border-zinc-950/20 dark:border-zinc-50/20 py-3.5 sm:py-5 transition-colors duration-300 uppercase"
    >
      <a
        ref={ref}
        href={href}
        onMouseMove={handleMouseMove}
        onClick={handleLinkClick}
        className="w-full block [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm"
        {...linkProps}
      >
        <div className="relative flex items-baseline">
          <span className="text-zinc-500 dark:text-zinc-400 transition-colors duration-300 text-2xl sm:text-3xl font-thin mr-3 tabular-nums">
            {index}.
          </span>
          <motion.span
            variants={{
              initial: { x: 0 },
              whileHover: { x: -8 },
            }}
            transition={{
              type: 'spring',
              staggerChildren: 0.04,
              delayChildren: 0.08,
            }}
            className="relative z-10 block text-[1.75rem] sm:text-4xl font-extralight tracking-tight text-zinc-950 dark:text-zinc-50 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400"
          >
            {heading.split('').map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                variants={{
                  initial: { x: 0 },
                  whileHover: { x: 8 },
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="inline-block"
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </motion.span>
        </div>
      </a>
    </motion.div>
  );
};

const Curve: React.FC = () => {
  const [viewportHeight, setViewportHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerHeight : 900,
  );

  useEffect(() => {
    const update = () => setViewportHeight(window.innerHeight);
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const initialPath = `M100 0 L200 0 L200 ${viewportHeight} L100 ${viewportHeight} Q-100 ${viewportHeight / 2} 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${viewportHeight} L100 ${viewportHeight} Q100 ${viewportHeight / 2} 100 0`;

  const curve: Variants = {
    initial: { d: initialPath },
    enter: {
      d: targetPath,
      transition: { duration: 0.92, ease: EASE_CURVE },
    },
    exit: {
      d: initialPath,
      transition: { duration: 0.72, ease: EASE_CURVE },
    },
  };

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-0 -left-[99px] w-[100px] h-full stroke-none fill-white dark:fill-[#0D0D10]"
    >
      <motion.path
        variants={curve}
        initial="initial"
        animate="enter"
        exit="exit"
      />
    </svg>
  );
};

const CurvedNavbar: React.FC<CurvedNavbarProps> = ({
  setIsActive,
  navItems,
  footer,
}) => {
  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        onClick={() => setIsActive(false)}
        className="fixed inset-0 z-[44] bg-zinc-950/35 dark:bg-black/65 backdrop-blur-[2px]"
      />

      <motion.div
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        data-lenis-prevent
        variants={MENU_SLIDE_ANIMATION}
        initial="initial"
        animate="enter"
        exit="exit"
        className="fixed right-0 top-0 z-[45] h-[100dvh] w-screen max-w-screen-sm bg-white dark:bg-[#0D0D10] text-zinc-950 dark:text-zinc-50 shadow-2xl"
      >
        <div className="h-full pt-16 pb-safe flex flex-col justify-between overflow-y-auto overscroll-contain">
          <div className="flex flex-col gap-2 px-8 sm:px-14 pt-4">
            <div className="text-zinc-500 dark:text-zinc-400 border-b border-zinc-950/20 dark:border-zinc-50/20 uppercase text-xs tracking-[0.16em] pb-3">
              <p>Navigation</p>
            </div>
            <nav aria-label="Mobile navigation links" className="bg-transparent">
              <div className="mx-auto max-w-7xl">
                {navItems.map((item, index) => (
                  <NavLink
                    key={item.href}
                    {...item}
                    setIsActive={setIsActive}
                    index={index + 1}
                  />
                ))}
              </div>
            </nav>
          </div>
          {footer}
        </div>
        <Curve />
      </motion.div>
    </>
  );
};

export const CurvedMenu: React.FC<CurvedMenuProps> = ({
  navItems = defaultNavItems,
  footer = <DefaultFooter />,
  open,
  onOpenChange,
  className,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;
  const isActive = isControlled ? open : internalOpen;

  const setIsActive = (next: boolean) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setIsActive(!isActive)}
        aria-expanded={isActive}
        aria-controls="mobile-nav-overlay"
        aria-label={isActive ? 'Close navigation menu' : 'Open navigation menu'}
        className="fixed top-2.5 right-4 sm:right-8 z-[46] inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/95 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 shadow-xs transition-colors cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <MenuMorphIcon open={isActive} />
      </button>

      <AnimatePresence mode="wait">
        {isActive && (
          <CurvedNavbar
            setIsActive={setIsActive}
            navItems={navItems}
            footer={footer}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default CurvedMenu;
