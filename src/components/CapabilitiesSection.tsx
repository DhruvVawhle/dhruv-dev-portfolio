import { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import TechBrandIcon from './TechBrandIcon';
import { TextReveal } from './ui/text-reveal';

interface RibbonTechItem {
  name: string;
  iconKey: string;
  logoUrl?: string;
  invertOnDark?: boolean;
}

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const LOBEICON = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons';

// Ribbon 1 (Left -> Right): Languages & Frontend
const ROW_ONE_TECH: RibbonTechItem[] = [
  { name: 'Python', iconKey: 'Python', logoUrl: `${DEVICON}/python/python-original.svg` },
  { name: 'JavaScript', iconKey: 'JavaScript', logoUrl: `${DEVICON}/javascript/javascript-original.svg` },
  { name: 'TypeScript', iconKey: 'TypeScript', logoUrl: `${DEVICON}/typescript/typescript-original.svg` },
  { name: 'SQL', iconKey: 'SQL' },
  { name: 'HTML', iconKey: 'HTML5', logoUrl: `${DEVICON}/html5/html5-original.svg` },
  { name: 'CSS', iconKey: 'CSS3', logoUrl: `${DEVICON}/css3/css3-original.svg` },
  { name: 'React.js', iconKey: 'React.js', logoUrl: `${DEVICON}/react/react-original.svg` },
  { name: 'Next.js', iconKey: 'Next.js', logoUrl: `${DEVICON}/nextjs/nextjs-original.svg`, invertOnDark: true },
  { name: 'Vite', iconKey: 'Vite', logoUrl: `${DEVICON}/vitejs/vitejs-original.svg` },
  { name: 'Tailwind CSS', iconKey: 'Tailwind CSS', logoUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: 'Framer Motion', iconKey: 'Framer Motion' },
  { name: 'Web Speech API', iconKey: 'Web Speech API' },
  { name: 'WebSockets', iconKey: 'WebSockets' },
];

// Ribbon 2 (Right -> Left): Databases, Backend, APIs, Cloud & IDEs
const ROW_TWO_TECH: RibbonTechItem[] = [
  { name: 'MongoDB', iconKey: 'MongoDB', logoUrl: `${DEVICON}/mongodb/mongodb-original.svg` },
  { name: 'Firebase Auth & Firestore', iconKey: 'Firebase', logoUrl: `${DEVICON}/firebase/firebase-original.svg` },
  { name: 'MySQL', iconKey: 'MySQL', logoUrl: `${DEVICON}/mysql/mysql-original.svg` },
  { name: 'SQLite', iconKey: 'SQLite', logoUrl: `${DEVICON}/sqlite/sqlite-original.svg` },
  { name: 'MERN Stack', iconKey: 'MERN Stack' },
  { name: 'Node.js', iconKey: 'Node.js', logoUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
  { name: 'Express.js', iconKey: 'Express.js', logoUrl: `${DEVICON}/express/express-original.svg`, invertOnDark: true },
  { name: 'Flask', iconKey: 'Flask', logoUrl: `${DEVICON}/flask/flask-original.svg`, invertOnDark: true },
  { name: 'REST APIs', iconKey: 'REST APIs' },
  { name: 'Microservices', iconKey: 'Microservices' },
  { name: 'Razorpay', iconKey: 'Razorpay' },
  { name: 'GST e-Invoicing', iconKey: 'GST e-Invoicing' },
  { name: 'AWS', iconKey: 'AWS' },
  { name: 'Google Cloud (GCP)', iconKey: 'Google Cloud', logoUrl: `${DEVICON}/googlecloud/googlecloud-original.svg` },
  { name: 'Vercel', iconKey: 'Vercel', logoUrl: `${DEVICON}/vercel/vercel-original.svg`, invertOnDark: true },
  { name: 'Docker', iconKey: 'Docker', logoUrl: `${DEVICON}/docker/docker-original.svg` },
  { name: 'VS Code', iconKey: 'VS Code', logoUrl: `${DEVICON}/vscode/vscode-original.svg` },
  { name: 'Antigravity', iconKey: 'Antigravity', logoUrl: `${LOBEICON}/antigravity-color.svg` },
  { name: 'Git', iconKey: 'Git', logoUrl: `${DEVICON}/git/git-original.svg` },
  { name: 'GitHub', iconKey: 'GitHub', logoUrl: `${DEVICON}/github/github-original.svg`, invertOnDark: true },
];

// Ribbon 3 (Left -> Right): AI/ML, AI Security & Testing Practices
const ROW_THREE_TECH: RibbonTechItem[] = [
  { name: 'pandas', iconKey: 'pandas', logoUrl: `${DEVICON}/pandas/pandas-original.svg`, invertOnDark: true },
  { name: 'NumPy', iconKey: 'NumPy', logoUrl: `${DEVICON}/numpy/numpy-original.svg` },
  { name: 'statsmodels', iconKey: 'statsmodels' },
  { name: 'scikit-learn', iconKey: 'scikit-learn', logoUrl: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
  { name: 'TensorFlow / Keras', iconKey: 'TensorFlow/Keras', logoUrl: `${DEVICON}/tensorflow/tensorflow-original.svg` },
  { name: 'ARIMA Forecasting', iconKey: 'ARIMA Forecasting' },
  { name: 'Gemini API', iconKey: 'Gemini API' },
  { name: 'ChatGPT', iconKey: 'ChatGPT', logoUrl: `${LOBEICON}/openai.svg`, invertOnDark: true },
  { name: 'Claude', iconKey: 'Claude', logoUrl: `${LOBEICON}/claude-color.svg` },
  { name: 'Claude Code', iconKey: 'Claude Code', logoUrl: `${LOBEICON}/claudecode-color.svg` },
  { name: 'Groq LLM', iconKey: 'Groq' },
  { name: 'Prompt Injection Defense', iconKey: 'Prompt Injection Defense' },
  { name: 'OWASP LLM Top 10', iconKey: 'OWASP LLM Top 10' },
  { name: 'RBAC', iconKey: 'RBAC' },
  { name: 'HMAC Audit Logging', iconKey: 'HMAC Audit Logging' },
  { name: 'Firestore Security Rules', iconKey: 'Firestore Security Rules' },
  { name: 'Exploratory & Functional Testing', iconKey: 'Exploratory & Functional Testing' },
  { name: 'Bug Reporting', iconKey: 'Bug Reporting' },
  { name: 'Test Case Design', iconKey: 'Test Case Design' },
  { name: 'Postman', iconKey: 'Postman', logoUrl: `${DEVICON}/postman/postman-original.svg` },
  { name: 'Agile', iconKey: 'Agile' },
];

interface EditorialRibbonProps {
  items: RibbonTechItem[];
  direction: 1 | -1; // 1 = Left -> Right, -1 = Right -> Left
  baseSpeedPercentPerSec?: number;
  reducedMotion: boolean;
}

function EditorialRibbon({
  items,
  direction,
  baseSpeedPercentPerSec = 1.45,
  reducedMotion,
}: EditorialRibbonProps) {
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const isHoveredRef = useRef(false);
  const speedScaleRef = useRef(1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 300,
    mass: 0.5,
  });

  // Bound seamlessly in [-50, 0) across two identical track copies
  const xPercent = useMotionValue(direction === 1 ? -50 : 0);
  const x = useTransform(xPercent, (v) => `${v}%`);

  useAnimationFrame((_, rawDelta) => {
    if (reducedMotion) return;

    const delta = Math.min(rawDelta, 48);
    const targetScale = isHoveredRef.current ? 0 : 1;
    speedScaleRef.current +=
      (targetScale - speedScaleRef.current) * Math.min(1, delta * 0.0085);

    // Subtle scroll-velocity momentum boost aligned with each ribbon's direction
    const vel = smoothVelocity.get();
    const boost = Math.max(-5.5, Math.min(5.5, (vel / 420) * 1.1));

    const velocityTerm = isHoveredRef.current ? 0 : direction * Math.abs(boost);
    const step =
      (direction * baseSpeedPercentPerSec * speedScaleRef.current +
        velocityTerm) *
      (delta / 1000);

    let next = xPercent.get() + step;
    while (next >= 0) next -= 50;
    while (next < -50) next += 50;
    xPercent.set(next);
  });

  const renderTrack = (copyKey: string, ariaHidden?: boolean) => (
    <div aria-hidden={ariaHidden} className="flex items-center shrink-0">
      {items.map((item) => {
        const isItemHovered = hoveredName === item.name;
        const isDimmed = hoveredName !== null && !isItemHovered;
        const showRemote = Boolean(item.logoUrl && !failedLogos[item.name]);

        return (
          <div
            key={`${copyKey}-${item.name}`}
            onMouseEnter={() => {
              isHoveredRef.current = true;
              setHoveredName(item.name);
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
              setHoveredName(null);
            }}
            className={`group flex items-center shrink-0 transition-opacity duration-200 ${
              isDimmed ? 'opacity-30' : 'opacity-100'
            }`}
          >
            <div className="relative flex items-center gap-3 sm:gap-4 px-4 sm:px-7 lg:px-9 py-4 sm:py-5 lg:py-6 cursor-default">
              <span className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 shrink-0 transition-transform duration-200 ease-out group-hover:scale-110">
                {showRemote && item.logoUrl ? (
                  <img
                    src={item.logoUrl}
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedLogos((prev) => ({
                        ...prev,
                        [item.name]: true,
                      }))
                    }
                    className={`w-full h-full object-contain transition-all duration-200 ${
                      item.invertOnDark ? 'invert brightness-200' : ''
                    } ${
                      isItemHovered
                        ? 'opacity-100 saturate-100'
                        : 'opacity-85 saturate-[0.9]'
                    }`}
                  />
                ) : (
                  <TechBrandIcon name={item.iconKey} className="w-full h-full" />
                )}
              </span>

              <span
                className={`relative font-display text-base sm:text-lg lg:text-[1.25rem] font-medium tracking-[-0.015em] whitespace-nowrap transition-colors duration-200 ${
                  isItemHovered ? 'text-white' : 'text-zinc-300/85'
                }`}
              >
                {item.name}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 -bottom-1 h-[1.5px] w-full origin-left bg-[#FF5500] transition-transform duration-250 ease-out ${
                    isItemHovered ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </span>
            </div>

            <span
              aria-hidden="true"
              className="text-zinc-700/80 text-lg font-light select-none"
            >
              ·
            </span>
          </div>
        );
      })}
    </div>
  );

  if (reducedMotion) {
    return (
      <div className="w-full overflow-x-auto px-5 sm:px-8">
        {renderTrack('static', false)}
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-hidden select-none"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
      }}
    >
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        {renderTrack('a', false)}
        {renderTrack('b', true)}
      </motion.div>
    </div>
  );
}

export default function CapabilitiesSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <div className="dark w-full py-14 sm:py-20 lg:py-24 overflow-x-clip">
      {/* Centered Editorial Heading */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 text-center space-y-2">
        <TextReveal
          as="h2"
          id="tech-stack-heading"
          duration={0.78}
          className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-[-0.025em] leading-[1.12] text-white"
        >
          Tech Stack
        </TextReveal>
        <TextReveal
          as="p"
          delay={0.1}
          stagger={0.075}
          duration={0.74}
          className="text-sm sm:text-[15px] text-zinc-400 max-w-lg mx-auto leading-relaxed"
        >
          Languages, frameworks, and tools I use day to day.
        </TextReveal>
      </div>

      {/* Triple Unboxed Editorial Counter-Gliding Ribbons */}
      <div className="mt-10 sm:mt-14 border-y border-zinc-800/80 divide-y divide-zinc-800/80">
        <EditorialRibbon
          items={ROW_ONE_TECH}
          direction={1}
          baseSpeedPercentPerSec={1.35}
          reducedMotion={shouldReduceMotion}
        />
        <EditorialRibbon
          items={ROW_TWO_TECH}
          direction={-1}
          baseSpeedPercentPerSec={1.15}
          reducedMotion={shouldReduceMotion}
        />
        <EditorialRibbon
          items={ROW_THREE_TECH}
          direction={1}
          baseSpeedPercentPerSec={1.1}
          reducedMotion={shouldReduceMotion}
        />
      </div>
    </div>
  );
}
