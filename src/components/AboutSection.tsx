import AboutPhotoSpread from './AboutPhotoSpread';
import { YouCanScroll, type ScrollVerbItem } from './ui/you-can-scroll';
import { TextReveal } from './ui/text-reveal';

const ABOUT_VERBS: ScrollVerbItem[] = [
  {
    word: 'build.',
    tag: 'Web engineering',
    detail:
      'TypeScript, React, Next.js, and Python services taken from database schema to live deployment.',
  },
  {
    word: 'guard.',
    tag: 'AI security',
    detail:
      'Reverse-proxy checks that catch prompt injections and PII leaks in under 15ms before upstream LLM calls.',
  },
  {
    word: 'train.',
    tag: 'Computer vision',
    detail:
      'PyTorch CNNs reaching 94.75% test accuracy across 1,600 held-out axial brain MRI scans.',
  },
  {
    word: 'explain.',
    tag: 'Model interpretability',
    detail:
      'Grad-CAM image overlays and LIME word weights so predictions can be inspected instead of guessed.',
  },
  {
    word: 'forecast.',
    tag: 'Time-series data',
    detail:
      'ARIMA models trained on 18,300+ AGMARKNET mandi records to help farmers check local crop price trends.',
  },
  {
    word: 'localize.',
    tag: 'Regional interfaces',
    detail:
      'Voice and search flows across English, Hindi, Marathi, Hinglish, and eight regional languages.',
  },
  {
    word: 'trim.',
    tag: 'Frontend speed',
    detail:
      'Route-based code splitting that brought KrishiSaathi’s bundle down by 69%, from 2.9 MB to 900 KB.',
  },
  {
    word: 'test.',
    tag: 'Quality assurance',
    detail:
      '150+ hours of mobile QA paired with 69 automated pytest tests across services and UI flows.',
  },
  {
    word: 'ship.',
    tag: 'Mumbai, India',
    detail:
      'Practical software built for real users—from national and college hackathons to a copyrighted farm marketplace.',
  },
];

export default function AboutSection() {
  return (
    <div className="w-full py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-xl mx-auto space-y-2 mb-10 sm:mb-12">
          <TextReveal
            as="h2"
            id="about-heading"
            duration={0.78}
            className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold tracking-[-0.025em] leading-[1.12] text-zinc-950 dark:text-zinc-50"
          >
            About
          </TextReveal>
          <TextReveal
            as="p"
            delay={0.1}
            stagger={0.075}
            duration={0.74}
            className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed"
          >
            I’m Dhruv Vawhle, a final-year IT student in Mumbai. I build full-stack web apps, applied ML tools, and practical AI security systems.
          </TextReveal>
        </div>

        {/* Clean 3-Photo Editorial Spread */}
        <AboutPhotoSpread />

        {/* Transition into Refined Scroll-Driven Verb List */}
        <div className="mt-14 sm:mt-20 pt-12 sm:pt-16 border-t border-zinc-950/10 dark:border-white/10">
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
