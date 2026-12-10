export type PhotoOrientation = 'portrait' | 'landscape' | 'square';

export interface PortfolioPhoto {
  id: string;
  title: string;
  caption: string;
  context: string;
  alt: string;
  orientation: PhotoOrientation;
  width: number;
  height: number;
  focalPosition: string;
  sources: {
    avif?: string;
    webp?: string;
    fallback: string;
    original?: string;
  };
}

const MIME_MAP: Record<string, string> = {
  avif: 'image/avif',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  heic: 'image/heic',
  heif: 'image/heif',
  bmp: 'image/bmp',
};

export function getMimeTypeForSrc(src: string): string | undefined {
  const clean = src.split('?')[0]?.split('#')[0] ?? '';
  const ext = clean.slice(clean.lastIndexOf('.') + 1).toLowerCase();
  return MIME_MAP[ext];
}

export function getProjectImageSources(src?: string): {
  avif?: string;
  webp?: string;
  fallback: string;
} | null {
  if (!src) return null;
  if (src === '/assets/aistudio/image_93bf13d1.png') {
    return {
      avif: '/assets/images/promptshield-preview.avif',
      webp: '/assets/images/promptshield-preview.webp',
      fallback: src,
    };
  }
  if (src === '/assets/aistudio/image_fecd7c1e.png') {
    return {
      avif: '/assets/images/krishisaathi-preview.avif',
      webp: '/assets/images/krishisaathi-preview.webp',
      fallback: src,
    };
  }
  if (src === '/assets/aistudio/image_44d65733.png') {
    return {
      avif: '/assets/images/cinevault-preview.avif',
      webp: '/assets/images/cinevault-preview.webp',
      fallback: src,
    };
  }
  if (src === '/assets/aistudio/image_caa8598b.png') {
    return {
      avif: '/assets/images/medtalk-preview.avif',
      webp: '/assets/images/medtalk-preview.webp',
      fallback: src,
    };
  }
  if (src === '/assets/aistudio/image_f46a12b3.png') {
    return {
      webp: '/assets/images/campusai-preview.webp',
      fallback: src,
    };
  }
  if (src === '/assets/aistudio/image_712f958e.png') {
    return {
      webp: '/assets/images/braintumor-preview.webp',
      fallback: src,
    };
  }
  if (src.startsWith('/assets/images/') && src.endsWith('.jpg')) {
    const base = src.slice(0, -4);
    return {
      avif: `${base}.avif`,
      webp: `${base}.webp`,
      fallback: src,
    };
  }
  return { fallback: src };
}

export const HERO_PHOTO: PortfolioPhoto = {
  id: 'dhruv-portrait',
  title: 'Dhruv Vawhle',
  caption: 'Mumbai, India',
  context: 'Software Engineer · B.Tech IT (Honors in Data Science)',
  alt: 'Close-up portrait of Dhruv Vawhle smiling in a black hoodie against a warm wood-slat wall',
  orientation: 'portrait',
  width: 750,
  height: 1000,
  focalPosition: '50% 20%',
  sources: {
    avif: '/assets/photos/dhruv-portrait.avif',
    webp: '/assets/photos/dhruv-portrait.webp',
    fallback: '/assets/photos/dhruv-portrait.jpg',
    original: '/assets/aistudio/20251019_215240_7ae90cb2.jpg',
  },
};

export const ABOUT_PHOTOS: PortfolioPhoto[] = [
  {
    id: 'dhruv-boat',
    title: 'Out on the water',
    caption: 'Away from the keyboard',
    context: 'Weekend boat ride',
    alt: 'Dhruv Vawhle smiling outdoors on a boat across sunlit water wearing a cap and life vest',
    orientation: 'landscape',
    width: 1000,
    height: 750,
    focalPosition: '50% 38%',
    sources: {
      avif: '/assets/photos/dhruv-boat.avif',
      webp: '/assets/photos/dhruv-boat.webp',
      fallback: '/assets/photos/dhruv-boat.jpg',
      original: '/assets/aistudio/IMG_5913_4f19831d.HEIC',
    },
  },
  {
    id: 'dhruv-marble',
    title: 'Off-duty',
    caption: 'Mumbai',
    context: 'Evening out',
    alt: 'Full-body portrait of Dhruv Vawhle standing against a cream marble wall in a black top and white jeans',
    orientation: 'portrait',
    width: 750,
    height: 1000,
    focalPosition: '50% 18%',
    sources: {
      avif: '/assets/photos/dhruv-marble.avif',
      webp: '/assets/photos/dhruv-marble.webp',
      fallback: '/assets/photos/dhruv-marble.jpg',
      original: '/assets/aistudio/IMG-20251020-WA0069_d6bb936e.jpg',
    },
  },
  {
    id: 'dhruv-sandstone',
    title: 'On the road',
    caption: 'Exploring carved sandstone architecture',
    context: 'Travel snapshot',
    alt: 'Dhruv Vawhle smiling in sunglasses and cap in front of a carved pink sandstone relief wall',
    orientation: 'portrait',
    width: 750,
    height: 1000,
    focalPosition: '58% 42%',
    sources: {
      avif: '/assets/photos/dhruv-sandstone.avif',
      webp: '/assets/photos/dhruv-sandstone.webp',
      fallback: '/assets/photos/dhruv-sandstone.jpg',
      original: '/assets/aistudio/IMG_5836_36b3770c.HEIC',
    },
  },
];
