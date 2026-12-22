'use client';

import * as React from 'react';
import { HTMLMotionProps, MotionConfig, motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { Skeleton } from './skeleton';

interface TextStaggerHoverProps {
  text: string;
  index: number;
}

interface HoverSliderImageProps {
  index: number;
  imageUrl?: string;
  avifSrc?: string;
  webpSrc?: string;
}

interface HoverSliderProps {
  activeSlide?: number;
  onSlideChange?: (index: number) => void;
}

interface HoverSliderContextValue {
  activeSlide: number;
  changeSlide: (index: number) => void;
}

function splitText(text: string) {
  const words = text.split(' ').map((word) => word.concat(' '));
  const characters = words.map((word) => word.split('')).flat(1);

  return {
    words,
    characters,
  };
}

const HoverSliderContext = React.createContext<
  HoverSliderContextValue | undefined
>(undefined);

export function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext);
  if (context === undefined) {
    throw new Error(
      'useHoverSliderContext must be used within a HoverSliderProvider',
    );
  }
  return context;
}

export const HoverSlider = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & HoverSliderProps
>(
  (
    { children, className, activeSlide: controlledSlide, onSlideChange, ...props },
    ref,
  ) => {
    const [uncontrolledSlide, setUncontrolledSlide] = React.useState<number>(0);
    const activeSlide = controlledSlide ?? uncontrolledSlide;

    const changeSlide = React.useCallback(
      (index: number) => {
        setUncontrolledSlide(index);
        onSlideChange?.(index);
      },
      [onSlideChange],
    );

    return (
      <HoverSliderContext.Provider value={{ activeSlide, changeSlide }}>
        <div ref={ref} className={className} {...props}>
          {children}
        </div>
      </HoverSliderContext.Provider>
    );
  },
);
HoverSlider.displayName = 'HoverSlider';

export const TextStaggerHover = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & TextStaggerHoverProps
>(({ text, index, className, onMouseEnter, onFocus, ...props }, ref) => {
  const { activeSlide, changeSlide } = useHoverSliderContext();
  const { characters } = splitText(text);
  const isActive = activeSlide === index;

  const handleMouse = (e: React.MouseEvent<HTMLSpanElement>) => {
    changeSlide(index);
    onMouseEnter?.(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLSpanElement>) => {
    changeSlide(index);
    onFocus?.(e);
  };

  return (
    <span
      className={cn(
        'relative inline-block origin-bottom overflow-hidden',
        className,
      )}
      {...props}
      ref={ref}
      onMouseEnter={handleMouse}
      onFocus={handleFocus}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block">
        {characters.map((char, charIndex) => (
          <span
            key={`${char}-${charIndex}`}
            className="relative inline-block overflow-hidden"
          >
            <MotionConfig
              transition={{
                delay: charIndex * 0.022,
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <motion.span
                className="inline-block opacity-25"
                initial={{ y: '0%' }}
                animate={isActive ? { y: '-110%' } : { y: '0%' }}
              >
                {char === ' ' && charIndex < characters.length - 1 ? (
                  <>&nbsp;</>
                ) : (
                  char
                )}
              </motion.span>

              <motion.span
                className="absolute left-0 top-0 inline-block opacity-100"
                initial={{ y: '110%' }}
                animate={isActive ? { y: '0%' } : { y: '110%' }}
              >
                {char === ' ' && charIndex < characters.length - 1 ? (
                  <>&nbsp;</>
                ) : (
                  char
                )}
              </motion.span>
            </MotionConfig>
          </span>
        ))}
      </span>
    </span>
  );
});
TextStaggerHover.displayName = 'TextStaggerHover';

export const clipPathVariants = {
  visible: {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
  },
  hidden: {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)',
  },
};

export const HoverSliderImageWrap = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'relative overflow-hidden [&>*]:absolute [&>*]:inset-0 [&>*]:size-full',
        className,
      )}
      {...props}
    />
  );
});
HoverSliderImageWrap.displayName = 'HoverSliderImageWrap';

export const HoverSliderImage = React.forwardRef<
  HTMLImageElement,
  HTMLMotionProps<'img'> & HoverSliderImageProps
>(
  (
    { index, imageUrl, avifSrc, webpSrc, className, src, onLoad, ...props },
    ref,
  ) => {
    const { activeSlide } = useHoverSliderContext();
    const localRef = React.useRef<HTMLImageElement | null>(null);
    const [loaded, setLoaded] = React.useState(false);

    const resolvedSrc = src ?? imageUrl;

    React.useEffect(() => {
      const img = localRef.current;
      if (img && img.complete && img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setLoaded(false);
      }
    }, [resolvedSrc]);

    const setRefs = React.useCallback(
      (node: HTMLImageElement | null) => {
        localRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    const isActive = activeSlide === index;

    const imgElement = (
      <motion.img
        src={resolvedSrc}
        width={1280}
        height={800}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={cn(
          'relative z-[1] inline-block align-middle transition-opacity duration-200 ease-out',
          !loaded && 'opacity-0',
          className,
        )}
        transition={{ ease: [0.33, 1, 0.68, 1], duration: 0.75 }}
        variants={clipPathVariants}
        initial={index === 0 ? 'visible' : 'hidden'}
        animate={isActive ? 'visible' : 'hidden'}
        ref={setRefs}
        {...props}
      />
    );

    return (
      <div className="size-full">
        {isActive && !loaded && (
          <Skeleton className="absolute inset-0 z-0 rounded-none" />
        )}
        {avifSrc || webpSrc ? (
          <picture className="block size-full">
            {avifSrc ? <source srcSet={avifSrc} type="image/avif" /> : null}
            {webpSrc ? <source srcSet={webpSrc} type="image/webp" /> : null}
            {imgElement}
          </picture>
        ) : (
          imgElement
        )}
      </div>
    );
  },
);
HoverSliderImage.displayName = 'HoverSliderImage';
