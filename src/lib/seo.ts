import type { Metadata } from 'next';
import {
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { CERTIFICATES } from '../data/certificatesData';

export const SITE_LAST_MODIFIED = '2026-12-10T00:00:00.000Z';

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
  const canonicalUrl = `${siteUrl}/`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: SITE_TITLE,
      template: '%s | Dhruv Vawhle',
    },
    description: SITE_DESCRIPTION,
    applicationName: 'Dhruv Vawhle Portfolio',
    authors: [{ name: PROFILE.name, url: canonicalUrl }],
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
      canonical: canonicalUrl,
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
        { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      shortcut: '/favicon.ico',
      apple: [
        { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      ],
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: PROFILE.name,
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
    ...(process.env.GOOGLE_SITE_VERIFICATION ||
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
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

export function buildProjectMetadata(project: ProjectItem): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/projects/${project.id}`;
  const description = `${project.shortSummary} Built by ${PROFILE.name} with ${project.technologies.slice(0, 4).join(', ')}.`;
  const ogImage =
    project.image || '/assets/images/hero_editorial_workspace_1796328699580.jpg';

  return {
    title: `${project.title} — ${project.subtitle}`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: PROFILE.name,
      title: `${project.title} — ${project.subtitle} | Dhruv Vawhle`,
      description,
      images: [
        {
          url: ogImage,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — ${project.subtitle}`,
      description,
      images: [{ url: ogImage, alt: project.imageAlt }],
    },
  };
}

export function buildProjectStructuredData(project: ProjectItem) {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/projects/${project.id}`;
  const personId = `${siteUrl}/#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${siteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Work',
            item: `${siteUrl}/#work`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'SoftwareSourceCode',
        '@id': `${canonicalUrl}#software`,
        name: project.title,
        alternateName: project.subtitle,
        description: project.description,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        codeRepository: project.githubRepository,
        ...(project.liveDemo ? { sameAs: project.liveDemo } : {}),
        ...(project.image ? { image: `${siteUrl}${project.image}` } : {}),
        programmingLanguage: project.technologies,
        applicationCategory: project.category,
        dateModified: SITE_LAST_MODIFIED,
        author: {
          '@type': 'Person',
          '@id': personId,
          name: PROFILE.name,
          url: `${siteUrl}/`,
        },
      },
    ],
  };
}

/**
 * Schema.org JSON-LD Knowledge Graph strictly aligned with visible page content:
 * - WebSite, ProfilePage, Person, and ItemList of SoftwareSourceCode case studies.
 */
export function buildStructuredDataGraph() {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/`;

  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const profilePageId = `${siteUrl}/#profilepage`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: canonicalUrl,
        name: PROFILE.name,
        alternateName: ['Dhruv Vawhle Portfolio', 'dhruvvawhle.vercel.app'],
        description: SITE_DESCRIPTION,
        inLanguage: 'en-IN',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: canonicalUrl,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        dateCreated: '2025-11-01T00:00:00.000Z',
        dateModified: SITE_LAST_MODIFIED,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
        about: { '@id': personId },
        primaryImageOfPage: `${siteUrl}/assets/images/hero_editorial_workspace_1796328699580.jpg`,
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PROFILE.name,
        url: canonicalUrl,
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
          url: `${siteUrl}/projects/${project.id}`,
          item: {
            '@type': 'SoftwareSourceCode',
            name: project.title,
            alternateName: project.subtitle,
            description: project.shortSummary,
            url: `${siteUrl}/projects/${project.id}`,
            codeRepository: project.githubRepository,
            programmingLanguage: project.technologies.slice(0, 6),
            author: { '@id': personId },
            applicationCategory: project.category,
          },
        })),
      },
    ],
  };
}
