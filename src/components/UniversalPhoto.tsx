import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { getMimeTypeForSrc, type PortfolioPhoto } from '../data/photosData';
import { cn } from '../lib/utils';
import { Skeleton, type SkeletonTone } from './ui/skeleton';

interface UniversalPhotoProps {
  photo: PortfolioPhoto;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  priority?: boolean;
  sizes?: string;
  skeletonTone?: SkeletonTone;
}

/**
 * Multi-codec progressive photo renderer.
 * Serves AVIF -> WebP -> JPEG/PNG/GIF/SVG fallback natively via <picture>
 * (including pre-transcoded HEIC/HEIF photos for Chrome, Firefox, Edge, and Safari)
 * with zero-CLS dimensions, instant SSR/LCP visibility, surface-matched shimmer, and resilient fallback UI.
 */
export default function UniversalPhoto({
  photo,
  className,
  imgClassName,
  fit = 'cover',
  priority = false,
  sizes,
  skeletonTone = 'default',
}: UniversalPhotoProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [photo.id, photo.sources.fallback]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={photo.alt}
        className={cn(
          'w-full h-full flex flex-col items-center justify-center gap-2 bg-zinc-200/80 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 p-6 text-center',
          className,
        )}
      >
        <ImageOff className="w-5 h-5 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium">{photo.title}</span>
      </div>
    );
  }

  const avifMime = photo.sources.avif
    ? getMimeTypeForSrc(photo.sources.avif) ?? 'image/avif'
    : undefined;
  const webpMime = photo.sources.webp
    ? getMimeTypeForSrc(photo.sources.webp) ?? 'image/webp'
    : undefined;

  return (
    <div
      className={cn(
        'relative w-full h-full overflow-hidden',
        skeletonTone === 'hero'
          ? 'bg-zinc-950/15'
          : skeletonTone === 'editorial'
            ? 'bg-[#E4E2DA]/70 dark:bg-[#1A1A22]'
            : 'bg-zinc-200/60 dark:bg-zinc-800/60',
        className,
      )}
    >
      {!loaded && (
        <Skeleton
          tone={skeletonTone}
          className="absolute inset-0 z-0 rounded-none"
        />
      )}

      <picture className="block w-full h-full">
        {photo.sources.avif && (
          <source srcSet={photo.sources.avif} type={avifMime} sizes={sizes} />
        )}
        {photo.sources.webp && (
          <source srcSet={photo.sources.webp} type={webpMime} sizes={sizes} />
        )}
        <img
          ref={imgRef}
          src={photo.sources.fallback}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          data-loaded={loaded ? 'true' : 'false'}
          style={
            fit === 'cover'
              ? { objectPosition: photo.focalPosition }
              : undefined
          }
          className={cn(
            'relative z-[1] w-full h-full',
            !priority &&
              'transition-opacity duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
            !priority && !loaded && 'opacity-0',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            imgClassName,
          )}
        />
      </picture>
    </div>
  );
}
