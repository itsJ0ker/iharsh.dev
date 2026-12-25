import { useState, useEffect, useRef } from 'react'
import { ExternalLink, Lock, ArrowUpRight, Info } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECT_CATEGORIES, PROJECTS } from '@/data/portfolio'
import { ProjectDiagram } from '@/components/ProjectDiagram'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card-wrapper relative group flex">
      {/* Offset brutalist shadow box layer */}
      <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

      {/* Main Brutalist Card */}
      <div className="relative w-full bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-5 sm:p-7 flex flex-col justify-between shadow-2xl text-slate-950 dark:text-white transition-colors duration-300">
        <div>
          {/* Category & Actions Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-slate-950/10 dark:border-neutral-800">
            <span className="font-mono text-[10px] sm:text-[11px] font-black text-purple-800 dark:text-cyan-400 uppercase tracking-wider px-2.5 py-1 bg-purple-500/10 border-2 border-slate-950 dark:border-purple-400">
              {project.categoryName}
            </span>

            <div className="flex items-center gap-2">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-2.5 py-1.5 inline-flex items-center gap-1.5 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700 text-slate-950 dark:text-white hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-black font-mono text-[10px] font-black uppercase transition-colors"
                  aria-label={`${project.title} GitHub repository`}
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{project.githubLabel}</span>
                </a>
              ) : (
                <span
                  className="min-h-[38px] px-2.5 py-1.5 inline-flex items-center gap-1.5 bg-slate-100 dark:bg-[#141418] border-2 border-dashed border-slate-500 dark:border-neutral-600 text-slate-700 dark:text-zinc-300 font-mono text-[10px] font-black uppercase"
                  title={project.sourceNote}
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Source private</span>
                </span>
              )}
            </div>
          </div>

          {/* Title */}
          <h3 className="font-heading text-xl sm:text-2xl font-black text-slate-950 dark:text-white group-hover:text-purple-700 dark:group-hover:text-cyan-400 transition-colors flex items-start justify-between gap-2">
            <span>{project.title}</span>
            <ArrowUpRight className="w-5 h-5 shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-purple-700 dark:text-cyan-400" aria-hidden="true" />
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-body font-bold">
            {project.summary}
          </p>

          {/* Honest SVG Architecture Diagram */}
          <div className="mt-4">
            <ProjectDiagram type={project.diagramType} alt={project.diagramAlt} />
          </div>

          {/* Structured Case Study Breakdown */}
          <dl className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed">
            <div>
              <dt className="inline font-mono text-[11px] font-black uppercase text-purple-800 dark:text-cyan-400 mr-1.5">
                Problem:
              </dt>
              <dd className="inline text-slate-800 dark:text-slate-200 font-semibold">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="inline font-mono text-[11px] font-black uppercase text-purple-800 dark:text-cyan-400 mr-1.5">
                My Role:
              </dt>
              <dd className="inline text-slate-800 dark:text-slate-200 font-semibold">
                {project.contribution}
              </dd>
            </div>
            <div>
              <dt className="inline font-mono text-[11px] font-black uppercase text-purple-800 dark:text-cyan-400 mr-1.5">
                Outcome:
              </dt>
              <dd className="inline text-slate-800 dark:text-slate-200 font-semibold">
                {project.outcome}
              </dd>
            </div>
          </dl>

          {/* Tech Badges */}
          <div className="mt-5 flex flex-wrap gap-1.5" aria-label={`Technologies used in ${project.title}`}>
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 bg-slate-100 dark:bg-[#141418] border border-slate-950/25 dark:border-neutral-700 text-slate-950 dark:text-slate-200 font-mono text-[10px] sm:text-[11px] font-bold"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Source note */}
          {project.sourceNote && (
            <p className="mt-3 flex items-start gap-1.5 text-[11px] font-mono text-slate-600 dark:text-zinc-400 leading-snug">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{project.sourceNote}</span>
            </p>
          )}
        </div>

        {/* Evidence Footer & Live Links */}
        <div className="mt-6 pt-4 border-t-2 border-slate-950/10 dark:border-neutral-800 flex flex-col gap-3">
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
            {project.evidence.map((ev) => (
              <div key={ev.label}>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase block font-black">
                  {ev.label}
                </span>
                <span className="font-black text-emerald-700 dark:text-emerald-400">
                  {ev.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {project.links.length > 0 ? (
              project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1.5 bg-slate-950 dark:bg-cyan-500/20 border-2 border-slate-950 dark:border-cyan-400 text-white dark:text-cyan-300 hover:bg-purple-700 dark:hover:bg-cyan-400 dark:hover:text-black font-mono text-[11px] font-black uppercase tracking-wider transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))
            ) : (
              <span className="font-mono text-[11px] font-bold text-slate-600 dark:text-zinc-400 uppercase">
                Live demo unavailable · Case study only
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  useEffect(() => {
    if (prefersReducedMotion) return
    const cards = gridRef.current?.children
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power2.out', overwrite: 'auto' }
      )
    }

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('layout-changed'))
    }, 200)

    return () => clearTimeout(timer)
  }, [filter, prefersReducedMotion])

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-header-el',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <span className="projects-header-el font-mono text-xs font-black uppercase tracking-widest text-purple-700 dark:text-cyan-400 mb-2">
            01 // Selected Work
          </span>
          <h2 className="projects-header-el font-heading text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Shipped Systems &amp; <span className="text-purple-700 dark:text-cyan-400">Case Studies</span>
          </h2>
          <p className="projects-header-el mt-3 text-slate-800 dark:text-slate-200 max-w-2xl text-sm sm:text-base font-bold">
            Real architecture, verified public repositories, and honest notes where source code is private.
          </p>

          {/* Accessible Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="projects-header-el mt-7 flex flex-wrap justify-center gap-2 p-2 bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]"
          >
            {PROJECT_CATEGORIES.map((tab) => {
              const isSelected = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="projects-grid-panel"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] px-4 py-1.5 text-xs font-mono font-black uppercase border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-white shadow-[2px_2px_0px_0px_rgba(56,189,248,0.6)]'
                      : 'bg-transparent text-slate-800 dark:text-slate-300 border-slate-950/20 dark:border-neutral-700 hover:border-slate-950 dark:hover:border-white hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div
          id="projects-grid-panel"
          role="tabpanel"
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
