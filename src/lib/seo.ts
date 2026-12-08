import type { Metadata } from 'next';
import {
  EXPERIENCES,
  HACKATHONS,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';
import { CERTIFICATES } from '../data/certificatesData';

export function getSiteUrl(): string {
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const raw =
    process.env.APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : 'https://dhruvvawhle.vercel.app');
  return raw.replace(/\/+$/, '');
}

export const SITE_TITLE = 'Dhruv Vawhle — Software Engineer Portfolio';
export const SITE_DESCRIPTION =
  'Explore full-stack web apps, applied ML, and AI security projects by Dhruv Vawhle, a software engineer in Mumbai. View case studies and credentials.';

export function buildRootMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SITE_TITLE,
      template: '%s | Dhruv Vawhle',
    },
    description: SITE_DESCRIPTION,
    applicationName: 'Dhruv Vawhle Portfolio',
    authors: [{ name: PROFILE.name, url: siteUrl }],
    creator: PROFILE.name,
    publisher: PROFILE.name,
    keywords: [
      'Dhruv Vawhle',
      'Software Engineer Mumbai',
      'Full-Stack Web Developer',
      'AI ML Engineer India',
      'Next.js Portfolio',
      'React TypeScript Developer',
      'PromptShield LLM Security',
      'KrishiSaathi ARIMA Forecasting',
      'Prompt Injection Defense',
      'Applied Machine Learning',
    ],
    alternates: {
      canonical: '/',
      types: {
        'text/plain': [{ url: '/llms.txt', title: 'LLM Profile' }],
      },
    },
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
      shortcut: '/favicon.svg',
      apple: [{ url: '/assets/photos/dhruv-portrait.jpg', type: 'image/jpeg' }],
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: siteUrl,
      siteName: 'Dhruv Vawhle — Software Engineer Portfolio',
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [
        {
          url: '/assets/images/hero_editorial_workspace_1796328699580.jpg',
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: 'Dhruv Vawhle — Full-Stack Web Developer and AI/ML Engineer Portfolio',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [
        {
          url: '/assets/images/hero_editorial_workspace_1796328699580.jpg',
          alt: 'Dhruv Vawhle — Full-Stack Web Developer and AI/ML Engineer Portfolio',
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...(process.env.GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google:
              process.env.GOOGLE_SITE_VERIFICATION ||
              process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
    category: 'technology',
  };
}

/**
 * Unified Schema.org JSON-LD Knowledge Graph for SEO, GEO, and AEO:
 * - Person (entity authority, Mumbai geo-location, skills, credentials, sameAs)
 * - WebSite & ProfilePage (linked to mainEntity)
 * - ItemList of SoftwareSourceCode / CreativeWork (all 6 projects)
 * - FAQPage (concise direct answers optimized for Answer & Generative Engines)
 */
export function buildStructuredDataGraph() {
  const siteUrl = getSiteUrl();

  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const profilePageId = `${siteUrl}/#profilepage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: 'en-IN',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: siteUrl,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        about: { '@id': personId },
        primaryImageOfPage: `${siteUrl}/assets/images/hero_editorial_workspace_1796328699580.jpg`,
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PROFILE.name,
        url: siteUrl,
        image: `${siteUrl}/assets/photos/dhruv-portrait.jpg`,
        email: `mailto:${PROFILE.email}`,
        jobTitle: 'Full-Stack Web Developer & AI/ML Engineer',
        description: SITE_DESCRIPTION,
        homeLocation: {
          '@type': 'Place',
          name: 'Mumbai, Maharashtra, India',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 19.076,
            longitude: 72.8777,
          },
        },
        sameAs: [
          PROFILE.links.github,
          PROFILE.links.linkedin,
          PROFILE.links.liveResume,
        ],
        knowsAbout: [
          'Full-Stack Web Development',
          'React.js',
          'Next.js',
          'TypeScript',
          'Python',
          'Node.js',
          'Machine Learning',
          'TensorFlow',
          'LLM Security',
          'Prompt Injection Defense',
          'OWASP LLM Top 10',
          'Google Cloud Platform',
          'ARIMA Time-Series Forecasting',
        ],
        hasCredential: CERTIFICATES.slice(0, 11).map((cert) => ({
          '@type': 'EducationalOccupationalCredential',
          name: cert.title,
          recognizedBy: {
            '@type': 'Organization',
            name: cert.issuer,
          },
          datePublished: cert.date,
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#projects`,
        name: 'Featured Software Engineering & AI Projects by Dhruv Vawhle',
        numberOfItems: PROJECTS.length,
        itemListElement: PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: project.title,
            alternateName: project.subtitle,
            description: project.shortSummary,
            codeRepository: project.githubRepository,
            ...(project.liveDemo ? { url: project.liveDemo } : {}),
            programmingLanguage: project.technologies.slice(0, 6),
            author: { '@id': personId },
            applicationCategory: project.category,
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who is Dhruv Vawhle and what does he specialize in?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Dhruv Vawhle is a Full-Stack Web Developer and AI/ML Engineer based in Mumbai, India. He builds production web applications with React, Next.js, TypeScript, Node.js, and Python alongside applied machine learning models and LLM security systems.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are Dhruv Vawhle’s flagship engineering projects?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Dhruv has built ${PROJECTS.length} featured projects including PromptShield (an OWASP LLM Top 10 prompt injection firewall), KrishiSaathi (a government-copyrighted AI agriculture platform with ARIMA mandi price forecasting), CampusAI (a smart campus kiosk and multi-agent RAG assistant), Brain Tumor Detection with Grad-CAM explainability, CineVault, and MedTalk.`,
            },
          },
          {
            '@type': 'Question',
            name: 'What internship and hackathon experience does Dhruv Vawhle have?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Dhruv completed ${EXPERIENCES.length} internships at PRAM Educate (Mobile QA Testing), Compozent (React & Node.js Web Development), and CodSoft (Web Development), and competed in ${HACKATHONS.length} hackathons including placing Top 15–20 at TCET Analytrix’26 Datathon, leading a 6-member Smart India Hackathon 2025 team for MediMitra, and building an AI agent at Technium SLRTCE.`,
            },
          },
          {
            '@type': 'Question',
            name: 'Is Dhruv Vawhle available for software engineering roles or collaborations?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Yes. Dhruv Vawhle is available for software engineering roles, full-stack development, and applied AI collaborations in Mumbai or remote, and can be reached at ${PROFILE.email}.`,
            },
          },
        ],
      },
    ],
  };
}
