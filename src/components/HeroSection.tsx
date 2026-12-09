import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { HERO_PHOTO } from '../data/photosData';
import TechBrandIcon from './TechBrandIcon';
import UniversalPhoto from './UniversalPhoto';
import { GitHubLogo, LinkedInLogo, MailLogo } from './BrandMarkIcons';
import { KineticArrow } from './ui/animated-icons';
import { MaskedLine } from './ui/text-reveal';
import { ThemeToggleSwitch } from './ui/theme-toggle-switch';
import { triggerFocusContactForm } from '../lib/sendPortfolioNote';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface LogoSlotItem {
  id: string;
  label: string;
  techName: string;
  logoUrl?: string;
  tileBg: string;
  fullBleed?: boolean;
}

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const FULLSTACK_SLOT: LogoSlotItem[] = [
  {
    id: 'react',
    label: 'React.js',
    techName: 'React.js',
    logoUrl: `${DEVICON}/react/react-original.svg`,
    tileBg: 'bg-[#0F172A]',
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    techName: 'Next.js',
    logoUrl: `${DEVICON}/nextjs/nextjs-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    techName: 'TypeScript',
    logoUrl: `${DEVICON}/typescript/typescript-original.svg`,
    tileBg: 'bg-[#3178C6]',
    fullBleed: true,
  },
  {
    id: 'vite',
    label: 'Vite',
    techName: 'Vite',
    logoUrl: `${DEVICON}/vitejs/vitejs-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    techName: 'Tailwind CSS',
    logoUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    tileBg: 'bg-[#0B1120]',
  },
  {
    id: 'framer-motion',
    label: 'Framer Motion',
    techName: 'Framer Motion',
    tileBg: 'bg-[#121216] dark',
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    techName: 'Node.js',
    logoUrl: `${DEVICON}/nodejs/nodejs-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'express',
    label: 'Express.js',
    techName: 'Express.js',
    logoUrl: `${DEVICON}/express/express-original.svg`,
    tileBg: 'bg-white',
  },
];

const ML_AI_SLOT: LogoSlotItem[] = [
  {
    id: 'python',
    label: 'Python',
    techName: 'Python',
    logoUrl: `${DEVICON}/python/python-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'tensorflow',
    label: 'TensorFlow & Keras',
    techName: 'TensorFlow/Keras',
    logoUrl: `${DEVICON}/tensorflow/tensorflow-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'sklearn',
    label: 'scikit-learn',
    techName: 'scikit-learn',
    logoUrl: `${DEVICON}/scikitlearn/scikitlearn-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'pandas',
    label: 'pandas',
    techName: 'pandas',
    logoUrl: `${DEVICON}/pandas/pandas-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'numpy',
    label: 'NumPy',
    techName: 'NumPy',
    logoUrl: `${DEVICON}/numpy/numpy-original.svg`,
    tileBg: 'bg-[#0B1324]',
  },
  {
    id: 'gemini',
    label: 'Gemini API',
    techName: 'Gemini API',
    tileBg: 'bg-[#09090B] dark',
  },
  {
    id: 'groq',
    label: 'Groq',
    techName: 'Groq',
    tileBg: 'bg-white',
  },
];

const INFRA_SECURITY_SLOT: LogoSlotItem[] = [
  {
    id: 'firebase',
    label: 'Firebase',
    techName: 'Firebase',
    logoUrl: `${DEVICON}/firebase/firebase-original.svg`,
    tileBg: 'bg-[#141418]',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    techName: 'MongoDB',
    logoUrl: `${DEVICON}/mongodb/mongodb-original.svg`,
    tileBg: 'bg-[#001E2B]',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    techName: 'MySQL',
    logoUrl: `${DEVICON}/mysql/mysql-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'aws',
    label: 'AWS',
    techName: 'AWS',
    tileBg: 'bg-[#232F3E] dark',
  },
  {
    id: 'gcp',
    label: 'Google Cloud',
    techName: 'Google Cloud',
    logoUrl: `${DEVICON}/googlecloud/googlecloud-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'docker',
    label: 'Docker',
    techName: 'Docker',
    logoUrl: `${DEVICON}/docker/docker-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'postman',
    label: 'Postman',
    techName: 'Postman',
    logoUrl: `${DEVICON}/postman/postman-original.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'prompt-defense',
    label: 'Prompt Injection Defense',
    techName: 'Prompt Injection Defense',
    tileBg: 'bg-[#18181B] dark',
  },
];

interface MobbinIconSlotProps {
  items: LogoSlotItem[];
  initialDelayMs: number;
  intervalMs?: number;
  reducedMotion: boolean;
}

function MobbinIconSlot({
  items,
  initialDelayMs,
  intervalMs = 2800,
  reducedMotion,
}: MobbinIconSlotProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (reducedMotion || paused || items.length <= 1) return;

    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % items.length);
      intervalId = window.setInterval(() => {
        setIndex((prev) => (prev + 1) % items.length);
      }, intervalMs);
    }, initialDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [initialDelayMs, intervalMs, items.length, paused, reducedMotion]);

  const current = items[index] ?? items[0];
  const useRemoteLogo = Boolean(current.logoUrl && !failedUrls[current.id]);

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative inline-flex align-middle mx-1.5 sm:mx-2.5 lg:mx-3 -translate-y-[0.06em]"
    >
      <button
        type="button"
        onClick={() => setIndex((prev) => (prev + 1) % items.length)}
        aria-label={`${current.label} logo — click to view next`}
        className={`relative inline-flex items-center justify-center w-[1.08em] h-[1.08em] rounded-[24%] ${current.tileBg} shadow-[0_10px_28px_rgba(0,0,0,0.24)] ring-1 ring-black/15 overflow-hidden transition-all duration-300 hover:scale-108 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={current.id}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.76, filter: 'blur(6px)' }
            }
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={
              reducedMotion
                ? undefined
                : { opacity: 0, scale: 0.76, filter: 'blur(6px)' }
            }
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {useRemoteLogo && current.logoUrl ? (
              <img
                src={current.logoUrl}
                alt={current.label}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedUrls((prev) => ({ ...prev, [current.id]: true }))
                }
                className={
                  current.fullBleed
                    ? 'w-full h-full object-cover'
                    : 'w-[66%] h-[66%] object-contain'
                }
              />
            ) : (
              <TechBrandIcon
                name={current.techName}
                className="w-[64%] h-[64%]"
              />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </span>
  );
}

export default function HeroSection({
  theme,
  onToggleTheme,
}: HeroSectionProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const lineMotion = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: false as const,
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.25,
            delay: delay * 0.35,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <div className="w-full py-8 sm:py-14 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col justify-between">
        {/* Clean Utility Strip: Role & Location + Desktop Light/Dark Switch */}
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 mb-8 sm:mb-12 lg:mb-14">
          <MaskedLine immediate delay={0.02} duration={0.72}>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-zinc-950/75 text-center md:text-left">
              <span className="font-semibold text-zinc-950">{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-zinc-950/85">
                {PROFILE.location}
              </span>
            </div>
          </MaskedLine>

          <ThemeToggleSwitch
            theme={theme}
            onToggle={onToggleTheme}
            variant="hero"
            reducedMotion={reducedMotion}
            className="hidden md:inline-flex"
          />
        </div>

        {/* Split Editorial Hero: Kinetic Typography Left + Framed Lead Portrait Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Personal Greeting Line with Glossy 3D Yellow Emoji Waving Hand */}
            <motion.div
              {...lineMotion(0.01)}
              className="mb-3.5 sm:mb-4 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-1.5 sm:gap-x-2 text-[clamp(1.05rem,2.1vw,1.4rem)] md:text-[clamp(1.3rem,2.7vw,1.8rem)] font-display font-semibold tracking-[-0.02em] md:tracking-[-0.025em] leading-snug text-zinc-950"
            >
              <span>Hi</span>
              <span
                className="relative inline-flex items-center justify-center align-middle px-[0.28em] [perspective:440px] -mt-1 select-none"
                aria-hidden="true"
              >
                {/* Synchronized Left Curved Motion Arcs */}
                <motion.svg
                  viewBox="0 0 18 24"
                  fill="none"
                  initial={{ opacity: 0.18, x: 0.8, scale: 0.9 }}
                  animate={
                    reducedMotion
                      ? { opacity: 0.42, x: 0, scale: 1 }
                      : {
                          opacity: [0.18, 0.22, 0.88, 0.24, 0.76, 0.18],
                          x: [0.8, 0.6, -1.6, 0.5, -1.2, 0.8],
                          scale: [0.9, 0.92, 1.05, 0.94, 1.03, 0.9],
                        }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 1.35,
                          times: [0, 0.2, 0.42, 0.64, 0.84, 1],
                          ease: 'easeInOut',
                          repeat: Infinity,
                        }
                  }
                  className="pointer-events-none absolute -left-[0.06em] -top-[0.06em] w-[0.58em] h-[0.78em] text-zinc-950/90 will-change-transform"
                >
                  <path
                    d="M14.2 3.4C9.8 6.4 8.2 11.4 9.6 16.4"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.8 6.2C5.7 8.8 4.8 12.6 5.9 16.2"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                </motion.svg>

                {/* Glossy 3D Classic Yellow Emoji Hand — Continuous Tilted Wave & Bounce */}
                <motion.span
                  initial={{ rotate: 0, rotateY: 0, y: 0, scale: 1 }}
                  animate={
                    reducedMotion
                      ? { rotate: 0, rotateY: 0, y: 0, scale: 1 }
                      : {
                          rotate: [0, 18, -14, 15, -10, 0],
                          rotateY: [0, -15, 13, -12, 9, 0],
                          y: [0, -3.5, 0.5, -3, 0.5, 0],
                          scale: [1, 1.06, 0.99, 1.05, 0.99, 1],
                        }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 1.35,
                          times: [0, 0.2, 0.42, 0.64, 0.84, 1],
                          ease: 'easeInOut',
                          repeat: Infinity,
                        }
                  }
                  style={{ transformOrigin: '66% 86%' }}
                  className="inline-block will-change-transform drop-shadow-[0_6px_12px_rgba(30,10,0,0.32)]"
                >
                  <picture>
                    <source
                      srcSet="/assets/emoji-waving-hand-3d.webp"
                      type="image/webp"
                    />
                    <img
                      src="/assets/emoji-waving-hand-3d.png"
                      alt=""
                      width={42}
                      height={42}
                      decoding="async"
                      loading="eager"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="w-[1.52em] h-[1.52em] md:w-[1.35em] md:h-[1.35em] object-contain"
                    />
                  </picture>
                </motion.span>

                {/* Synchronized Right Curved Motion Arcs */}
                <motion.svg
                  viewBox="0 0 18 24"
                  fill="none"
                  initial={{ opacity: 0.18, x: -0.8, scale: 0.9 }}
                  animate={
                    reducedMotion
                      ? { opacity: 0.42, x: 0, scale: 1 }
                      : {
                          opacity: [0.18, 0.88, 0.22, 0.8, 0.2, 0.18],
                          x: [-0.8, 1.6, -0.5, 1.3, -0.5, -0.8],
                          scale: [0.9, 1.05, 0.93, 1.03, 0.92, 0.9],
                        }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 1.35,
                          times: [0, 0.2, 0.42, 0.64, 0.84, 1],
                          ease: 'easeInOut',
                          repeat: Infinity,
                        }
                  }
                  className="pointer-events-none absolute -right-[0.06em] -top-[0.02em] w-[0.58em] h-[0.78em] text-zinc-950/90 will-change-transform"
                >
                  <path
                    d="M3.8 3.6C8.2 6.6 9.8 11.4 8.4 16.4"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9.2 6.4C12.3 9 13.2 12.8 12.1 16.2"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                </motion.svg>
              </span>
              <span>
                I’m{' '}
                <strong className="font-bold md:font-semibold text-zinc-950">
                  Dhruv Vawhle
                </strong>
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(1.7rem,4.05vw,3.3rem)] font-semibold tracking-[-0.03em] leading-[1.16] text-zinc-950">
              <MaskedLine
                immediate
                delay={0.08}
                duration={0.82}
                innerClassName="whitespace-nowrap"
              >
                Building
                <MobbinIconSlot
                  items={FULLSTACK_SLOT}
                  initialDelayMs={900}
                  reducedMotion={reducedMotion}
                />
                full-stack
              </MaskedLine>
              <MaskedLine
                immediate
                delay={0.17}
                duration={0.82}
                innerClassName="whitespace-nowrap"
              >
                systems,
                <MobbinIconSlot
                  items={ML_AI_SLOT}
                  initialDelayMs={1800}
                  reducedMotion={reducedMotion}
                />
                applied ML,
              </MaskedLine>
              <MaskedLine
                immediate
                delay={0.26}
                duration={0.82}
                innerClassName="whitespace-nowrap"
              >
                and
                <MobbinIconSlot
                  items={INFRA_SECURITY_SLOT}
                  initialDelayMs={2700}
                  reducedMotion={reducedMotion}
                />
                AI security.
              </MaskedLine>
            </h1>

            <MaskedLine
              as="p"
              immediate
              delay={0.34}
              duration={0.78}
              className="mt-4 sm:mt-5 w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[460px] mx-auto lg:mx-0 text-center lg:text-left text-xs sm:text-[13px] leading-[1.6] font-normal text-zinc-950/75"
              innerClassName="text-balance lg:text-pretty"
            >
              Govt. of India software copyright holder (SW-2026024057) with 6
              shipped systems, 3 internships, and SIH 2025 finalist recognition.
            </MaskedLine>

            {/* Primary & Secondary CTAs */}
            <MaskedLine
              as="div"
              immediate
              delay={0.42}
              duration={0.74}
              className="mt-7 sm:mt-8"
              innerClassName="flex flex-wrap items-center justify-center lg:justify-start gap-3 py-0.5"
            >
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <span>View work</span>
                <KineticArrow direction="right" size={15} />
              </a>

              <a
                href={PROFILE.links.liveResume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-zinc-950/25 bg-white/95 hover:bg-white text-zinc-950 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </MaskedLine>

            {/* Circular Brand & Contact Icon Buttons */}
            <MaskedLine
              as="div"
              immediate
              delay={0.5}
              duration={0.72}
              className="mt-6"
              innerClassName="flex items-center justify-center lg:justify-start gap-2.5 py-0.5"
            >
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-950/25 bg-zinc-950/10 text-zinc-950 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <GitHubLogo className="w-[18px] h-[18px]" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-950/25 bg-zinc-950/10 text-zinc-950 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <LinkedInLogo className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="Send a direct message"
                onClick={(e) => {
                  e.preventDefault();
                  triggerFocusContactForm();
                }}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-950/25 bg-zinc-950/10 text-zinc-950 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <MailLogo className="w-[18px] h-[18px]" />
              </a>
            </MaskedLine>
          </div>

          {/* Right Column: Framed Editorial Portrait */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
            }
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <figure className="group relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[390px]">
              <div className="rounded-[28px] p-2 bg-zinc-950/12 ring-1 ring-zinc-950/15 shadow-[0_24px_56px_rgba(28,10,0,0.28)]">
                <div className="relative aspect-[4/5] w-full rounded-[20px] overflow-hidden bg-zinc-950/15">
                  <UniversalPhoto
                    photo={HERO_PHOTO}
                    priority
                    skeletonTone="hero"
                    sizes="(min-width: 1024px) 390px, (min-width: 640px) 340px, 300px"
                    imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </figure>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
