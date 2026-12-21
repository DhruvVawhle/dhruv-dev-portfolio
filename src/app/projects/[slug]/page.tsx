import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Database, Globe, ShieldCheck } from 'lucide-react';
import { PROFILE, PROJECTS } from '../../../data/portfolioData';
import { getProjectImageSources } from '../../../data/photosData';
import {
  buildProjectMetadata,
  buildProjectStructuredData,
} from '../../../lib/seo';
import TechBrandIcon from '../../../components/TechBrandIcon';
import { getProjectTechIcon } from '../../../lib/projectTechIcons';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return {};
  return buildProjectMetadata(project);
}

const STAGE_LABELS: Record<string, string> = {
  ingress: 'Ingress',
  core: 'Core Engine',
  intelligence: 'ML / Intelligence',
  storage: 'Storage & Output',
};

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  const imageSources = getProjectImageSources(project.image);
  const structuredData = buildProjectStructuredData(project);
  const otherProjects = PROJECTS.filter((p) => p.id !== project.id);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] text-zinc-950 dark:text-zinc-50 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />

      {/* Minimal Sticky Navigation */}
      <header className="sticky top-0 z-30 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/90 dark:bg-[#09090B]/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <Link
            href="/"
            className="font-display text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            {PROFILE.name}
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400"
        >
          <Link
            href="/"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/#work"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            Work
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-950 dark:text-zinc-100">{project.title}</span>
        </nav>

        <article className="space-y-12">
          {/* Header */}
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                ·
              </span>
              <span className="font-mono font-semibold tabular-nums">
                {project.duration}
              </span>
              <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                ·
              </span>
              <span>{project.status}</span>
              {project.copyrightCert && (
                <>
                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#0a45ff] dark:text-blue-400">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {project.copyrightCert}
                  </span>
                </>
              )}
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-zinc-50 text-balance">
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                {project.subtitle}
              </p>
            </div>

            <p className="text-[15px] sm:text-base leading-[1.75] text-zinc-700 dark:text-zinc-300 max-w-[70ch]">
              {project.description}
            </p>

            {/* Primary Action Links */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[46px] sm:min-h-0 px-4 py-2.5 rounded-xl sm:rounded-lg bg-zinc-950 hover:bg-blue-700 dark:bg-zinc-50 dark:hover:bg-blue-500 text-white dark:text-zinc-950 dark:hover:text-white text-sm font-semibold sm:font-medium transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>Open live deployment</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubRepository}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2.5 rounded-xl sm:rounded-lg text-sm font-medium transition-colors ${
                  project.liveDemo
                    ? 'border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-zinc-400'
                    : 'bg-zinc-950 hover:bg-blue-700 dark:bg-zinc-50 dark:hover:bg-blue-500 text-white dark:text-zinc-950 dark:hover:text-white'
                }`}
              >
                <span>GitHub repository</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              {project.datasetLink && (
                <a
                  href={project.datasetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2.5 rounded-xl sm:rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-zinc-400 text-sm font-medium transition-colors"
                >
                  <Database className="w-4 h-4" aria-hidden="true" />
                  <span>View dataset</span>
                </a>
              )}
            </div>
          </header>

          {/* Visual Showcase */}
          {imageSources && (
            <figure
              className={`rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 ${
                project.imageFit === 'contain'
                  ? project.imageBg === 'dark'
                    ? 'bg-black'
                    : 'bg-white'
                  : 'bg-zinc-100 dark:bg-zinc-900'
              }`}
            >
              <picture className="block w-full">
                {imageSources.avif ? (
                  <source srcSet={imageSources.avif} type="image/avif" />
                ) : null}
                {imageSources.webp ? (
                  <source srcSet={imageSources.webp} type="image/webp" />
                ) : null}
                <img
                  src={imageSources.fallback}
                  alt={project.imageAlt}
                  width={1280}
                  height={800}
                  fetchPriority="high"
                  decoding="async"
                  className={
                    project.imageFit === 'contain'
                      ? 'w-full h-auto block'
                      : 'w-full aspect-[16/10] object-cover block'
                  }
                />
              </picture>
              <figcaption className="px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400 border-t border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-[#111114]">
                {project.imageAlt}
              </figcaption>
            </figure>
          )}

          {/* Metrics Strip: crisp 2x2 cards on mobile, hairline 4-col strip on desktop */}
          <section
            aria-label="Key project metrics"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-6 sm:py-6 sm:border-y sm:border-zinc-200 sm:dark:border-zinc-800"
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl sm:rounded-none border border-zinc-200/80 dark:border-zinc-800/80 sm:border-0 bg-white dark:bg-[#111114] sm:bg-transparent sm:dark:bg-transparent p-3.5 sm:p-0 space-y-1"
              >
                <p className="font-mono tabular-nums text-xl sm:text-3xl font-semibold text-zinc-950 dark:text-zinc-50 leading-tight">
                  {metric.value}
                  {metric.suffix && (
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 ml-0.5">
                      {metric.suffix}
                    </span>
                  )}
                </p>
                <p className="text-[11.5px] sm:text-xs font-medium leading-snug text-zinc-600 dark:text-zinc-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </section>

          {/* Problem & Engineering Approach */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-2.5">
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                The problem
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-zinc-700 dark:text-zinc-300">
                {project.problem}
              </p>
            </div>
            <div className="space-y-2.5">
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                Engineering approach
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-zinc-700 dark:text-zinc-300">
                {project.approach}
              </p>
            </div>
          </section>

          {/* System Architecture Breakdown */}
          <section className="space-y-5 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <div className="space-y-2">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                System architecture
              </h2>
              <p className="text-sm sm:text-[15px] leading-[1.7] text-zinc-700 dark:text-zinc-300">
                {project.architectureSummary}
              </p>
            </div>

            {project.architectureNodes.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.architectureNodes.map((node) => (
                  <div
                    key={node.id}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-4 sm:p-5 space-y-1.5"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0a45ff] dark:text-blue-400">
                      {STAGE_LABELS[node.stage] ?? node.stage}
                    </p>
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {node.label}{' '}
                      <span className="font-normal text-zinc-600 dark:text-zinc-400">
                        · {node.sublabel}
                      </span>
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Key Features */}
          {project.features.length > 0 && (
            <section className="space-y-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                Key features
              </h2>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {project.features.map((feature, idx) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3.5 pt-3.5 border-t border-zinc-200/80 dark:border-zinc-800/80"
                  >
                    <span className="font-display text-lg font-bold leading-none tabular-nums text-[#0a45ff] dark:text-blue-400 w-7 shrink-0 pt-0.5">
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

          {/* Highlights */}
          <section className="space-y-4 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
              Engineering highlights
            </h2>
            <ol className="space-y-3.5">
              {project.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-sm sm:text-[15px] leading-[1.7] text-zinc-800 dark:text-zinc-200"
                >
                  <span className="font-display text-base font-bold leading-[1.45] tabular-nums text-zinc-950 dark:text-zinc-100 w-7 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Credits & Split */}
          {project.attribution && (
            <section className="space-y-2.5 pt-8 border-t border-zinc-200 dark:border-zinc-800">
              <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Credits & split
              </h2>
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
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a45ff] dark:text-blue-400 hover:underline pt-1"
              >
                <span>Upstream repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </section>
          )}

          {/* Technology Stack */}
          <section className="space-y-3.5 pt-8 border-t border-zinc-200 dark:border-zinc-800">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Technology stack
            </h2>
            <ul
              aria-label={`Technologies used in ${project.title}`}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-x-5 sm:gap-y-3"
            >
              {project.technologies.map((tech) => {
                const iconMeta = getProjectTechIcon(tech);
                return (
                  <li
                    key={tech}
                    className="flex sm:inline-flex items-center gap-2 rounded-lg sm:rounded-none border border-zinc-200/80 dark:border-zinc-800/80 sm:border-0 bg-white dark:bg-[#111114] sm:bg-transparent sm:dark:bg-transparent px-2.5 py-2 sm:p-0 font-mono text-[11.5px] sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 min-w-0"
                  >
                    {iconMeta?.logoUrl ? (
                      <img
                        src={iconMeta.logoUrl}
                        alt=""
                        aria-hidden="true"
                        width={17}
                        height={17}
                        loading="lazy"
                        decoding="async"
                        className={`w-4 h-4 sm:w-[17px] sm:h-[17px] object-contain shrink-0 ${
                          iconMeta.invertOnDark
                            ? 'dark:invert dark:brightness-200'
                            : ''
                        }`}
                      />
                    ) : iconMeta?.iconKey ? (
                      <TechBrandIcon
                        name={iconMeta.iconKey}
                        className="w-4 h-4 sm:w-[17px] sm:h-[17px] shrink-0"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0"
                      />
                    )}
                    <span className="truncate sm:whitespace-nowrap">{tech}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </article>

        {/* Internal Links to Other Case Studies */}
        <section
          aria-label="More projects by Dhruv Vawhle"
          className="mt-16 pt-10 border-t border-zinc-200 dark:border-zinc-800 space-y-5"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
              More engineering case studies
            </h2>
            <Link
              href="/#work"
              className="text-xs font-semibold text-[#0a45ff] dark:text-blue-400 hover:underline"
            >
              View all on homepage
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherProjects.map((other) => (
              <Link
                key={other.id}
                href={`/projects/${other.id}`}
                className="group rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-4 hover:border-zinc-950 dark:hover:border-zinc-500 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                    {other.category} · {other.duration}
                  </p>
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-[#0a45ff] dark:group-hover:text-blue-400 transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 line-clamp-2">
                    {other.shortSummary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-900 dark:text-zinc-100">
                  <span>Read case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Compact Footer CTA */}
        <footer className="mt-14 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          <p>
            Built by{' '}
            <Link
              href="/"
              className="font-semibold text-zinc-950 dark:text-zinc-100 hover:underline"
            >
              {PROFILE.name}
            </Link>{' '}
            · {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/#contact"
              className="font-medium text-zinc-950 dark:text-zinc-100 hover:text-[#0a45ff] dark:hover:text-blue-400 transition-colors"
            >
              Get in touch
            </Link>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
