import { useId } from 'react';

interface TechBrandIconProps {
  name: string;
  className?: string;
}

export default function TechBrandIcon({
  name,
  className = 'w-6 h-6',
}: TechBrandIconProps) {
  const uid = useId();
  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6S3 6.2 3 10.7s2.6 4.4 2.6 4.4h1.6v-2.1s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V4.5S17.1 2 11.9 2zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s3 .3 3-4.2-2.6-4.4-2.6-4.4h-1.6V11s.1 2.6-2.6 2.6H9.8s-2.5 0-2.5 2.4v3.5S6.9 22 12.1 22zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
          />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M10.7 12.5H8.5V19H6.7v-6.5H4.5V11h6.2v1.5zm1.4 4.8c.5.4 1.3.7 2.2.7 1.1 0 1.7-.4 1.7-1.1 0-.6-.4-.9-1.6-1.3-1.6-.5-2.5-1.2-2.5-2.5 0-1.5 1.2-2.4 3.1-2.4 1 0 1.8.2 2.3.5l-.5 1.4c-.4-.2-1-.4-1.8-.4-.9 0-1.4.4-1.4.9 0 .6.5.9 1.7 1.3 1.6.5 2.4 1.2 2.4 2.5 0 1.5-1.2 2.6-3.4 2.6-1.1 0-2.1-.3-2.7-.7l.5-1.5z"
          />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            fill="#18181B"
            d="M11.6 16.6c0 1.8-1.1 2.7-2.7 2.7-1.1 0-1.9-.5-2.4-1.3l1.3-.9c.3.5.6.8 1.1.8.6 0 .9-.3.9-1.2v-5.7h1.8v5.6zm2.2.5c.4.6 1.1 1 2 1 .8 0 1.4-.4 1.4-1 0-.6-.4-.9-1.5-1.3l-.6-.3c-1.5-.6-2.3-1.3-2.3-2.7 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2.1.4 2.7 1.4l-1.4.9c-.3-.5-.7-.8-1.3-.8-.6 0-1 .3-1 .8 0 .5.3.8 1.3 1.2l.6.3c1.7.7 2.6 1.4 2.6 2.9 0 1.7-1.3 2.6-3.1 2.6-1.7 0-2.8-.8-3.4-1.8l1.2-.8z"
          />
        </svg>
      );

    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <g fill="none" stroke="#0EA5E9" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'Next.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" className="fill-zinc-950 dark:fill-zinc-100" />
          <path
            d="M8.5 16.5V7.8l7.9 10.3M15.4 7.8v5.6"
            fill="none"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="stroke-white dark:stroke-zinc-950"
          />
        </svg>
      );

    case 'Vite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#646CFF" d="M21 4.2 12.5 20a.6.6 0 0 1-1 0L3 4.2c-.3-.5.2-1 .8-.9l8.2 1.5c.1 0 .3 0 .4 0l8-1.5c.6-.1 1 .4.6.9z" />
          <path fill="#FFD62E" d="M16.5 3.1 10.7 4.3a.3.3 0 0 0-.2.3l-.4 6c0 .2.2.4.4.3l1.6-.4c.2-.1.4.1.4.3l-.5 2.4c-.1.2.1.4.4.3l1-.3c.2-.1.4.1.4.3l-.8 3.6c-.1.3.3.4.5.2l.1-.1 4.9-9.7c.1-.2-.1-.5-.3-.4l-1.7.3c-.2 0-.4-.2-.3-.4l1.1-3.6c.1-.2-.1-.4-.4-.3z" />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z"
          />
        </svg>
      );

    case 'Framer Motion':
      // Official Motion / Framer Motion geometric ribbon mark
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#FFF312" d="M3 6.5 9.5 18h4L7 6.5H3z" />
          <path fill="#FF2B88" d="M12 6.5 18.5 18H15L8.5 6.5H12z" />
          <path fill="#0099FF" d="M16.5 6.5 21 14.5V6.5h-4.5z" />
        </svg>
      );

    case 'Web Speech API':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="9" y="3" width="6" height="10" rx="3" fill="#38BDF8" />
          <path
            d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4m-3.5 0h7"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'WebSockets':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6.5 8.5 3.5 12l3 3.5M17.5 8.5l3 3.5-3 3.5M8 12h8"
            fill="none"
            stroke="#34D399"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#34D399" />
        </svg>
      );

    case 'MERN Stack':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="7" cy="7" r="3.4" fill="#47A248" />
          <circle cx="17" cy="7" r="3.4" fill="#E4E4E7" />
          <circle cx="7" cy="17" r="3.4" fill="#0EA5E9" />
          <circle cx="17" cy="17" r="3.4" fill="#339933" />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#339933" d="M12 2.2 3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2z" />
          <path
            fill="#FFFFFF"
            d="M12 6.6 7.3 9.3v5.4L12 17.4l4.7-2.7V9.3L12 6.6zm0 2.1 2.9 1.7v3.3L12 15.3l-2.9-1.6v-3.3L12 8.7z"
          />
        </svg>
      );

    case 'Express.js':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#27272A" stroke="#52525B" strokeWidth="1" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill="#FAFAFA"
            aria-hidden="true"
            className="font-mono font-bold"
            style={{ fontSize: '9.5px' }}
          >
            ex
          </text>
        </svg>
      );

    case 'Flask':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M9 3h6M10 3v5.2L5.6 17a2.4 2.4 0 0 0 2.1 3.5h8.6a2.4 2.4 0 0 0 2.1-3.5L14 8.2V3"
            fill="none"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-zinc-900 dark:stroke-zinc-100"
          />
          <path
            d="M7.6 15.5h8.8"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="stroke-blue-600 dark:stroke-blue-400"
          />
        </svg>
      );

    case 'REST APIs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M8.5 5.5C6.8 5.5 6 6.4 6 8v2.4c0 .9-.6 1.6-1.5 1.6.9 0 1.5.7 1.5 1.6V16c0 1.6.8 2.5 2.5 2.5M15.5 5.5c1.7 0 2.5.9 2.5 2.5v2.4c0 .9.6 1.6 1.5 1.6-.9 0-1.5.7-1.5 1.6V16c0 1.6-.8 2.5-2.5 2.5"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="12" r="1.1" fill="#60A5FA" />
          <circle cx="12" cy="12" r="1.1" fill="#60A5FA" />
          <circle cx="14.5" cy="12" r="1.1" fill="#60A5FA" />
        </svg>
      );

    case 'Microservices':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4.5 7 7.3v5.4l5 2.8 5-2.8V7.3l-5-2.8z" fill="#818CF8" opacity="0.9" />
          <path d="M6.5 13 3 15v4l3.5 2 3.5-2v-4L6.5 13z" fill="#38BDF8" />
          <path d="M17.5 13 14 15v4l3.5 2 3.5-2v-4L17.5 13z" fill="#34D399" />
        </svg>
      );

    case 'Razorpay':
      // Official Razorpay two-facet blade emblem
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3395FF"
            d="M22.436 0l-11.91 7.773-1.174 4.276 6.625-4.297L11.65 24h4.391l6.395-24z"
          />
          <path
            className="fill-[#0C2451] dark:fill-[#BAE6FD]"
            d="M14.26 10.098L3.389 17.166 1.564 24h9.008l3.688-13.902Z"
          />
        </svg>
      );

    case 'GST e-Invoicing':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M6 3.5h12v17l-2.5-1.5L13 20.5 10.5 19 8 20.5 6 19V3.5z"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9 8.5h6m-6 3.5h6m-6 3.5h3.5"
            stroke="#FBBF24"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#FFA000" d="M5.4 17.5 8 4.1c.1-.6.9-.7 1.2-.2l2.7 5.1-6.5 8.5z" />
          <path fill="#F57C00" d="m5.4 17.5 6.5-8.5 3.1-3.1c.4-.4 1.1-.2 1.2.4l2.4 11.2-6.6 3.7-6.6-3.7z" />
          <path fill="#FFCA28" d="m12 21.2 6.6-3.7-2.4-11.2-10.8 11.2 6.6 3.7z" opacity="0.88" />
        </svg>
      );

    case 'MongoDB':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#47A248"
            d="M12.3 2.5C12.3 2.5 7 7.1 7 13.1c0 4 2.4 6.5 4.7 7.7v1.7h.9v-1.7c2.3-1.2 4.7-3.7 4.7-7.7 0-6-5-10.6-5-10.6z"
          />
          <path d="M12.2 6.2v14.2" stroke="#ECFDF5" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'SQL':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="8" ry="2.7" fill="#38BDF8" />
          <path
            d="M4 5.5v4.3c0 1.5 3.6 2.7 8 2.7s8-1.2 8-2.7V5.5"
            fill="#0284C7"
            fillOpacity="0.28"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <rect
            x="2.2"
            y="12.2"
            width="19.6"
            height="9.4"
            rx="2.6"
            fill="#0284C7"
          />
          <text
            x="12"
            y="19"
            textAnchor="middle"
            fill="#FFFFFF"
            aria-hidden="true"
            className="font-mono font-bold"
            style={{ fontSize: '7.4px', letterSpacing: '0.04em' }}
          >
            SQL
          </text>
        </svg>
      );

    case 'MySQL':
    case 'SQLite':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" fill="#0F80CC" />
          <path
            d="M4.5 6.2v5.6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6.2"
            fill="none"
            stroke="#0F80CC"
            strokeWidth="1.8"
          />
          <path
            d="M4.5 11.8v5.6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-5.6"
            fill="none"
            stroke="#0F80CC"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'pandas':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="6.5" y="4" width="2.5" height="6.5" fill="#130754" className="dark:fill-indigo-300" />
          <rect x="6.5" y="13" width="2.5" height="6.5" fill="#130754" className="dark:fill-indigo-300" />
          <rect x="6.5" y="11" width="2.5" height="1.5" fill="#FFCA00" />
          <rect x="11" y="3" width="2.5" height="17.5" fill="#130754" className="dark:fill-indigo-300" />
          <rect x="15.5" y="5" width="2.5" height="6.5" fill="#130754" className="dark:fill-indigo-300" />
          <rect x="15.5" y="14" width="2.5" height="6" fill="#130754" className="dark:fill-indigo-300" />
          <rect x="15.5" y="12" width="2.5" height="1.5" fill="#E70488" />
        </svg>
      );

    case 'NumPy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#4DABCF" d="M12 2.5 4 7v10l8 4.5 8-4.5V7l-8-4.5z" />
          <path fill="#4D77CF" d="M12 2.5v9l8-4.5-8-4.5z" />
          <path d="M8.5 15V9l7 6V9" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'statsmodels':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M3.5 18.5C6.5 18.5 8.2 6.5 12 6.5s5.5 12 8.5 12"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M3.5 18.5h17" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'ARIMA Forecasting':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M3.5 17 8 12.5l3.2 2.5 4.3-6.5L20.5 6"
            fill="none"
            stroke="#FB923C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="6" r="2" fill="#FB923C" />
        </svg>
      );

    case 'scikit-learn':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="10" cy="12.5" r="6.5" fill="#F7931E" opacity="0.92" />
          <circle cx="16.5" cy="9" r="4.2" fill="#3499CD" opacity="0.92" />
        </svg>
      );

    case 'TensorFlow/Keras':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#FF6F00" d="M12 2.5 3.5 7.4v4.1l5.5-3.2v11.6l3 1.7V7l5.5 3.2V14l3-1.7V7.4L12 2.5z" />
          <path fill="#FFA800" d="M12 11.4v3.4l3 1.7v-3.4l-3-1.7z" />
        </svg>
      );

    case 'Gemini':
    case 'Gemini API':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`gemini-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="60%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#gemini-grad-${uid})`}
            d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z"
          />
        </svg>
      );

    case 'ChatGPT':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            className="fill-zinc-950 dark:fill-white"
            fillRule="evenodd"
            d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"
          />
        </svg>
      );

    case 'Claude':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#D97757"
            d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"
          />
        </svg>
      );

    case 'Claude Code':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#D97757"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"
          />
        </svg>
      );

    case 'OpenCode':
      return (
        <svg viewBox="64 64 384 384" fill="none" className={className} aria-hidden="true">
          <path d="M320 224V352H192V224H320Z" fill="#CFCECD" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M384 416H128V96H384V416ZM320 160H192V352H320V160Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#0065A9"
            d="M21.8 4.4 17.6 2.3a1.3 1.3 0 0 0-1.5.2L3.5 14a.9.9 0 0 0 0 1.3l1.2 1.1a.9.9 0 0 0 1.1.1l15.4-11.7a.7.7 0 0 1 1.1.6v-.1c0-.4-.2-.8-.5-.9Z"
          />
          <path
            fill="#007ACC"
            d="M21.8 19.6 17.6 21.7a1.3 1.3 0 0 1-1.5-.2L3.5 10a.9.9 0 0 1 0-1.3l1.2-1.1a.9.9 0 0 1 1.1-.1l15.4 11.7a.7.7 0 0 0 1.1-.6v.1c0 .4-.2.8-.5.9Z"
          />
          <path
            fill="#1F9CF0"
            d="M17.6 21.7a1.3 1.3 0 0 1-1.5-.2 1.2 1.2 0 0 0 2-.9V3.4a1.2 1.2 0 0 0-2-.9 1.3 1.3 0 0 1 1.5-.2l4.2 2.1c.4.2.7.7.7 1.2v12.8c0 .5-.3 1-.7 1.2l-4.2 2.1Z"
          />
        </svg>
      );

    case 'Antigravity':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={`antigravity-grad-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00B95C" />
              <stop offset="35%" stopColor="#FFE432" />
              <stop offset="68%" stopColor="#FC413D" />
              <stop offset="100%" stopColor="#4285F4" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#antigravity-grad-${uid})`}
            d="M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z"
          />
        </svg>
      );

    case 'Groq':
    case 'Groq API':
      // Official Groq geometric 'g' brand emblem
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#F55036"
            fillRule="evenodd"
            d="M12.036 2c-3.853-.035-7 3-7.036 6.781-.035 3.782 3.055 6.872 6.908 6.907h2.42v-2.566h-2.292c-2.407.028-4.38-1.866-4.408-4.23-.029-2.362 1.901-4.298 4.308-4.326h.1c2.407 0 4.358 1.915 4.365 4.278v6.305c0 2.342-1.944 4.25-4.323 4.279a4.375 4.375 0 0 1-3.033-1.252l-1.851 1.818A7 7 0 0 0 12.029 22h.092c3.803-.056 6.858-3.083 6.879-6.816v-6.5C18.907 4.963 15.817 2 12.036 2z"
          />
        </svg>
      );

    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <g fill="#2496ED">
            <rect x="6" y="10" width="2.4" height="2.2" rx="0.3" />
            <rect x="9" y="10" width="2.4" height="2.2" rx="0.3" />
            <rect x="12" y="10" width="2.4" height="2.2" rx="0.3" />
            <rect x="9" y="7.2" width="2.4" height="2.2" rx="0.3" />
            <rect x="12" y="7.2" width="2.4" height="2.2" rx="0.3" />
            <rect x="12" y="4.5" width="2.4" height="2.2" rx="0.3" />
            <path d="M21 12.6c-.8-.5-2-.6-2.9-.3-.2-1-.9-1.9-1.7-2.4l-.4-.2-.2.4c-.4.9-.5 2.1-.1 3-.5.3-1.4.6-2.5.6H3.3c-.2 1.8.3 4.2 1.9 5.5 1.3 1.1 3.1 1.6 5.2 1.6 4.7 0 8.2-2.2 9.8-6.2.7 0 2.1 0 2.8-1.4l.1-.3-.1-.3z" />
          </g>
        </svg>
      );

    case 'AWS':
      return (
        <svg viewBox="0 18 128 92" className={className} aria-hidden="true">
          <path
            className="fill-[#252F3E] dark:fill-white"
            d="M36.379 53.64c0 1.56.168 2.825.465 3.75.336.926.758 1.938 1.347 3.032.207.336.293.672.293.969 0 .418-.254.84-.8 1.261l-2.653 1.77c-.379.25-.758.379-1.093.379-.422 0-.844-.211-1.266-.59a13.28 13.28 0 0 1-1.516-1.98 34.153 34.153 0 0 1-1.304-2.485c-3.282 3.875-7.41 5.813-12.38 5.813-3.535 0-6.355-1.012-8.421-3.032-2.063-2.023-3.114-4.718-3.114-8.086 0-3.578 1.262-6.484 3.833-8.671 2.566-2.192 5.976-3.286 10.316-3.286 1.43 0 2.902.125 4.46.336 1.56.211 3.161.547 4.845.926v-3.074c0-3.2-.676-5.43-1.98-6.734C26.061 32.633 23.788 32 20.546 32c-1.473 0-2.988.168-4.547.547a33.416 33.416 0 0 0-4.547 1.433c-.676.293-1.18.461-1.473.547-.296.082-.507.125-.675.125-.59 0-.883-.422-.883-1.304v-2.063c0-.676.082-1.18.293-1.476.21-.293.59-.586 1.18-.883 1.472-.758 3.242-1.39 5.304-1.895 2.063-.547 4.254-.8 6.57-.8 5.008 0 8.672 1.136 11.032 3.41 2.316 2.273 3.492 5.726 3.492 10.359v13.64Zm-17.094 6.403c1.387 0 2.82-.254 4.336-.758 1.516-.508 2.863-1.433 4-2.695.672-.8 1.18-1.684 1.43-2.695.254-1.012.422-2.23.422-3.665v-1.765a34.401 34.401 0 0 0-3.871-.719 31.816 31.816 0 0 0-3.961-.25c-2.82 0-4.883.547-6.274 1.684-1.387 1.136-2.062 2.734-2.062 4.84 0 1.98.504 3.453 1.558 4.464 1.012 1.051 2.485 1.559 4.422 1.559Zm33.809 4.547c-.758 0-1.262-.125-1.598-.422-.34-.254-.633-.84-.887-1.64L40.715 29.98c-.25-.843-.38-1.39-.38-1.687 0-.672.337-1.05 1.013-1.05h4.125c.8 0 1.347.124 1.644.421.336.25.59.84.84 1.64l7.074 27.876 6.57-27.875c.208-.84.462-1.39.797-1.64.34-.255.93-.423 1.688-.423h3.367c.8 0 1.348.125 1.684.422.336.25.633.84.8 1.64l6.653 28.212 7.285-28.211c.25-.84.547-1.39.84-1.64.336-.255.887-.423 1.644-.423h3.914c.676 0 1.055.336 1.055 1.051 0 .21-.043.422-.086.676-.043.254-.125.59-.293 1.05L80.801 62.57c-.254.84-.547 1.387-.887 1.64-.336.255-.883.423-1.598.423h-3.62c-.801 0-1.348-.13-1.684-.422-.34-.297-.633-.844-.801-1.684l-6.527-27.16-6.485 27.117c-.21.844-.46 1.391-.8 1.684-.337.297-.926.422-1.684.422Zm54.105 1.137c-2.187 0-4.379-.254-6.484-.758-2.106-.504-3.746-1.055-4.84-1.684-.676-.379-1.137-.8-1.305-1.18a2.919 2.919 0 0 1-.254-1.18v-2.148c0-.882.336-1.304.97-1.304.25 0 .503.043.757.129.25.082.629.25 1.05.418a23.102 23.102 0 0 0 4.634 1.476c1.683.336 3.324.504 5.011.504 2.653 0 4.715-.465 6.145-1.39 1.433-.926 2.191-2.274 2.191-4 0-1.18-.379-2.145-1.136-2.946-.758-.8-2.192-1.516-4.254-2.191l-6.106-1.895c-3.074-.969-5.348-2.398-6.734-4.293-1.39-1.855-2.106-3.918-2.106-6.105 0-1.77.38-3.328 1.137-4.676a10.829 10.829 0 0 1 3.031-3.453c1.262-.965 2.696-1.684 4.38-2.188 1.683-.504 3.452-.715 5.304-.715.926 0 1.894.043 2.82.168.969.125 1.852.293 2.738.461.84.211 1.641.422 2.399.676.758.254 1.348.504 1.77.758.59.336 1.011.672 1.261 1.05.254.34.379.802.379 1.391v1.98c0 .884-.336 1.348-.969 1.348-.336 0-.883-.171-1.597-.507-2.403-1.094-5.098-1.641-8.086-1.641-2.399 0-4.293.379-5.598 1.18-1.309.797-1.98 2.02-1.98 3.746 0 1.18.421 2.191 1.261 2.988.844.8 2.403 1.602 4.633 2.316l5.98 1.895c3.032.969 5.22 2.316 6.524 4.043 1.305 1.727 1.938 3.707 1.938 5.895 0 1.812-.38 3.453-1.094 4.882-.758 1.434-1.77 2.696-3.074 3.707-1.305 1.051-2.864 1.809-4.672 2.36-1.895.586-3.875.883-6.024.883Z"
          />
          <path
            fill="#FF9900"
            d="M118 73.348c-4.432.063-9.664 1.052-13.621 3.832-1.223.883-1.012 2.062.336 1.894 4.508-.547 14.44-1.726 16.21.547 1.77 2.23-1.976 11.62-3.663 15.79-.504 1.26.59 1.769 1.726.8 7.41-6.231 9.348-19.242 7.832-21.137-.757-.925-4.388-1.79-8.82-1.726zM1.63 75.859c-.927.116-1.347 1.236-.368 2.121 16.508 14.902 38.359 23.872 62.613 23.872 17.305 0 37.43-5.43 51.281-15.66 2.273-1.688.297-4.254-2.02-3.204-15.534 6.57-32.421 9.77-47.788 9.77-22.778 0-44.8-6.273-62.653-16.633-.39-.231-.755-.304-1.064-.266z"
          />
        </svg>
      );

    case 'Google Cloud':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#EA4335" d="M12.4 6.2a4.6 4.6 0 0 1 4.2 2.7l2.2-1.3A7 7 0 0 0 6.5 8.5l2.3 1.3a4.6 4.6 0 0 1 3.6-3.6z" />
          <path fill="#4285F4" d="M18.8 7.6 16.6 8.9a4.6 4.6 0 0 1 .4 1.9h.5a3.3 3.3 0 0 1 0 6.6H12v2.4h5.5a5.7 5.7 0 0 0 1.3-12.2z" />
          <path fill="#34A853" d="M7.2 17.4H12v2.4H7.2a4.8 4.8 0 0 1-4-2.2l2.1-1.3a2.4 2.4 0 0 0 1.9 1.1z" />
          <path fill="#FBBC05" d="M5.3 16.3 3.2 17.6a4.8 4.8 0 0 1 3.3-9.1l2.3 1.3a2.4 2.4 0 0 0-3.5 6.5z" />
        </svg>
      );

    case 'Vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4 21 19.5H3L12 4z" className="fill-zinc-950 dark:fill-zinc-50" />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.6" transform="rotate(45 12 12)" fill="#F05032" />
          <path d="M10.2 8.2 12 10m0 0v5.2m0-5.2 2.8 2.8" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="10" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.4" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="12.9" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            className="fill-zinc-950 dark:fill-white"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.4 9.4 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );

    case 'Postman':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="M15.8 8.4 9.5 14.7m5.1-7.2 2 2-5.4 5.4-2-2 5.4-5.4z"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" />
          <path fill="#FFFFFF" d="M12 16.7 8.4 15.7l-.2-2.5h2l.1 1.2 1.7.5 1.7-.5.2-2.2H7.9L7.4 7h9.2l-.2 2H9.6l.2 1.8h6.4l-.6 5-3.6.9z" />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3z" />
          <path fill="#FFFFFF" d="M16.4 7H7.6l.2 2h6.4l-.2 1.9H8.1l.2 1.9h5.5l-.2 2-1.6.5-1.6-.5-.1-1.1H8.3l.2 2.6 3.5 1 3.5-1 .9-9.3z" />
        </svg>
      );

    case 'OWASP LLM Top 10':
      // Official OWASP wasp-in-circle emblem
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            className="fill-zinc-900 dark:fill-white"
            d="M15.897 20.503c-.384 0-1.782-2.489-1.97-3.198-.393-1.486-.308-2.114-.285-2.314.072-.613.667-.92.703-1.748.01-.256.14-1.535.243-2.534a1.723 1.723 0 0 1-.733-.343c.676.908-.32 1.995-1.767 3.443-1.536 1.536-4.945 2.961-4.945 2.961s1.425-3.41 2.961-4.945c1.13-1.129 2.04-1.983 2.816-1.983.22 0 .427.067.627.216a1.722 1.722 0 0 1-.343-.733c-.999.103-2.278.232-2.534.244-.829.036-1.135.63-1.747.702-.07.008-.194.024-.388.024-.36 0-.963-.054-1.926-.31-.772-.203-3.648-1.84-3.14-2.045.26-.105 1.087-.176 2.175-.176 1.047 0 2.337.066 3.596.23 1.57.205 3.01.463 3.992.656.016-.053.035-.104.058-.154l-1.004-.48s-.8-.92-.715-.984a.02.02 0 0 1 .012-.003c.126 0 .767.733.829.816l.605.202-.284-.249s-.388-1.438-.287-1.472h.004c.106 0 .459 1.25.489 1.34.07.06.303.152.596.32l-.308-.79s.14-1.305.243-1.305h.003c.105.021-.02 1.089-.047 1.221l.51.783a1.31 1.31 0 0 1 .463-.082c.184 0 .374.036.558.107-.236-.502-.218-1.025.095-1.338a.84.84 0 0 1 .353-.209.462.462 0 0 1 .457-.383c.127 0 .254.05.352.148a.497.497 0 0 1 .147.335c.151-.311.329-.73.317-.867-.03-.307-.386-.852-.39-.857a.076.076 0 0 1 .064-.119c.025 0 .05.012.064.035.016.023.381.582.414.927.018.198-.21.696-.333.95a2.227 2.227 0 0 1 .873.874c.245-.12.715-.334.927-.334l.024.001c.345.033.904.399.927.414a.076.076 0 0 1-.084.128c-.005-.004-.55-.36-.857-.39h-.015c-.15 0-.552.171-.852.317.12.004.242.053.335.147a.482.482 0 0 1 .012.681.459.459 0 0 1-.247.128.845.845 0 0 1-.21.354.924.924 0 0 1-.67.255c-.212 0-.441-.055-.667-.16.132.343.142.708.025 1.02l.783.51c.095-.019.666-.088.993-.088.13 0 .222.011.228.04.02.106-1.305.247-1.305.247l-.79-.308c.168.293.26.527.32.596.091.03 1.374.392 1.34.493-.004.012-.026.017-.063.017-.283 0-1.41-.304-1.41-.304l-.248-.284.202.605c.087.065.876.755.813.841-.004.005-.009.007-.016.007-.139 0-.967-.722-.967-.722l-.481-1.004a1.18 1.18 0 0 1-.154.058c.193.982.451 2.422.656 3.992.335 2.569.26 5.261.054 5.77-.016.041-.042.06-.076.06M12 24C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12m0-22.153C6.393 1.847 1.847 6.393 1.847 12S6.393 22.153 12 22.153 22.153 17.607 22.153 12 17.607 1.847 12 1.847Z"
          />
        </svg>
      );

    case 'RBAC':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="8.5" cy="12" r="4" fill="none" stroke="#A78BFA" strokeWidth="1.9" />
          <path d="M12.5 12h7.5m-2.5 0v3m-2.5-3v2" stroke="#A78BFA" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'HMAC Audit Logging':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M8.5 8v8m7-8v8M8.5 12h7" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'Firestore Security Rules':
      // Official Cloud Firestore layered document slabs with amber security lock
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#FFCA28" d="M12 3 3 7v3.2L12 6.2l9 4V7l-9-4Z" />
          <path fill="#FFA000" d="M12 8.4 3 12.4v3.2l9-4 9 4v-3.2l-9-4Z" />
          <path fill="#F57C00" d="M12 13.8 6.5 16.3l5.5 2.5 5.5-2.5-5.5-2.5Z" />
          <rect x="14.2" y="15.2" width="6.8" height="5.6" rx="1.4" fill="#18181B" stroke="#FFCA28" strokeWidth="1.3" />
          <path d="M16 15.2v-1.3a1.6 1.6 0 0 1 3.2 0v1.3" fill="none" stroke="#FFCA28" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'Exploratory & Functional Testing':
    case 'Test Case Design':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3.5" fill="#10B981" />
          <path d="m8.2 12.2 2.5 2.5 5.1-5.4" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'Bug Reporting':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <ellipse cx="12" cy="13" rx="4.5" ry="5.5" fill="#F43F5E" />
          <path d="M9.5 7.5 8 5.5m6.5 2L16 5.5M5 10.5h3m8 0h3M4.5 14h3m9 0h3M6 17.5l2-1m8 0 2 1" stroke="#F43F5E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'Agile':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4.5a7.5 7.5 0 1 0 7.1 5" fill="none" stroke="#22D3EE" strokeWidth="1.9" strokeLinecap="round" />
          <path d="m17 4.5 2.5 1-1 2.5" fill="none" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 19.5h14" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Prompt Injection Defense':
    case 'Prompt Security':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.8 4.8 6v5.7c0 4.6 3.1 8.6 7.2 9.8 4.1-1.2 7.2-5.2 7.2-9.8V6L12 2.8z" fill="#FF5500" />
          <path d="m9.2 12.1 2 2 4-4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
