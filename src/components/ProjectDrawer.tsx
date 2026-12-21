import { useEffect, useState } from 'react';
import { X, Database, Flag } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { getProjectImageSources } from '../data/photosData';
import ArchitectureDiagram from './ArchitectureDiagram';
import { GitHubLogo } from './BrandMarkIcons';
import ProjectReportNote from './ProjectReportNote';
import { KineticArrow } from './ui/animated-icons';
import TechBrandIcon from './TechBrandIcon';
import { getProjectTechIcon } from '../lib/projectTechIcons';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNotify?: (message: string) => void;
}

export default function ProjectDrawer({
  project,
  onClose,
  onNotify,
}: ProjectDrawerProps) {
  const [imgError, setImgError] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);

  useEffect(() => {
    setImgError(false);
    setShowReportForm(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-zinc-950/55 dark:bg-black/75 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-Over Panel */}
      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-3xl h-full bg-white dark:bg-[#111114] border-l border-zinc-200 dark:border-zinc-800 overflow-y-auto shadow-2xl"
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-9 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/95 backdrop-blur-md">
          <div className="min-w-0 flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 truncate">
            <span className="font-medium truncate">{project.category}</span>
            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">·</span>
            <span className="font-mono font-semibold tabular-nums text-zinc-950 dark:text-zinc-100 shrink-0">
              {project.duration}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <span>Full page</span>
              <KineticArrow direction="up-right" size={12} />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <span>Close</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="px-5 py-7 sm:px-9 sm:py-9 space-y-9 sm:space-y-10">
          {/* Header Block */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <span>{project.status}</span>
              {project.copyrightCert && (
                <>
                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">·</span>
                  <span className="font-mono text-[#0a45ff] dark:text-blue-400 font-semibold">
                    {project.copyrightCert}
                  </span>
                </>
              )}
            </div>

            <div className="space-y-2">
              <h2
                id="drawer-project-title"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance"
              >
                {project.title}
              </h2>
              <p className="text-base sm:text-lg font-medium text-zinc-800 dark:text-zinc-200">
                {project.subtitle}
              </p>
            </div>

            <p className="text-[15px] text-zinc-700 dark:text-zinc-300 leading-[1.7] max-w-[68ch]">
              {project.description}
            </p>

            {/* Direct Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={project.liveDemo || project.githubRepository}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-950 hover:bg-blue-700 dark:bg-zinc-50 dark:hover:bg-blue-500 text-white dark:text-zinc-950 dark:hover:text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>View the project</span>
                <KineticArrow direction="up-right" size={14} />
              </a>
              {project.liveDemo && (
                <a
                  href={project.githubRepository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-zinc-400 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <GitHubLogo className="w-4 h-4" />
                  <span>GitHub repo</span>
                </a>
              )}
              {project.datasetLink && (
                <a
                  href={project.datasetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <Database className="w-4 h-4" aria-hidden="true" />
                  <span>Dataset</span>
                </a>
              )}
              <button
                type="button"
                aria-expanded={showReportForm}
                onClick={() => setShowReportForm((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-zinc-400 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showReportForm ? 'Hide note form' : 'Report / Send a note'}</span>
              </button>
            </div>

            {showReportForm && (
              <div className="pt-2">
                <ProjectReportNote
                  project={project}
                  onClose={() => setShowReportForm(false)}
                  onNotify={onNotify}
                />
              </div>
            )}
          </div>

          {/* Visual Showcase Frame */}
          {project.image && !imgError ? (
            (() => {
              const sources = getProjectImageSources(project.image);
              if (!sources) return null;
              return (
                <div
                  className={`rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 ${
                    project.imageFit === 'contain'
                      ? project.imageBg === 'dark'
                        ? 'bg-black'
                        : 'bg-white'
                      : 'aspect-video bg-zinc-100 dark:bg-zinc-900'
                  }`}
                >
                  <picture className="block w-full h-full">
                    {sources.avif ? <source srcSet={sources.avif} type="image/avif" /> : null}
                    {sources.webp ? <source srcSet={sources.webp} type="image/webp" /> : null}
                    <img
                      src={sources.fallback}
                      alt={project.imageAlt}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className={
                        project.imageFit === 'contain'
                          ? 'w-full h-auto block'
                          : 'w-full h-full object-cover'
                      }
                    />
                  </picture>
                </div>
              );
            })()
          ) : (
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0D0D10] p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
              <div>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Voice Pipeline Schematic
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                  {project.title} · {project.category}
                </p>
              </div>
              <svg
                viewBox="0 0 180 48"
                className="w-full max-w-[180px] h-12 shrink-0 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              >
                {[12, 26, 18, 38, 44, 24, 34, 46, 20, 30, 14, 28, 36, 16].map(
                  (h, i) => (
                    <rect
                      key={i}
                      x={i * 12 + 4}
                      y={(48 - h) / 2}
                      width="5"
                      height={h}
                      rx="2.5"
                      fill="currentColor"
                      opacity={0.35 + (i % 3) * 0.25}
                    />
                  )
                )}
              </svg>
            </div>
          )}

          {/* 4-Column Tabular Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-zinc-200 dark:border-zinc-800">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                  {metric.value}
                  {metric.suffix && (
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 ml-0.5">
                      {metric.suffix}
                    </span>
                  )}
                </p>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Architecture */}
          <section className="space-y-3.5">
            <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
              Architecture
            </h3>
            <ArchitectureDiagram
              nodes={project.architectureNodes}
              edges={project.architectureEdges}
              summary={project.architectureSummary}
            />
          </section>

          {/* The Problem & How It Works */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <div className="space-y-2">
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                The problem
              </h3>
              <p className="text-sm leading-[1.7] text-zinc-800 dark:text-zinc-200">
                {project.problem}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                How it works
              </h3>
              <p className="text-sm leading-[1.7] text-zinc-800 dark:text-zinc-200">
                {project.approach}
              </p>
            </div>
          </section>

          {/* Numbered Key Features Grid */}
          {project.features.length > 0 && (
            <section className="space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  Key features
                </h3>
                <span className="font-mono text-xs font-semibold tabular-nums text-zinc-600 dark:text-zinc-400">
                  {String(project.features.length).padStart(2, '0')} items
                </span>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {project.features.map((feature, idx) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3.5 pt-3.5 border-t border-zinc-200/80 dark:border-zinc-800/80"
                  >
                    <span className="font-display text-lg font-bold leading-none tracking-[-0.03em] tabular-nums text-[#0a45ff] dark:text-blue-400 w-7 shrink-0 pt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-[1.6] font-medium text-zinc-900 dark:text-zinc-100">
                      {feature}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Numbered Highlights */}
          <section className="space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Highlights
            </h3>
            <ol className="space-y-3.5">
              {project.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-sm leading-[1.65] text-zinc-800 dark:text-zinc-200"
                >
                  <span className="font-display text-base font-bold leading-[1.45] tracking-[-0.03em] tabular-nums text-zinc-950 dark:text-zinc-100 w-7 shrink-0 select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Credits & Split (e.g. CampusAI team split) */}
          {project.attribution && (
            <section className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
              <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                Credits & split
              </h3>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                  Frontend & kiosk UX:
                </strong>{' '}
                {project.attribution.frontend}
              </p>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <strong className="font-semibold text-zinc-950 dark:text-zinc-100">
                  Backend & multi-agent RAG:
                </strong>{' '}
                {project.attribution.backend}
              </p>
              <a
                href={project.attribution.upstreamRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a45ff] dark:text-blue-400 hover:underline pt-1"
              >
                <span>Upstream repository</span>
                <KineticArrow direction="up-right" size={13} />
              </a>
            </section>
          )}

          {/* Stack with Official Brand Icons */}
          <section className="space-y-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Stack
            </h3>
            <ul
              aria-label={`Technologies used in ${project.title}`}
              className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2.5"
            >
              {project.technologies.map((tech) => {
                const iconMeta = getProjectTechIcon(tech);
                return (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] font-medium text-zinc-900 dark:text-zinc-100 whitespace-nowrap"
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
                        className={`w-4 h-4 object-contain shrink-0 ${
                          iconMeta.invertOnDark
                            ? 'dark:invert dark:brightness-200'
                            : ''
                        }`}
                      />
                    ) : iconMeta?.iconKey ? (
                      <TechBrandIcon
                        name={iconMeta.iconKey}
                        className="w-4 h-4 shrink-0"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                      />
                    )}
                    <span>{tech}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
