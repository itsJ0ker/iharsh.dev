import { useState, useEffect, useRef } from 'react'
import {
  Code, Layers, Database, GitBranch, Terminal,
  Zap, Globe, Paintbrush, ShieldCheck, Layers3, Sparkles, BookOpen
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SKILL_CATEGORIES, SKILLS } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const ICON_MAP = {
  React: Layers3,
  'Next.js': Globe,
  TypeScript: ShieldCheck,
  'JavaScript (ES6+)': Code,
  'Tailwind CSS': Paintbrush,
  Python: Code,
  FastAPI: Zap,
  Supabase: Database,
  PostgreSQL: Database,
  'Cloudflare Workers': Layers,
  'REST APIs & WebSockets': Globe,
  'Git & GitHub': GitBranch,
  'LLM APIs & Prompt Design': Sparkles,
  'Speech-to-Text Pipelines': Terminal,
  'Docker & CI/CD': Layers,
  'Data Analysis (Pandas / SQL)': BookOpen,
  'ML Foundations (Scikit-learn)': BookOpen,
}

export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState('all')
  const [isExpanded, setIsExpanded] = useState(false)
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  const filteredSkills =
    activeTab === 'all'
      ? isExpanded
        ? SKILLS
        : SKILLS.filter((s) => s.featured)
      : SKILLS.filter((s) => s.category === activeTab)

  const usedInProjectsCount = SKILLS.filter((s) => s.tier === 'Used in Projects').length
  const learningCount = SKILLS.filter((s) => s.tier === 'Learning').length

  useEffect(() => {
    if (prefersReducedMotion) return
    const cards = gridRef.current?.children
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { scale: 0.96, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: 0, stagger: 0.03, duration: 0.35, ease: 'power2.out', overwrite: 'auto' }
      )
    }

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('layout-changed'))
    }, 200)

    return () => clearTimeout(timer)
  }, [activeTab, isExpanded, prefersReducedMotion])

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stack-header-el',
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 82%' },
        }
      )

      gsap.fromTo(
        '.dashboard-console',
        { scale: 0.98, opacity: 0, y: 30 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.dashboard-console', start: 'top 85%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-blueprint-grid bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="stack-header-el font-mono text-xs font-black uppercase tracking-widest text-purple-700 dark:text-cyan-400 mb-2">
            03 // Toolkit
          </span>
          <h2 className="stack-header-el font-heading text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 dark:text-white max-w-3xl leading-tight">
            Core Runtimes &amp; <span className="text-purple-700 dark:text-cyan-400">Stack</span>
          </h2>
          <p className="stack-header-el mt-3 text-slate-800 dark:text-slate-200 max-w-xl text-sm sm:text-base font-bold">
            Grouped honestly by what I have shipped in projects versus what I am actively learning.
          </p>
        </div>

        {/* Neo-Brutalist Toolkit Console (Decorative OS styling clearly labeled) */}
        <div className="dashboard-console mb-10 max-w-7xl mx-auto relative group">
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />

          <div className="relative bg-white dark:bg-[#030305] border-2 border-slate-950 dark:border-neutral-700/80 p-5 sm:p-8 font-mono text-xs text-slate-800 dark:text-cyan-400 flex flex-col md:flex-row justify-between items-stretch gap-6 shadow-2xl">
            <div className="flex-1 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200 dark:border-neutral-800 pb-5 md:pb-0 md:pr-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-2.5 h-2.5 rounded-full bg-purple-600 dark:bg-cyan-400 inline-block ${prefersReducedMotion ? '' : 'animate-pulse'}`} aria-hidden="true" />
                  <span className="text-[10px] text-purple-700 dark:text-cyan-400 uppercase tracking-widest font-black">
                    OS DISPLAY // DECORATIVE
                  </span>
                </div>
                <h3 className="font-heading text-lg font-black text-slate-950 dark:text-white tracking-wide uppercase mb-1">
                  Harsh Developer Toolkit
                </h3>
                <p className="text-slate-600 dark:text-zinc-400 text-[11px] leading-relaxed">
                  No arbitrary proficiency percentages. Every tool below links to real project work or is labeled as Learning.
                </p>
              </div>
            </div>

            <div className="flex-[1.3] grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div className="p-4 bg-slate-50 dark:bg-neutral-900/20 border-2 border-slate-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-emerald-700 dark:text-emerald-400 font-heading">{usedInProjectsCount}</span>
                <span className="text-[10px] text-slate-600 dark:text-zinc-400 font-bold uppercase mt-1">Used in Projects</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-neutral-900/20 border-2 border-slate-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-amber-700 dark:text-amber-400 font-heading">{learningCount}</span>
                <span className="text-[10px] text-slate-600 dark:text-zinc-400 font-bold uppercase mt-1">Learning Focus</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-neutral-900/20 border-2 border-slate-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black text-purple-700 dark:text-cyan-300 font-heading">4</span>
                <span className="text-[10px] text-slate-600 dark:text-zinc-400 font-bold uppercase mt-1">Flagship Systems</span>
              </div>
            </div>
          </div>
        </div>

        {/* Accessible Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="stack-header-el mb-10 flex flex-wrap justify-center gap-2 p-2 bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] max-w-2xl mx-auto"
        >
          {SKILL_CATEGORIES.map((tab) => {
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="skills-grid-panel"
                onClick={() => {
                  setActiveTab(tab.id)
                  setIsExpanded(false)
                }}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-mono font-black uppercase border-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-white shadow-[2px_2px_0px_0px_rgba(56,189,248,0.6)]'
                    : 'bg-transparent text-slate-800 dark:text-slate-300 border-slate-950/20 dark:border-neutral-700 hover:border-slate-950 dark:hover:border-white hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {tab.name}
              </button>
            )
          })}
        </div>

        {/* Skills Grid */}
        <div
          id="skills-grid-panel"
          role="tabpanel"
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredSkills.map((skill) => {
            const IconComponent = ICON_MAP[skill.name] || Code
            const isUsed = skill.tier === 'Used in Projects'
            return (
              <div key={skill.name} className="relative group flex">
                <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2 translate-y-2 rounded-none pointer-events-none group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300" />

                <div className="relative w-full bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-5 sm:p-6 flex flex-col justify-between shadow-2xl text-slate-950 dark:text-white transition-colors duration-300 hover:border-purple-700 dark:hover:border-cyan-400">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-slate-950/10 dark:border-neutral-800">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-800 text-slate-800 dark:text-zinc-300 group-hover:text-purple-700 dark:group-hover:text-cyan-400 transition-colors">
                          <IconComponent className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-heading text-base font-black text-slate-950 dark:text-white">
                          {skill.name}
                        </h3>
                      </div>

                      <span
                        className={`shrink-0 px-2 py-0.5 font-mono text-[9px] font-black uppercase border ${
                          isUsed
                            ? 'bg-emerald-500/15 border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-300'
                            : 'bg-amber-500/15 border-amber-700 text-amber-800 dark:border-amber-400 dark:text-amber-300'
                        }`}
                      >
                        {skill.tier}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-body font-bold">
                      {skill.description}
                    </p>
                  </div>

                  {/* Honest Project Evidence Tags */}
                  <div className="mt-5 pt-3 border-t-2 border-slate-950/10 dark:border-neutral-800">
                    <span className="block font-mono text-[10px] font-black uppercase text-slate-600 dark:text-zinc-400 mb-1.5">
                      Evidence
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.evidence.map((ev) => (
                        <span
                          key={ev}
                          className="px-2 py-0.5 bg-slate-100 dark:bg-[#141418] border border-slate-950/20 dark:border-neutral-700 font-mono text-[10px] font-bold text-slate-900 dark:text-slate-200"
                        >
                          {ev}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Toggle Expand Button */}
        {activeTab === 'all' && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="min-h-[44px] px-7 py-2.5 text-xs sm:text-sm font-mono font-black uppercase tracking-wider border-2 border-slate-950 dark:border-white bg-yellow-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            >
              {isExpanded ? 'Show Core Stack Only' : `View All ${SKILLS.length} Tools`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
