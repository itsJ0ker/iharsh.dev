import { useState, useEffect, useRef } from 'react'
import { FolderGit2, ExternalLink, ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

const PROJECTS = [
  {
    id: 1,
    title: 'Smart Attendance Tracking System',
    category: 'fullstack',
    categoryName: 'Full Stack / Security',
    description: 'Production-deployed attendance platform for Renaissance-TechSpan 2026. Features an independently designed AES-encrypted QR token validation system combined with GPS-based geofencing to prevent proxy attendance. Utilizes automated Excel report generation and Supabase/PostgreSQL RPC abstractions to optimize concurrent query performance.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Recharts'],
    metrics: { checkins: '2,500+', reliability: '100%' },
    github: 'https://github.com',
    live: 'https://attendance.renabvimr.com',
    featured: true,
  },
  {
    id: 2,
    title: 'Renaissance-TechSpan Digital Pass Platform',
    category: 'fullstack',
    categoryName: 'Event Management',
    description: 'Comprehensive full-stack event platform featuring PRN-based student identity verification with automated profile retrieval, in-browser selfie capture, and secure document storage via Supabase. Automates QR-encoded digital pass generation and instant email delivery to 2,500+ registrants via Nodemailer pipelines.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Nodemailer'],
    metrics: { registrants: '2,500+', delivery: 'Instant' },
    github: 'https://github.com',
    live: 'https://renabvimr.com',
    featured: true,
  },
  {
    id: 3,
    title: 'AI Interview Assistant',
    category: 'ai',
    categoryName: 'AI & Speech / Audio',
    description: 'Real-time desktop assistant featuring a streaming speech-to-LLM pipeline built with WASAPI loopback audio capture, Silero VAD, and faster-whisper. Backend uses decoupled audio, VAD, transcription, question-detection, and LLM workers with queue-based communication in a FastAPI/Electron architecture.',
    tech: ['Electron', 'React', 'TypeScript', 'Python', 'FastAPI', 'WebSockets', 'Whisper', 'Silero VAD'],
    metrics: { pipeline: 'Streaming', workers: 'Decoupled' },
    github: 'https://github.com',
    live: '',
    featured: true,
  },
  {
    id: 4,
    title: 'University Discovery Platform',
    category: 'fullstack',
    categoryName: 'Mobile-First Web',
    description: 'Mobile-first university exploration platform with dynamic search and rich media. Integrates smooth Framer Motion animations and Cloudinary-optimized media pipelines for sub-2-second page loads on mobile networks, utilizing a dynamic routing and reusable component architecture.',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Cloudinary'],
    metrics: { loadTime: '<2s', mobile: 'Optimized' },
    github: 'https://github.com',
    live: 'https://antechosindia.com',
    featured: false,
  },
]

function ProjectCard({ project }) {
  return (
    <div className="project-card-wrapper relative group">
      {/* Offset brutalist shadow box layer */}
      <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

      {/* Main Brutalist Card */}
      <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-7 flex flex-col justify-between h-full shadow-2xl text-slate-950 dark:text-white transition-colors duration-300">
        <div>
          {/* Category Header */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-950/10 dark:border-neutral-800">
            <span className="font-mono text-[11px] font-black text-purple-800 dark:text-cyan-400 uppercase tracking-widest px-2.5 py-1 bg-purple-500/10 border-2 border-slate-950 dark:border-purple-400">
              {project.categoryName}
            </span>
            <div className="flex items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  aria-label="GitHub Repository"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-950 dark:bg-cyan-500/20 border-2 border-slate-950 dark:border-cyan-400 text-white dark:text-cyan-300 hover:bg-purple-700 transition-colors"
                  aria-label="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Project Title */}
          <h3 className="font-heading text-2xl font-black text-slate-950 dark:text-white group-hover:text-purple-700 dark:group-hover:text-cyan-400 transition-colors flex items-center gap-2">
            {project.title}
            <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-purple-700 dark:text-cyan-400" />
          </h3>

          {/* Project Description */}
          <p className="mt-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-body font-bold">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="px-2.5 py-1 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950/20 dark:border-neutral-700 text-slate-950 dark:text-slate-200 font-mono text-[11px] font-black">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Metrics Footer */}
        <div className="mt-6 pt-4 border-t-2 border-slate-950/10 dark:border-neutral-800 flex items-center justify-between font-mono text-xs text-slate-800 dark:text-slate-300">
          <div className="flex items-center gap-4">
            {Object.entries(project.metrics).map(([key, val]) => (
              <div key={key}>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase block font-black">{key}</span>
                <span className="font-black text-emerald-700 dark:text-emerald-400">{val}</span>
              </div>
            ))}
          </div>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono font-black text-purple-800 dark:text-cyan-400 hover:underline uppercase tracking-wider flex items-center gap-1"
            >
              Launch Demo &rarr;
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState('all')
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter)

  // Stagger animate cards and recalculate triggers on filter changes
  useEffect(() => {
    const cards = gridRef.current?.children
    if (cards && cards.length > 0) {
      gsap.fromTo(cards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.5,
          ease: 'power2.out',
          overwrite: 'auto'
        }
      )
    }

    // Dispatch custom layout change event to re-calculate ScrollTrigger marker heights
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('layout-changed'))
    }, 200)

    return () => clearTimeout(timer)
  }, [filter])

  // ScrollTrigger reveal for header elements
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo('.projects-header-el',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="relative py-28 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="projects-header-el font-heading text-4xl sm:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Selected Works &amp; <span className="text-purple-700 dark:text-cyan-400">AI Pipelines</span>
          </h2>
          <p className="projects-header-el mt-4 text-slate-800 dark:text-slate-200 max-w-xl text-sm sm:text-base font-bold">
            Real code, real algorithms, and scalable web applications engineered for performance.
          </p>
        </div>   {/* Filter Bar */}
          <div className="projects-header-el mt-8 flex flex-wrap justify-center gap-2 p-2 bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]">
            {[
              { id: 'all', label: 'All Works' },
              { id: 'ai', label: 'AI & ML' },
              { id: 'fullstack', label: 'Full Stack' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-1.5 text-xs font-mono font-black uppercase border-2 transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-white shadow-[2px_2px_0px_0px_rgba(56,189,248,0.6)]'
                    : 'bg-transparent text-slate-800 dark:text-slate-300 border-slate-950/20 dark:border-neutral-700 hover:border-slate-950 dark:hover:border-white hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

        {/* Projects Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
