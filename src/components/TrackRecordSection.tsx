import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { EXPERIENCES, HACKATHONS } from '../data/portfolioData';
import {
  getCertificateById,
  getCertificateMimeType,
  type CertificateAsset,
} from '../data/certificatesData';
import { CardDeal, type DealCard } from './ui/card-deal';
import { TextReveal } from './ui/text-reveal';
import { getProjectTechIcon } from '../lib/projectTechIcons';

type PracticeTab = 'internships' | 'hackathons';

interface TrackRecordSectionProps {
  onSelectCertificate: (certificateId: string) => void;
}

interface PracticeCardRecord {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  timeframe: string;
  contextLine: string;
  summary: string;
  stackLine: string;
  certificateId?: string;
}

const CARD_COPY_OVERRIDES: Record<
  string,
  { summary: string; stackLine: string }
> = {
  'pram-educate': {
    summary:
      'Completed 150+ hours of On-The-Job training in technical & functional testing for the PRAM Edu Mobile App.',
    stackLine: 'Technical & Functional QA · Mobile Testing · PRAM ID: ST29068',
  },
  codsoft: {
    summary:
      'Designed, built, and deployed responsive web apps and reusable UI components on GitHub Pages.',
    stackLine: 'HTML · CSS · JavaScript · Git · GitHub Pages',
  },
  compozent: {
    summary:
      'Built and shipped React and Node.js web features in Agile sprints with PR code reviews.',
    stackLine: 'React.js · Node.js · Agile · Git · Code Reviews',
  },
  analytrix: {
    summary:
      'Placed among the Top 15–20 teams at TCET’s Analytrix’26 Datathon, building an AI analytical pipeline over raw data.',
    stackLine: 'Python · Pandas · Matplotlib · Seaborn · AI Agent',
  },
  medimitra: {
    summary:
      'Led a 6-member team building a multilingual WhatsApp healthcare assistant for rural communities.',
    stackLine: 'WhatsApp API · n8n · Gemini API · MongoDB',
  },
  edith: {
    summary:
      'Built an AI agent and conversational bot during the 12-hour Technium (SLRTCE) buildathon.',
    stackLine: 'AI Agent · Conversational Bot · n8n · Gemini API · Python',
  },
};

const INTERNSHIP_RECORDS: PracticeCardRecord[] = EXPERIENCES.map((exp, idx) => ({
  id: exp.id,
  indexLabel: String(idx + 1).padStart(2, '0'),
  title: exp.id === 'pram-educate' ? 'PRAM Educate' : exp.company,
  subtitle: exp.role,
  timeframe: exp.duration,
  contextLine: exp.location,
  summary: CARD_COPY_OVERRIDES[exp.id]?.summary ?? exp.responsibilities[0],
  stackLine:
    CARD_COPY_OVERRIDES[exp.id]?.stackLine ??
    exp.technologies.slice(0, 4).join(' · '),
  certificateId: exp.certificateId,
}));

const HACKATHON_RECORDS: PracticeCardRecord[] = HACKATHONS.map((hack, idx) => ({
  id: hack.id,
  indexLabel: String(idx + 1).padStart(2, '0'),
  title:
    hack.id === 'analytrix'
      ? 'Analytrix’26 Datathon'
      : hack.id === 'medimitra'
      ? 'SIH 2025 MediMitra'
      : 'Edith – AI Agent Buildathon',
  subtitle: hack.recognition,
  timeframe: hack.date,
  contextLine: hack.roleTeam.split('·')[0].trim(),
  summary: CARD_COPY_OVERRIDES[hack.id]?.summary ?? hack.description,
  stackLine:
    CARD_COPY_OVERRIDES[hack.id]?.stackLine ?? hack.techStack.join(' · '),
  certificateId: hack.certificateId,
}));

const PRACTICE_TABS = [
  { id: 'internships' as const, label: 'Internships', count: INTERNSHIP_RECORDS.length },
  { id: 'hackathons' as const, label: 'Hackathons', count: HACKATHON_RECORDS.length },
];

type ImageCertificateAsset = Extract<CertificateAsset, { kind: 'image' }>;

interface InlineCertificatePreviewProps {
  title: string;
  asset: ImageCertificateAsset;
  onOpen: () => void;
}

function InlineCertificatePreview({
  title,
  asset,
  onOpen,
}: InlineCertificatePreviewProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const avifMime = asset.sources.avif
    ? getCertificateMimeType(asset.sources.avif) ?? 'image/avif'
    : undefined;
  const webpMime = asset.sources.webp
    ? getCertificateMimeType(asset.sources.webp) ?? 'image/webp'
    : undefined;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Preview ${title} certificate`}
      className="group pointer-events-auto relative w-full flex-1 min-h-0 overflow-hidden rounded-[3.2cqw] border border-zinc-900/12 bg-[#EDF1F7] text-left transition-colors duration-200 hover:border-[#0a45ff]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a45ff] [-webkit-tap-highlight-color:transparent] cursor-pointer"
    >
      <span className="absolute inset-[1.8cqw] flex items-center justify-center">
        {imageFailed ? (
          <span className="flex h-full w-full flex-col items-center justify-center gap-[1.2cqw] rounded-[2cqw] bg-white px-[4cqw] text-center">
            <span className="text-[3.2cqw] font-semibold text-zinc-950">
              {asset.label}
            </span>
            <span className="text-[2.8cqw] font-semibold text-[#0a45ff]">
              Open certificate
            </span>
          </span>
        ) : (
          <picture className="flex h-full w-full items-center justify-center">
            {asset.sources.avif && avifMime ? (
              <source srcSet={asset.sources.avif} type={avifMime} />
            ) : null}
            {asset.sources.webp && webpMime ? (
              <source srcSet={asset.sources.webp} type={webpMime} />
            ) : null}
            <img
              src={asset.sources.fallback}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              loading="lazy"
              decoding="async"
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="max-h-full max-w-full rounded-[1.8cqw] object-contain shadow-[0_3px_12px_rgba(9,9,11,0.12)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] group-focus-visible:scale-[1.02]"
            />
          </picture>
        )}
      </span>
    </button>
  );
}

function resolvePrimaryImageAsset(
  certificateId?: string,
): ImageCertificateAsset | null {
  const cert = getCertificateById(certificateId);
  if (!cert) return null;
  const imageAsset = cert.assets.find(
    (asset): asset is ImageCertificateAsset => asset.kind === 'image',
  );
  return imageAsset ?? null;
}

function PracticeStackList({
  title,
  stackLine,
  compact = false,
}: {
  title: string;
  stackLine: string;
  compact?: boolean;
}) {
  const items = stackLine
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <ul
      aria-label={`Technologies and skills for ${title}`}
      className={`flex flex-wrap items-center ${
        compact
          ? 'gap-x-[2.6cqw] gap-y-[1.25cqw]'
          : 'gap-x-[2.9cqw] gap-y-[1.5cqw]'
      }`}
    >
      {items.map((tech) => {
        const iconMeta = getProjectTechIcon(tech);
        return (
          <li
            key={tech}
            className={`inline-flex items-center gap-[1.15cqw] font-medium leading-[1.2] text-zinc-800 whitespace-nowrap ${
              compact ? 'text-[2.85cqw]' : 'text-[3.05cqw]'
            }`}
          >
            {iconMeta?.logoUrl ? (
              <img
                src={iconMeta.logoUrl}
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
                loading="lazy"
                decoding="async"
                className={`${
                  compact ? 'h-[3.25cqw] w-[3.25cqw]' : 'h-[3.5cqw] w-[3.5cqw]'
                } object-contain shrink-0`}
              />
            ) : (
              <span
                aria-hidden="true"
                className="h-[1.05cqw] w-[1.05cqw] rounded-full bg-zinc-400 shrink-0"
              />
            )}
            <span>{tech}</span>
          </li>
        );
      })}
    </ul>
  );
}

function buildDealCards(
  records: PracticeCardRecord[],
  onSelectCertificate: (certificateId: string) => void,
): DealCard[] {
  return records.map((item) => {
    const previewAsset = resolvePrimaryImageAsset(item.certificateId);

    return {
      label: `${item.title} — ${item.subtitle} (${item.timeframe}): ${item.summary}`,
      content: previewAsset && item.certificateId ? (
        <div className="h-full w-full bg-[#FAFBFD] text-zinc-950 [container-type:size] select-none">
          <div className="flex h-full flex-col gap-[3cqw] p-[6cqw]">
            {/* Top header: bold editorial numeral left, crisp two-line date/location stack right */}
            <div className="flex items-start justify-between gap-[3cqw] shrink-0">
              <span className="font-display text-[8.4cqw] font-bold leading-[0.88] tracking-[-0.04em] tabular-nums text-zinc-950 shrink-0">
                {item.indexLabel}
              </span>
              <div className="flex min-w-0 flex-col items-end gap-[0.65cqw] text-right">
                <span className="text-[3.3cqw] font-semibold leading-[1.18] tabular-nums text-zinc-900 whitespace-nowrap">
                  {item.timeframe}
                </span>
                <span className="max-w-full truncate text-[3cqw] font-medium leading-[1.2] text-zinc-600">
                  {item.contextLine}
                </span>
              </div>
            </div>

            {/* Editorial title & role lockup */}
            <div className="space-y-[1.1cqw] shrink-0">
              <h3 className="font-display text-[5.45cqw] font-semibold tracking-[-0.025em] leading-[1.12] text-zinc-950 text-balance">
                {item.title}
              </h3>
              <p className="text-[3.45cqw] font-semibold leading-[1.24] text-[#0a45ff]">
                {item.subtitle}
              </p>
            </div>

            {/* Direct view-only embedded certificate preview */}
            <InlineCertificatePreview
              title={item.title}
              asset={previewAsset}
              onOpen={() => onSelectCertificate(item.certificateId!)}
            />

            {/* High-contrast summary & unboxed stack footer */}
            <div className="border-t border-zinc-900/15 pt-[2.8cqw] space-y-[1.7cqw] shrink-0">
              <p className="text-[3.35cqw] leading-[1.42] text-zinc-900">
                {item.summary}
              </p>
              <PracticeStackList
                title={item.title}
                stackLine={item.stackLine}
                compact
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="h-full w-full bg-[#FAFBFD] text-zinc-950 [container-type:size] select-none">
          <div className="flex h-full flex-col justify-between p-[6.5cqw]">
            {/* Top header: bold editorial numeral left, crisp two-line date/location stack right */}
            <div className="flex items-start justify-between gap-[3cqw]">
              <span className="font-display text-[9cqw] font-bold leading-[0.88] tracking-[-0.04em] tabular-nums text-zinc-950 shrink-0">
                {item.indexLabel}
              </span>
              <div className="flex min-w-0 flex-col items-end gap-[0.7cqw] text-right">
                <span className="text-[3.45cqw] font-semibold leading-[1.18] tabular-nums text-zinc-900 whitespace-nowrap">
                  {item.timeframe}
                </span>
                <span className="max-w-full truncate text-[3.1cqw] font-medium leading-[1.2] text-zinc-600">
                  {item.contextLine}
                </span>
              </div>
            </div>

            {/* Primary editorial title & role lockup */}
            <div className="space-y-[1.8cqw]">
              <h3 className="font-display text-[7.1cqw] font-semibold tracking-[-0.025em] leading-[1.08] text-zinc-950 text-balance">
                {item.title}
              </h3>
              <p className="text-[3.8cqw] font-semibold leading-[1.28] text-[#0a45ff]">
                {item.subtitle}
              </p>
            </div>

            {/* High-contrast summary & unboxed stack footer */}
            <div className="border-t border-zinc-900/15 pt-[3.4cqw] space-y-[2.2cqw]">
              <p className="text-[3.6cqw] leading-[1.45] text-zinc-900">
                {item.summary}
              </p>
              <PracticeStackList title={item.title} stackLine={item.stackLine} />
            </div>
          </div>
        </div>
      ),
    };
  });
}

export default function TrackRecordSection({
  onSelectCertificate,
}: TrackRecordSectionProps) {
  const [practiceTab, setPracticeTab] = useState<PracticeTab>('internships');
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<PracticeTab, HTMLButtonElement | null>>({
    internships: null,
    hackathons: null,
  });
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    let rafId = 0;
    const syncPill = () => {
      const activeBtn = tabRefs.current[practiceTab];
      if (!activeBtn) return;
      const left = activeBtn.offsetLeft;
      const width = activeBtn.offsetWidth;
      setPill((prev) =>
        prev.ready && prev.left === left && prev.width === width
          ? prev
          : { left, width, ready: true },
      );
    };
    const scheduleSync = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncPill();
      });
    };

    syncPill();

    const ro = new ResizeObserver(scheduleSync);
    if (tabListRef.current) ro.observe(tabListRef.current);
    window.addEventListener('resize', scheduleSync, { passive: true });
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(scheduleSync);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', scheduleSync);
    };
  }, [practiceTab]);

  const activeRecords = useMemo(
    () =>
      practiceTab === 'internships' ? INTERNSHIP_RECORDS : HACKATHON_RECORDS,
    [practiceTab],
  );

  const dealCards = useMemo(
    () => buildDealCards(activeRecords, onSelectCertificate),
    [activeRecords, onSelectCertificate],
  );

  const headerOverlay = (
    <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center px-5 pt-[4.85rem] text-center sm:px-8 sm:pt-[5.5rem] gap-3.5 sm:gap-4">
      <TextReveal
        as="h2"
        duration={0.78}
        className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-[1.12] tracking-[-0.025em] text-white"
      >
        Experience
      </TextReveal>

      <div className="pointer-events-auto max-w-full overflow-x-auto text-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Proven practice categories"
          className="relative inline-flex items-center gap-1 p-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md align-middle"
        >
          {pill.ready && (
            <span
              aria-hidden="true"
              style={{
                width: `${pill.width}px`,
                transform: `translate3d(${pill.left}px, 0, 0)`,
              }}
              className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-white shadow-sm transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            />
          )}

          {PRACTICE_TABS.map((tab, tabIdx) => {
            const isActive = practiceTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setPracticeTab(tab.id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const next =
                      PRACTICE_TABS[(tabIdx + 1) % PRACTICE_TABS.length];
                    setPracticeTab(next.id);
                    tabRefs.current[next.id]?.focus();
                  }
                }}
                className={`relative z-10 inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? `text-zinc-950 ${!pill.ready ? 'bg-white shadow-sm' : ''}`
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums transition-colors duration-200 ${
                    isActive ? 'text-[#0a45ff] font-semibold' : 'text-blue-200/80'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative w-full bg-[#040a26] text-white">
      <CardDeal
        cards={dealCards}
        columns={3}
        aspect={0.98}
        mobileAspect={0.88}
        radius={22}
        length={2.0}
        tint="#0a45ff"
        headroom={0.27}
        footroom={0.08}
        minHeadroomPx={214}
        mobileMinHeadroomPx={184}
        dealKey={practiceTab}
        overlay={headerOverlay}
      >
        {/* Deep cobalt night ground */}
        <div className="absolute inset-0 bg-[#040a26]" />

        {/* GPU-animated rising cobalt bloom */}
        <div
          data-bloom
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-[108svh] will-change-transform"
          style={{
            opacity: 0.1,
            transform: 'translate3d(0, 16%, 0)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#dfe7ff_0%,#7d9bff_16%,#2f63ff_32%,#0a45ff_46%,#0a2a9e_64%,#071547_82%,transparent_96%)]" />
        </div>

        {/* Gentle scroll-settled footer transition toward Contact */}
        <div
          data-footfade
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[11svh] bg-gradient-to-b from-transparent to-zinc-50/15 dark:to-[#09090B]/85"
          style={{ opacity: 0 }}
        />
      </CardDeal>
    </div>
  );
}
