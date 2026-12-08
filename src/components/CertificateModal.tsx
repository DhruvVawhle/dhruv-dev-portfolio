import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ImageOff, ShieldCheck, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  getCertificateMimeType,
  type CertificateAsset,
  type CertificateRecord,
} from '../data/certificatesData';
import { KineticArrow } from './ui/animated-icons';

interface CertificateModalProps {
  certificate: CertificateRecord | null;
  onClose: () => void;
}

type ImageCertificateAsset = Extract<CertificateAsset, { kind: 'image' }>;
type PdfCertificateAsset = Extract<CertificateAsset, { kind: 'pdf' }>;

function ImageCodecViewer({ asset }: { asset: ImageCertificateAsset }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setFailed(false);
    setZoomed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [asset.id, asset.sources.fallback]);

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

  return (
    <div className="relative w-full h-full min-h-[260px]">
      <div
        className={`w-full h-full flex ${
          zoomed
            ? 'items-start justify-start overflow-auto p-1'
            : 'items-center justify-center overflow-hidden'
        }`}
      >
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-3 sm:inset-4 rounded-[10px] bg-zinc-200/80 dark:bg-zinc-800/80 animate-pulse"
          />
        )}

        <picture
          className={`relative z-[1] flex items-center justify-center ${
            zoomed ? 'shrink-0' : 'max-w-full max-h-full'
          }`}
        >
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
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            onClick={() => setZoomed((prev) => !prev)}
            className={`object-contain rounded-[10px] bg-white shadow-[0_14px_38px_rgba(0,0,0,0.16)] border border-zinc-200/80 dark:border-zinc-800 transition-all duration-200 [-webkit-tap-highlight-color:transparent] ${
              zoomed
                ? 'w-[170vw] sm:w-[135%] max-w-none h-auto cursor-zoom-out'
                : 'max-w-full max-h-[78dvh] sm:max-h-[68dvh] w-auto h-auto cursor-zoom-in'
            }`}
          />
        </picture>
      </div>

      {loaded && (
        <button
          type="button"
          onClick={() => setZoomed((prev) => !prev)}
          aria-label={zoomed ? 'Fit certificate to screen' : 'Zoom in on certificate'}
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-[10px] border border-zinc-200/90 dark:border-zinc-700/90 bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-zinc-100 shadow-md text-xs font-medium cursor-pointer [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-200"
        >
          {zoomed ? (
            <>
              <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Fit</span>
            </>
          ) : (
            <>
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Zoom</span>
            </>
          )}
        </button>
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
                  <ImageCodecViewer asset={activeAsset} />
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
