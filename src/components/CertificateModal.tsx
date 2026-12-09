import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ImageOff, ShieldCheck, X } from 'lucide-react';
import {
  getCertificateMimeType,
  type CertificateAsset,
  type CertificateRecord,
} from '../data/certificatesData';
import { KineticArrow } from './ui/animated-icons';
import { ZoomButtonGroup } from './ui/button-group';

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
}

type ImageCertificateAsset = Extract<CertificateAsset, { kind: 'image' }>;
type PdfCertificateAsset = Extract<CertificateAsset, { kind: 'pdf' }>;

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const BUTTON_ZOOM_STEP = 0.5;
const CLICK_ZOOM_LEVELS = [1, 1.85, 2.85] as const;

interface TransformState {
  scale: number;
  x: number;
  y: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function ImageCodecViewer({
  asset,
  reducedMotion,
}: {
  asset: ImageCertificateAsset;
  reducedMotion: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zoomPercent, setZoomPercent] = useState(100);
  const [isPanning, setIsPanning] = useState(false);
  const [altPressed, setAltPressed] = useState(false);

  const transformRef = useRef<TransformState>({ scale: 1, x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startClientX: number;
    startClientY: number;
    startX: number;
    startY: number;
  }>({
    active: false,
    moved: false,
    startClientX: 0,
    startClientY: 0,
    startX: 0,
    startY: 0,
  });
  const suppressClickRef = useRef(false);
  const lastTouchTimeRef = useRef(0);

  const getBounds = (scale: number) => {
    const vp = viewportRef.current;
    const img = imgRef.current;
    if (!vp || !img || scale <= MIN_ZOOM + 0.001) {
      return { maxX: 0, maxY: 0 };
    }
    const vpW = vp.clientWidth;
    const vpH = vp.clientHeight;
    const baseW = img.offsetWidth || vpW;
    const baseH = img.offsetHeight || vpH;
    const scaledW = baseW * scale;
    const scaledH = baseH * scale;
    const maxX = scaledW > vpW ? (scaledW - vpW) / 2 + 12 : 0;
    const maxY = scaledH > vpH ? (scaledH - vpH) / 2 + 12 : 0;
    return { maxX, maxY };
  };

  const applyTransform = (next: TransformState, animate: boolean) => {
    const clampedScale = clamp(next.scale, MIN_ZOOM, MAX_ZOOM);
    let finalX = next.x;
    let finalY = next.y;

    if (clampedScale <= MIN_ZOOM + 0.005) {
      finalX = 0;
      finalY = 0;
    } else {
      const { maxX, maxY } = getBounds(clampedScale);
      finalX = clamp(finalX, -maxX, maxX);
      finalY = clamp(finalY, -maxY, maxY);
    }

    const snappedScale = clampedScale <= MIN_ZOOM + 0.005 ? 1 : clampedScale;
    transformRef.current = { scale: snappedScale, x: finalX, y: finalY };

    const stage = stageRef.current;
    if (stage) {
      stage.style.transition =
        animate && !reducedMotion
          ? 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'none';
      stage.style.transform = `translate3d(${finalX}px, ${finalY}px, 0) scale(${snappedScale})`;
    }

    const pct = Math.round(snappedScale * 100);
    setZoomPercent((prev) => (prev === pct ? prev : pct));
  };

  const zoomAtPoint = (
    targetScale: number,
    clientX?: number,
    clientY?: number,
    animate = true,
  ) => {
    const vp = viewportRef.current;
    const current = transformRef.current;
    const nextScale = clamp(targetScale, MIN_ZOOM, MAX_ZOOM);

    if (!vp || nextScale <= MIN_ZOOM + 0.005) {
      applyTransform({ scale: 1, x: 0, y: 0 }, animate);
      return;
    }

    const rect = vp.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const fx = clientX !== undefined ? clientX - cx : 0;
    const fy = clientY !== undefined ? clientY - cy : 0;
    const ratio = nextScale / current.scale;

    const nextX = fx - ratio * (fx - current.x);
    const nextY = fy - ratio * (fy - current.y);
    applyTransform({ scale: nextScale, x: nextX, y: nextY }, animate);
  };

  const handleZoomIn = () => {
    const next = Math.min(
      MAX_ZOOM,
      Math.round((transformRef.current.scale + BUTTON_ZOOM_STEP) * 100) / 100,
    );
    zoomAtPoint(next, undefined, undefined, true);
  };

  const handleZoomOut = () => {
    const next = Math.max(
      MIN_ZOOM,
      Math.round((transformRef.current.scale - BUTTON_ZOOM_STEP) * 100) / 100,
    );
    zoomAtPoint(next, undefined, undefined, true);
  };

  const handleResetZoom = () => {
    applyTransform({ scale: 1, x: 0, y: 0 }, true);
  };

  // Reset state whenever the active certificate asset changes
  useEffect(() => {
    setFailed(false);
    setIsPanning(false);
    applyTransform({ scale: 1, x: 0, y: 0 }, false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asset.id, asset.sources.fallback]);

  // Keep transform clamped on viewport resize or orientation change
  useEffect(() => {
    const onResize = () => {
      applyTransform(transformRef.current, false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  // Keyboard zoom shortcuts (+, -, 0) and Alt-key zoom-out cursor indicator on desktop
  useEffect(() => {
    if (!loaded) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Alt') {
        setAltPressed(true);
        return;
      }
      if (e.metaKey || e.ctrlKey) return;
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        handleResetZoom();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Alt') setAltPressed(false);
    };

    const onBlur = () => setAltPressed(false);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, reducedMotion]);

  // Native non-passive wheel (desktop cursor-anchored zoom) + multi-touch pinch/pan (mobile)
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const sensitivity = e.ctrlKey ? 0.012 : 0.0028;
      const factor = clamp(Math.exp(-e.deltaY * sensitivity), 0.72, 1.38);
      const nextScale = clamp(
        transformRef.current.scale * factor,
        MIN_ZOOM,
        MAX_ZOOM,
      );
      zoomAtPoint(nextScale, e.clientX, e.clientY, false);
    };

    // Multi-touch state for smooth mobile 2-finger pinch-to-zoom, 1-finger pan, and double-tap
    let mode: 'none' | 'pan' | 'pinch' = 'none';
    let panStartX = 0;
    let panStartY = 0;
    let panOriginX = 0;
    let panOriginY = 0;
    let panMoved = false;

    let pinchStartDist = 1;
    let pinchStartMidX = 0;
    let pinchStartMidY = 0;
    let pinchStartScale = 1;
    let pinchStartX = 0;
    let pinchStartY = 0;

    let lastTapTime = 0;
    let lastTapX = 0;
    let lastTapY = 0;
    let tapStartX = 0;
    let tapStartY = 0;
    let hadPinchInGesture = false;

    const getTouchMetrics = (touches: TouchList) => {
      const t0 = touches[0];
      const t1 = touches[1];
      const dx = t1.clientX - t0.clientX;
      const dy = t1.clientY - t0.clientY;
      return {
        dist: Math.hypot(dx, dy),
        midX: (t0.clientX + t1.clientX) / 2,
        midY: (t0.clientY + t1.clientY) / 2,
      };
    };

    const startPinch = (touches: TouchList) => {
      const { dist, midX, midY } = getTouchMetrics(touches);
      mode = 'pinch';
      hadPinchInGesture = true;
      pinchStartDist = Math.max(10, dist);
      pinchStartMidX = midX;
      pinchStartMidY = midY;
      pinchStartScale = transformRef.current.scale;
      pinchStartX = transformRef.current.x;
      pinchStartY = transformRef.current.y;
    };

    const startSingleTouch = (touch: Touch) => {
      mode = 'pan';
      panMoved = false;
      panStartX = touch.clientX;
      panStartY = touch.clientY;
      panOriginX = transformRef.current.x;
      panOriginY = transformRef.current.y;
    };

    const onTouchStart = (e: TouchEvent) => {
      lastTouchTimeRef.current = Date.now();
      if (e.touches.length >= 2) {
        e.preventDefault();
        startPinch(e.touches);
      } else if (e.touches.length === 1) {
        hadPinchInGesture = false;
        const touch = e.touches[0];
        tapStartX = touch.clientX;
        tapStartY = touch.clientY;
        startSingleTouch(touch);
        if (transformRef.current.scale > MIN_ZOOM + 0.01) {
          e.preventDefault();
        }
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length >= 2) {
        e.preventDefault();
        if (mode !== 'pinch') {
          startPinch(e.touches);
          return;
        }
        const { dist, midX, midY } = getTouchMetrics(e.touches);
        const rect = vp.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const nextScale = clamp(
          pinchStartScale * (dist / pinchStartDist),
          MIN_ZOOM,
          MAX_ZOOM,
        );
        const f0x = pinchStartMidX - cx;
        const f0y = pinchStartMidY - cy;
        const f1x = midX - cx;
        const f1y = midY - cy;
        const ratio = nextScale / pinchStartScale;

        const nextX = f1x - ratio * (f0x - pinchStartX);
        const nextY = f1y - ratio * (f0y - pinchStartY);
        applyTransform({ scale: nextScale, x: nextX, y: nextY }, false);
      } else if (e.touches.length === 1 && mode === 'pan') {
        const touch = e.touches[0];
        const dx = touch.clientX - panStartX;
        const dy = touch.clientY - panStartY;
        if (Math.hypot(dx, dy) > 8) {
          panMoved = true;
        }
        if (transformRef.current.scale > MIN_ZOOM + 0.01) {
          e.preventDefault();
          applyTransform(
            {
              scale: transformRef.current.scale,
              x: panOriginX + dx,
              y: panOriginY + dy,
            },
            false,
          );
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      lastTouchTimeRef.current = Date.now();
      if (e.touches.length >= 2) {
        startPinch(e.touches);
        return;
      }
      if (e.touches.length === 1) {
        // Seamless handoff from 2-finger pinch to 1-finger pan without jump
        startSingleTouch(e.touches[0]);
        panMoved = true;
        return;
      }

      // All fingers lifted: check for double-tap zoom on mobile
      if (!hadPinchInGesture && !panMoved && e.changedTouches.length === 1) {
        const now = Date.now();
        const dt = now - lastTapTime;
        const dist = Math.hypot(tapStartX - lastTapX, tapStartY - lastTapY);
        if (dt > 0 && dt < 300 && dist < 38) {
          e.preventDefault();
          if (transformRef.current.scale <= MIN_ZOOM + 0.05) {
            zoomAtPoint(2.25, tapStartX, tapStartY, true);
          } else {
            applyTransform({ scale: 1, x: 0, y: 0 }, true);
          }
          lastTapTime = 0;
        } else {
          lastTapTime = now;
          lastTapX = tapStartX;
          lastTapY = tapStartY;
        }
      }

      mode = 'none';
      hadPinchInGesture = false;
    };

    const onTouchCancel = () => {
      mode = 'none';
      hadPinchInGesture = false;
    };

    vp.addEventListener('wheel', onWheel, { passive: false });
    vp.addEventListener('touchstart', onTouchStart, { passive: false });
    vp.addEventListener('touchmove', onTouchMove, { passive: false });
    vp.addEventListener('touchend', onTouchEnd, { passive: false });
    vp.addEventListener('touchcancel', onTouchCancel);

    return () => {
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('touchstart', onTouchStart);
      vp.removeEventListener('touchmove', onTouchMove);
      vp.removeEventListener('touchend', onTouchEnd);
      vp.removeEventListener('touchcancel', onTouchCancel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  // Desktop mouse drag-to-pan (when zoomed) + click-to-zoom at cursor position
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!loaded || e.button !== 0) return;
    // Ignore synthetic mouse events fired right after touch input
    if (Date.now() - lastTouchTimeRef.current < 500) return;

    suppressClickRef.current = false;
    dragRef.current = {
      active: true,
      moved: false,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: transformRef.current.x,
      startY: transformRef.current.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;

    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true;
      if (transformRef.current.scale > MIN_ZOOM + 0.01) {
        setIsPanning(true);
      }
    }

    if (drag.moved && transformRef.current.scale > MIN_ZOOM + 0.01) {
      applyTransform(
        {
          scale: transformRef.current.scale,
          x: drag.startX + dx,
          y: drag.startY + dy,
        },
        false,
      );
    }
  };

  const endMouseDrag = () => {
    if (dragRef.current.moved) {
      suppressClickRef.current = true;
    }
    dragRef.current.active = false;
    dragRef.current.moved = false;
    setIsPanning(false);
  };

  const handleDesktopClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!loaded) return;
    if (Date.now() - lastTouchTimeRef.current < 500) return;
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }

    const currentScale = transformRef.current.scale;
    const maxClickZoom = CLICK_ZOOM_LEVELS[CLICK_ZOOM_LEVELS.length - 1];

    // Alt+Click zooms out step-by-step anchored directly to cursor
    if (e.altKey && currentScale > MIN_ZOOM + 0.01) {
      const lower = [...CLICK_ZOOM_LEVELS]
        .reverse()
        .find((lvl) => lvl < currentScale - 0.05);
      zoomAtPoint(lower ?? MIN_ZOOM, e.clientX, e.clientY, true);
      return;
    }

    // Standard click zooms in toward the exact clicked point, or resets from max zoom
    if (currentScale >= maxClickZoom - 0.05) {
      zoomAtPoint(MIN_ZOOM, e.clientX, e.clientY, true);
      return;
    }

    const nextLevel =
      CLICK_ZOOM_LEVELS.find((lvl) => lvl > currentScale + 0.05) ??
      maxClickZoom;
    zoomAtPoint(nextLevel, e.clientX, e.clientY, true);
  };

  if (failed) {
    return (
      <div className="flex flex-col items-center justify-center gap-2.5 p-8 text-center text-zinc-500 dark:text-zinc-400">
        <ImageOff className="w-6 h-6 opacity-60" aria-hidden="true" />
        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {asset.label}
        </p>
        <p className="text-xs">Unable to preview image in this browser.</p>
      </div>
    );
  }

  const avifMime = asset.sources.avif
    ? getCertificateMimeType(asset.sources.avif) ?? 'image/avif'
    : undefined;
  const webpMime = asset.sources.webp
    ? getCertificateMimeType(asset.sources.webp) ?? 'image/webp'
    : undefined;

  const isAtMin = zoomPercent <= 100;
  const maxClickPercent = Math.round(
    CLICK_ZOOM_LEVELS[CLICK_ZOOM_LEVELS.length - 1] * 100,
  );
  const showZoomOutCursor =
    !isPanning && ((altPressed && !isAtMin) || zoomPercent >= maxClickPercent);

  const cursorClass = isPanning
    ? 'cursor-grabbing'
    : showZoomOutCursor
      ? 'cursor-zoom-out'
      : 'cursor-zoom-in';

  return (
    <div className="relative w-full h-full min-h-[260px]">
      {/* Interactive zoom & pan canvas (cursor-anchored on desktop, 2-finger pinch + 1-finger pan on mobile) */}
      <div
        ref={viewportRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endMouseDrag}
        onMouseLeave={endMouseDrag}
        onClick={handleDesktopClick}
        className={`w-full h-full overflow-hidden flex items-center justify-center select-none touch-none [-webkit-tap-highlight-color:transparent] ${cursorClass}`}
      >
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-3 sm:inset-4 rounded-[10px] bg-zinc-200/80 dark:bg-zinc-800/80 animate-pulse"
          />
        )}

        <div
          ref={stageRef}
          className="relative z-[1] flex items-center justify-center max-w-full max-h-full origin-center will-change-transform"
        >
          <picture className="flex items-center justify-center max-w-full max-h-full">
            {asset.sources.avif && avifMime ? (
              <source srcSet={asset.sources.avif} type={avifMime} />
            ) : null}
            {asset.sources.webp && webpMime ? (
              <source srcSet={asset.sources.webp} type={webpMime} />
            ) : null}
            <img
              ref={imgRef}
              src={asset.sources.fallback}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              decoding="async"
              draggable={false}
              referrerPolicy="no-referrer"
              onDragStart={(e) => e.preventDefault()}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
              className="object-contain rounded-[10px] bg-white shadow-[0_14px_38px_rgba(0,0,0,0.16)] border border-zinc-200/80 dark:border-zinc-800 max-w-full max-h-[78dvh] sm:max-h-[68dvh] w-auto h-auto pointer-events-none select-none"
            />
          </picture>
        </div>
      </div>

      {/* Pinned shadcn Zoom Button Group — sibling outside touch-none canvas */}
      {loaded && (
        <ZoomButtonGroup
          zoom={zoomPercent}
          minZoom={Math.round(MIN_ZOOM * 100)}
          maxZoom={Math.round(MAX_ZOOM * 100)}
          onZoomOut={handleZoomOut}
          onZoomIn={handleZoomIn}
          onReset={handleResetZoom}
          className="absolute bottom-3 right-3 z-20"
        />
      )}
    </div>
  );
}

function PdfDocumentViewer({ asset }: { asset: PdfCertificateAsset }) {
  const viewerSrc = `${asset.url}#toolbar=0&navpanes=0&view=FitH`;

  return (
    <div className="w-full h-full flex flex-col gap-2.5">
      <div className="flex-1 w-full min-h-[380px] sm:h-[68dvh] rounded-[10px] overflow-hidden border border-zinc-200/85 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-[0_14px_38px_rgba(0,0,0,0.16)]">
        <object
          data={viewerSrc}
          type="application/pdf"
          aria-label={asset.alt}
          className="w-full h-full block"
        >
          <iframe
            src={viewerSrc}
            title={asset.alt}
            className="w-full h-full border-0 block"
          />
        </object>
      </div>
      <div className="sm:hidden flex items-center justify-between gap-2 px-1">
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          Need full pinch-zoom on mobile?
        </span>
        <a
          href={asset.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-[10px] bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-medium whitespace-nowrap"
        >
          <span>Open PDF</span>
          <KineticArrow direction="up-right" size={12} />
        </a>
      </div>
    </div>
  );
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const [assetIndex, setAssetIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setAssetIndex(0);
  }, [certificate?.id]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!certificate) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (typeof document === 'undefined') return null;

  const activeAsset =
    certificate && certificate.assets.length > 0
      ? certificate.assets[assetIndex] ?? certificate.assets[0]
      : null;

  return createPortal(
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-1.5 sm:p-6 overscroll-contain [-webkit-tap-highlight-color:transparent]"
        >
          {/* Solid Opaque Mobile Backdrop (prevents any blue bleed-through from behind) */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950 sm:bg-zinc-950/75 dark:bg-[#09090B] sm:dark:bg-black/84 sm:backdrop-blur-xs"
          />

          {/* Modal Dialog — Near Full-Screen on Mobile, Centered Editorial Modal on Desktop */}
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0, scale: 0.98, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98, y: 6 }}
            transition={{
              duration: reducedMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full max-w-4xl h-[96dvh] sm:h-auto sm:max-h-[94dvh] rounded-[22px] sm:rounded-[30px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header Bar (View-only for certificates & internships; right-anchored close button) */}
            <div className="flex items-start sm:items-center justify-between gap-3 px-3.5 sm:px-6 py-3 sm:py-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#141418] shrink-0">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{certificate.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{certificate.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {certificate.date}
                  </span>
                </div>
                <h2
                  id="certificate-modal-title"
                  className="font-display text-[15px] sm:text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 leading-snug line-clamp-2 sm:truncate"
                >
                  {certificate.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0 ml-auto">
                {certificate.verifyUrl && !activeAsset && (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 px-3 py-2 rounded-[10px] sm:rounded-[12px] bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    <span>Verify Record</span>
                    <KineticArrow direction="up-right" size={13} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-[10px] sm:rounded-[12px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 active:scale-[0.96] transition-all cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-200"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Companion Document Switcher (only when this clicked item has 2 companion files) */}
            {certificate.assets.length > 1 && (
              <div className="px-3.5 sm:px-6 py-2.5 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114] flex flex-wrap items-center justify-between gap-2 shrink-0">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Companion documents
                </span>
                <div
                  role="tablist"
                  aria-label="Companion documents"
                  className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800"
                >
                  {certificate.assets.map((item, idx) => {
                    const selected = idx === assetIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setAssetIndex(idx)}
                        className={`px-3 py-1.5 sm:py-1 rounded-[6px] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer [-webkit-tap-highlight-color:transparent] ${
                          selected
                            ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Neutral Unobstructed Document Viewport */}
            <div className="relative flex-1 min-h-0 overflow-hidden p-2.5 sm:p-5 bg-zinc-100 dark:bg-[#09090B] flex items-center justify-center">
              {activeAsset ? (
                activeAsset.kind === 'pdf' ? (
                  <PdfDocumentViewer asset={activeAsset} />
                ) : (
                  <ImageCodecViewer
                    asset={activeAsset}
                    reducedMotion={reducedMotion}
                  />
                )
              ) : (
                <div className="max-w-md mx-auto py-10 px-6 text-center space-y-3">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {certificate.title}
                    </p>
                    {certificate.subtitle && (
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        {certificate.subtitle}
                      </p>
                    )}
                    {certificate.credentialCode && (
                      <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                        ID: {certificate.credentialCode}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
