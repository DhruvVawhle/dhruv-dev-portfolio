export type ProjectFilterCategory =
  | 'All'
  | 'AI Security'
  | 'Web & ML'
  | 'Robotics & Vision'
  | 'NLP & AI';

export interface ProjectMetric {
  label: string;
  value: string;
  suffix?: string;
}

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  stage: 'ingress' | 'core' | 'intelligence' | 'storage';
  detail: string;
  x: number;
  y: number;
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  shortSummary: string;
  description: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, 'All'>;
  duration: string;
  status: 'Live' | 'Live Deployment' | 'Completed' | 'Archived';
  featured: boolean;
  bentoWide?: boolean;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: 'light' | 'dark';
  imageAlt: string;
  technologies: string[];
  githubRepository: string;
  upstreamRepository?: string;
  liveDemo?: string | null;
  datasetLink?: string | null;
  copyrightCert?: string;
  highlights: string[];
  features: string[];
  problem: string;
  approach: string;
  architectureSummary: string;
  architectureNodes: ArchNode[];
  architectureEdges: ArchEdge[];
  metrics: ProjectMetric[];
  attribution?: {
    frontend: string;
    backend: string;
    upstreamRepo: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  duration: string;
  location: string;
  technologies: string[];
  responsibilities: string[];
  highlight: string;
  verifiedId: string;
  certificateId?: string;
}

export interface HackathonItem {
  id: string;
  name: string;
  recognition: string;
  organizer: string;
  date: string;
  roleTeam: string;
  description: string;
  challenge: string;
  role: string;
  outcome: string;
  techStack: string[];
  certificateId?: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  shortName: string;
  issuer: string;
  date: string;
  credentialId: string | null;
  verifyUrl: string | null;
  category: 'AI & ML' | 'Cloud' | 'Data Science' | 'Programming';
  isCopyright?: boolean;
}

export interface SkillItem {
  name: string;
  descriptor: string;
  projects: string[]; // project IDs or experience labels
  experienceIds?: string[];
}

export interface SkillDomain {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const HERO_IMAGE =
  '/assets/images/hero_editorial_workspace_1796328699580.jpg';

export const PROFILE = {
  name: 'Dhruv Vawhle',
  role: 'Software Engineer',
  headline: 'Building full-stack systems, applied ML pipelines, and AI security infrastructure.',
  summary:
    'Final-year B.Tech Information Technology (Honors in Data Science) undergraduate in Mumbai shipping production web applications, explainable computer vision models, and low-latency LLM guardrails.',
  location: 'Mumbai, Maharashtra, India',
  availability: 'Available for 2026–2027 Software Engineering roles',
  email: 'dhruvawhle@gmail.com',
  phone: '+91-9167261231',
  links: {
    linkedin: 'https://linkedin.com/in/dhruv-vawhle-277b2b2b8',
    github: 'https://github.com/DhruvVawhle',
    liveResume: '/assets/aistudio/Dhruv_Vawhle_Resume_13-12-2026_62c9d484.pdf',
    livePortfolio: 'https://dhruvvawhle.vercel.app',
  },
  education: {
    college: 'Shree L. R. Tiwari College of Engineering, University of Mumbai',
    degree: 'B.Tech in Information Technology (Honors in Data Science)',
    duration: 'Aug 2023 – Jun 2027',
    cgpa: '7.41 / 10',
    location: 'Mumbai, Maharashtra, India',
  },
  proofMetrics: [
    {
      value: 'SW-2026024057',
      label: 'Government of India Copyright',
      detail: 'KrishiSaathi software registration · Oct 2026',
    },
    {
      value: '5+',
      label: 'Deployed Systems',
      detail: 'Production Web, AI Security, Vision & Robotics',
    },
    {
      value: '94.75%',
      label: 'Peak Vision Accuracy',
      detail: 'ResNet18 MRI classification across 1,600 scans',
    },
    {
      value: 'Top 15–20',
      label: 'Analytrix’26 Datathon',
      detail: 'Top 15–20 teams at TCET · SIH 2025 College Finalist',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'promptshield',
    title: 'PromptShield',
    subtitle: 'Sub-15ms LLM security gateway and reverse proxy',
    shortSummary:
      'Checks incoming LLM prompts for jailbreaks, prompt leaks, and PII in under 15ms before forwarding requests to Groq or OpenAI.',
    description:
      'Reverse proxy sitting in front of upstream LLM APIs to catch prompt injections, credential leaks, and OWASP LLM Top 10 attacks before a single token is spent.',
    category: 'AI Security',
    filterCategory: 'AI Security',
    duration: 'Sep 2026 – Dec 2026',
    status: 'Live',
    featured: true,
    bentoWide: true,
    image: '/assets/aistudio/image_93bf13d1.png',
    imageAlt: 'PromptShield dark interface showing BUILD SAFER AI hero and interactive prompt security analysis preview',
    technologies: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS',
      'Groq LPU',
      'Firebase Firestore',
      'Upstash Redis',
    ],
    githubRepository: 'https://github.com/DhruvVawhle/PromptShield',
    liveDemo: 'https://promptshield-guard.vercel.app/',
    highlights: [
      'Runs a zero-dependency heuristic scanner in under 15ms with root stemming (-ing, -ed, -ation, -ment) and Unicode, Base64, and Hex decoding.',
      'Scores prompts on a deterministic 0–100 risk scale and enforces ALLOW, WARN, SANITIZE, or BLOCK policies per route.',
      'Drops into existing OpenAI SDK code in two lines, backed by Groq LPU inference, Upstash Redis rate limits, and HMAC-signed audit logs in Firestore.',
    ],
    features: [
      'Sub-15ms lexical normalization and suffix-stripping defense',
      'OWASP LLM Top 10 coverage (jailbreaks, prompt leaks, PII, injection)',
      'Deterministic policy engine with configurable risk thresholds',
      '2-line OpenAI SDK reverse-proxy drop-in compatibility',
      'HMAC-signed audit logs with an incident triage drawer',
    ],
    problem:
      'Apps calling LLMs directly are easy targets for prompt injection, role overrides, and system-prompt extraction. Standard API gateways forward raw text untouched straight to paid inference endpoints.',
    approach:
      'Built a TypeScript reverse proxy that decodes obfuscated text, stems words, and scores threat patterns inside V8 before dispatching to the model—without storing prompts for training.',
    architectureSummary:
      'Requests enter through a 2-line OpenAI SDK endpoint, run through Unicode/Base64 normalization, heuristic scoring, and Redis rate limiting, and only cleared or sanitized prompts reach Groq or OpenAI while Firestore writes an HMAC audit record.',
    architectureNodes: [
      {
        id: 'ingress',
        label: 'Client Ingress',
        sublabel: 'OpenAI SDK · REST',
        stage: 'ingress',
        detail:
          '2-line drop-in reverse-proxy endpoint accepting standard OpenAI chat completion payloads and bearer API keys with zero changes to existing client code.',
        x: 70,
        y: 110,
      },
      {
        id: 'normalize',
        label: 'Lexical Normalizer',
        sublabel: 'Unicode · Base64 · Hex',
        stage: 'core',
        detail:
          'Decodes nested Base64, Hex, zero-width characters, and homoglyphs inside V8, then applies lightweight suffix stemming (-ing, -ed, -ation, -ment) to expose obfuscated attacks.',
        x: 245,
        y: 55,
      },
      {
        id: 'policy',
        label: 'Policy Engine',
        sublabel: '0–100 Risk · <15ms',
        stage: 'core',
        detail:
          'Evaluates OWASP LLM Top 10 heuristics (jailbreaks, system-prompt extraction, PII leaks) in under 15ms and enforces deterministic ALLOW, WARN, SANITIZE, or BLOCK actions per route.',
        x: 245,
        y: 165,
      },
      {
        id: 'inference',
        label: 'Upstream LLM',
        sublabel: 'Groq LPU · OpenAI',
        stage: 'intelligence',
        detail:
          'Forwards only cleared or redacted prompts to upstream Groq LPU or OpenAI endpoints, preventing wasted tokens and unguarded model exposure without retaining prompts for training.',
        x: 440,
        y: 55,
      },
      {
        id: 'audit',
        label: 'Audit & Rate Plane',
        sublabel: 'Firestore HMAC · Redis',
        stage: 'storage',
        detail:
          'Writes tamper-evident HMAC-signed decision records to Firebase Firestore for incident triage while Upstash Redis enforces sliding-window burst limits at the edge.',
        x: 440,
        y: 165,
      },
    ],
    architectureEdges: [
      { from: 'ingress', to: 'normalize', label: 'Payload' },
      { from: 'normalize', to: 'policy', label: 'Tokens' },
      { from: 'policy', to: 'inference', label: 'Allow/Sanitize' },
      { from: 'policy', to: 'audit', label: 'HMAC Log' },
    ],
    metrics: [
      { label: 'Pipeline Latency', value: '<15', suffix: 'ms' },
      { label: 'Threat Matrix', value: 'OWASP', suffix: ' LLM Top 10' },
      { label: 'Risk Scoring', value: '0–100', suffix: ' Deterministic' },
      { label: 'Guard Actions', value: '4', suffix: ' Modes' },
    ],
  },
  {
    id: 'krishisaathi',
    title: 'KrishiSaathi',
    subtitle: 'Direct farm-to-market platform with ARIMA price forecasting',
    shortSummary:
      'Connects farmers directly with buyers and forecasts mandi crop prices using ARIMA models trained on 18,300+ AGMARKNET records.',
    description:
      'Farmer-to-buyer produce marketplace paired with ARIMA price forecasting over 18,300+ AGMARKNET mandi records. Registered under Government of India Copyright SW-2026024057.',
    category: 'Web & ML',
    filterCategory: 'Web & ML',
    duration: 'Jul 2025 – May 2026',
    status: 'Completed',
    featured: true,
    bentoWide: true,
    image: '/assets/aistudio/image_fecd7c1e.png',
    imageAlt: 'KrishiSaathi Farm-to-Doorstep Marketplace web application interface',
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'Firebase Firestore',
      'MongoDB',
      'Python',
      'ARIMA Forecasting',
      'Razorpay',
    ],
    githubRepository: 'https://github.com/DhruvVawhle/KrishiSaathi',
    liveDemo: 'https://krishisaathi-web.vercel.app/',
    copyrightCert: 'Govt. of India Copyright SW-2026024057',
    highlights: [
      'Registered software copyright with the Government of India Copyright Office (Certificate No. SW-2026024057, issued 29 Oct 2026).',
      'Trained ARIMA time-series models on 18,300+ historical AGMARKNET mandi records so farmers can check local price trends before listing.',
      'Paired Firebase Firestore for real-time carts and order status with MongoDB for produce catalogs and separate farmer/buyer dashboards.',
      'Cut the React bundle by 69% (2.9 MB down to 900 KB) through route-based code splitting, alongside OAuth login, Razorpay checkout, and 8-language search.',
    ],
    features: [
      'AGMARKNET mandi commodity price forecasting via ARIMA',
      'Firestore real-time cart sync paired with MongoDB catalog storage',
      'Separate Farmer and Buyer dashboards with order lifecycle tracking',
      'Razorpay checkout and Google, Facebook, and Apple OAuth',
      '8-language regional search and 69% frontend bundle reduction',
    ],
    problem:
      'Farmers regularly lose 25–40% of their margin to mandi intermediaries and rarely have reliable local price forecasts tied to a marketplace where they can sell directly.',
    approach:
      'Combined a Python ARIMA forecasting service over AGMARKNET data with a fast React storefront backed by Firestore and MongoDB, tuned for low-bandwidth rural networks and 8 regional languages.',
    architectureSummary:
      'A 900 KB code-split React app talks to a Node/Express API for OAuth, Razorpay checkout, and catalog queries in MongoDB, while Firestore syncs live carts and a Python service serves ARIMA mandi forecasts.',
    architectureNodes: [
      {
        id: 'spa',
        label: 'Marketplace SPA',
        sublabel: 'React · 8 Languages',
        stage: 'ingress',
        detail:
          'Route-split React storefront cut by 69% (2.9 MB down to 900 KB) with separate Farmer and Buyer dashboards and 8-language regional search tuned for rural networks.',
        x: 70,
        y: 110,
      },
      {
        id: 'api',
        label: 'Commerce API',
        sublabel: 'Node · Express · OAuth',
        stage: 'core',
        detail:
          'Orchestrates Google, Facebook, and Apple OAuth sessions, role-based listing permissions, Razorpay checkout webhooks, and multilingual commodity search queries.',
        x: 245,
        y: 55,
      },
      {
        id: 'arima',
        label: 'ARIMA Forecaster',
        sublabel: 'Python · 18.3k Records',
        stage: 'intelligence',
        detail:
          'Serves regional mandi crop price projections trained on 18,300+ historical AGMARKNET records so farmers can benchmark fair local rates before publishing produce listings.',
        x: 245,
        y: 165,
      },
      {
        id: 'firestore',
        label: 'Real-Time Sync',
        sublabel: 'Firebase Firestore',
        stage: 'storage',
        detail:
          'Keeps active shopping carts, inventory reservations, and live order delivery milestones synchronized across devices with sub-second listener updates.',
        x: 440,
        y: 55,
      },
      {
        id: 'mongo',
        label: 'Catalog & Ledger',
        sublabel: 'MongoDB Atlas',
        stage: 'storage',
        detail:
          'Persists structured regional produce catalogs, farmer profiles, historical mandi pricing series, and verified Razorpay order ledgers.',
        x: 440,
        y: 165,
      },
    ],
    architectureEdges: [
      { from: 'spa', to: 'api', label: 'REST / OAuth' },
      { from: 'spa', to: 'firestore', label: 'Live Cart' },
      { from: 'api', to: 'mongo', label: 'Orders' },
      { from: 'api', to: 'arima', label: 'Forecast' },
    ],
    metrics: [
      { label: 'Mandi Records', value: '18,300+', suffix: ' Data Points' },
      { label: 'Bundle Reduction', value: '69%', suffix: ' (2.9MB→900KB)' },
      { label: 'Search Languages', value: '8', suffix: ' Regional' },
      { label: 'IP Status', value: 'SW-2026', suffix: ' Copyright' },
    ],
  },
  {
    id: 'campusai',
    title: 'CampusAI',
    subtitle: 'Multilingual campus kiosk and reception robot for SLRTCE',
    shortSummary:
      'Touchscreen reception kiosk built for SLRTCE with a reactive 3D avatar, four-dialect voice loop, interactive SVG floor maps, and phone QR handoff.',
    description:
      'Touchscreen campus reception kiosk for Shree L. R. Tiwari College of Engineering featuring a 3D avatar, English/Hindi/Marathi/Hinglish voice interaction, indoor floor maps, and QR route handoff.',
    category: 'Robotics & Campus AI',
    filterCategory: 'Robotics & Vision',
    duration: 'Jul 2026 – Present',
    status: 'Live Deployment',
    featured: true,
    image: '/assets/aistudio/image_f46a12b3.png',
    imageFit: 'contain',
    imageAlt:
      'CampusAI SLRTCE touchscreen kiosk UI showing Live Assistant, Campus Directory, 4-language selector, and 3D robot avatar',
    technologies: [
      'Next.js 16',
      'React 19',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'Groq Llama 3.3 70B',
      'FAISS RAG',
      'SQLite',
    ],
    githubRepository: 'https://github.com/DhruvVawhle/CampusAI',
    upstreamRepository: 'https://github.com/jayeshtiwari-ai/CampusAI',
    liveDemo: null,
    highlights: [
      'Built interactive SVG floor maps with Mobile QR Handoff so visitors scan the screen to carry room routes and admission checklists on their phone.',
      'Wired a four-dialect voice loop (English, Hindi, Marathi, Hinglish) combining Groq Whisper STT with Indian-accent neural speech via Edge-TTS.',
      'Created a state-aware 3D avatar (idle, listening, speaking) with a 45-second inactivity reset and a hidden 5-tap diagnostics screen for campus staff.',
      'Integrated with a confidence-gated FastAPI multi-agent RAG backend querying FAISS embeddings and SQLite tables for faculty cabins, fees, and exam dates.',
    ],
    features: [
      'Reactive 3D robot avatar with idle, listening, and speaking states',
      'Interactive multi-floor SVG wayfinding with Mobile QR handoff',
      '4-dialect voice loop (English, Hindi, Marathi, Hinglish)',
      'Confidence-gated multi-agent RAG to avoid ungrounded answers',
      '45-second kiosk auto-reset and hidden technician diagnostics',
    ],
    problem:
      'College reception desks get backed up during admissions and exam weeks with repetitive questions about fees, faculty cabins, and room locations.',
    approach:
      'Built the kiosk frontend in Next.js 16, React 19, and Tailwind v4—covering the 3D avatar, SVG floor plans, QR handoff, and voice loop—connected to a FastAPI multi-agent RAG backend.',
    architectureSummary:
      'Visitors speak or tap on the Next.js 16 kiosk UI; audio runs through Whisper STT to a FastAPI router that queries FAISS and SQLite, drafts a grounded answer on Groq Llama 3.3 70B, and speaks back via Edge-TTS.',
    architectureNodes: [
      {
        id: 'kiosk',
        label: 'Touch Kiosk UI',
        sublabel: 'Next.js 16 · 3D Avatar',
        stage: 'ingress',
        detail:
          'Next.js 16 and React 19 lobby touchscreen with a state-reactive 3D robot avatar, interactive multi-floor SVG wayfinding, Mobile QR handoff, 45s auto-reset, and 5-tap staff diagnostics.',
        x: 70,
        y: 110,
      },
      {
        id: 'voice',
        label: 'Voice Pipeline',
        sublabel: 'Whisper STT · Edge-TTS',
        stage: 'core',
        detail:
          'Captures spoken lobby queries across English, Hindi, Marathi, and Hinglish using Groq Whisper STT and streams natural Indian-accent voice responses via Edge-TTS.',
        x: 245,
        y: 55,
      },
      {
        id: 'router',
        label: 'Agent Router',
        sublabel: 'FastAPI · Confidence Gate',
        stage: 'core',
        detail:
          'Classifies visitor intent across admissions, faculty cabins, exam schedules, and campus directions while enforcing confidence thresholds to block ungrounded answers.',
        x: 245,
        y: 165,
      },
      {
        id: 'llm',
        label: 'Grounded Synthesis',
        sublabel: 'Groq Llama 3.3 70B',
        stage: 'intelligence',
        detail:
          'Synthesizes concise, polite spoken and visual replies strictly constrained to retrieved SLRTCE campus documents and structured directory rows.',
        x: 440,
        y: 55,
      },
      {
        id: 'stores',
        label: 'Hybrid Knowledge',
        sublabel: 'FAISS · SQLite3',
        stage: 'storage',
        detail:
          'Pairs FAISS semantic vector search over circulars and admission handbooks with exact SQLite3 relational tables for faculty room numbers, fees, and academic dates.',
        x: 440,
        y: 165,
      },
    ],
    architectureEdges: [
      { from: 'kiosk', to: 'voice', label: 'Audio' },
      { from: 'voice', to: 'router', label: 'Transcript' },
      { from: 'router', to: 'stores', label: 'Retrieve' },
      { from: 'router', to: 'llm', label: 'Synthesize' },
    ],
    metrics: [
      { label: 'Dialects', value: '4', suffix: ' (EN/HI/MR/Hinglish)' },
      { label: 'Reasoning Model', value: '70B', suffix: ' Llama 3.3' },
      { label: 'Retrieval', value: 'FAISS', suffix: ' + SQLite3' },
      { label: 'Wayfinding', value: 'SVG', suffix: ' + Mobile QR' },
    ],
    attribution: {
      frontend:
        'Dhruv Vawhle — Next.js 16, React 19, Tailwind v4, 3D reactive avatar, SVG floor wayfinding, Mobile QR handoffs, voice loop UI',
      backend:
        'Jayesh Tiwari — FastAPI multi-agent backend, Groq LLM, Whisper STT, FAISS vector RAG, SQLite3',
      upstreamRepo: 'https://github.com/jayeshtiwari-ai/CampusAI',
    },
  },
  {
    id: 'braintumordetection',
    title: 'Brain Tumor Detection (XAI)',
    subtitle: 'Axial MRI tumor classification with Grad-CAM heatmaps',
    shortSummary:
      'Compares Custom CNN, MobileNetV3, and ResNet18 (94.75% test accuracy) on brain MRIs and overlays Grad-CAM heatmaps showing which regions drove the prediction.',
    description:
      'Four-class axial brain MRI classifier benchmarking a Custom CNN, MobileNetV3 (93.94%), and ResNet18 (94.75% test accuracy) with real-time PyTorch Grad-CAM visual explanations.',
    category: 'Deep Learning & Vision',
    filterCategory: 'Robotics & Vision',
    duration: 'Sep 2026 – Oct 2026',
    status: 'Live',
    featured: true,
    image: '/assets/aistudio/image_712f958e.png',
    imageFit: 'contain',
    imageAlt:
      'NeuroScan AI Streamlit interface showing ResNet18 selection, brain MRI scan preview, and diagnostic prediction probabilities',
    technologies: [
      'Python',
      'PyTorch',
      'Torchvision',
      'Grad-CAM',
      'ResNet18',
      'MobileNetV3',
      'Streamlit',
      'scikit-learn',
    ],
    githubRepository: 'https://github.com/DhruvVawhle/brain-tumor-detection',
    liveDemo: 'https://brain-tumor-detection-xai.streamlit.app',
    datasetLink:
      'https://www.kaggle.com/datasets/masoudnickparvar/brain-tumor-mri-dataset',
    highlights: [
      'Benchmarked a 4-block Custom CNN, MobileNetV3 (93.94%), and ResNet18 (94.75% accuracy, 0.9462 macro F1) across 1,600 balanced held-out axial MRI scans.',
      'Wired PyTorch forward and backward hooks on the final convolutional layers to generate live Grad-CAM saliency overlays.',
      'Shipped a Streamlit app for single or batch MRI uploads, real-time model switching, and per-class probabilities across Glioma, Meningioma, Pituitary, and Healthy scans.',
    ],
    features: [
      'Multi-backbone inference (ResNet18, MobileNetV3, Custom 4-block CNN)',
      'Real-time Grad-CAM saliency overlay via PyTorch hooks',
      '4-class axial MRI detection (Glioma, Meningioma, Pituitary, Healthy)',
      'Single and batch scan upload with class probability bars',
      'Per-class precision, recall, and confusion matrix benchmarks',
    ],
    problem:
      'A black-box prediction on a medical scan is hard to trust if a clinician cannot inspect which part of the MRI actually triggered the model.',
    approach:
      'Fine-tuned PyTorch vision backbones and hooked directly into their final convolutional gradients to blend Grad-CAM heatmaps onto the original scan beside calibrated class probabilities.',
    architectureSummary:
      'Uploaded axial MRIs are normalized with Torchvision, run through ResNet18, MobileNetV3, or the Custom CNN, and passed through PyTorch Grad-CAM hooks to render class probabilities and spatial heatmaps in Streamlit.',
    architectureNodes: [
      {
        id: 'mri',
        label: 'MRI Ingestion',
        sublabel: 'Single · Batch Upload',
        stage: 'ingress',
        detail:
          'Validates single or batch axial MRI uploads, resizes scans to backbone input resolution, and applies deterministic Torchvision channel normalization.',
        x: 70,
        y: 110,
      },
      {
        id: 'backbone',
        label: 'Vision Backbones',
        sublabel: 'ResNet18 · MobileNetV3',
        stage: 'intelligence',
        detail:
          'Runs real-time inference across fine-tuned ResNet18 (94.75% test accuracy, 0.9462 macro F1), MobileNetV3 (93.94%), and a 4-block Custom CNN benchmarked on 1,600 scans.',
        x: 245,
        y: 55,
      },
      {
        id: 'hooks',
        label: 'Grad-CAM Hooks',
        sublabel: 'PyTorch Gradients',
        stage: 'core',
        detail:
          'Attaches forward activation and backward gradient hooks to the final convolutional block, weighting feature maps via global average pooling to localize tumor regions.',
        x: 245,
        y: 165,
      },
      {
        id: 'probs',
        label: 'Diagnostic Scores',
        sublabel: '4-Class Softmax',
        stage: 'storage',
        detail:
          'Outputs calibrated probability distributions across Glioma, Meningioma, Pituitary, and Healthy classes alongside per-model confusion matrix benchmarks.',
        x: 440,
        y: 55,
      },
      {
        id: 'heatmap',
        label: 'Saliency Overlay',
        sublabel: 'Streamlit Clinical UI',
        stage: 'storage',
        detail:
          'Blends normalized Grad-CAM activation heatmaps directly onto the original MRI slices in Streamlit so reviewers can visually inspect what drove each prediction.',
        x: 440,
        y: 165,
      },
    ],
    architectureEdges: [
      { from: 'mri', to: 'backbone', label: 'Tensor' },
      { from: 'backbone', to: 'hooks', label: 'Conv Grads' },
      { from: 'backbone', to: 'probs', label: 'Logits' },
      { from: 'hooks', to: 'heatmap', label: 'Saliency Map' },
    ],
    metrics: [
      { label: 'Test Accuracy', value: '94.75', suffix: '%' },
      { label: 'Macro F1-Score', value: '0.9462', suffix: '' },
      { label: 'Held-Out Scans', value: '1,600', suffix: ' MRIs' },
      { label: 'Classes', value: '4', suffix: ' Types' },
    ],
  },
  {
    id: 'cinevault',
    title: 'CineVault',
    subtitle: 'Movie streaming, TMDB discovery, and explainable review analysis',
    shortSummary:
      'Combines VidSrc/Vidora streaming, TMDB autocomplete, a personal watched diary, three benchmarked sentiment models (89.78% top accuracy), and LIME word highlights.',
    description:
      'Cinema streaming and review-analysis app combining VidSrc/Vidora playback, TMDB search, a Letterboxd-style diary, Groq NLP, three sentiment classifiers (89.78% accuracy, 0.9634 ROC-AUC), LIME token attribution, and 69 automated tests.',
    category: 'NLP & Cinema',
    filterCategory: 'NLP & AI',
    duration: 'Jan 2026 – Dec 2026',
    status: 'Live',
    featured: true,
    image: '/assets/aistudio/image_44d65733.png',
    imageAlt: 'CineVault dark UI showing TMDB movie search, In Theatres Now showcase, and NLP review analyzer navigation',
    technologies: [
      'Python',
      'Streamlit',
      'PyTorch',
      'scikit-learn',
      'LIME XAI',
      'Groq LLM',
      'TMDB API',
      'VidSrc / Vidora',
    ],
    githubRepository:
      'https://github.com/DhruvVawhle/IMDB-Movie-Review-Sentiment-Analysis',
    liveDemo: 'https://cinevault-movies.streamlit.app',
    highlights: [
      'Evaluated Logistic Regression (89.78%, 0.9634 ROC-AUC), Multinomial Naive Bayes (86.90%), and a PyTorch Bidirectional LSTM (83.30%) on 10,000 held-out IMDB reviews with zero data leakage.',
      'Integrated embedded VidSrc and Vidora playback for movies, TV shows, and anime with default English subtitles, automatic fallback, one-click No-Popup mode, and TF-IDF "More Like This" picks.',
      'Added live LIME inline word highlights, Groq review context, TMDB search-as-you-type, era-filtered community reviews, a persistent JSON watched diary, and 69 passing unit and integration tests.',
    ],
    features: [
      'Multi-model inference (LogReg, Multinomial NB, PyTorch BiLSTM) + Groq NLP',
      'Live LIME word attribution with inline underlines and score deltas',
      'Embedded VidSrc & Vidora playback with auto-fallback, English subtitles, and No-Popup mode',
      'TMDB autocomplete, TF-IDF "More Like This" shelf, and persistent watched diary',
      'Responsive 5/3/2-column layout, Light/Dark persistence, 50K corpus viewer, and 69 passing tests',
    ],
    problem:
      'Most sentiment analysis projects stay trapped inside a static notebook—without live word-level explanations, real movie discovery, or automated test coverage.',
    approach:
      'Split the Streamlit app into modular services connecting trained scikit-learn and PyTorch models, LIME attribution, Groq NLP, TMDB search, VidSrc/Vidora playback with fallback, JSON diary tracking, and 69 pytest tests.',
    architectureSummary:
      'The responsive Streamlit UI calls service modules for 4-stage text preprocessing, 3-model sentiment inference, LIME word attribution, Groq NLP, TF-IDF similarity, TMDB search, and VidSrc/Vidora playback, backed by a JSON diary and 69 pytest tests.',
    architectureNodes: [
      {
        id: 'ui',
        label: 'CineVault UI',
        sublabel: 'Stream · TMDB · Diary',
        stage: 'ingress',
        detail:
          'Responsive 5/3/2-column Streamlit app with TMDB live search-as-you-type, embedded VidSrc/Vidora streaming with auto-fallback and No-Popup mode, era filters, and a live review analyzer.',
        x: 70,
        y: 110,
      },
      {
        id: 'prep',
        label: 'Lexical & TF-IDF',
        sublabel: '4-Stage NLP · Similarity',
        stage: 'core',
        detail:
          'Runs a deterministic 4-stage cleaning and lemmatization pipeline into 20K TF-IDF features with zero train/test leakage while powering cosine-similarity "More Like This" picks.',
        x: 245,
        y: 55,
      },
      {
        id: 'models',
        label: 'Model Ensemble',
        sublabel: 'LogReg · NB · BiLSTM',
        stage: 'intelligence',
        detail:
          'Benchmarks Logistic Regression (89.78% accuracy, 0.9634 ROC-AUC), Multinomial Naive Bayes (86.90%), and a PyTorch Bidirectional LSTM (83.30%) across 10,000 held-out IMDB reviews.',
        x: 245,
        y: 165,
      },
      {
        id: 'lime',
        label: 'LIME & Groq NLP',
        sublabel: 'Token Attribution · LLM',
        stage: 'intelligence',
        detail:
          'Computes live LIME token-level attribution weights for inline positive/negative word highlighting alongside Groq LLM contextual summaries of review sentiment.',
        x: 440,
        y: 55,
      },
      {
        id: 'tests',
        label: 'QA & Persistence',
        sublabel: '69 Tests · JSON Diary',
        stage: 'storage',
        detail:
          'Stores star-rated watched diary entries and Light/Dark UI preferences in persistent JSON while 69 automated pytest unit and integration tests validate every service module.',
        x: 440,
        y: 165,
      },
    ],
    architectureEdges: [
      { from: 'ui', to: 'prep', label: 'Review / Query' },
      { from: 'prep', to: 'models', label: 'Features' },
      { from: 'models', to: 'lime', label: 'Explain' },
      { from: 'models', to: 'tests', label: '69 Tests' },
    ],
    metrics: [
      { label: 'Top Accuracy', value: '89.78', suffix: '%' },
      { label: 'ROC-AUC', value: '0.9634', suffix: '' },
      { label: 'IMDB Corpus', value: '50,000', suffix: ' Reviews' },
      { label: 'Test Suite', value: '69', suffix: ' Passing' },
    ],
  },
  {
    id: 'medtalk',
    title: 'MedTalk',
    subtitle: 'Multilingual voice healthcare chatbot',
    shortSummary:
      'Lets patients ask preliminary health questions out loud in regional languages and hear spoken guidance via Flask, Gemini, and Google Cloud Speech.',
    description:
      'Voice-first healthcare guidance assistant built with Python, Flask REST APIs, Google Gemini reasoning, and Google Cloud Speech-to-Text and Text-to-Speech.',
    category: 'AI Healthcare',
    filterCategory: 'NLP & AI',
    duration: 'Jan 2025 – May 2025',
    status: 'Archived',
    featured: false,
    image: '/assets/aistudio/image_caa8598b.png',
    imageAlt: 'MedTalk multilingual healthcare chatbot interface answering medical questions in English and Hindi with voice input',
    technologies: [
      'Python',
      'Flask',
      'Gemini API',
      'Google Cloud Platform (GCP)',
      'REST APIs',
    ],
    githubRepository: 'https://github.com/DhruvVawhle/MedTalk-AI-Chatbot',
    liveDemo: null,
    highlights: [
      'Handled 24/7 spoken preliminary health questions across multiple languages using Google Cloud STT/TTS and the Gemini API.',
      'Built a straightforward Flask REST backend to transcribe audio, frame safe medical prompts, and return spoken replies.',
    ],
    features: [
      'Multilingual voice conversation via Google Cloud STT and TTS',
      'Preliminary health query responses powered by Google Gemini',
      'Modular Flask REST API backend',
    ],
    problem:
      'Language barriers and closed after-hours clinics make it difficult for patients in multilingual communities to get basic preliminary health guidance.',
    approach:
      'Connected Google Cloud Speech-to-Text and Text-to-Speech to a Flask REST backend and Gemini so people can speak naturally instead of typing health questions in English.',
    architectureSummary:
      'Spoken audio is transcribed by Google Cloud STT, sent through a Flask REST service that prompts Gemini for preliminary guidance, and played back as speech via Google Cloud TTS.',
    architectureNodes: [
      {
        id: 'mic',
        label: 'Voice Client',
        sublabel: 'Multilingual Audio',
        stage: 'ingress',
        detail:
          'Web chat and microphone interface letting patients speak or type preliminary health questions in English or regional languages like Hindi.',
        x: 70,
        y: 110,
      },
      {
        id: 'stt',
        label: 'Cloud STT',
        sublabel: 'GCP Speech-to-Text',
        stage: 'core',
        detail:
          'Transcribes incoming patient voice clips through Google Cloud Speech-to-Text with automatic language detection before passing clean text to the API.',
        x: 245,
        y: 55,
      },
      {
        id: 'flask',
        label: 'Flask REST Core',
        sublabel: 'Python API Service',
        stage: 'core',
        detail:
          'Manages conversation state, injects preliminary-care safety disclaimers into system instructions, and coordinates speech and LLM responses over REST.',
        x: 245,
        y: 165,
      },
      {
        id: 'gemini',
        label: 'Gemini Reasoning',
        sublabel: 'Google Gemini API',
        stage: 'intelligence',
        detail:
          'Generates clear, accessible preliminary health guidance directly in the caller’s language while advising clinical consultation for diagnosis and prescriptions.',
        x: 440,
        y: 55,
      },
      {
        id: 'tts',
        label: 'Cloud TTS',
        sublabel: 'Spoken Playback',
        stage: 'storage',
        detail:
          'Synthesizes the multilingual text guidance into natural spoken audio via Google Cloud Text-to-Speech and returns both text bubbles and voice playback.',
        x: 440,
        y: 165,
      },
    ],
    architectureEdges: [
      { from: 'mic', to: 'stt', label: 'Audio In' },
      { from: 'stt', to: 'flask', label: 'Query' },
      { from: 'flask', to: 'gemini', label: 'Prompt' },
      { from: 'gemini', to: 'tts', label: 'Audio Out' },
    ],
    metrics: [
      { label: 'Availability', value: '24/7', suffix: ' Voice Access' },
      { label: 'Pipeline', value: 'STT→TTS', suffix: ' End-to-End' },
      { label: 'Runtime', value: 'Flask', suffix: ' REST API' },
      { label: 'Lifecycle', value: '2025', suffix: ' Archived' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pram-educate',
    company: 'PRAM Educate IT Software LLP',
    role: 'Technical & Functional Testing Intern',
    employmentType: 'Internship',
    duration: 'Aug 2026 – Oct 2026',
    location: 'Tanuku, Andhra Pradesh, India',
    technologies: [
      'Technical Testing',
      'Functional Testing',
      'Test Case Design',
      'Defect Reporting',
      'Mobile App Testing',
    ],
    responsibilities: [
      'Completed over 150 hours of On-The-Job training (06 Aug 2026 – 05 Oct 2026) focusing on technical and functional testing of the PRAM Edu Mobile App.',
      'Authored and executed QA test cases across core mobile user journeys, verifying workflows and logging reproducible defects.',
    ],
    highlight: '150+ hours OJT (06 Aug – 05 Oct 2026) · PRAM Edu Mobile App',
    verifiedId: 'PRAM ID: ST29068',
    certificateId: 'pram-educate-internship',
  },
  {
    id: 'codsoft',
    company: 'CodSoft',
    role: 'Web Development Intern',
    employmentType: 'Internship',
    duration: 'Dec 2025 – Jan 2026',
    location: 'Mumbai, India',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub'],
    responsibilities: [
      'Designed, built, and deployed responsive web applications and reusable UI components using semantic HTML, CSS, JavaScript, Git, and GitHub Pages.',
    ],
    highlight: 'Responsive UI Systems & GitHub Pages Delivery',
    verifiedId: 'Verified Internship Completion',
    certificateId: 'codsoft-internship',
  },
  {
    id: 'compozent',
    company: 'Compozent',
    role: 'Software Development Engineer (Web) Intern',
    employmentType: 'Internship',
    duration: 'Dec 2024 – Jan 2025',
    location: 'Mumbai, India',
    technologies: ['React.js', 'Node.js', 'Agile', 'Git', 'Code Reviews'],
    responsibilities: [
      'Developed and shipped production web features using React and Node.js inside an Agile sprint workflow.',
      'Debugged, refactored, and optimized client/server modules while collaborating through Git pull requests, sprint planning, and peer code reviews.',
      'Recognized by the HR team for initiative, dedication, and rapid ownership.',
    ],
    highlight: 'Production React & Node.js · HR Recognition',
    verifiedId: 'Verified Internship Completion',
    certificateId: 'compozent-internship',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'analytrix',
    name: 'Analytrix’26 Datathon',
    recognition: 'Top 15–20 Teams',
    organizer: 'TCET · Society for Data Science (S4DS)',
    date: 'Feb 2026',
    roleTeam: 'Team C72 · Data Pipeline & Visualization Lead',
    description:
      'Placed among the Top 15–20 teams at the Analytrix’26 Datathon (TCET · S4DS), building an AI analytical pipeline over raw unstructured datasets.',
    challenge:
      'Cleaning noisy unstructured data under strict sprint constraints without sacrificing statistical reliability.',
    role: 'Led Python/Pandas cleaning pipelines, statistical modeling, and high-signal visual dashboards.',
    outcome: 'Placed among the Top 15–20 teams at Analytrix’26 Datathon.',
    techStack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'AI Agent'],
    certificateId: 'analytrix-hackathon',
  },
  {
    id: 'medimitra',
    name: 'Smart India Hackathon (SIH) 2025 — MediMitra',
    recognition: 'Top 30 College Finalist',
    organizer: 'Smart India Hackathon 2025 · PS ID: SIH25049',
    date: 'Sep 2025',
    roleTeam: 'Team Lead · Team MediMitra (6 Members)',
    description:
      'Led a 6-member team building a multilingual AI public-health assistant operating natively over WhatsApp for low-bandwidth rural communities.',
    challenge:
      'Delivering reliable multilingual healthcare awareness without requiring dedicated mobile app installs or fast internet.',
    role: 'Team Lead & AI Architect — designed n8n workflow automation and multilingual Gemini NLU pipelines.',
    outcome: 'Selected among Top 30 college finalists for national software-track submission.',
    techStack: ['WhatsApp API', 'n8n', 'Gemini API', 'MongoDB'],
    certificateId: 'medimitra-hackathon',
  },
  {
    id: 'edith',
    name: 'Edith – AI Agent Buildathon',
    recognition: 'AI Agent & Conversational Bot',
    organizer: 'Technium (SLRTCE) · 12-Hour Buildathon',
    date: '2025',
    roleTeam: 'Team Fantastic Four · AI Agent Engineer',
    description:
      'Built an AI agent and conversational bot during the 12-hour Edith – AI Agent Buildathon organized by Technium (SLRTCE).',
    challenge:
      'Designing, wiring, and shipping a responsive AI agent and conversational bot within a 12-hour buildathon sprint.',
    role: 'Built the AI agent workflow and conversational bot integration using n8n, Gemini API, and Python.',
    outcome: 'Shipped a working AI agent and conversational bot within the 12-hour sprint.',
    techStack: ['AI Agent', 'Conversational Bot', 'n8n', 'Gemini API', 'Python'],
    certificateId: 'edith-hackathon',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'krishi-copyright',
    title: 'KrishiSaathi – The Farmer’s Guide (Software Copyright Registration)',
    shortName: 'KrishiSaathi Software Copyright',
    issuer: 'Government of India · Copyright Office',
    date: 'Oct 2026',
    credentialId: 'SW-2026024057',
    verifyUrl:
      'https://www.copyright.gov.in/CopyrightROC_Details.aspx?Diary_No=297co06zxeS95LxF0B6+7Q%3d%3d&Roc_No=3Y7Lsh3p&Id=LQw9gNfDp3hsL7Y3',
    category: 'AI & ML',
    isCopyright: true,
  },
  {
    id: 'claude-code',
    title: 'Claude Academy: Claude Code in Action',
    shortName: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: 'Nov 2026',
    credentialId: '3a65b7934e8d1c6314ee0e439738fdb2',
    verifyUrl:
      'https://academy.claude.com/verify/3a65b7934e8d1c6314ee0e439738fdb2',
    category: 'AI & ML',
  },
  {
    id: 'ibm-granite',
    title: 'Summarizing Data Using IBM Granite',
    shortName: 'IBM Granite Data Summarization',
    issuer: 'IBM',
    date: 'Nov 2026',
    credentialId: null,
    verifyUrl: null,
    category: 'AI & ML',
  },
  {
    id: 'gcp-ai-sec',
    title: 'Introduction to Security in the World of AI',
    shortName: 'Security in the World of AI',
    issuer: 'Google Cloud',
    date: 'Jan 2026',
    credentialId: null,
    verifyUrl:
      'https://www.skills.google/public_profiles/f2ebe9f4-180d-4465-83f9-221e26fc3fff/badges/21534379',
    category: 'Cloud',
  },
  {
    id: 'gcp-data',
    title: 'Exploring Data Transformation with Google Cloud',
    shortName: 'Data Transformation with GCP',
    issuer: 'Google Cloud',
    date: 'Aug 2025',
    credentialId: null,
    verifyUrl:
      'https://www.skills.google/public_profiles/f2ebe9f4-180d-4465-83f9-221e26fc3fff/badges/17319358',
    category: 'Cloud',
  },
  {
    id: 'gcp-genai',
    title: 'Introduction to Generative AI',
    shortName: 'Intro to Generative AI',
    issuer: 'Google Cloud',
    date: 'Jan 2025',
    credentialId: null,
    verifyUrl:
      'https://www.skills.google/public_profiles/f2ebe9f4-180d-4465-83f9-221e26fc3fff/badges/13721020',
    category: 'AI & ML',
  },
  {
    id: 'cisco-ds',
    title: 'Introduction to Data Science',
    shortName: 'Intro to Data Science',
    issuer: 'Cisco Networking Academy',
    date: 'Aug 2025',
    credentialId: 'CISCO-DS-9192',
    verifyUrl: 'https://www.netacad.com/',
    category: 'Data Science',
  },
  {
    id: 'infosys-py',
    title: 'Basics of Python',
    shortName: 'Basics of Python',
    issuer: 'Infosys Springboard',
    date: 'Jan 2025',
    credentialId: null,
    verifyUrl: 'https://verify.onwingspan.com/',
    category: 'Programming',
  },
  {
    id: 'pyverse-py',
    title: 'Pyverse — Application Creation Using Python',
    shortName: 'Pyverse Python',
    issuer: 'SLRTCE · Department of IT',
    date: 'Jul 2025',
    credentialId: null,
    verifyUrl: null,
    category: 'Programming',
  },
  {
    id: 'nxtwave-ai',
    title: 'AI for Students: Build Your Own Generative AI Model',
    shortName: 'Generative AI Model Workshop',
    issuer: 'NxtWave',
    date: 'Aug 2025',
    credentialId: null,
    verifyUrl: 'https://www.nxtwave.in/',
    category: 'AI & ML',
  },
  {
    id: 'edunet-ai',
    title: 'Foundation Course on Green Skills & Artificial Intelligence',
    shortName: 'Green Skills & AI',
    issuer: 'Edunet Foundation',
    date: 'Jan 2026',
    credentialId: 'EDUNET-GREEN-AI-7721',
    verifyUrl: 'https://edunetfoundation.org/',
    category: 'AI & ML',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'frameworks',
    title: 'Frameworks & Web',
    subtitle: 'Full-stack React, Next.js, Node & Python web runtimes',
    skills: [
      {
        name: 'Next.js',
        descriptor: 'App Router, SSR, edge gateways & kiosk interfaces',
        projects: ['promptshield', 'campusai'],
      },
      {
        name: 'React.js',
        descriptor: 'Component architecture, hooks & code-split SPAs',
        projects: ['krishisaathi', 'campusai'],
        experienceIds: ['compozent'],
      },
      {
        name: 'Node.js & Express',
        descriptor: 'REST APIs, OAuth flows & webhook orchestration',
        projects: ['krishisaathi'],
        experienceIds: ['compozent'],
      },
      {
        name: 'Tailwind CSS',
        descriptor: 'Tokenized design systems & responsive layouts',
        projects: ['promptshield', 'campusai'],
      },
      {
        name: 'Flask & FastAPI',
        descriptor: 'Python microservices, ML serving & voice pipelines',
        projects: ['campusai', 'medtalk'],
      },
    ],
  },
  {
    id: 'ml-security',
    title: 'ML & AI Security',
    subtitle: 'Explainable deep learning, forecasting & LLM defense',
    skills: [
      {
        name: 'Prompt Injection Defense',
        descriptor: 'Heuristic scoring, obfuscation stripping & policy engines',
        projects: ['promptshield'],
      },
      {
        name: 'PyTorch & Grad-CAM',
        descriptor: 'CNNs, BiLSTM, transfer learning & saliency hooks',
        projects: ['braintumordetection', 'cinevault'],
      },
      {
        name: 'scikit-learn & LIME',
        descriptor: 'NLP pipelines, benchmarks & token-level attribution',
        projects: ['cinevault', 'braintumordetection'],
      },
      {
        name: 'ARIMA Forecasting',
        descriptor: 'Time-series agricultural commodity price prediction',
        projects: ['krishisaathi'],
      },
      {
        name: 'Gemini API & Groq LPU',
        descriptor: 'Multimodal NLU, low-latency Llama 3.3 & Whisper STT',
        projects: ['promptshield', 'campusai', 'cinevault', 'medtalk'],
      },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Strongly typed web systems, ML scripting & SQL',
    skills: [
      {
        name: 'TypeScript',
        descriptor: 'End-to-end type contracts and gateway safety',
        projects: ['promptshield', 'campusai'],
      },
      {
        name: 'Python',
        descriptor: 'Deep learning, ARIMA, FastAPI/Flask & automated tests',
        projects: ['braintumordetection', 'cinevault', 'krishisaathi', 'campusai', 'medtalk'],
      },
      {
        name: 'JavaScript',
        descriptor: 'Interactive DOM engineering and async service layers',
        projects: ['krishisaathi'],
        experienceIds: ['compozent', 'codsoft'],
      },
      {
        name: 'SQL',
        descriptor: 'Relational schema design and structured queries',
        projects: ['campusai'],
      },
      {
        name: 'HTML & CSS',
        descriptor: 'Accessible semantics, grid systems & typography',
        projects: ['promptshield', 'campusai', 'krishisaathi'],
        experienceIds: ['codsoft'],
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Retrieval',
    subtitle: 'Hybrid document, real-time, relational & vector stores',
    skills: [
      {
        name: 'Firebase Firestore',
        descriptor: 'Real-time cart sync and immutable HMAC audit trails',
        projects: ['promptshield', 'krishisaathi'],
      },
      {
        name: 'MongoDB',
        descriptor: 'Document catalogs, aggregation & order ledgers',
        projects: ['krishisaathi'],
      },
      {
        name: 'FAISS & SQLite3',
        descriptor: 'Hybrid semantic vector retrieval + structured campus tables',
        projects: ['campusai'],
      },
      {
        name: 'Upstash Redis',
        descriptor: 'Edge rate limiting and low-latency policy caching',
        projects: ['promptshield'],
      },
      {
        name: 'MySQL',
        descriptor: 'ACID relational modeling and normalized reporting',
        projects: ['krishisaathi'],
      },
    ],
  },
  {
    id: 'cloud-qa',
    title: 'Cloud, DevOps & QA',
    subtitle: 'Deployment pipelines, API validation & test assurance',
    skills: [
      {
        name: 'Vercel, AWS & GCP',
        descriptor: 'Edge deployments, Cloud STT/TTS & managed AI APIs',
        projects: ['promptshield', 'krishisaathi', 'medtalk'],
      },
      {
        name: 'Docker & Git',
        descriptor: 'Reproducible containers, branching & PR code reviews',
        projects: ['promptshield', 'campusai', 'braintumordetection'],
        experienceIds: ['compozent', 'codsoft'],
      },
      {
        name: 'Functional QA & Testing',
        descriptor: '150+ hrs mobile QA, test design & 69-test NLP suite',
        projects: ['cinevault'],
        experienceIds: ['pram-educate'],
      },
      {
        name: 'REST APIs & Postman',
        descriptor: 'Contract validation, endpoint design & error handling',
        projects: ['promptshield', 'krishisaathi', 'medtalk'],
      },
    ],
  },
];
