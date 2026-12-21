export interface TechIconMeta {
  logoUrl?: string;
  invertOnDark?: boolean;
  iconKey?: string;
}

const TECH_ICON_BASE = '/assets/tech-icons';

export function getProjectTechIcon(tech: string): TechIconMeta | null {
  const key = tech.toLowerCase();
  if (key.includes('next.js'))
    return { logoUrl: `${TECH_ICON_BASE}/nextjs.svg`, invertOnDark: true };
  if (key.includes('typescript'))
    return { logoUrl: `${TECH_ICON_BASE}/typescript.svg` };
  if (key.includes('javascript'))
    return { logoUrl: `${TECH_ICON_BASE}/javascript.svg` };
  if (key.includes('tailwind'))
    return { logoUrl: `${TECH_ICON_BASE}/tailwindcss.svg` };
  if (key.includes('react'))
    return { logoUrl: `${TECH_ICON_BASE}/react.svg` };
  if (key.includes('node.js'))
    return { logoUrl: `${TECH_ICON_BASE}/nodejs.svg` };
  if (key.includes('express'))
    return { logoUrl: `${TECH_ICON_BASE}/express.svg`, invertOnDark: true };
  if (key.includes('firebase'))
    return { logoUrl: `${TECH_ICON_BASE}/firebase.svg` };
  if (key.includes('mongodb'))
    return { logoUrl: `${TECH_ICON_BASE}/mongodb.svg` };
  if (key.includes('sqlite'))
    return { logoUrl: `${TECH_ICON_BASE}/sqlite.svg` };
  if (key.includes('upstash'))
    return { logoUrl: `${TECH_ICON_BASE}/upstash.svg` };
  if (key.includes('fastapi'))
    return { logoUrl: `${TECH_ICON_BASE}/fastapi.svg` };
  if (key.includes('flask'))
    return { logoUrl: `${TECH_ICON_BASE}/flask.svg`, invertOnDark: true };
  if (key.includes('pytorch') || key.includes('torchvision'))
    return { logoUrl: `${TECH_ICON_BASE}/pytorch.svg` };
  if (key.includes('streamlit'))
    return { logoUrl: `${TECH_ICON_BASE}/streamlit.svg` };
  if (key.includes('scikit'))
    return { logoUrl: `${TECH_ICON_BASE}/scikitlearn.svg` };
  if (key.includes('python'))
    return { logoUrl: `${TECH_ICON_BASE}/python.svg` };
  if (key.includes('groq'))
    return { logoUrl: `${TECH_ICON_BASE}/groq.svg` };
  if (key.includes('gemini'))
    return { logoUrl: `${TECH_ICON_BASE}/gemini.svg` };
  if (key.includes('google cloud') || key.includes('gcp'))
    return { logoUrl: `${TECH_ICON_BASE}/googlecloud.svg` };
  if (key.includes('razorpay'))
    return { logoUrl: `${TECH_ICON_BASE}/razorpay.svg` };
  if (key.includes('arima')) return { iconKey: 'ARIMA Forecasting' };
  if (key.includes('rest api')) return { iconKey: 'REST APIs' };
  return null;
}
