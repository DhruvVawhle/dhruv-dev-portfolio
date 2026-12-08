# Dhruv Vawhle — Software Engineer Portfolio

Personal portfolio website for **Dhruv Vawhle**, a Software Engineer (Full-Stack Web Development, Applied ML & AI Security) based in Mumbai, India.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Dhruv_Vawhle-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://linkedin.com/in/dhruv-vawhle-277b2b2b8)
[![GitHub](https://img.shields.io/badge/GitHub-DhruvVawhle-181717?style=flat&logo=github&logoColor=white)](https://github.com/DhruvVawhle)
[![Email](https://img.shields.io/badge/Email-dhruvawhle%40gmail.com-EA4335?style=flat&logo=gmail&logoColor=white)](mailto:dhruvawhle@gmail.com)

---

## Overview

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, this portfolio showcases production full-stack applications, machine learning systems, internships, hackathon finishes, and verified credentials.

### Highlights

- **Editorial Motion & Smooth Scroll** — Masked line-by-line text reveals (`TextReveal`), GSAP ScrollTrigger choreography, Lenis smooth scrolling, and reduced-motion accessibility.
- **Interactive Case Studies** — Detailed project drawers with problem/approach narratives, interactive system architecture diagrams, performance metrics, and live links.
- **Experience & Credentials** — Interactive internship/hackathon cards and a certificate viewer modal for verified diplomas, badges, and Government of India software copyright registration.
- **Dark & Light Themes** — Responsive theme switching across desktop and mobile navigation with persisted user preference.
- **Direct Inbox Contact Form** — Server-side `/api/contact` route powered by Nodemailer (Gmail SMTP) for direct message delivery without client-side authentication.
- **SEO & Structured Data** — Full OpenGraph/Twitter metadata, Schema.org JSON-LD graph (`Person`, `WebSite`, `ProfilePage`, `ItemList`, `FAQPage`), Web App Manifest, dynamic `sitemap.xml`, `robots.txt`, `/llms.txt`, and `/api/profile`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js 16.5 (App Router), React 19, TypeScript |
| **Styling** | Tailwind CSS v4, `clsx`, `tailwind-merge` |
| **Animation & Scroll** | Motion (`motion/react`), GSAP + ScrollTrigger, Lenis |
| **Icons** | Lucide React |
| **Backend & Email** | Next.js Route Handlers, Nodemailer (Gmail SMTP) |

---

## Featured Projects

| Project | Category | Summary | Links |
| --- | --- | --- | --- |
| **PromptShield** | AI Security | Sub-15ms LLM security gateway and reverse proxy covering OWASP LLM Top 10 threats. | [GitHub](https://github.com/DhruvVawhle/PromptShield) |
| **KrishiSaathi** | Web & ML | Direct farm-to-market platform with ARIMA price forecasting over 18,300+ AGMARKNET records (Govt. of India Copyright `SW-2026024057`). | [Live](https://krishisaathi-web.vercel.app/) · [GitHub](https://github.com/DhruvVawhle/KrishiSaathi) |
| **CampusAI** | Robotics & Campus AI | Multilingual touchscreen campus reception kiosk for SLRTCE with reactive 3D avatar, SVG floor maps, and QR handoff. | [GitHub](https://github.com/DhruvVawhle/CampusAI) |
| **Brain Tumor Detection (XAI)** | Deep Learning & Vision | Axial MRI classifier benchmarking Custom CNN, MobileNetV3, and ResNet18 (94.75% test accuracy) with live Grad-CAM heatmaps. | [Live](https://brain-tumor-detection-xai.streamlit.app) · [GitHub](https://github.com/DhruvVawhle/brain-tumor-detection) |
| **CineVault** | NLP & Cinema | Movie discovery and streaming app with 3 benchmarked sentiment models (89.78% accuracy), LIME token attribution, and 69 automated tests. | [Live](https://cinevault-movies.streamlit.app) · [GitHub](https://github.com/DhruvVawhle/IMDB-Movie-Review-Sentiment-Analysis) |
| **MedTalk** | AI Healthcare | Multilingual voice-first healthcare assistant built with Python, Flask, and Cloud Speech pipelines. | [GitHub](https://github.com/DhruvVawhle/MedTalk-AI-Chatbot) |

---

## Project Structure

```text
├── public/
│   ├── assets/             # Portrait photos, project previews, resume PDF, certificates
│   ├── favicon.svg         # Brand favicon
│   └── llms.txt            # Machine-readable profile summary
├── src/
│   ├── app/
│   │   ├── api/            # /api/contact (SMTP mailer) & /api/profile (JSON profile)
│   │   ├── layout.tsx      # Root layout, fonts, metadata, JSON-LD graph
│   │   ├── manifest.ts     # Web App Manifest (/manifest.webmanifest)
│   │   ├── page.tsx        # Main portfolio page
│   │   ├── robots.ts       # Dynamic robots.txt
│   │   └── sitemap.ts      # Dynamic sitemap.xml
│   ├── components/         # Section components, modals, and reusable UI primitives
│   ├── data/               # Portfolio projects, experience, hackathons, certificates
│   └── lib/                # SEO metadata builders and utility helpers
├── next.config.ts          # Next.js config & security headers
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** (or **bun**)

### 1. Clone & Install

```bash
git clone https://github.com/DhruvVawhle/<your-repo-name>.git
cd <your-repo-name>
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

```env
# Public base URL used for canonical links, OpenGraph tags, and sitemap
APP_URL="https://your-domain.vercel.app"

# Gmail SMTP credentials for /api/contact (use a 16-character Google App Password)
GMAIL_SMTP_USER="your-email@gmail.com"
GMAIL_APP_PASSWORD="your-16-char-app-password"
CONTACT_RECIPIENT_EMAIL="dhruvawhle@gmail.com"
```

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port `3000` |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server on port `3000` |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Remove `.next` and `dist` build directories |

---

## Built-In SEO & Metadata Endpoints

- `/robots.txt` — Search crawler rules (disallows `/api/contact`)
- `/sitemap.xml` — XML sitemap for search indexing
- `/manifest.webmanifest` — Web App Manifest
- `/llms.txt` — Structured plain-text summary for AI crawlers
- `/api/profile` — Structured JSON profile endpoint

---

## Author

**Dhruv Vawhle**  
Software Engineer · Mumbai, India

- LinkedIn: [linkedin.com/in/dhruv-vawhle-277b2b2b8](https://linkedin.com/in/dhruv-vawhle-277b2b2b8)
- GitHub: [github.com/DhruvVawhle](https://github.com/DhruvVawhle)
- Email: [dhruvawhle@gmail.com](mailto:dhruvawhle@gmail.com)
