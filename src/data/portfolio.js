/**
 * Single source of truth for Harsh's portfolio content.
 * Used across Hero, Projects, Experience, Skills, About, Terminal, and Contact.
 */

export const PROFILE = {
  name: 'Harsh',
  fullTitle: 'Harsh | Full-Stack Developer & Applied AI | Portfolio',
  role: 'Full-Stack Developer & Applied AI',
  domain: 'https://iharsh.dev',
  email: 'iharshbirla@gmail.com',
  location: 'Delhi, India',
  availability: 'Open to entry-level Full-Stack, Applied AI & freelance work',
  githubUrl: 'https://github.com/itsJ0ker',
  githubDisplay: 'github.com/itsJ0ker',
  linkedinUrl: 'https://www.linkedin.com/in/notharsh/',
  linkedinDisplay: 'linkedin.com/in/notharsh',
  instagramUrl: 'https://www.instagram.com/iharsh.zip',
  instagramDisplay: 'instagram.com/iharsh.zip',
  resumePath: '/resume.pdf',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    specialization: 'Data Science Elective Specialization',
    institution: 'Bharati Vidyapeeth Institute of Management and Research (BVIMR)',
    location: 'Delhi, India',
    period: '2023 – 2026',
    status: 'Completed (2026)',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Software Engineering',
      'Object-Oriented Programming',
    ],
  },
  hero: {
    sticker: 'Full-Stack & Applied AI',
    bioLead: 'I build full-stack applications, AI-powered tools and reliable software for real-world workflows.',
    typingPhrases: [
      'Full-Stack Developer & Applied AI',
      'BCA Graduate (2026) · Data Science',
      'React · Next.js · Python · FastAPI',
      'Automation & Production Web Systems',
    ],
    stats: [
      { value: '~2,500', label: 'Festival Participants' },
      { value: '4', label: 'Flagship Systems' },
    ],
  },
}

export const SOCIAL_CONNECTS = [
  { name: 'LinkedIn', href: PROFILE.linkedinUrl, key: 'linkedin' },
  { name: 'GitHub', href: PROFILE.githubUrl, key: 'github' },
  { name: 'Instagram', href: PROFILE.instagramUrl, key: 'instagram' },
  { name: 'Email', href: `mailto:${PROFILE.email}`, key: 'email' },
]

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ai', label: 'Applied AI' },
]

export const PROJECTS = [
  {
    id: 'renaissance-ecosystem',
    title: 'Renaissance-TechSpan 2026 Ecosystem',
    category: 'fullstack',
    categoryName: 'Flagship · Event Platform',
    diagramType: 'renaissance',
    diagramAlt: 'Architecture diagram of the Renaissance-TechSpan 2026 festival platform connecting main site, registration, QR passes, attendance scanner, role-based dashboards, and email automation.',
    summary:
      'Complete festival technology ecosystem combining the main event site, student registration, QR digital passes, attendance check-in, role-based organizer dashboards, and automated email delivery.',
    problem:
      'Managing registrations, identity checks, digital passes, and two days of live check-ins for a college festival manually caused bottlenecks and duplicate entries.',
    contribution:
      'Lead developer: designed and built the main site, registration and selfie-capture workflow, QR pass generation, attendance verification, role-based dashboards, Excel exports, and Nodemailer automation.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Nodemailer', 'Recharts'],
    outcome:
      'Supported ~2,500 participants across the two-day festival with digital pass delivery and centralized attendance tracking (participant count kept distinct from individual check-in scans).',
    evidence: [
      { label: 'Scale', value: '~2,500 participants' },
      { label: 'Duration', value: '2-day festival' },
      { label: 'Build', value: '4-week sprint' },
    ],
    github: 'https://github.com/itsJ0ker/rena26',
    githubLabel: 'Main Site Source',
    sourceNote: 'Public repo covers the festival website (rena26). Attendance and admin modules remain private.',
    links: [
      { label: 'Main Site', url: 'https://www.renabvimr.com/' },
      { label: 'Attendance App', url: 'https://attendance.renabvimr.com/' },
    ],
    featured: true,
  },
  {
    id: 'exam-saas',
    title: 'Multi-School Examination SaaS',
    category: 'fullstack',
    categoryName: 'Flagship Case Study · SaaS',
    diagramType: 'exam-saas',
    diagramAlt: 'Architecture diagram of the multi-school examination SaaS running on Next.js, Cloudflare Workers, D1 database, R2 object storage, and QR certificate verification.',
    summary:
      'Multi-tenant examination and certification platform built on edge infrastructure with school-scoped role access, exam autosave/recovery, and QR-verifiable certificates.',
    problem:
      'Schools running online assessments need strict tenant isolation, protection against lost answers during network drops, and a reliable way to verify issued certificates.',
    contribution:
      'Architected and implemented the Next.js/React frontend, Cloudflare Workers API layer, D1 relational schema, R2 asset storage, role-based tenant permissions, autosave/recovery logic, certificate QR verification, and staging deployment.',
    tech: ['TypeScript', 'Next.js', 'React', 'Cloudflare Workers', 'D1', 'R2', 'Tailwind CSS'],
    outcome:
      'Deployed to a staging environment with end-to-end exam recovery, automated workflows, and verifiable certificate QR lookups across isolated school tenants.',
    evidence: [
      { label: 'Tenancy', value: 'Multi-school roles' },
      { label: 'Infra', value: 'Workers + D1 + R2' },
      { label: 'Status', value: 'Staging deployed' },
    ],
    github: '',
    githubLabel: 'Source private',
    sourceNote: 'Private repository. Case study summarizes architecture and implemented workflows without internal data.',
    links: [],
    featured: true,
  },
  {
    id: 'speech-to-llm',
    title: 'Desktop Speech-to-LLM Practice Assistant',
    category: 'ai',
    categoryName: 'Applied AI · Desktop Audio',
    diagramType: 'speech-llm',
    diagramAlt: 'Pipeline diagram of the desktop speech-to-LLM practice assistant showing WASAPI audio capture, Silero VAD, faster-whisper transcription, decoupled queues, WebSocket streaming, and LLM provider fallback.',
    summary:
      'Local-first desktop practice tool for communication drills and interview preparation, streaming live audio through VAD, speech-to-text, and routed LLM feedback.',
    problem:
      'Single-threaded audio and LLM scripts freeze the UI and drop speech segments when running continuous transcription during mock practice sessions.',
    contribution:
      'Built the Electron/React client and Python/FastAPI backend with WASAPI loopback capture, Silero VAD, faster-whisper, decoupled queue-based workers, WebSocket streaming, and provider fallback routing.',
    tech: ['Electron', 'React', 'TypeScript', 'Python', 'FastAPI', 'WebSockets', 'faster-whisper', 'Silero VAD'],
    outcome:
      'Keeps practice sessions responsive by isolating audio capture, VAD, transcription, and LLM generation into separate workers. Built strictly for legitimate practice and productivity.',
    evidence: [
      { label: 'Pipeline', value: 'Decoupled queues' },
      { label: 'Transport', value: 'WebSockets' },
      { label: 'Routing', value: 'Provider fallback' },
    ],
    github: '',
    githubLabel: 'Source private',
    sourceNote: 'Desktop application; source private and no hosted live demo.',
    links: [],
    featured: true,
  },
  {
    id: 'antechos-india',
    title: 'Antechos India — University Discovery Platform',
    category: 'fullstack',
    categoryName: 'Web App · Freelance / Demo',
    diagramType: 'antechos',
    diagramAlt: 'Architecture diagram of the Antechos India university discovery platform built with React, Tailwind CSS, Framer Motion, and Cloudinary media delivery.',
    summary:
      'Mobile-first web platform for browsing UGC-recognized online universities and career-transition programs with dynamic search, reusable components, and optimized media.',
    problem:
      'Prospective students comparing online degree programs needed a structured, mobile-friendly catalog instead of cluttered static brochures.',
    contribution:
      'Built the responsive React interface, dynamic routing, Framer Motion transitions, and Cloudinary-backed media pipeline for consistent layout across mobile and desktop viewports.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Cloudinary'],
    outcome:
      'Shipped publicly as a live discovery site with reusable card/filter components and optimized image delivery.',
    evidence: [
      { label: 'Layout', value: 'Mobile-first UI' },
      { label: 'Media', value: 'Cloudinary CDN' },
      { label: 'Status', value: 'Live public site' },
    ],
    github: 'https://github.com/itsJ0ker/Antechos-demo',
    githubLabel: 'Demo Repository',
    sourceNote: 'Public demo repository verified alongside the live site.',
    links: [
      { label: 'Live Site', url: 'https://www.antechosindia.com/' },
    ],
    featured: false,
  },
]

export const SKILL_CATEGORIES = [
  { id: 'all', name: 'All Skills' },
  { id: 'core', name: 'Core Stack' },
  { id: 'backend', name: 'Backend & Data' },
  { id: 'ai', name: 'Applied AI' },
  { id: 'learning', name: 'Learning' },
]

export const SKILLS = [
  {
    name: 'React',
    category: 'core',
    tier: 'Used in Projects',
    description: 'Component-driven interfaces, hooks, state management, and interactive dashboards.',
    evidence: ['Renaissance-TechSpan', 'Exam SaaS', 'Speech-to-LLM', 'Antechos India'],
    featured: true,
  },
  {
    name: 'Next.js',
    category: 'core',
    tier: 'Used in Projects',
    description: 'App Router applications, server/client boundaries, routing, and full-stack web builds.',
    evidence: ['Renaissance-TechSpan', 'Exam SaaS', 'Avyukt Website'],
    featured: true,
  },
  {
    name: 'TypeScript',
    category: 'core',
    tier: 'Used in Projects',
    description: 'Static type checking for cleaner contracts, safer refactoring, and better editor tooling.',
    evidence: ['Renaissance-TechSpan', 'Exam SaaS', 'Speech-to-LLM'],
    featured: true,
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'core',
    tier: 'Used in Projects',
    description: 'Async/await, DOM APIs, browser tooling, and interactive UI workflows.',
    evidence: ['Antechos India', 'Portfolio OS'],
    featured: true,
  },
  {
    name: 'Tailwind CSS',
    category: 'core',
    tier: 'Used in Projects',
    description: 'Responsive design systems, theme tokens, and accessible high-contrast layouts.',
    evidence: ['Renaissance-TechSpan', 'Exam SaaS', 'Antechos India'],
    featured: false,
  },
  {
    name: 'Python',
    category: 'backend',
    tier: 'Used in Projects',
    description: 'Async backend services, audio processing pipelines, scripting, and data workflows.',
    evidence: ['Speech-to-LLM'],
    featured: true,
  },
  {
    name: 'FastAPI',
    category: 'backend',
    tier: 'Used in Projects',
    description: 'Async Python APIs, WebSocket streaming, and decoupled worker orchestration.',
    evidence: ['Speech-to-LLM'],
    featured: true,
  },
  {
    name: 'Supabase',
    category: 'backend',
    tier: 'Used in Projects',
    description: 'Auth, PostgreSQL RPC functions, object storage, and real-time data access.',
    evidence: ['Renaissance-TechSpan', 'Avyukt Website'],
    featured: true,
  },
  {
    name: 'PostgreSQL',
    category: 'backend',
    tier: 'Used in Projects',
    description: 'Relational schema design, SQL queries, indexing, and RPC abstractions.',
    evidence: ['Renaissance-TechSpan'],
    featured: true,
  },
  {
    name: 'Cloudflare Workers',
    category: 'backend',
    tier: 'Used in Projects',
    description: 'Edge API handlers paired with D1 relational storage and R2 object storage.',
    evidence: ['Exam SaaS'],
    featured: true,
  },
  {
    name: 'REST APIs & WebSockets',
    category: 'backend',
    tier: 'Used in Projects',
    description: 'Clean HTTP contracts, validation, real-time bidirectional streaming, and error handling.',
    evidence: ['Renaissance-TechSpan', 'Exam SaaS', 'Speech-to-LLM'],
    featured: false,
  },
  {
    name: 'Git & GitHub',
    category: 'core',
    tier: 'Used in Projects',
    description: 'Branching workflows, pull requests, code reviews, and release management.',
    evidence: ['All Repositories'],
    featured: true,
  },
  {
    name: 'LLM APIs & Prompt Design',
    category: 'ai',
    tier: 'Used in Projects',
    description: 'Provider-agnostic LLM routing, fallback handling, and structured prompt workflows.',
    evidence: ['Speech-to-LLM'],
    featured: true,
  },
  {
    name: 'Speech-to-Text Pipelines',
    category: 'ai',
    tier: 'Used in Projects',
    description: 'WASAPI audio capture, Silero VAD filtering, and faster-whisper transcription queues.',
    evidence: ['Speech-to-LLM'],
    featured: false,
  },
  {
    name: 'Docker & CI/CD',
    category: 'learning',
    tier: 'Learning',
    description: 'Containerizing services and automating test/deploy pipelines for repeatable builds.',
    evidence: ['Ongoing Practice'],
    featured: false,
  },
  {
    name: 'Data Analysis (Pandas / SQL)',
    category: 'learning',
    tier: 'Learning',
    description: 'Exploratory analysis and reporting grounded in BCA Data Science elective coursework.',
    evidence: ['BCA Coursework'],
    featured: false,
  },
  {
    name: 'ML Foundations (Scikit-learn)',
    category: 'learning',
    tier: 'Learning',
    description: 'Exploring classical ML concepts and applied evaluation rather than custom model training.',
    evidence: ['Self-Study'],
    featured: false,
  },
]

export const EXPERIENCES = [
  {
    id: 'freelance',
    role: 'Freelance Web Developer',
    organization: 'Independent / Client Projects',
    period: 'Jul 2025 — Present',
    type: 'Freelance',
    location: 'Remote · Delhi, India',
    highlights: [
      'Delivered responsive full-stack and frontend web projects for clients and organizations using React, Next.js, TypeScript, Tailwind CSS, and modern APIs.',
      'Scoped requirements directly with stakeholders, shipped iterative previews, and handled deployment and post-launch updates.',
      'Paid work has been freelance web development rather than formal full-time employment.',
    ],
  },
  {
    id: 'renaissance-lead',
    role: 'Lead Developer — Event Technology Platform',
    organization: 'Renaissance-TechSpan 2026, BVIMR',
    period: 'Feb 2026 — Mar 2026',
    type: 'Student Project',
    location: 'Delhi, India',
    highlights: [
      'Built and shipped the full-stack event platform from scratch in a 4-week sprint for a two-day college festival of ~2,500 participants.',
      'Implemented student registration verification, QR-based digital passes, selfie/document uploads, attendance tracking, and Nodemailer email automation.',
      'Created role-based organizer dashboards with Excel exports and PostgreSQL RPC functions, coordinating live support with student organizers during the event.',
    ],
  },
  {
    id: 'avyukt-head',
    role: 'Development Head',
    organization: 'Avyukt Gaming Society, BVIMR',
    period: 'Jul 2025 — Jul 2026',
    type: 'Student Leadership',
    location: 'Delhi, India',
    highlights: [
      'Led development of the official society website using Next.js 16, React 19, Tailwind CSS, and Supabase.',
      'Introduced Git-based collaborative workflows, pull request reviews, and mentored junior student developers.',
      'Built responsive, accessible UI components aligned with the society design team.',
    ],
  },
]

export const CERTIFICATIONS = [
  {
    title: 'AI Fluency Framework and Foundations',
    issuer: 'Anthropic',
    date: 'Jul 2026',
  },
  {
    title: 'Claude 101: Prompt Engineering and AI-Assisted Development',
    issuer: 'Anthropic Education',
    date: 'May 2026',
  },
]
