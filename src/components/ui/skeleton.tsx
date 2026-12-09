import * as React from 'react';
import { cn } from '../../lib/utils';

export type SkeletonTone = 'default' | 'editorial' | 'hero' | 'dark' | 'cobalt';

const TONE_CLASSES: Record<SkeletonTone, string> = {
  default:
    'bg-zinc-200/75 [--skeleton-sheen:rgba(255,255,255,0.62)] dark:bg-zinc-800/80 dark:[--skeleton-sheen:rgba(255,255,255,0.075)]',
  editorial:
    'bg-[#E4E2DA]/85 [--skeleton-sheen:rgba(255,255,255,0.58)] dark:bg-[#1E1E26] dark:[--skeleton-sheen:rgba(255,255,255,0.07)]',
  hero:
    'bg-zinc-950/12 dark:bg-zinc-950/16 [--skeleton-sheen:rgba(255,255,255,0.24)]',
  dark:
    'bg-zinc-900 [--skeleton-sheen:rgba(255,255,255,0.075)]',
  cobalt:
    'bg-white/[0.08] [--skeleton-sheen:rgba(147,197,253,0.16)]',
};

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: SkeletonTone;
  animated?: boolean;
}

export function Skeleton({
  tone = 'default',
  animated = true,
  className,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-md',
        TONE_CLASSES[tone],
        animated && 'skeleton-shimmer',
        className,
      )}
      {...props}
    />
  );
}

export default Skeleton;
