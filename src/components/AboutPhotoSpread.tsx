import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ABOUT_PHOTOS, type PortfolioPhoto } from '../data/photosData';
import UniversalPhoto from './UniversalPhoto';

interface PhotoTileProps {
  photo: PortfolioPhoto;
  index: number;
  aspectClass: string;
  priority?: boolean;
  sizes: string;
}

function PhotoTile({
  photo,
  index,
  aspectClass,
  priority = false,
  sizes,
}: PhotoTileProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative block w-full ${aspectClass} rounded-2xl overflow-hidden border border-zinc-950/10 dark:border-white/10 bg-zinc-200/70 dark:bg-zinc-900`}
    >
      <UniversalPhoto
        photo={photo}
        priority={priority}
        skeletonTone="editorial"
        sizes={sizes}
        imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
      />
    </motion.figure>
  );
}

interface MobilePhotoAccordionProps {
  photos: PortfolioPhoto[];
  reducedMotion: boolean;
}

function MobilePhotoAccordion({
  photos,
  reducedMotion,
}: MobilePhotoAccordionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      className="sm:hidden flex flex-col isolate"
      role="region"
      aria-label="Personal photo card accordion"
    >
      {photos.map((photo, index) => {
        const isExpanded = expandedIndex === index;
        const expandedHeight = photo.orientation === 'landscape' ? 340 : 410;
        const collapsedHeight = 84;

        return (
          <motion.div
            key={photo.id}
            initial={false}
            animate={{
              height: isExpanded ? expandedHeight : collapsedHeight,
              scale: isExpanded ? 1 : 0.965,
            }}
            transition={
              reducedMotion
                ? { duration: 0.16 }
                : { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
            }
            style={{ zIndex: index + 1 }}
            className={`relative w-full origin-top rounded-[24px] overflow-hidden border bg-zinc-200/80 dark:bg-zinc-900 will-change-transform transition-[border-color,box-shadow] duration-500 ${
              index > 0 ? '-mt-4' : ''
            } ${
              isExpanded
                ? 'border-white/35 dark:border-white/20 shadow-[0_-12px_32px_rgba(0,0,0,0.18),0_18px_38px_rgba(0,0,0,0.16)] dark:shadow-[0_-12px_32px_rgba(0,0,0,0.55),0_18px_40px_rgba(0,0,0,0.55)]'
                : 'border-white/25 dark:border-white/12 shadow-[0_-8px_22px_rgba(0,0,0,0.14)] dark:shadow-[0_-8px_22px_rgba(0,0,0,0.45)]'
            }`}
          >
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-label={`${isExpanded ? 'Collapse' : 'Expand'} photo ${index + 1}`}
              onClick={() => handleToggle(index)}
              className="relative block size-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600"
            >
              <UniversalPhoto
                photo={photo}
                skeletonTone="editorial"
                sizes="100vw"
                imgClassName={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded ? 'scale-100' : 'scale-[1.05]'
                }`}
              />

              {/* Subtle collapsed card dim so the active expanded photo pops cleanly */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-zinc-950/18 transition-opacity duration-500 ${
                  isExpanded ? 'opacity-0' : 'opacity-100'
                }`}
              />

              {/* Subtle top card lip highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/35"
              />
            </button>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default function AboutPhotoSpread() {
  const spreadRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ['start end', 'end start'],
  });

  // Subtle asymmetric editorial scroll parallax (compositor-only Y transform for tablet & desktop)
  const leftParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [18, -18],
  );
  const rightParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [-14, 14],
  );

  const [boatPhoto, marblePhoto, sandstonePhoto] = ABOUT_PHOTOS;

  return (
    <div ref={spreadRef} className="w-full max-w-[1080px] mx-auto">
      {/* Strictly Mobile-Only (< 640px) Collapsing Photo Accordion */}
      <MobilePhotoAccordion
        photos={ABOUT_PHOTOS}
        reducedMotion={reducedMotion}
      />

      {/* Tablet, Laptop & Desktop (>= 640px): Balanced 3-Photo Editorial Spread Untouched */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr] gap-5 lg:gap-6 items-start">
        <motion.div
          style={{ y: leftParallaxY }}
          className="sm:col-span-2 lg:col-span-1 will-change-transform"
        >
          <PhotoTile
            photo={boatPhoto}
            index={0}
            aspectClass="aspect-[4/3] lg:aspect-auto lg:h-[410px]"
            sizes="(min-width: 1024px) 440px, 100vw"
          />
        </motion.div>

        <motion.div
          style={{ y: rightParallaxY }}
          className="will-change-transform"
        >
          <PhotoTile
            photo={marblePhoto}
            index={1}
            aspectClass="aspect-[3/4] lg:aspect-auto lg:h-[410px]"
            sizes="(min-width: 1024px) 320px, 50vw"
          />
        </motion.div>

        <motion.div
          style={{ y: leftParallaxY }}
          className="will-change-transform"
        >
          <PhotoTile
            photo={sandstonePhoto}
            index={2}
            aspectClass="aspect-[3/4] lg:aspect-auto lg:h-[410px]"
            sizes="(min-width: 1024px) 320px, 50vw"
          />
        </motion.div>
      </div>
    </div>
  );
}
