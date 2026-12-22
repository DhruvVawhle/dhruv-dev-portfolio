import { useEffect, useRef, useState } from 'react';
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

const TECH_ICON = '/assets/tech-icons';

const FULLSTACK_SLOT: LogoSlotItem[] = [
  {
    id: 'react',
    label: 'React.js',
    techName: 'React.js',
    logoUrl: `${TECH_ICON}/react.svg`,
    tileBg: 'bg-[#0F172A]',
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    techName: 'Next.js',
    logoUrl: `${TECH_ICON}/nextjs.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    techName: 'TypeScript',
    logoUrl: `${TECH_ICON}/typescript.svg`,
    tileBg: 'bg-[#3178C6]',
    fullBleed: true,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    techName: 'JavaScript',
    logoUrl: `${TECH_ICON}/javascript.svg`,
    tileBg: 'bg-[#F7DF1E]',
    fullBleed: true,
  },
  {
    id: 'vite',
    label: 'Vite',
    techName: 'Vite',
    logoUrl: `${TECH_ICON}/vitejs.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    techName: 'Tailwind CSS',
    logoUrl: `${TECH_ICON}/tailwindcss.svg`,
    tileBg: 'bg-[#0B1120]',
  },
  {
    id: 'framer-motion',
    label: 'Framer Motion',
    techName: 'Framer Motion',
    tileBg: 'bg-[#121216] dark',
  },
  {
    id: 'html5',
    label: 'HTML5',
    techName: 'HTML5',
    logoUrl: `${TECH_ICON}/html5.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'css3',
    label: 'CSS3',
    techName: 'CSS3',
    logoUrl: `${TECH_ICON}/css3.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    techName: 'Node.js',
    logoUrl: `${TECH_ICON}/nodejs.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'express',
    label: 'Express.js',
    techName: 'Express.js',
    logoUrl: `${TECH_ICON}/express.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'flask',
    label: 'Flask',
    techName: 'Flask',
    logoUrl: `${TECH_ICON}/flask.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'razorpay',
    label: 'Razorpay',
    techName: 'Razorpay',
    logoUrl: `${TECH_ICON}/razorpay.svg`,
    tileBg: 'bg-[#072654]',
  },
];

const ML_AI_SLOT: LogoSlotItem[] = [
  {
    id: 'python',
    label: 'Python',
    techName: 'Python',
    logoUrl: `${TECH_ICON}/python.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'claude',
    label: 'Claude',
    techName: 'Claude',
    logoUrl: `${TECH_ICON}/claude.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'claude-code',
    label: 'Claude Code',
    techName: 'Claude Code',
    logoUrl: `${TECH_ICON}/claudecode.svg`,
    tileBg: 'bg-[#18181B]',
  },
  {
    id: 'opencode',
    label: 'OpenCode',
    techName: 'OpenCode',
    logoUrl: `${TECH_ICON}/opencode.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'chatgpt',
    label: 'ChatGPT',
    techName: 'ChatGPT',
    logoUrl: `${TECH_ICON}/openai.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'gemini',
    label: 'Gemini API',
    techName: 'Gemini API',
    logoUrl: `${TECH_ICON}/gemini.svg`,
    tileBg: 'bg-[#09090B]',
  },
  {
    id: 'groq',
    label: 'Groq',
    techName: 'Groq',
    logoUrl: `${TECH_ICON}/groq.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'tensorflow',
    label: 'TensorFlow & Keras',
    techName: 'TensorFlow/Keras',
    logoUrl: `${TECH_ICON}/tensorflow.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'keras',
    label: 'Keras',
    techName: 'TensorFlow/Keras',
    logoUrl: `${TECH_ICON}/keras.svg`,
    tileBg: 'bg-[#D00000]',
    fullBleed: true,
  },
  {
    id: 'sklearn',
    label: 'scikit-learn',
    techName: 'scikit-learn',
    logoUrl: `${TECH_ICON}/scikitlearn.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'pandas',
    label: 'pandas',
    techName: 'pandas',
    logoUrl: `${TECH_ICON}/pandas.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'numpy',
    label: 'NumPy',
    techName: 'NumPy',
    logoUrl: `${TECH_ICON}/numpy.svg`,
    tileBg: 'bg-[#0B1324]',
  },
];

const INFRA_SECURITY_SLOT: LogoSlotItem[] = [
  {
    id: 'firebase',
    label: 'Firebase',
    techName: 'Firebase',
    logoUrl: `${TECH_ICON}/firebase.svg`,
    tileBg: 'bg-[#141418]',
  },
  {
    id: 'owasp',
    label: 'OWASP LLM Top 10',
    techName: 'OWASP LLM Top 10',
    logoUrl: `${TECH_ICON}/owasp.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'prompt-defense',
    label: 'Prompt Injection Defense',
    techName: 'Prompt Injection Defense',
    tileBg: 'bg-[#18181B] dark',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    techName: 'MongoDB',
    logoUrl: `${TECH_ICON}/mongodb.svg`,
    tileBg: 'bg-[#001E2B]',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    techName: 'MySQL',
    logoUrl: `${TECH_ICON}/mysql.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'sqlite',
    label: 'SQLite',
    techName: 'SQLite',
    logoUrl: `${TECH_ICON}/sqlite.svg`,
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
    logoUrl: `${TECH_ICON}/googlecloud.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'vercel',
    label: 'Vercel',
    techName: 'Vercel',
    logoUrl: `${TECH_ICON}/vercel.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'docker',
    label: 'Docker',
    techName: 'Docker',
    logoUrl: `${TECH_ICON}/docker.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'vscode',
    label: 'VS Code',
    techName: 'VS Code',
    logoUrl: `${TECH_ICON}/vscode.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'antigravity',
    label: 'Antigravity',
    techName: 'Antigravity',
    logoUrl: `${TECH_ICON}/antigravity.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'git',
    label: 'Git',
    techName: 'Git',
    logoUrl: `${TECH_ICON}/git.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'github',
    label: 'GitHub',
    techName: 'GitHub',
    logoUrl: `${TECH_ICON}/github.svg`,
    tileBg: 'bg-white',
  },
  {
    id: 'postman',
    label: 'Postman',
    techName: 'Postman',
    logoUrl: `${TECH_ICON}/postman.svg`,
    tileBg: 'bg-white',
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
  const slotRef = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const el = slotRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '80px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || !isVisible || items.length <= 1) return;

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
  }, [initialDelayMs, intervalMs, isVisible, items.length, paused, reducedMotion]);

  const current = items[index] ?? items[0];
  const useOfficialLogo = Boolean(current.logoUrl && !failedUrls[current.id]);

  return (
    <span
      ref={slotRef}
      aria-hidden="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative inline-flex align-middle mx-1.5 sm:mx-2.5 lg:mx-3 -translate-y-[0.06em]"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setIndex((prev) => (prev + 1) % items.length)}
        className={`relative inline-flex items-center justify-center w-[1.08em] h-[1.08em] rounded-[24%] ${current.tileBg} shadow-[0_10px_28px_rgba(0,0,0,0.24)] ring-1 ring-black/15 overflow-hidden transition-all duration-300 hover:scale-108 cursor-pointer`}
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
            {useOfficialLogo && current.logoUrl ? (
              <img
                src={current.logoUrl}
                alt=""
                aria-hidden="true"
                width={36}
                height={36}
                decoding="async"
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
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-zinc-950/90 text-center md:text-left">
              <span className="font-semibold text-zinc-950">{PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-zinc-950/95">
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
              <span className="inline-flex items-center">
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
                <span>,</span>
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
              className="mt-4 sm:mt-5 w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[460px] mx-auto lg:mx-0 text-center lg:text-left text-xs sm:text-[13px] leading-[1.6] font-normal text-zinc-950/90"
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
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-zinc-950 hover:bg-zinc-900 active:scale-[0.98] text-white text-sm font-medium shadow-[0_8px_22px_rgba(24,8,0,0.22)] hover:shadow-[0_12px_28px_rgba(24,8,0,0.3)] md:hover:-translate-y-0.5 md:active:scale-100 md:active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <span>View work</span>
                <KineticArrow direction="right" size={15} />
              </a>

              <a
                href={PROFILE.links.liveResume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-white bg-white shadow-[0_8px_20px_rgba(24,8,0,0.16)] active:scale-[0.98] active:bg-zinc-100 md:border-zinc-950/40 md:bg-zinc-950/[0.06] md:shadow-none md:hover:bg-white md:hover:border-white md:hover:shadow-[0_10px_24px_rgba(24,8,0,0.22)] md:hover:-translate-y-0.5 md:active:scale-100 md:active:translate-y-0 md:active:bg-white text-zinc-950 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:bg-white focus-visible:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <FileText className="w-4 h-4 transition-transform duration-200 md:group-hover:scale-105" aria-hidden="true" />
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
              innerClassName="flex items-center justify-center lg:justify-start py-0.5"
            >
              <nav aria-label="Social links" className="flex items-center gap-2.5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-zinc-950/80 bg-zinc-950/[0.06] text-zinc-950 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-colors duration-150 focus-visible:bg-zinc-950 focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-zinc-950"
                >
                  <GitHubLogo className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-zinc-950/80 bg-zinc-950/[0.06] text-zinc-950 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-colors duration-150 focus-visible:bg-zinc-950 focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-zinc-950"
                >
                  <LinkedInLogo className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="Send a direct message to Dhruv Vawhle"
                  onClick={(e) => {
                    e.preventDefault();
                    triggerFocusContactForm();
                  }}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border-[1.5px] border-zinc-950/80 bg-zinc-950/[0.06] text-zinc-950 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 transition-colors duration-150 focus-visible:bg-zinc-950 focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-zinc-950"
                >
                  <MailLogo className="w-[18px] h-[18px]" />
                </a>
              </nav>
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
