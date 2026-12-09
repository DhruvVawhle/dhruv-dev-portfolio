import { Skeleton } from './ui/skeleton';

/**
 * Route-level Hero + Sticky Top Bar fallback shown by Next.js App Router
 * only while the initial route stream is pending. Matches the exact
 * sticky header + vermilion Hero split layout so there is zero layout shift.
 */
export function RouteLoadingSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading portfolio"
      className="min-h-screen overflow-x-clip bg-zinc-50 text-zinc-950 dark:bg-[#09090B] dark:text-zinc-50"
    >
      {/* Top Bar Skeleton (3-zone contract) */}
      <div className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/90 dark:bg-[#09090B]/90 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <Skeleton className="w-8 h-8 rounded-md" />
          <div className="hidden md:flex items-center gap-7">
            <Skeleton className="h-3.5 w-12" />
            <Skeleton className="h-3.5 w-11" />
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="h-3.5 w-14" />
          </div>
          <Skeleton className="hidden md:block h-9 w-24 rounded-full" />
          <Skeleton className="md:hidden w-11 h-11 rounded-lg" />
        </div>
      </div>

      {/* Vermilion Hero Split Skeleton */}
      <section className="relative w-full min-h-[calc(100svh-4rem)] flex flex-col justify-center bg-[#FF5500] dark:bg-[#E04600]">
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Skeleton tone="hero" className="h-4 w-44" />
              <div className="space-y-3">
                <Skeleton tone="hero" className="h-12 sm:h-16 w-[88%] rounded-xl" />
                <Skeleton tone="hero" className="h-12 sm:h-16 w-[66%] rounded-xl" />
              </div>
              <div className="space-y-2.5 max-w-xl pt-1">
                <Skeleton tone="hero" className="h-4 w-full" />
                <Skeleton tone="hero" className="h-4 w-[82%]" />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Skeleton tone="hero" className="h-11 w-36 rounded-full" />
                <Skeleton tone="hero" className="h-11 w-32 rounded-full" />
                <Skeleton tone="hero" className="h-11 w-24 rounded-full" />
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[390px] rounded-[28px] p-2 bg-zinc-950/10 ring-1 ring-zinc-950/15">
                <Skeleton
                  tone="hero"
                  className="aspect-[4/5] w-full rounded-[20px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * Selected Work section skeleton (white / #111114 surface).
 */
export function ProjectsSectionSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading selected projects"
      className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-10 sm:h-12 w-72 sm:w-96 rounded-lg" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Skeleton className="h-9 w-16 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-28 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6 divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="py-5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <Skeleton className="h-6 w-8 shrink-0" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-6 w-48 sm:w-56" />
                  <Skeleton className="h-3.5 w-36 sm:w-44" />
                </div>
              </div>
              <Skeleton className="h-4 w-24 shrink-0" />
            </div>
          ))}
        </div>

        <div className="hidden lg:block lg:col-span-6 space-y-4">
          <Skeleton className="aspect-[16/10] w-full rounded-[22px]" />
          <div className="space-y-2 pt-1">
            <Skeleton className="h-4 w-[90%]" />
            <Skeleton className="h-4 w-[70%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Tech Stack section skeleton (#09090B dark obsidian surface).
 */
export function CapabilitiesSectionSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading technical stack"
      className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-10"
    >
      <div className="space-y-3 max-w-xl">
        <Skeleton tone="dark" className="h-3.5 w-24" />
        <Skeleton tone="dark" className="h-10 sm:h-12 w-72 sm:w-96 rounded-lg" />
      </div>

      <div className="space-y-4">
        {[0, 1, 2].map((band) => (
          <div
            key={band}
            className="flex items-center gap-3 overflow-hidden py-2"
          >
            {[0, 1, 2, 3, 4].map((tile) => (
              <Skeleton
                key={tile}
                tone="dark"
                className="h-12 w-36 sm:w-44 shrink-0 rounded-xl"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Experience / Track Record section skeleton (#040a26 royal cobalt surface).
 */
export function TrackRecordSectionSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading experience and achievements"
      className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3">
          <Skeleton tone="cobalt" className="h-3.5 w-28" />
          <Skeleton tone="cobalt" className="h-10 sm:h-12 w-64 sm:w-80 rounded-lg" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton tone="cobalt" className="h-10 w-28 rounded-full" />
          <Skeleton tone="cobalt" className="h-10 w-28 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((card) => (
          <div
            key={card}
            className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <Skeleton tone="cobalt" className="h-4 w-24" />
              <Skeleton tone="cobalt" className="h-4 w-20" />
            </div>
            <Skeleton tone="cobalt" className="h-7 w-4/5 rounded-lg" />
            <Skeleton tone="cobalt" className="aspect-[16/10] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton tone="cobalt" className="h-3.5 w-full" />
              <Skeleton tone="cobalt" className="h-3.5 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Credentials & Certifications section skeleton (white / #111114 surface).
 */
export function CredentialsSectionSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading credentials and certifications"
      className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12"
    >
      <div className="space-y-3 max-w-xl">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-10 sm:h-12 w-72 sm:w-96 rounded-lg" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[0, 1, 2].map((folder) => (
          <div key={folder} className="space-y-4">
            <Skeleton className="aspect-[4/3] w-full rounded-[22px]" />
            <div className="space-y-2 px-1">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-3.5 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Contact & Footer section skeleton (zinc-50 / #09090B surface).
 */
export function ContactSectionSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading contact section"
      className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-5">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-10 sm:h-12 w-72 rounded-lg" />
          <div className="space-y-2.5 pt-1">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4 rounded-[24px] border border-zinc-200/80 dark:border-zinc-800/80 p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-28 w-full rounded-xl" />
          <Skeleton className="h-11 w-40 rounded-full" />
        </div>
      </div>
    </div>
  );
}
