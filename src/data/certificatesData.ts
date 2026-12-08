export type CertificateCategory = 'Certification' | 'Internship' | 'Hackathon';

export type CertificateImageSources = {
  avif?: string;
  webp?: string;
  fallback: string;
};

export type CertificateAsset =
  | {
      id: string;
      label: string;
      kind: 'image';
      width: number;
      height: number;
      alt: string;
      sources: CertificateImageSources;
    }
  | {
      id: string;
      label: string;
      kind: 'pdf';
      url: string;
      pages?: number;
      alt: string;
    };

export interface CertificateRecord {
  id: string;
  title: string;
  shortName: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  subtitle?: string;
  formatTag?: string;
  verifyUrl?: string | null;
  credentialCode?: string | null;
  assets: CertificateAsset[];
}

const MIME_BY_EXT: Record<string, string> = {
  avif: 'image/avif',
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
};

export function getCertificateMimeType(url: string): string | undefined {
  const clean = url.split('?')[0]?.split('#')[0] ?? '';
  const ext = clean.slice(clean.lastIndexOf('.') + 1).toLowerCase();
  return MIME_BY_EXT[ext];
}

export const CERTIFICATES: CertificateRecord[] = [
  // ---- Certifications (AI & Software IP, Google Cloud, Data & Python) ----
  {
    id: 'krishi-copyright',
    title: 'KrishiSaathi – The Farmer’s Guide (Software Copyright Registration)',
    shortName: 'KrishiSaathi Copyright',
    issuer: 'Govt. of India · Copyright Office',
    date: 'Oct 2026',
    category: 'Certification',
    subtitle: 'Registered Copyright · SW-2026024057',
    formatTag: 'Image + PDF',
    credentialCode: 'SW-2026024057',
    verifyUrl:
      'https://www.copyright.gov.in/CopyrightROC_Details.aspx?Diary_No=297co06zxeS95LxF0B6+7Q%3d%3d&Roc_No=3Y7Lsh3p&Id=LQw9gNfDp3hsL7Y3',
    assets: [
      {
        id: 'krishi-copyright-preview',
        label: 'Copyright Certificate',
        kind: 'image',
        width: 985,
        height: 1600,
        alt: 'Government of India Copyright Office Registration Certificate SW-2026024057 for KrishiSaathi - The Farmer’s Guide',
        sources: {
          avif: '/assets/certificates/krishi-copyright-preview.avif',
          webp: '/assets/certificates/krishi-copyright-preview.webp',
          fallback: '/assets/certificates/krishi-copyright-preview.jpg',
        },
      },
      {
        id: 'krishi-copyright-pdf',
        label: 'Official 2-Page PDF',
        kind: 'pdf',
        url: '/assets/aistudio/KrishiSaathi_Copyright_Certificate__1__1cd08ab9.pdf',
        pages: 2,
        alt: 'Government of India Copyright Office Registration Certificate SW-2026024057 for KrishiSaathi - The Farmer’s Guide (2-page PDF)',
      },
    ],
  },
  {
    id: 'claude-code',
    title: 'Claude Academy: Claude Code in Action',
    shortName: 'Claude Code in Action',
    issuer: 'Anthropic · Claude Academy',
    date: 'Nov 2026',
    category: 'Certification',
    subtitle: 'Course Completion Badge',
    formatTag: 'Image',
    credentialCode: '3a65b7934e8d1c6314ee0e439738fdb2',
    verifyUrl: 'https://academy.claude.com/verify/3a65b7934e8d1c6314ee0e439738fdb2',
    assets: [
      {
        id: 'claude-code-img',
        label: 'Completion Badge',
        kind: 'image',
        width: 1600,
        height: 1172,
        alt: 'Claude Academy course completion badge for Claude Code in Action presented to Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/claude-code-in-action.avif',
          webp: '/assets/certificates/claude-code-in-action.webp',
          fallback: '/assets/certificates/claude-code-in-action.png',
        },
      },
    ],
  },
  {
    id: 'ibm-granite',
    title: 'Summarizing Data Using IBM Granite',
    shortName: 'IBM Granite Summarization',
    issuer: 'IBM SkillsBuild',
    date: 'Nov 2026',
    category: 'Certification',
    subtitle: 'IBM SkillsBuild Digital Sticker',
    formatTag: 'Image',
    assets: [
      {
        id: 'ibm-granite-sticker',
        label: 'Digital Sticker',
        kind: 'image',
        width: 1600,
        height: 1600,
        alt: 'IBM SkillsBuild digital sticker for Summarizing Data Using IBM Granite',
        sources: {
          avif: '/assets/certificates/ibm-granite-summarizing-data.avif',
          webp: '/assets/certificates/ibm-granite-summarizing-data.webp',
          fallback: '/assets/certificates/ibm-granite-summarizing-data.png',
        },
      },
    ],
  },
  {
    id: 'nxtwave-ai',
    title: 'AI for Students: Build Your Own Generative AI Model',
    shortName: 'Generative AI Workshop',
    issuer: 'NxtWave',
    date: 'Aug 2025',
    category: 'Certification',
    subtitle: 'Generative AI Workshop · 16 Aug 2025',
    formatTag: 'Image',
    credentialCode: null,
    verifyUrl: 'https://www.nxtwave.in/',
    assets: [
      {
        id: 'nxtwave-ai-png',
        label: 'Certificate of Completion',
        kind: 'image',
        width: 1652,
        height: 1190,
        alt: 'NxtWave Certificate of Completion for AI for Students: Build Your Own Generative AI Model awarded to Dhruv Vawhle on August 16, 2025',
        sources: {
          fallback: '/assets/aistudio/AI_NXTWAVE_1ac0e1e1.png',
        },
      },
    ],
  },
  {
    id: 'gcp-ai-sec',
    title: 'Introduction to Security in the World of AI',
    shortName: 'Security in the World of AI',
    issuer: 'Google Cloud',
    date: 'Jan 2026',
    category: 'Certification',
    subtitle: 'Google Cloud Completion Badge',
    formatTag: 'Image',
    verifyUrl:
      'https://www.skills.google/public_profiles/f2ebe9f4-180d-4465-83f9-221e26fc3fff/badges/21534379',
    assets: [
      {
        id: 'gcp-ai-sec-badge',
        label: 'Completion Badge',
        kind: 'image',
        width: 664,
        height: 590,
        alt: 'Google Cloud completion badge for Introduction to Security in the World of AI',
        sources: {
          avif: '/assets/certificates/gcp-ai-security-badge.avif',
          webp: '/assets/certificates/gcp-ai-security-badge.webp',
          fallback: '/assets/certificates/gcp-ai-security-badge.png',
        },
      },
    ],
  },
  {
    id: 'gcp-data',
    title: 'Exploring Data Transformation with Google Cloud',
    shortName: 'Data Transformation (GCP)',
    issuer: 'Google Cloud · Simplilearn',
    date: 'Aug 2025',
    category: 'Certification',
    subtitle: 'Certificate & Completion Badge',
    formatTag: '2 Images',
    credentialCode: '8746650',
    verifyUrl:
      'https://www.skills.google/public_profiles/f2ebe9f4-180d-4465-83f9-221e26fc3fff/badges/17319358',
    assets: [
      {
        id: 'gcp-data-declaration',
        label: 'Declaration of Completion',
        kind: 'image',
        width: 1600,
        height: 1131,
        alt: 'Simplilearn SkillUP and Google Cloud Declaration of Completion for Exploring Data Transformation with Google Cloud awarded to Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/gcp-data-transformation-declaration.avif',
          webp: '/assets/certificates/gcp-data-transformation-declaration.webp',
          fallback: '/assets/certificates/gcp-data-transformation-declaration.png',
        },
      },
      {
        id: 'gcp-data-badge',
        label: 'Completion Badge',
        kind: 'image',
        width: 685,
        height: 585,
        alt: 'Google Cloud completion badge for Exploring Data Transformation with Google Cloud',
        sources: {
          avif: '/assets/certificates/gcp-data-transformation-badge.avif',
          webp: '/assets/certificates/gcp-data-transformation-badge.webp',
          fallback: '/assets/certificates/gcp-data-transformation-badge.png',
        },
      },
    ],
  },
  {
    id: 'gcp-genai',
    title: 'Introduction to Generative AI',
    shortName: 'Intro to Generative AI',
    issuer: 'Google Cloud',
    date: 'Jan 2025',
    category: 'Certification',
    subtitle: 'Google Cloud Completion Badge',
    formatTag: 'Image',
    verifyUrl:
      'https://www.skills.google/public_profiles/f2ebe9f4-180d-4465-83f9-221e26fc3fff/badges/13721020',
    assets: [
      {
        id: 'gcp-genai-badge',
        label: 'Completion Badge',
        kind: 'image',
        width: 666,
        height: 587,
        alt: 'Google Cloud completion badge for Introduction to Generative AI',
        sources: {
          avif: '/assets/certificates/gcp-intro-genai-badge.avif',
          webp: '/assets/certificates/gcp-intro-genai-badge.webp',
          fallback: '/assets/certificates/gcp-intro-genai-badge.png',
        },
      },
    ],
  },
  {
    id: 'edunet-ai',
    title: 'Foundation Course on Green Skills & Artificial Intelligence',
    shortName: 'Green Skills & AI',
    issuer: 'Edunet · AICTE · Shell',
    date: 'Jan 2026',
    category: 'Certification',
    subtitle: 'Skills4Future Program',
    formatTag: 'Image',
    credentialCode: 'S4F25_207620',
    verifyUrl: 'https://edunetfoundation.org/',
    assets: [
      {
        id: 'edunet-ai-img',
        label: 'Certificate of Completion',
        kind: 'image',
        width: 1600,
        height: 1131,
        alt: 'Edunet Foundation, AICTE, and Shell Certificate of Completion on Green Skills and Artificial Intelligence awarded to Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/edunet-green-skills-ai.avif',
          webp: '/assets/certificates/edunet-green-skills-ai.webp',
          fallback: '/assets/certificates/edunet-green-skills-ai.png',
        },
      },
    ],
  },
  {
    id: 'pyverse-py',
    title: 'Pyverse — Application Creation Using Python',
    shortName: 'Pyverse Python Apps',
    issuer: 'SLRTCE · Dept. of IT',
    date: 'Jul 2025',
    category: 'Certification',
    subtitle: 'Add-On Course · 16–28 Jun 2025',
    formatTag: 'Image',
    assets: [
      {
        id: 'pyverse-py-img',
        label: 'Course Certificate',
        kind: 'image',
        width: 1600,
        height: 1133,
        alt: 'Shree L. R. Tiwari College of Engineering Pyverse Application Creation Using Python certificate awarded to Mr. Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/slrtce-pyverse-python.avif',
          webp: '/assets/certificates/slrtce-pyverse-python.webp',
          fallback: '/assets/certificates/slrtce-pyverse-python.png',
        },
      },
    ],
  },
  {
    id: 'infosys-py',
    title: 'Basics of Python',
    shortName: 'Basics of Python',
    issuer: 'Infosys Springboard',
    date: 'Jan 2025',
    category: 'Certification',
    subtitle: 'Course Completion Certificate',
    formatTag: 'Image',
    verifyUrl: 'https://verify.onwingspan.com/',
    assets: [
      {
        id: 'infosys-py-img',
        label: 'Course Completion Certificate',
        kind: 'image',
        width: 1600,
        height: 1131,
        alt: 'Infosys Springboard Basics of Python Course Completion Certificate awarded to Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/infosys-basics-of-python.avif',
          webp: '/assets/certificates/infosys-basics-of-python.webp',
          fallback: '/assets/certificates/infosys-basics-of-python.png',
        },
      },
    ],
  },
  {
    id: 'cisco-ds',
    title: 'Introduction to Data Science',
    shortName: 'Intro to Data Science',
    issuer: 'Cisco Networking Academy',
    date: 'Aug 2025',
    category: 'Certification',
    subtitle: 'Certificate & Course Completion',
    formatTag: '2 Images',
    verifyUrl: 'https://www.netacad.com/',
    assets: [
      {
        id: 'cisco-ds-cert',
        label: 'Official Certificate',
        kind: 'image',
        width: 1600,
        height: 1084,
        alt: 'Cisco Networking Academy Introduction to Data Science certificate awarded to Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/cisco-intro-data-science-cert.avif',
          webp: '/assets/certificates/cisco-intro-data-science-cert.webp',
          fallback: '/assets/certificates/cisco-intro-data-science-cert.jpg',
        },
      },
      {
        id: 'cisco-ds-letter',
        label: 'Course Completion',
        kind: 'image',
        width: 1600,
        height: 1236,
        alt: 'Cisco Networking Academy Certificate of Course Completion in Introduction to Data Science for Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/cisco-intro-data-science-completion.avif',
          webp: '/assets/certificates/cisco-intro-data-science-completion.webp',
          fallback: '/assets/certificates/cisco-intro-data-science-completion.jpg',
        },
      },
    ],
  },

  // ---- Internship Completion Certificates ----
  {
    id: 'pram-educate-internship',
    title: 'Technical & Functional Testing Internship Certificate',
    shortName: 'PRAM Educate Internship',
    issuer: 'PRAM Platform · PRAM Educate',
    date: 'Oct 2026',
    category: 'Internship',
    subtitle: '150+ Hours OJT · 06 Aug – 05 Oct 2026 · PRAM Edu Mobile App',
    formatTag: 'Image',
    credentialCode: 'ST29068',
    assets: [
      {
        id: 'pram-educate-cert-img',
        label: 'Internship Certificate',
        kind: 'image',
        width: 1081,
        height: 1600,
        alt: 'PRAM Platform Internship Certificate (PRAM ID ST29068) awarded to Dhruv Vawhle for completing over 150 hours of On-The-Job training in Technical and Functional Testing of the PRAM Edu Mobile App from 06 Aug 2026 to 05 Oct 2026',
        sources: {
          avif: '/assets/certificates/pram-educate-internship.avif',
          webp: '/assets/certificates/pram-educate-internship.webp',
          fallback: '/assets/certificates/pram-educate-internship.jpg',
        },
      },
    ],
  },
  {
    id: 'codsoft-internship',
    title: 'Web Development Internship Certificate',
    shortName: 'CodSoft Internship',
    issuer: 'CodSoft',
    date: 'Jan 2026',
    category: 'Internship',
    subtitle: '4-Week Virtual Internship · Dec 2025 – Jan 2026',
    formatTag: 'Image',
    credentialCode: '682e1a7',
    assets: [
      {
        id: 'codsoft-img',
        label: 'Internship Completion Certificate',
        kind: 'image',
        width: 1600,
        height: 1125,
        alt: 'CodSoft 4-week Web Development Virtual Internship Certificate of Completion awarded to Dhruv Vawhle',
        sources: {
          avif: '/assets/certificates/codsoft-web-internship.avif',
          webp: '/assets/certificates/codsoft-web-internship.webp',
          fallback: '/assets/certificates/codsoft-web-internship.png',
        },
      },
    ],
  },
  {
    id: 'compozent-internship',
    title: 'Software Developer Engineer (Web) Internship',
    shortName: 'Compozent SDE Internship',
    issuer: 'Compozent',
    date: 'Jan 2025',
    category: 'Internship',
    subtitle: 'Dec 2024 – Jan 2025 · HR Recognition',
    formatTag: 'Image',
    credentialCode: 'CZT240100 F.R.',
    assets: [
      {
        id: 'compozent-cert',
        label: 'Certificate of Internship',
        kind: 'image',
        width: 1600,
        height: 1131,
        alt: 'Compozent Certificate of Internship for Dhruv R Vawhle as Software Developer Engineer (Web) Intern',
        sources: {
          avif: '/assets/certificates/compozent-sde-internship.avif',
          webp: '/assets/certificates/compozent-sde-internship.webp',
          fallback: '/assets/certificates/compozent-sde-internship.png',
        },
      },
    ],
  },

  // ---- Hackathon Certificates ----
  {
    id: 'analytrix-hackathon',
    title: 'Analytrix’26 Datathon Certificate',
    shortName: 'Analytrix’26 Datathon',
    issuer: 'TCET · Society for Data Science (S4DS)',
    date: 'Feb 2026',
    category: 'Hackathon',
    subtitle: 'Top 15–20 Teams · Team C72 · 06 Feb 2026',
    formatTag: 'Image',
    assets: [
      {
        id: 'analytrix-cert',
        label: 'Datathon Certificate',
        kind: 'image',
        width: 1600,
        height: 1200,
        alt: 'Analytrix’26 Datathon Certificate of Participation presented to Dhruv Vawhle (C72) at Thakur College of Engineering and Technology',
        sources: {
          avif: '/assets/certificates/analytrix-26-datathon.avif',
          webp: '/assets/certificates/analytrix-26-datathon.webp',
          fallback: '/assets/certificates/analytrix-26-datathon.jpg',
        },
      },
    ],
  },
  {
    id: 'medimitra-hackathon',
    title: 'Smart India Hackathon 2025 — MediMitra Nomination Letter',
    shortName: 'SIH 2025 MediMitra',
    issuer: 'Shree L. R. Tiwari College of Engineering · SIH 2025',
    date: 'Sep 2025',
    category: 'Hackathon',
    subtitle: 'Team MediMitra · Ref. SLRTCE/RND/2025-26/42',
    formatTag: 'Image',
    credentialCode: 'SLRTCE/RND/2025-26/42',
    assets: [
      {
        id: 'medimitra-nomination-img',
        label: 'SIH 2025 Nomination Letter',
        kind: 'image',
        width: 1154,
        height: 1600,
        alt: 'Shree L. R. Tiwari College of Engineering Smart India Hackathon 2025 official nomination letter (Ref. SLRTCE/RND/2025-26/42) for Team MediMitra led by Dhruv Rajesh Vawhle, with team emails and phone numbers blurred for privacy',
        sources: {
          avif: '/assets/certificates/sih-2025-medimitra-nomination.avif',
          webp: '/assets/certificates/sih-2025-medimitra-nomination.webp',
          fallback: '/assets/certificates/sih-2025-medimitra-nomination.jpg',
        },
      },
    ],
  },
  {
    id: 'edith-hackathon',
    title: 'Edith – AI Agent Buildathon',
    shortName: 'Edith – AI Agent Buildathon',
    issuer: 'Technium (SLRTCE) · Unstop',
    date: '2025',
    category: 'Hackathon',
    subtitle: 'Team Fantastic Four · 12-Hour Buildathon',
    formatTag: 'Image',
    assets: [
      {
        id: 'edith-cert',
        label: 'Buildathon Certificate',
        kind: 'image',
        width: 1600,
        height: 1094,
        alt: 'Edith – AI Agent Buildathon Certificate of Participation awarded to Dhruv Vawhle as Team Fantastic Four organized by Technium SLRTCE on Unstop',
        sources: {
          avif: '/assets/certificates/edith-ai-buildathon.avif',
          webp: '/assets/certificates/edith-ai-buildathon.webp',
          fallback: '/assets/certificates/edith-ai-buildathon.jpg',
        },
      },
    ],
  },
];

export const CERTIFICATE_BY_ID: Record<string, CertificateRecord> =
  Object.fromEntries(CERTIFICATES.map((cert) => [cert.id, cert]));

export function getCertificateById(
  id: string | null | undefined,
): CertificateRecord | null {
  if (!id) return null;
  return CERTIFICATE_BY_ID[id] ?? null;
}
