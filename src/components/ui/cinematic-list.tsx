import * as React from 'react';
import { Globe, MoveRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import { getProjectImageSources } from '../../data/photosData';
import { GitHubLogo } from '../BrandMarkIcons';
import { MaskedLine } from './text-reveal';
import { Skeleton } from './skeleton';

export interface CinematicItemProps {
  id: string;
  indexLabel: string;
  title: string;
  subtitle?: string;
  location: string;
  summary?: string;
  badge?: string;
  src?: string;
  alt: string;
  fallbackVisual?: React.ReactNode;
  liveDemo?: string | null;
  githubUrl?: string;
  href?: string;
}

interface CinematicListItemProps {
  item: CinematicItemProps;
  index: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onOpenDetail: () => void;
}

function CinematicListItem({
  item,
  index,
  isExpanded,
  onToggleExpand,
  onOpenDetail,
}: CinematicListItemProps) {
  const imgRef = React.useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  React.useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    } else {
      setImageLoaded(false);
    }
  }, [item.src]);

  const revealDelay = Math.min(index * 0.05, 0.2);
  const handleCardClick = () => {
    if (!isExpanded) {
      onToggleExpand();
    } else {
      onOpenDetail();
    }
  };

  return (
    <article
      className={cn(
        'group relative flex w-full flex-col overflow-hidden border-b border-zinc-200 dark:border-zinc-800 select-none text-left',
        // Quartz ease height transition: fast start, smooth settle
        'transition-[height] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]',
        isExpanded ? 'h-[350px] justify-end' : 'h-[92px] justify-center',
      )}
    >
      {/* Background Image / Visual Layer */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 z-0 h-full w-full transition-opacity duration-700 ease-out',
          isExpanded ? 'opacity-100' : 'opacity-0',
        )}
      >
        {isExpanded && item.src && !imageLoaded && (
          <Skeleton tone="dark" className="absolute inset-0 z-0 rounded-none" />
        )}
        {(() => {
          const sources = getProjectImageSources(item.src);
          if (!sources) return null;
          return (
            <picture className="block h-full w-full">
              {sources.avif ? <source srcSet={sources.avif} type="image/avif" /> : null}
              {sources.webp ? <source srcSet={sources.webp} type="image/webp" /> : null}
              <img
                ref={imgRef}
                src={sources.fallback}
                alt={item.alt}
                width={1280}
                height={800}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                onLoad={() => setImageLoaded(true)}
                className={cn(
                  'relative z-[1] h-full w-full object-cover object-top transition-[transform,opacity] duration-1000 ease-out',
                  isExpanded ? 'scale-100' : 'scale-110',
                  !imageLoaded && 'opacity-0',
                )}
              />
            </picture>
          );
        })()}
        {!item.src && (
          <div
            className={cn(
              'h-full w-full transition-transform duration-1000 ease-out',
              isExpanded ? 'scale-100' : 'scale-110',
            )}
          >
            {item.fallbackVisual}
          </div>
        )}

        {/* Cinematic Gradient Overlay for crisp text readability */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/92 via-black/52 to-black/20" />
      </div>

      {/* Content Layer */}
      <div
        className={cn(
          'relative z-10 flex w-full flex-col gap-3 px-4 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]',
          isExpanded ? 'pb-5 pt-4' : 'py-3',
        )}
      >
        {/* Top / Main Row Button: Index, Title, Metadata & Decorative Expand Cue */}
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={handleCardClick}
          className="flex w-full items-start justify-between gap-3 text-left cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <span className="flex items-start gap-3.5 min-w-0">
            <MaskedLine delay={revealDelay} duration={0.7}>
              <span
                className={cn(
                  'block font-display text-2xl font-bold leading-none tracking-[-0.04em] tabular-nums w-9 shrink-0 pt-0.5 transition-colors duration-500',
                  isExpanded
                    ? 'text-white'
                    : 'text-zinc-950 dark:text-zinc-100',
                )}
              >
                {item.indexLabel}
              </span>
            </MaskedLine>

            <span className="flex flex-col min-w-0">
              <MaskedLine delay={revealDelay + 0.04} duration={0.72}>
                <h3
                  className={cn(
                    'font-display font-bold tracking-tight leading-[1.15] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]',
                    isExpanded
                      ? 'text-2xl text-white -translate-y-0.5'
                      : 'text-[19px] text-zinc-950 dark:text-white truncate',
                  )}
                >
                  {item.title}
                </h3>
              </MaskedLine>

              <MaskedLine delay={revealDelay + 0.1} duration={0.68}>
                <span
                  className={cn(
                    'mt-1 block text-xs font-medium truncate tabular-nums transition-colors duration-500',
                    isExpanded
                      ? 'text-white/90'
                      : 'text-zinc-700 dark:text-zinc-300',
                  )}
                >
                  {item.location}
                </span>
              </MaskedLine>
            </span>
          </span>

          {/* Visual Expand Indicator — decorative inside header button to prevent nested buttons */}
          {!isExpanded && (
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 dark:border-zinc-700 dark:text-zinc-300 transition-colors duration-300"
            >
              <MoveRight className="h-4 w-4" />
            </span>
          )}
        </button>

        {/* Expanded Editorial Caption & Sibling Primary Actions */}
        <div
          aria-hidden={!isExpanded}
          className={cn(
            'overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]',
            isExpanded
              ? 'max-h-40 opacity-100 translate-y-0'
              : 'max-h-0 opacity-0 translate-y-3 pointer-events-none',
          )}
        >
          {item.summary && (
            <p className="pl-[3.125rem] pr-2 text-[13px] leading-relaxed text-zinc-100 line-clamp-2">
              {item.summary}
            </p>
          )}

          <div className="mt-3.5 pl-[3.125rem] flex items-center justify-between gap-3">
            {item.href ? (
              <a
                href={item.href}
                tabIndex={isExpanded ? 0 : -1}
                onClick={(e) => {
                  if (
                    !e.metaKey &&
                    !e.ctrlKey &&
                    !e.shiftKey &&
                    !e.altKey &&
                    e.button === 0
                  ) {
                    e.preventDefault();
                    onOpenDetail();
                  }
                }}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-white text-zinc-950 text-xs font-semibold shadow-[0_6px_18px_rgba(0,0,0,0.32)] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>View the project</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                tabIndex={isExpanded ? 0 : -1}
                onClick={onOpenDetail}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-white text-zinc-950 text-xs font-semibold shadow-[0_6px_18px_rgba(0,0,0,0.32)] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>View the project</span>
                <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <div className="flex items-center gap-2">
              {item.liveDemo && (
                <a
                  href={item.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isExpanded ? 0 : -1}
                  aria-label={`Open ${item.title} live demo`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm active:bg-white active:text-black transition-colors"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {item.githubUrl && (
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isExpanded ? 0 : -1}
                  aria-label={`View ${item.title} on GitHub`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm active:bg-white active:text-black transition-colors"
                >
                  <GitHubLogo className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export interface CinematicListProps {
  items: CinematicItemProps[];
  onSelectItem: (item: CinematicItemProps, index: number) => void;
  className?: string;
}

export function CinematicList({
  items,
  onSelectItem,
  className,
}: CinematicListProps) {
  const [expandedId, setExpandedId] = React.useState<string | null>(
    items[0]?.id ?? null,
  );

  // Keep expanded item valid when filter/search updates the list
  React.useEffect(() => {
    if (items.length === 0) {
      setExpandedId(null);
      return;
    }
    if (!items.some((item) => item.id === expandedId)) {
      setExpandedId(items[0].id);
    }
  }, [items, expandedId]);

  return (
    <div
      className={cn(
        'w-full flex flex-col border-t border-zinc-200 dark:border-zinc-800',
        className,
      )}
    >
      {items.map((item, index) => (
        <CinematicListItem
          key={item.id}
          item={item}
          index={index}
          isExpanded={expandedId === item.id}
          onToggleExpand={() => setExpandedId(item.id)}
          onOpenDetail={() => onSelectItem(item, index)}
        />
      ))}
    </div>
  );
}

export default CinematicList;
