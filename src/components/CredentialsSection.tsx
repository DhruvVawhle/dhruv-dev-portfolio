import { useEffect, useMemo, useState } from 'react';
import {
  CERTIFICATES,
  type CertificateRecord,
} from '../data/certificatesData';
import GlassFolder, {
  type ArtRecipe,
  type FolderArt,
  type FolderFile,
} from './ui/glass-folder-cards';
import ScrollZoom from './ui/scroll-zoom';
import { TextReveal } from './ui/text-reveal';

interface CredentialsSectionProps {
  theme: 'light' | 'dark';
  onSelectCertificate: (certificateId: string) => void;
}

interface CredentialFolderSpec {
  id: string;
  indexLabel: string;
  label: string;
  credits: string;
  art: FolderArt;
  seed: number;
  appearDelay: number;
  itemIds: string[];
}

const CLOUD_GLACIER_ART: ArtRecipe = {
  style: 'streak',
  colors: ['#eef5fc', '#c7def6', '#5a94e8', '#1d4ed8', '#8bbaf2', '#f4f8fd'],
  scale: 0.72,
  warp: 1.5,
  angle: 0.32,
  gloss: 0.24,
  veins: 0,
};

const FOLDER_SPECS: CredentialFolderSpec[] = [
  {
    id: 'ai-ip',
    indexLabel: '01',
    label: 'AI & Software IP',
    credits: 'Govt. of India · Anthropic · IBM · NxtWave',
    art: 'aurora',
    seed: 3,
    appearDelay: 0,
    itemIds: ['nxtwave-ai', 'krishi-copyright', 'ibm-granite', 'claude-code'],
  },
  {
    id: 'google-cloud',
    indexLabel: '02',
    label: 'Google Cloud',
    credits: 'Google Cloud · Simplilearn SkillUP',
    art: CLOUD_GLACIER_ART,
    seed: 7,
    appearDelay: 100,
    itemIds: ['gcp-genai', 'gcp-data', 'gcp-ai-sec'],
  },
  {
    id: 'data-python',
    indexLabel: '03',
    label: 'Data & Python',
    credits: 'Infosys · SLRTCE · Cisco · Edunet',
    art: 'verdant',
    seed: 11,
    appearDelay: 240,
    itemIds: ['infosys-py', 'pyverse-py', 'cisco-ds', 'edunet-ai'],
  },
];

function toFolderFile(item: CertificateRecord, index: number): FolderFile {
  const primaryAsset = item.assets[0];
  const isCover =
    primaryAsset?.kind === 'image' &&
    (primaryAsset.id === 'ibm-granite-sticker' ||
      primaryAsset.id === 'krishi-copyright-preview');

  return {
    indexLabel: String(index + 1).padStart(2, '0'),
    name: item.shortName,
    meta: item.date,
    subtitle: item.issuer,
    tag: item.formatTag,
    ...(primaryAsset && primaryAsset.kind === 'image'
      ? {
          previewSources: primaryAsset.sources,
          previewFit: isCover ? 'cover' : 'contain',
          previewPosition:
            primaryAsset.id === 'krishi-copyright-preview' ? 'top' : 'center',
        }
      : {}),
  };
}

function useResponsiveFolderWidth(): number {
  const [width, setWidth] = useState<number>(320);

  useEffect(() => {
    const sync = () => {
      const vw = window.innerWidth;
      if (vw < 768) setWidth(Math.max(244, Math.min(308, vw - 88)));
      else if (vw < 1280) setWidth(310);
      else setWidth(320);
    };
    sync();
    window.addEventListener('resize', sync, { passive: true });
    return () => window.removeEventListener('resize', sync);
  }, []);

  return width;
}

export default function CredentialsSection({
  theme,
  onSelectCertificate,
}: CredentialsSectionProps) {
  const folderWidth = useResponsiveFolderWidth();
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);

  const folders = useMemo(() => {
    const byId = new Map<string, CertificateRecord>(
      CERTIFICATES.map((item) => [item.id, item]),
    );

    return FOLDER_SPECS.map((spec) => {
      const records = spec.itemIds
        .map((id) => byId.get(id))
        .filter((item): item is CertificateRecord => Boolean(item));

      return {
        ...spec,
        records,
        files: records.map((record, idx) => toFolderFile(record, idx)),
      };
    });
  }, []);

  return (
    <ScrollZoom className="w-full py-12 md:py-20 lg:py-24 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-6 md:space-y-10">
        {/* Centered Editorial Header */}
        <div data-zoom-header-trigger>
          <div
            data-zoom-header
            className="text-center max-w-xl mx-auto space-y-2 will-change-transform"
          >
            <TextReveal
              as="h2"
              id="credentials-heading"
              duration={0.78}
              className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-[-0.025em] leading-[1.12] text-zinc-950 dark:text-zinc-50"
            >
              Credentials & Certifications
            </TextReveal>
            <TextReveal
              as="p"
              delay={0.1}
              stagger={0.075}
              duration={0.74}
              className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed"
            >
              Registered software copyright and completed technical coursework across AI, cloud, and Python. Select any folder to preview its credentials.
            </TextReveal>
          </div>
        </div>

        {/* Sculptural 3D Frosted-Glass Folders with ScrollZoom */}
        <div data-zoom-stage-trigger>
          <div data-zoom-stage-enter className="will-change-transform">
            <div
              data-zoom-stage-exit
              className="relative rounded-[24px] md:rounded-[32px] lg:rounded-[36px] border border-zinc-200/85 dark:border-zinc-800/85 bg-zinc-50/80 dark:bg-[#0C0C10] px-5 md:px-8 lg:px-10 pt-6 pb-6 md:pt-32 lg:pt-36 md:pb-12 overflow-hidden transition-colors duration-200 will-change-transform"
            >
              {/* Dotted surface texture with subtle counter-scale optical depth */}
              <div
                data-zoom-backdrop
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 text-zinc-950 dark:text-zinc-100 opacity-[0.11] dark:opacity-[0.13] will-change-transform"
                style={{
                  backgroundImage:
                    'radial-gradient(currentColor 1.1px, transparent 1.4px)',
                  backgroundSize: '22px 22px',
                }}
              />

              <div className="relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-end justify-items-center gap-x-8 lg:gap-x-10 gap-y-6 md:gap-y-24 xl:gap-y-12">
                {folders.map((folder) => {
                  const isOpen = openFolderId === folder.id;
                  return (
                    <div
                      key={folder.id}
                      data-zoom-item
                      className={
                        isOpen
                          ? 'relative z-20 max-md:mt-[80px] transition-[margin] duration-300 ease-out will-change-transform'
                          : 'relative z-0 max-md:mt-0 transition-[margin] duration-300 ease-out will-change-transform'
                      }
                    >
                      <GlassFolder
                        indexLabel={folder.indexLabel}
                        label={folder.label}
                        credits={folder.credits}
                        meta={`${folder.records.length} ${folder.records.length === 1 ? 'file' : 'files'}`}
                        clickOnly
                        open={isOpen}
                        onOpenChange={(nextOpen) => {
                          setOpenFolderId((current) => {
                            if (nextOpen) return folder.id;
                            return current === folder.id ? null : current;
                          });
                        }}
                        tone={theme}
                        art={folder.art}
                        seed={folder.seed}
                        action="none"
                        labelPlacement="bottom-left"
                        width={folderWidth}
                        appear={false}
                        files={folder.files}
                        onFileSelect={(_file, index) => {
                          const chosen = folder.records[index];
                          if (chosen) {
                            onSelectCertificate(chosen.id);
                          }
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScrollZoom>
  );
}
