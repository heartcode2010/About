export interface StatMetric {
  value: string;
  label: string;
  context: string;
}

export interface SkillCategory {
  id: 'ai' | 'fullstack' | 'mobile' | 'creative';
  title: string;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  image?: string;
  codePreview?: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface DesignWorkItem {
  id: string;
  title: string;
  discipline: string;
  year: string;
  summary: string;
  specs: string;
  rationale: string;
  palette: string[];
  image: string;
  isLogoSpecimen?: boolean;
}

export interface CommunityItem {
  id: string;
  name: string;
  kind: string;
  audience: string;
  description: string;
  highlights: string[];
  url: string;
  ctaLabel: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  topic: string;
  readTime: string;
  published: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const PROFILE = {
  name: 'Aniebietabasi Enobong Etukudo',
  shortName: 'Aniebietabasi Etukudo',
  moniker: 'Ambassador Heartcode',
  role: 'STEM Innovator, Software Developer & Creative Technologist',
  title: 'Founder & CEO, Heartcode Technologies',
  company: 'Heartcode Technologies',
  philosophy: 'Think beyond boundaries. Create with purpose. Innovate for impact.',
  email: 'aniebietabasienobong@gmail.com',
  githubUrl: 'https://github.com/heartcode2010',
  githubHandle: 'heartcode2010',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Aniebietabasi%20Etukudo',
  location: 'Available Globally · Engineering, Design, Writing & Education',
  portraitImage: '/assets/aistudio/file_00000000ebec82109a668c51e43e6fa2_039b0bd8.png',
  companyLogoImage: '/assets/aistudio/file_00000000cba481f4afa7e06a0b78e8ef_86f57326.png',
  flagshipSite: 'https://myskoolcbt.netlify.app',
  disciplines: [
    'Software & Web Engineering',
    'UI/UX & Graphics Design',
    'AI & Prompt Engineering',
    'Technical & Creative Writing',
    'Digital Entrepreneurship',
    'STEM Education & Mentorship',
  ],
};

export const ROLE_LENSES = [
  {
    id: 'architect',
    label: 'Software & AI Architect',
    headline: 'Cyber intelligence, autonomous AI pipelines & high-availability web platforms.',
    metric: '280+ Repos · 99.9% Uptime',
  },
  {
    id: 'designer',
    label: 'Graphics & UI/UX Designer',
    headline: 'Human-crafted visual identities, Swiss editorial posters & precision interfaces.',
    metric: 'Brand Systems · Grid Typography',
  },
  {
    id: 'author',
    label: 'Author & Educator',
    headline: 'Author of The Complete Writing Economy & builder of STEM WhatsApp communities.',
    metric: 'Science Zone · UNIFY · Writing Academy',
  },
];

export const BOOK = {
  title: 'The Complete Writing Economy',
  subtitle: 'From Words to Wealth',
  academy: 'Heartcode Global Writing Academy',
  author: 'Aniebietabasi Enobong Etukudo (Ambassador Heartcode)',
  description:
    'A comprehensive guide to turning writing craft, storytelling, copywriting, and technical knowledge into sustainable digital income, influence, and long-term opportunities in the modern writing economy.',
  pillars: [
    'Monetizing technical writing, copywriting & digital storytelling',
    'Building authority across publications, products & client retainers',
    'Bridging creative clarity with modern digital entrepreneurship',
  ],
  websiteUrl: 'https://the-complete-writing-economy.vercel.app/',
  purchaseUrl: 'https://selar.com/x1699t6z95',
};

export const COMMUNITIES: CommunityItem[] = [
  {
    id: 'science-zone',
    name: 'Science Zone',
    kind: 'WhatsApp Educational Channel',
    audience: 'STEM Students & Exam Candidates',
    description:
      'Dedicated educational broadcast channel delivering curated STEM learning resources, WAEC & examination preparation materials, science breakdowns, and academic opportunities.',
    highlights: [
      'Exam readiness notes, past question insights & STEM study guides',
      'Scholarship, competition & academic opportunity alerts',
    ],
    url: 'https://whatsapp.com/channel/0029VagKsOGG8l57rYQRSn2V',
    ctaLabel: 'Follow Science Zone Channel',
  },
  {
    id: 'unify-community',
    name: 'UNIFY',
    kind: 'Educational WhatsApp Community',
    audience: 'Learners, Builders & Mentors',
    description:
      'An active peer-learning and mentorship community uniting ambitious students and young technologists for academic support, digital skill sharing, and collaborative growth.',
    highlights: [
      'Direct peer academic support, exam prep discussions & mentorship',
      'Digital skills empowerment & guided career pathways',
    ],
    url: 'https://chat.whatsapp.com/HuxPAC7leYf1XZ5wZOcf3x',
    ctaLabel: 'Join UNIFY Community',
  },
];

export const DESIGN_WORKS: DesignWorkItem[] = [
  {
    id: 'heartcode-brand-mark',
    title: 'Heartcode Technologies Identity System',
    discipline: 'Brand Identity & Logo Architecture',
    year: '2025',
    summary:
      'Signature vector brand mark uniting a human heart silhouette with syntax brackets </>, executed in an electric cobalt-to-magenta spectrum paired with wide architectural tracking.',
    specs: 'Vector Geometry · Geometric Sans Wordmark · Brand Guidelines',
    rationale:
      'Designed to communicate engineering precision fused with human purpose — reflecting the philosophy that software and technology should remain deeply human-centered.',
    palette: ['#0057FF', '#7B2CBF', '#FF007A', '#0A1647'],
    image: '/assets/aistudio/file_00000000cba481f4afa7e06a0b78e8ef_86f57326.png',
    isLogoSpecimen: true,
  },
  {
    id: 'brand-grid-system',
    title: 'Modular Identity & Print Swatch System',
    discipline: 'Graphics Design & Art Direction',
    year: '2025',
    summary:
      'End-to-end visual identity framework spanning tactile color swatch calibration, grid-constructed logomarks, stationery systems, and editorial typography guidelines.',
    specs: 'Swiss Grid System · Print & Digital Color Calibration · Editorial Specs',
    rationale:
      'Every brand artifact starts on measured proportions and physical material discipline before translating into digital UI components and marketing collateral.',
    palette: ['#D97757', '#6B7F46', '#9BB7D4', '#18181B'],
    image: '/src/assets/images/design_brand_system_1796037206116.jpg',
  },
  {
    id: 'swiss-poster-exhibition',
    title: 'Geometry in Form — Visual Poster Series',
    discipline: 'Editorial Poster & Visual Composition',
    year: '2024',
    summary:
      'Large-format typographic and geometric poster design exploring high-contrast cobalt, burnt vermilion, and warm paper negative space.',
    specs: 'Large Format Print · Asymmetric Swiss Grid · High-Contrast Palette',
    rationale:
      'Rooted in classic modernist poster discipline—balancing bold visual rhythm with razor-sharp hierarchy so the message reads across an entire room.',
    palette: ['#1D4ED8', '#D96B27', '#F5EFE6', '#111114'],
    image: '/src/assets/images/design_poster_gallery_1796037205703.jpg',
  },
  {
    id: 'editorial-ui-craft',
    title: 'Editorial UI/UX & Typographic Systems',
    discipline: 'UI/UX Design & Digital Product Craft',
    year: '2025',
    summary:
      'Interface design architecture pairing structured editorial column grids, deliberate type pairings, and calibrated surface contrast across web and mobile products.',
    specs: 'Multi-Breakpoint Grids · Type Scale Systems · Component Libraries',
    rationale:
      'Great interfaces feel effortless because visual hierarchy, spacing math, and interactive feedback are designed intentionally from first principles.',
    palette: ['#F4EFE6', '#F97316', '#27272A', '#09090B'],
    image: '/src/assets/images/design_ui_craft_1796037207126.jpg',
  },
];

export const KPI_METRICS: StatMetric[] = [
  {
    value: '280+',
    label: 'GitHub Repositories',
    context: 'github.com/heartcode2010',
  },
  {
    value: '5,000+',
    label: 'CBT Questions Served',
    context: 'MySkool WAEC CBT Platform',
  },
  {
    value: '20+',
    label: 'Active Edu Communities',
    context: 'Science Zone, UNIFY & Learning Hubs',
  },
  {
    value: '5+ yrs',
    label: 'Multimodal Craft',
    context: 'Code, Design, AI & Writing',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI & Cyber Intelligence',
    summary: 'Multimodal AI agents, prompt engineering, computer vision, and defensive intelligence.',
    items: [
      'Artificial Intelligence',
      'Prompt Engineering',
      'Autonomous LLM Agents',
      'PyTorch / TensorFlow',
      'OpenCV Computer Vision',
      'LangChain / RAG',
      'FastAPI Inference',
      'Cyber Intelligence OS',
    ],
  },
  {
    id: 'fullstack',
    title: 'Software & Web Engineering',
    summary: 'Typed frontends, real-time web applications, EdTech portals, and resilient backends.',
    items: [
      'TypeScript / JavaScript',
      'React / Next.js',
      'Node.js / Express',
      'Python / Django / Flask',
      'REST & GraphQL APIs',
      'PostgreSQL / Redis',
      'Tailwind CSS / WebGL',
      'Rust / PHP / Laravel',
    ],
  },
  {
    id: 'creative',
    title: 'Design, Writing & Digital Strategy',
    summary: 'Human-centered graphics design, UI/UX systems, technical/creative writing, and marketing.',
    items: [
      'UI/UX Design',
      'Graphics Design & Branding',
      'Technical Writing',
      'Creative Storytelling',
      'Copywriting & Content Creation',
      'Digital Marketing',
      'Editorial Layout Systems',
      'Publishing & Curriculum Design',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile & Automation',
    summary: 'Cross-platform mobile apps, telemetry helpers, and workflow orchestration bots.',
    items: [
      'React Native / Expo',
      'Flutter / Dart',
      'Swift (iOS) & Kotlin (Android)',
      'Progressive Web Apps (PWA)',
      'N8N Workflow Automation',
      'Python Scripting & Scraping',
      'Git Version Control',
    ],
  },
];

export const GLOBE_SKILLS = [
  'TypeScript',
  'Next.js',
  'React',
  'Python',
  'UI/UX',
  'Graphics',
  'Copywriting',
  'Prompting',
  'PyTorch',
  'WebGL',
  'FastAPI',
  'Node.js',
  'Tailwind',
  'PostgreSQL',
  'LangChain',
  'Cyber OS',
  'EdTech',
  'Storytelling',
  'Rust',
  'GraphQL',
  'N8N',
  'Marketing',
  'Kotlin',
  'Git',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Founder & Chief Executive Officer',
    organization: 'Heartcode Technologies',
    period: 'Present',
    location: 'Global Studio · Innovation & Digital Solutions',
    summary:
      'Leading Heartcode Technologies in building impactful digital solutions spanning AI platforms, cyber intelligence systems, EdTech examination software, brand design, and custom client builds.',
    highlights: [
      'Architected and launched MySkool WAEC CBT (myskoolcbt.netlify.app) with 5,000+ past questions and offline study access.',
      'Directs engineering, UI/UX design, and AI research across HEARTCODE Cyber OS, Dark Obsydia AI, Cyclun AI, and Arcan Finance.',
    ],
  },
  {
    role: 'Educator, Author & Community Builder',
    organization: 'Heartcode Global Writing Academy · Science Zone · UNIFY',
    period: 'Present',
    location: 'STEM & Writing Education',
    summary:
      'Authored "The Complete Writing Economy", leads WhatsApp educational channels and peer learning communities, and mentors young minds in technology, writing, and digital entrepreneurship.',
    highlights: [
      'Published The Complete Writing Economy (the-complete-writing-economy.vercel.app) empowering writers to build sustainable digital careers.',
      'Built and manages Science Zone and UNIFY educational communities delivering exam prep materials, academic opportunities, and tech mentorship.',
    ],
  },
  {
    role: 'Academy Lead & Software Specialist',
    organization: 'E-Douglas Technologies',
    period: 'Present',
    location: 'Engineering Education & Product Delivery',
    summary:
      'Leading E-Douglas Technologies’ technical academy while engineering software solutions, designing practical curricula, and mentoring emerging developers.',
    highlights: [
      'Bridged hands-on software engineering training with real-world web, AI, and UI/UX delivery.',
      'Guided students from foundational programming concepts to shipping live web deployments.',
    ],
  },
  {
    role: 'Freelance Technologist, Designer & Digital Strategist',
    organization: 'Ambassador Heartcode · Independent Studio',
    period: '5+ Years',
    location: 'Worldwide Remote',
    summary:
      'Partnering with individuals, startups, and businesses to transform ideas into reality through full-stack development, graphics & UI/UX design, copywriting, and digital marketing.',
    highlights: [
      'Maintains 280+ repositories across TypeScript, Python, Web, and mobile toolchains on GitHub (@heartcode2010).',
      'Combines technical execution with brand storytelling and conversion-focused digital design.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'myskool-cbt',
    title: 'MySkool WAEC CBT',
    category: 'EdTech Exam Platform',
    year: '2025',
    description:
      'Live Nigerian WAEC SSCE Computer-Based Testing platform with 5,000+ past questions, step-by-step solutions, MathJax scientific notation, and offline study mode.',
    architecture:
      'Engineered for low-latency exam simulation on mobile and desktop browsers. Integrates Nigerian carrier prefix validation (+234 MTN/Airtel/Glo/9mobile), MathJax TeX equation rendering, offline study library caching, and instant score diagnostics.',
    highlights: [
      '5,000+ real WAEC past questions with step-by-step mathematical and scientific solutions.',
      'Nigerian candidate mobile portal with carrier prefix validation and offline study library.',
      'Deployed live on Netlify Edge with dark/light theme switching and rapid subject filtering.',
    ],
    stack: ['JavaScript', 'MathJax', 'PWA / Offline', 'Netlify Edge'],
    image: '/src/assets/images/project_agent_system_1796035610013.jpg',
    githubUrl: 'https://github.com/heartcode2010',
    liveUrl: 'https://myskoolcbt.netlify.app',
  },
  {
    id: 'heartcode-cyber-os',
    title: 'HEARTCODE Cyber Intelligence OS',
    category: 'Security & Intelligence OS',
    year: '2025',
    description:
      'Full-stack cyber intelligence operating interface written in TypeScript for threat telemetry, reconnaissance workflows, and modular command execution.',
    architecture:
      'Built as an extensible browser-native intelligence workspace using strict TypeScript modules, deterministic command parsing, and structured signal inspection panes.',
    highlights: [
      'Modular TypeScript command kernel for structured intelligence lookups and workflow chaining.',
      'Designed for high-density analyst ergonomics with rapid keyboard navigation.',
      'Open-sourced under github.com/heartcode2010/HEARTCODE.',
    ],
    stack: ['TypeScript', 'Cyber OS', 'Full-Stack', 'CLI Kernel'],
    image: '/src/assets/images/project_cloud_engine_1796035610785.jpg',
    githubUrl: 'https://github.com/heartcode2010/HEARTCODE',
  },
  {
    id: 'cyclun-ai',
    title: 'Cyclun AI Platform',
    category: 'AI Product Architecture',
    year: '2025',
    description:
      'Modern AI-powered web application engineered for intelligent workflow execution, interactive synthesis, and sleek dark-mode responsiveness.',
    architecture:
      'Frontend and API layer deployed on Vercel edge infrastructure with high-contrast modular UI components and low-latency prompt handling.',
    highlights: [
      'Responsive AI workspace designed for clarity and rapid iteration.',
      'Live deployment at cyclunai.vercel.app backed by GitHub repository.',
    ],
    stack: ['TypeScript', 'AI Workflows', 'Vercel Edge', 'UI/UX'],
    image: '/src/assets/images/project_neural_vision_1796035610897.jpg',
    githubUrl: 'https://github.com/heartcode2010/cyclunai',
    liveUrl: 'https://cyclunai.vercel.app',
  },
  {
    id: 'dark-obsydia-ai',
    title: 'Dark Obsydia AI',
    category: 'Autonomous AI Systems',
    year: '2025',
    description:
      'Specialized dark-ops AI architecture designed for autonomous reasoning, prompt orchestration, and technical workflow automation.',
    architecture:
      'Combines low-latency inference endpoints with structured agent directives and isolated execution sandboxes for technical operations.',
    highlights: [
      'Autonomous reasoning loops with strict operational guardrails.',
      'Custom web portal deployed at darkobsydia.tech.',
    ],
    stack: ['AI Agents', 'Automation', 'Cloud API'],
    codePreview: `// dark-obsydia-ai :: agent dispatcher
export async function dispatchNode(task: SignalTask) {
  const plan = await planner.synthesize(task.context);
  return executor.verifyAndRun(plan, { sandbox: true });
}`,
    githubUrl: 'https://github.com/heartcode2010/dark-obsydia-ai',
    liveUrl: 'https://darkobsydia.tech',
  },
  {
    id: 'arcan-finance',
    title: 'Arcan Finance',
    category: 'FinTech Web Architecture',
    year: '2025',
    description:
      'Financial intelligence and digital asset management web platform built with crisp quantitative interfaces and modern edge deployment.',
    architecture:
      'Engineered for clarity across dense financial views using modular layout primitives and edge-cached delivery on Vercel.',
    highlights: [
      'Streamlined financial workspace balancing density and visual calm.',
      'Live deployment at arcanfinance.vercel.app.',
    ],
    stack: ['FinTech', 'Web UI', 'Analytics', 'Vercel'],
    codePreview: `// arcan-finance :: portfolio ledger
export function computeAllocation(positions: Position[]) {
  return positions.reduce((acc, p) => acc + p.weight * p.value, 0);
}`,
    githubUrl: 'https://github.com/heartcode2010/arcanfinance',
    liveUrl: 'https://arcanfinance.vercel.app',
  },
  {
    id: 'writing-economy-platform',
    title: 'The Complete Writing Economy Hub',
    category: 'Publishing & EdTech Platform',
    year: '2025',
    description:
      'Digital publishing and writing academy showcase powering Heartcode Global Writing Academy and direct book distribution.',
    architecture:
      'Conversion-focused React experience integrating editorial storytelling, academy mentorship onboarding, and Selar commerce fulfillment.',
    highlights: [
      'Live flagship publishing portal at the-complete-writing-economy.vercel.app.',
      'Integrated direct checkout pipeline via Selar.',
    ],
    stack: ['React', 'Editorial UI', 'Digital Commerce', 'Vercel'],
    codePreview: `// writing-economy :: academy hub
export const PublishingCore = {
  academy: "Heartcode Global Writing Academy",
  flagship: "The Complete Writing Economy",
  checkout: "https://selar.com/x1699t6z95"
};`,
    githubUrl: 'https://github.com/heartcode2010',
    liveUrl: 'https://the-complete-writing-economy.vercel.app/',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'multi-agent-architecture',
    title: 'Building Scalable Multi-Agent AI Architecture',
    topic: 'AI Architecture',
    readTime: '5 min read',
    published: 'Heartcode Engineering Note',
    summary:
      'Exploring asynchronous event loops, vector databases, and multi-agent coordination for production AI systems.',
    sections: [
      {
        heading: 'From Single Prompts to Coordinated Graphs',
        body: 'Single-turn LLM calls break down quickly on multi-step engineering tasks. Separating planning, retrieval, execution, and verification into specialized agents keeps context windows focused and makes failure modes observable.',
      },
      {
        heading: 'Asynchronous Event Loops & Shared Memory',
        body: 'Using non-blocking async workers paired with vector stores allows multiple specialist agents to query context concurrently without stalling the orchestrator. Every handoff should emit a structured state checkpoint so retries remain idempotent.',
      },
      {
        heading: 'Deterministic Verification Before Action',
        body: 'Before an autonomous agent touches production APIs or file systems, a lightweight validator must check types, permissions, and invariants. Reliability comes from strict boundaries around stochastic reasoning.',
      },
    ],
  },
  {
    id: 'writing-economy-digital-craft',
    title: 'From Words to Wealth: Structuring the Modern Writing Economy',
    topic: 'Writing & Digital Strategy',
    readTime: '6 min read',
    published: 'Heartcode Global Writing Academy',
    summary:
      'How technical writers, storytellers, and creative technologists turn clarity of thought into sustainable digital products, communities, and client retainers.',
    sections: [
      {
        heading: 'Writing as Technical & Creative Leverage',
        body: 'Great writing multiplies the value of every product, design system, and software platform. Whether documenting an API, crafting persuasive product copy, or authoring an entire book, clarity builds trust faster than any ad campaign.',
      },
      {
        heading: 'Building High-Value Niches & Distribution',
        body: 'Sustainable income in the writing economy comes from pairing deep domain craft—technical writing, copywriting, or educational resources—with owned distribution channels like newsletters, digital books, and active learning communities.',
      },
      {
        heading: 'Designing Educational Impact at Scale',
        body: 'Across 20+ educational WhatsApp communities and platforms like MySkool WAEC CBT, structured writing turns complex STEM topics into accessible, exam-ready lessons that students can apply immediately.',
      },
    ],
  },
];
