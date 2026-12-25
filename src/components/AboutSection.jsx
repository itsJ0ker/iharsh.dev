import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code, Sparkles, GraduationCap, CheckCircle2, Terminal, Award } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CERTIFICATIONS, PROFILE } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const ABOUT_TABS = [
  {
    id: 'engineering',
    title: 'Engineering & APIs',
    tag: '01 // ENGINEERING',
    squareBg: 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-black',
    rotate: '-rotate-6',
    subtitle: 'Full-Stack Applications & Automation',
    description:
      'I build end-to-end web applications, APIs, and workflow automation using React, Next.js, TypeScript, Python, FastAPI, Supabase, PostgreSQL, and Cloudflare Workers.',
    highlights: [
      'REST APIs, WebSockets, and role-based access control',
      'Event platforms, multi-tenant dashboards, and exam recovery flows',
      'Static type safety with TypeScript and clean Git workflows',
    ],
  },
  {
    id: 'applied-ai',
    title: 'Applied AI',
    tag: '02 // APPLIED AI',
    squareBg: 'bg-white text-slate-950 border-slate-950 dark:bg-[#111113] dark:text-white dark:border-neutral-600',
    rotate: 'rotate-3',
    subtitle: 'Practical AI-Powered Tools',
    description:
      'I focus on integrating speech-to-text, VAD filtering, and LLM APIs into reliable desktop and web software — not custom model training.',
    highlights: [
      'Streaming audio pipelines with WASAPI, Silero VAD, and faster-whisper',
      'Decoupled queue workers so UI stays responsive during inference',
      'Provider-agnostic LLM routing with fallback error handling',
    ],
  },
  {
    id: 'education',
    title: 'Education',
    tag: '03 // BACKGROUND',
    squareBg: 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-black',
    rotate: 'rotate-6',
    subtitle: 'BCA Graduate (2026) — Data Science Elective',
    description:
      'I completed my Bachelor of Computer Applications (BCA) in 2026 at BVIMR, Delhi, with a Data Science elective specialization alongside independent full-stack and applied AI projects.',
    highlights: [
      `${PROFILE.education.institution} (${PROFILE.education.period})`,
      'Coursework: DSA, DBMS, OS, Software Engineering, OOP',
      'Freelance web development since ~July 2025',
    ],
  },
]

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion()
  const [activeTab, setActiveTab] = useState(0)

  const sectionRef = useRef(null)
  const mainCardRef = useRef(null)
  const tabCardRef = useRef(null)
  const journeyCardRef = useRef(null)
  const academicsCardRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('layout-changed'))
    }, 360)
    return () => clearTimeout(timer)
  }, [activeTab, prefersReducedMotion])

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainCardRef.current,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      )

      gsap.fromTo(
        tabCardRef.current,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: tabCardRef.current, start: 'top 85%' },
        }
      )

      gsap.fromTo(
        [journeyCardRef.current, academicsCardRef.current],
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: journeyCardRef.current, start: 'top 88%' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const currentTab = ABOUT_TABS[activeTab]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Card */}
        <div className="max-w-4xl mx-auto mb-14 relative">
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none" />

          <div
            ref={mainCardRef}
            className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-10 md:p-12 shadow-2xl text-left transition-colors duration-300"
          >
            <span className="font-mono text-xs font-black uppercase tracking-widest text-purple-700 dark:text-cyan-400 block mb-2">
              04 // Profile
            </span>
            <h2 className="font-mono text-4xl sm:text-6xl md:text-7xl font-black tracking-wider text-slate-950 dark:text-white uppercase leading-none">
              <span className="relative inline-block">
                WHO
                <span className="absolute left-0 -bottom-2 w-full h-[4px] bg-slate-950 dark:bg-white" aria-hidden="true" />
              </span>{' '}
              AM I?
            </h2>

            <div className="border-l-[3px] border-slate-950 dark:border-white pl-4 sm:pl-6 mt-6">
              <p className="text-slate-900 dark:text-white text-base sm:text-xl md:text-2xl font-bold tracking-tight leading-snug font-sans">
                Entry-level Full-Stack &amp; Applied AI Developer shipping practical software from idea to deployment.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Tab Panel Card */}
        <div ref={tabCardRef} className="mb-12 relative">
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />

          <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-5 sm:p-8 shadow-2xl text-slate-950 dark:text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b-2 border-slate-950/15 dark:border-neutral-800">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-700/40 dark:border-purple-500/40 text-purple-800 dark:text-cyan-400 text-xs font-mono font-black tracking-wider uppercase mb-2">
                  {currentTab.tag}
                </div>
                <h3 className="font-heading text-xl sm:text-3xl font-black text-slate-950 dark:text-white">
                  {currentTab.subtitle}
                </h3>
              </div>

              <div role="tablist" aria-label="About sections" className="flex flex-wrap items-center gap-2">
                {ABOUT_TABS.map((t, idx) => {
                  const Icon = idx === 0 ? Code : idx === 1 ? Sparkles : GraduationCap
                  const isSelected = activeTab === idx
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`about-panel-${t.id}`}
                      onClick={() => setActiveTab(idx)}
                      className={`min-h-[40px] px-3.5 py-2 text-xs font-mono font-black uppercase border-2 transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-white shadow-[3px_3px_0px_0px_rgba(56,189,248,0.6)]'
                          : 'bg-slate-100 text-slate-900 border-slate-950 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:text-slate-300 dark:border-neutral-700 dark:hover:border-white dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.title}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                id={`about-panel-${currentTab.id}`}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6"
              >
                <div className="md:col-span-7">
                  <p className="text-sm sm:text-base text-slate-900 dark:text-slate-200 leading-relaxed font-body font-bold mb-5">
                    {currentTab.description}
                  </p>
                  <ul className="space-y-2.5">
                    {currentTab.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <div className="p-4 bg-slate-950 dark:bg-[#040406] text-cyan-300 font-mono text-xs border-2 border-slate-950 dark:border-neutral-700 shadow-xl h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800 text-slate-400">
                      <span className="text-[10px] font-bold text-slate-300">harsh.profile.json</span>
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    </div>
                    <pre className="leading-relaxed font-bold overflow-x-auto whitespace-pre-wrap text-[11px]">
                      {`{
  "name": "${PROFILE.name}",
  "role": "Full-Stack & Applied AI",
  "degree": "BCA (Data Science, 2026)",
  "status": "Graduated",
  "work": "Freelance Web Dev (~Jul 2025)",
  "location": "${PROFILE.location}"
}`}
                    </pre>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bento Grid: Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div ref={journeyCardRef} className="md:col-span-7 relative">
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />
            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-8 h-full flex flex-col justify-between shadow-2xl text-left">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-950/15 dark:border-neutral-800">
                  <span className="font-mono text-xs text-purple-700 dark:text-cyan-400 font-black uppercase tracking-wider">
                    01 // Education
                  </span>
                  <GraduationCap className="w-5 h-5 text-purple-700 dark:text-cyan-400" aria-hidden="true" />
                </div>

                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                  <h3 className="font-heading text-lg sm:text-2xl font-black text-slate-950 dark:text-white leading-snug">
                    {PROFILE.education.degree}
                  </h3>
                  <span className="font-mono text-[10px] bg-emerald-500 text-black px-2 py-0.5 font-black uppercase border border-slate-950 shrink-0">
                    {PROFILE.education.status}
                  </span>
                </div>

                <p className="text-xs font-mono text-purple-800 dark:text-cyan-400 font-black uppercase mt-1">
                  {PROFILE.education.specialization} · {PROFILE.education.period}
                </p>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-bold mt-2">
                  {PROFILE.education.institution}, {PROFILE.education.location}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {PROFILE.education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-[#141418] border border-slate-950/20 dark:border-neutral-700 font-mono text-[10px] font-bold text-slate-900 dark:text-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div ref={academicsCardRef} className="md:col-span-5 relative">
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-2.5 translate-y-2.5 rounded-none pointer-events-none" />
            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-8 h-full flex flex-col justify-between shadow-2xl text-left">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-950/15 dark:border-neutral-800">
                  <span className="font-mono text-xs text-purple-700 dark:text-purple-400 font-black uppercase tracking-wider">
                    02 // Certifications
                  </span>
                  <Award className="w-5 h-5 text-purple-700 dark:text-purple-400" aria-hidden="true" />
                </div>

                <ul className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.title}
                      className="p-3 bg-slate-100 dark:bg-[#141418] border-2 border-slate-950/80 dark:border-neutral-700"
                    >
                      <p className="text-xs font-black text-slate-950 dark:text-white leading-snug">
                        {cert.title}
                      </p>
                      <p className="text-[11px] font-mono font-bold text-purple-800 dark:text-cyan-400 mt-1">
                        {cert.issuer} · {cert.date}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
