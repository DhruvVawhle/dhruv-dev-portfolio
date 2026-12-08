import { NextResponse } from 'next/server';
import {
  EXPERIENCES,
  HACKATHONS,
  PROFILE,
  PROJECTS,
} from '../../../data/portfolioData';
import { CERTIFICATES } from '../../../data/certificatesData';
import { getSiteUrl } from '../../../lib/seo';

export const dynamic = 'force-static';

export async function GET() {
  const siteUrl = getSiteUrl();

  return NextResponse.json(
    {
      schema: 'https://schema.org/Person',
      url: siteUrl,
      name: PROFILE.name,
      role: 'Full-Stack Web Developer & AI/ML Engineer',
      location: 'Mumbai, Maharashtra, India',
      email: PROFILE.email,
      links: PROFILE.links,
      projects: PROJECTS.map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.subtitle,
        category: p.category,
        duration: p.duration,
        status: p.status,
        summary: p.shortSummary,
        technologies: p.technologies,
        githubRepository: p.githubRepository,
        liveDemo: p.liveDemo ?? null,
        copyrightCert: p.copyrightCert ?? null,
      })),
      experience: EXPERIENCES.map((e) => ({
        id: e.id,
        company: e.company,
        role: e.role,
        duration: e.duration,
        location: e.location,
        technologies: e.technologies,
      })),
      hackathons: HACKATHONS.map((h) => ({
        id: h.id,
        name: h.name,
        recognition: h.recognition,
        organizer: h.organizer,
        date: h.date,
        techStack: h.techStack,
      })),
      credentialsCount: CERTIFICATES.length,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    },
  );
}
