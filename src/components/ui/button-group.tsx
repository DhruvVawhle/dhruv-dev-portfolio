'use client';

import { ZoomInIcon, ZoomOutIcon } from 'lucide-react';

import { cn } from '../../lib/utils';
import { Button } from './button';

export interface ZoomButtonGroupProps {
  zoom: number;
  minZoom?: number;
  maxZoom?: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onReset?: () => void;
  className?: string;
}

export function ZoomButtonGroup({
  zoom,
  minZoom = 100,
  maxZoom = 400,
  onZoomOut,
  onZoomIn,
  onReset,
  className,
}: ZoomButtonGroupProps) {
  const isAtMin = zoom <= minZoom;
  const isAtMax = zoom >= maxZoom;

  return (
    <div
      role="group"
      aria-label="Zoom controls"
      className={cn(
        'inline-flex w-fit -space-x-px rounded-md bg-background shadow-xs rtl:space-x-reverse',
        className,
      )}
    >
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="rounded-none rounded-l-md shadow-none cursor-pointer focus-visible:z-10"
        onClick={onZoomOut}
        disabled={isAtMin}
        title="Zoom out (-)"
      >
        <ZoomOutIcon size={18} />
        <span className="sr-only">Zoom out</span>
      </Button>

      {onReset ? (
        <button
          type="button"
          onClick={onReset}
          disabled={isAtMin}
          title={isAtMin ? `${zoom}%` : 'Reset zoom to 100% (0)'}
          aria-label={
            isAtMin
              ? `Current zoom ${zoom} percent`
              : `Current zoom ${zoom} percent, click to reset`
          }
          className="bg-background text-foreground dark:border-input dark:bg-input/30 hover:bg-accent hover:text-accent-foreground disabled:hover:bg-background disabled:dark:hover:bg-input/30 flex items-center justify-center min-w-[60px] border border-input px-3 text-sm font-medium tabular-nums transition-colors cursor-pointer disabled:cursor-default focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {`${zoom}%`}
        </button>
      ) : (
        <span className="bg-background text-foreground dark:border-input dark:bg-input/30 flex items-center justify-center min-w-[60px] border border-input px-3 text-sm font-medium tabular-nums">
          {`${zoom}%`}
        </span>
      )}

      <Button
        type="button"
        variant="outline"
        size="icon"
        className="rounded-none rounded-r-md shadow-none cursor-pointer focus-visible:z-10"
        onClick={onZoomIn}
        disabled={isAtMax}
        title="Zoom in (+)"
      >
        <ZoomInIcon size={18} />
        <span className="sr-only">Zoom in</span>
      </Button>
    </div>
  );
}

export default ZoomButtonGroup;
