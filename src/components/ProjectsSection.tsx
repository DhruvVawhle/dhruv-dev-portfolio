import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Search, X } from 'lucide-react';
import { GitHubLogo } from './BrandMarkIcons';
import { KineticArrow } from './ui/animated-icons';
import { CinematicList, type CinematicItemProps } from './ui/cinematic-list';
import {
  PROJECTS,
  ProjectFilterCategory,
  ProjectItem,
} from '../data/portfolioData';
import { getProjectImageSources } from '../data/photosData';
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
  clipPathVariants,
} from './ui/animated-slideshow';
import { MaskedLine, TextReveal } from './ui/text-reveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectFilterCategory[] = [
  'All',
  'AI Security',
  'Web & ML',
  'Robotics & Vision',
  'NLP & AI',
];

const WAVEFORM_BARS = [
  14, 24, 18, 42, 62, 34, 52, 68, 30, 48, 22, 56, 38, 26, 44, 20, 32, 16,
];

function SwaraVaaniWaveform() {
  return (
    <div className="size-full bg-zinc-900 dark:bg-[#0D0D10] flex flex-col items-center justify-center p-6 sm:p-8 gap-4 sm:gap-6">
      <svg
        viewBox="0 0 260 80"
        aria-hidden="true"
        className="w-full max-w-[260px] sm:max-w-[280px] h-auto text-zinc-200"
      >
        {WAVEFORM_BARS.map((height, idx) => (
          <rect
            key={idx}
            x={idx * 14 + 6}
            y={(80 - height) / 2}
            width="6"
            height={height}
            rx="3"
            fill={idx === 7 || idx === 11 ? '#3B82F6' : 'currentColor'}
            opacity={idx === 7 || idx === 11 ? 0.95 : 0.28 + (idx % 3) * 0.2}
          />
        ))}
      </svg>
      <p className="font-mono text-[11px] sm:text-xs text-zinc-400 text-center">
        Multilingual Voice Pipeline · STT → Gemini → TTS
      </p>
    </div>
  );
}

export default function ProjectsSection({
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>('All');
  const [query, setQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);

  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    let rafId = 0;
    const syncPill = () => {
      const activeBtn = tabRefs.current[activeCategory];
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
  }, [activeCategory]);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' || project.filterCategory === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        project.title.toLowerCase().includes(normalized) ||
        project.subtitle.toLowerCase().includes(normalized) ||
        project.category.toLowerCase().includes(normalized) ||
        project.technologies.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [activeCategory, query]);

  useEffect(() => {
    setActiveSlide(0);
  }, [activeCategory, query, filteredProjects.length]);

  const safeSlideIndex = Math.min(
    activeSlide,
    Math.max(0, filteredProjects.length - 1),
  );
  const currentProject = filteredProjects[safeSlideIndex] ?? null;

  const mobileCinematicItems = useMemo<CinematicItemProps[]>(
    () =>
      filteredProjects.map((project, index) => ({
        id: project.id,
        indexLabel: String(index + 1).padStart(2, '0'),
        title: project.title,
        subtitle: project.subtitle,
        location: `${project.category} · ${project.duration}`,
        summary: project.shortSummary,
        badge: project.copyrightCert ? 'Copyright Registered' : project.status,
        src: project.image,
        alt: project.imageAlt,
        fallbackVisual: project.image ? undefined : <SwaraVaaniWaveform />,
        liveDemo: project.liveDemo,
        githubUrl: project.githubRepository,
        href: `/projects/${project.id}`,
      })),
    [filteredProjects],
  );

  return (
    <div className="w-full py-14 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8 sm:space-y-10">
        {/* Centered Editorial Heading */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <TextReveal
            as="h2"
            id="work-heading"
            duration={0.78}
            className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-[-0.025em] leading-[1.12] text-zinc-950 dark:text-zinc-50"
          >
            Work
          </TextReveal>
          <TextReveal
            as="p"
            delay={0.1}
            stagger={0.075}
            duration={0.74}
            className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed"
          >
            Six projects across web apps, machine learning, and AI security.
          </TextReveal>
        </div>

        {/* Rounded Pill Category Toggle & Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-zinc-200/90 dark:border-zinc-800/90">
          {/* Mobile (< 640px): All categories visible cleanly in 2 centered rows (no clipping or side-scroll) */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="sm:hidden flex flex-wrap items-center justify-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center justify-center min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-full border transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white ${
                    isActive
                      ? 'bg-zinc-950 border-zinc-950 text-white dark:bg-zinc-50 dark:border-zinc-50 dark:text-zinc-950 shadow-[0_3px_10px_rgba(0,0,0,0.14)]'
                      : 'bg-zinc-100/90 border-zinc-200/90 text-zinc-700 dark:bg-zinc-900/90 dark:border-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          {/* Tablet & Desktop (>= 640px): Single-row sliding-pill toggle bar */}
          <div className="hidden sm:block max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Filter projects by domain"
              className="relative inline-flex items-center gap-1 p-1.5 rounded-full bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] shrink-0"
            >
              {pill.ready && (
                <span
                  aria-hidden="true"
                  style={{
                    width: `${pill.width}px`,
                    transform: `translate3d(${pill.left}px, 0, 0)`,
                  }}
                  className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-zinc-950 dark:bg-zinc-50 shadow-[0_4px_14px_rgba(0,0,0,0.16)] transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
              )}
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[category] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative z-10 inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-[13px] font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white ${
                      isActive
                        ? `text-white dark:text-zinc-950 ${!pill.ready ? 'bg-zinc-950 dark:bg-zinc-50' : ''}`
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative w-full lg:w-76 group">
            <Search
              className="w-4 h-4 text-zinc-400 group-focus-within:text-zinc-950 dark:group-focus-within:text-zinc-100 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects or technologies"
              className="w-full pl-11 pr-10 py-2.5 text-sm rounded-full border border-zinc-200/90 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/80 focus:bg-white dark:focus:bg-[#111114] text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 dark:focus:border-zinc-400 focus:ring-4 focus:ring-zinc-950/5 dark:focus:ring-white/5 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-12 text-center space-y-4">
            <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              No matching projects found
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
              Clear your search term or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium rounded-full bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 hover:bg-blue-700 dark:hover:bg-blue-500 dark:hover:text-white transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {/* Mobile-Only (< 640px): Cinematic Expandable Project List */}
            <div className="sm:hidden -mx-5">
              <CinematicList
                items={mobileCinematicItems}
                onSelectItem={(_, index) => {
                  const selected = filteredProjects[index];
                  if (selected) onSelectProject(selected);
                }}
              />
            </div>

            {/* Tablet & Desktop (>= 640px): Editorial Split Index (Untouched) */}
            <HoverSlider
              activeSlide={safeSlideIndex}
              onSlideChange={setActiveSlide}
              className="hidden sm:grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
            >
              {/* Left Column: Hairline-Divided Numbered Project Index */}
              <div className="lg:col-span-6 divide-y divide-zinc-200/80 dark:divide-zinc-800/80 border-b border-zinc-200/80 dark:border-zinc-800/80">
                {filteredProjects.map((project, index) => {
                  const isActive = safeSlideIndex === index;
                  const indexLabel = String(index + 1).padStart(2, '0');

                  return (
                    <a
                      key={project.id}
                      href={`/projects/${project.id}`}
                      onPointerEnter={() => setActiveSlide(index)}
                      onFocus={() => setActiveSlide(index)}
                      onClick={(e) => {
                        if (
                          !e.metaKey &&
                          !e.ctrlKey &&
                          !e.shiftKey &&
                          !e.altKey &&
                          e.button === 0
                        ) {
                          e.preventDefault();
                          onSelectProject(project);
                        }
                      }}
                      className="group w-full text-left py-6 flex items-start justify-between gap-3 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                    >
                      <div className="flex items-start gap-3 sm:gap-3.5 min-w-0 flex-1">
                        <span
                          className={`font-display text-xl lg:text-[1.55rem] xl:text-[1.7rem] font-bold leading-none tracking-[-0.04em] tabular-nums w-8 lg:w-9 shrink-0 pt-0.5 transition-colors duration-150 ${
                            isActive
                              ? 'text-[#0a45ff] dark:text-blue-400'
                              : 'text-zinc-700/80 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-zinc-100'
                          }`}
                        >
                          {indexLabel}
                        </span>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <MaskedLine
                            delay={Math.min(index * 0.055, 0.28)}
                            duration={0.72}
                          >
                            <TextStaggerHover
                              index={index}
                              text={project.title}
                              className={`font-display text-lg sm:text-xl lg:text-[1.15rem] xl:text-[1.32rem] font-semibold tracking-[-0.02em] leading-[1.2] whitespace-nowrap block ${
                                isActive
                                  ? 'text-zinc-950 dark:text-zinc-50'
                                  : 'text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-950 dark:group-hover:text-zinc-50'
                              }`}
                            />
                          </MaskedLine>

                          <MaskedLine
                            delay={Math.min(index * 0.055, 0.28) + 0.06}
                            duration={0.68}
                          >
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                              <span>{project.category}</span>
                              {project.copyrightCert && (
                                <>
                                  <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">·</span>
                                  <span className="font-semibold text-[#0a45ff] dark:text-blue-400">
                                    Copyright Registered
                                  </span>
                                </>
                              )}
                            </div>
                          </MaskedLine>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0 pt-1 text-right">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums whitespace-nowrap transition-colors duration-150 ${
                            isActive
                              ? 'text-zinc-950 dark:text-zinc-100'
                              : 'text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-zinc-100'
                          }`}
                        >
                          {project.duration}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-[2px] rounded-full transition-all duration-250 ease-out ${
                            isActive
                              ? 'w-6 bg-[#0a45ff] dark:bg-blue-400'
                              : 'w-0 bg-zinc-400 dark:bg-zinc-500 group-hover:w-4'
                          }`}
                        />
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Right Column: Sticky Framed Preview + Unboxed Editorial Caption */}
              <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
              <div
                onClick={() => currentProject && onSelectProject(currentProject)}
                className="rounded-xl overflow-hidden border border-zinc-200/90 dark:border-zinc-800 bg-zinc-100 dark:bg-[#111114] cursor-pointer"
              >
                <HoverSliderImageWrap className="aspect-[16/10] w-full">
                  {filteredProjects.map((project, index) => {
                    const imageSources = getProjectImageSources(project.image);
                    return (
                    <div key={project.id} className="size-full">
                      {imageSources ? (
                        <HoverSliderImage
                          index={index}
                          imageUrl={imageSources.fallback}
                          avifSrc={imageSources.avif}
                          webpSrc={imageSources.webp}
                          src={imageSources.fallback}
                          alt={project.imageAlt}
                          className={
                            project.imageFit === 'contain'
                              ? `size-full object-contain ${project.imageBg === 'dark' ? 'bg-black' : 'bg-white'}`
                              : 'size-full object-cover'
                          }
                          loading="lazy"
                          fetchPriority="low"
                          decoding="async"
                        />
                      ) : (
                        <motion.div
                          variants={clipPathVariants}
                          initial={index === 0 ? 'visible' : 'hidden'}
                          animate={safeSlideIndex === index ? 'visible' : 'hidden'}
                          transition={{
                            ease: [0.33, 1, 0.68, 1],
                            duration: 0.75,
                          }}
                          className="size-full"
                        >
                          <SwaraVaaniWaveform />
                        </motion.div>
                      )}
                    </div>
                    );
                  })}
                </HoverSliderImageWrap>
              </div>

              {currentProject && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-[15px] font-semibold text-zinc-950 dark:text-zinc-50">
                      {currentProject.subtitle}
                    </p>
                    <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 shrink-0">
                      {currentProject.copyrightCert
                        ? 'Copyrighted'
                        : currentProject.status}
                    </span>
                  </div>

                  <p className="text-[15px] leading-[1.65] text-zinc-800 dark:text-zinc-200">
                    {currentProject.shortSummary}
                  </p>

                  <p className="font-mono text-xs font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {currentProject.technologies.slice(0, 6).join(' · ')}
                  </p>

                  <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={`/projects/${currentProject.id}`}
                      onClick={(e) => {
                        if (
                          !e.metaKey &&
                          !e.ctrlKey &&
                          !e.shiftKey &&
                          !e.altKey &&
                          e.button === 0
                        ) {
                          e.preventDefault();
                          onSelectProject(currentProject);
                        }
                      }}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-950 dark:text-zinc-50 hover:text-blue-700 dark:hover:text-blue-400 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm"
                    >
                      <span className="underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-4 group-hover:decoration-current transition-colors">
                        View the project
                      </span>
                      <KineticArrow direction="right" size={15} />
                    </a>

                    <div className="flex items-center gap-2">
                      {currentProject.liveDemo && (
                        <a
                          href={currentProject.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${currentProject.title} live demo`}
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        >
                          <Globe className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={currentProject.githubRepository}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${currentProject.title} on GitHub`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-950 dark:hover:border-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                      >
                        <GitHubLogo className="w-[17px] h-[17px]" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </HoverSlider>
          </>
        )}
      </div>
    </div>
  );
}
