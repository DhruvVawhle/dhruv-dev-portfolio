import AboutPhotoSpread from './AboutPhotoSpread';
import { YouCanScroll, type ScrollVerbItem } from './ui/you-can-scroll';
import { TextReveal } from './ui/text-reveal';

const ABOUT_VERBS: ScrollVerbItem[] = [
  {
    word: 'build.',
    tag: 'Web engineering',
    detail: 'TypeScript, React, Next.js, and Python apps from schema to deployment.',
  },
  {
    word: 'guard.',
    tag: 'AI security',
    detail: 'Proxy checks catching prompt injections and PII leaks in under 15ms.',
  },
  {
    word: 'train.',
    tag: 'Computer vision',
    detail: 'PyTorch CNNs reaching 94.75% accuracy across 1,600 brain MRI scans.',
  },
  {
    word: 'explain.',
    tag: 'Interpretability',
    detail: 'Grad-CAM and LIME views so model predictions can be inspected clearly.',
  },
  {
    word: 'forecast.',
    tag: 'Time-series data',
    detail: 'ARIMA price trends trained on 18,300+ AGMARKNET mandi records.',
  },
  {
    word: 'localize.',
    tag: 'Regional UI',
    detail: 'Voice and search across English, Hindi, Marathi, and 8 regional languages.',
  },
  {
    word: 'trim.',
    tag: 'Frontend speed',
    detail: 'Code splitting that cut KrishiSaathi’s bundle by 69% to 900 KB.',
  },
  {
    word: 'test.',
    tag: 'Quality assurance',
    detail: '150+ hours of mobile QA paired with 69 automated pytest checks.',
  },
  {
    word: 'ship.',
    tag: 'Mumbai, India',
    detail: 'Practical software built for real users—from hackathons to live products.',
  },
];

export default function AboutSection() {
  return (
    <div className="w-full py-14 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-10 sm:mb-12">
          <TextReveal
            as="h2"
            id="about-heading"
            duration={0.78}
            className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold tracking-[-0.025em] leading-[1.12] text-zinc-950 dark:text-zinc-50"
          >
            About
          </TextReveal>
          <TextReveal
            as="p"
            delay={0.1}
            stagger={0.075}
            duration={0.74}
            className="text-[15px] sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed"
          >
            I’m Dhruv Vawhle, a final-year IT student in Mumbai. I build full-stack web apps, applied ML tools, and practical AI security systems.
          </TextReveal>
        </div>

        {/* Clean 3-Photo Editorial Spread */}
        <AboutPhotoSpread />

        {/* Transition into Refined Scroll-Driven Verb List */}
        <div className="mt-12 sm:mt-20 pt-10 sm:pt-16 border-t border-zinc-950/10 dark:border-white/10">
          <YouCanScroll
            prefix="I like to"
            items={ABOUT_VERBS}
            startHue={220}
            endHue={395}
          />
        </div>
      </div>
    </div>
  );
}
