import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Code,
  Sparkles,
  GraduationCap,
  CheckCircle2,
  Terminal
} from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function AboutSection() {
  const [activeTab, setActiveTab] = useState(0)

  // Refs for GSAP
  const sectionRef = useRef(null)
  const mainCardRef = useRef(null)
  const tabCardRef = useRef(null)
  const journeyCardRef = useRef(null)
  const academicsCardRef = useRef(null)

  const tabs = [
    {
      id: 'code',
      title: 'Code & Engineering',
      tag: '01 // CODE & TECH',
      squareBg: 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-black',
      rotate: '-rotate-12',
      hoverRotate: 'hover:-rotate-3',
      subtitle: 'Building Intelligent Software & Systems',
      description: (
        <span>
          Specializing in Python, machine learning pipelines, REST APIs, and modern React interfaces. I focus on writing <span className="bg-yellow-400 text-black px-1.5 py-0.5 font-black uppercase border border-slate-950">performant</span>, maintainable, and <span className="bg-slate-950 dark:bg-white text-white dark:text-black px-1.5 py-0.5 rotate-1 inline-block font-black uppercase border border-slate-950">production-ready</span> code.
        </span>
      ),
      highlights: [
        'Fine-tuning deep learning models & transformers',
        'Scalable RESTful API architecture with Python & Node',
        'Reactive full-stack frontend with React & TypeScript',
      ],
    },
    {
      id: 'creativity',
      title: 'Creativity & Design',
      tag: '02 // CREATIVITY & CRAFT',
      squareBg: 'bg-white text-slate-950 border-slate-950 dark:bg-[#111113] dark:text-white dark:border-neutral-600',
      rotate: 'rotate-3',
      hoverRotate: 'hover:rotate-0',
      subtitle: 'Crafting Visually Stunning Interfaces',
      description: (
        <span>
          Combining aesthetic dark themes, <span className="bg-yellow-400 text-black px-1.5 py-0.5 font-black uppercase border border-slate-950">brutalist typography</span>, micro-interactions, and glassmorphism to deliver <span className="bg-slate-950 dark:bg-white text-white dark:text-black px-1.5 py-0.5 -rotate-1 inline-block font-black uppercase border border-slate-950">memorable</span> user experiences.
        </span>
      ),
      highlights: [
        'Pixel-perfect component design system & typography',
        'Fluid motion with Framer Motion & GSAP animations',
        'High-contrast themes & responsive user journeys',
      ],
    },
    {
      id: 'learning',
      title: 'Continuous Learning',
      tag: '03 // CONTINUOUS LEARNING',
      squareBg: 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-black',
      rotate: 'rotate-12',
      hoverRotate: 'hover:rotate-6',
      subtitle: 'BCA in Data Science & Self-Taught AI Developer',
      description: (
        <span>
          My academic foundation is in <span className="bg-yellow-400 text-black px-1.5 py-0.5 font-black uppercase border border-slate-950">Data Science</span>, while my expertise in Artificial Intelligence and Machine Learning has been built independently through continuous self-directed learning and <span className="bg-slate-950 dark:bg-white text-white dark:text-black px-1.5 py-0.5 rotate-1 inline-block font-black uppercase border border-slate-950">real-world</span> projects.
        </span>
      ),
      highlights: [
        'BCA Student — Data Science Specialization',
        'One Year P.G. Intensive Diploma in Japanese Language (University of Delhi, East Asian Studies)',
        'Self-Taught AI & Machine Learning Practitioner',
        'Deep dive into Data Structures, Neural Nets & Predictive Modeling',
      ],
    },
  ]

  // Dispatch layout-changed event when active tab changes to refresh ScrollTrigger layout coordinates
  useEffect(() => {
    // Wait for the AnimatePresence layout transition to complete
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('layout-changed'))
    }, 360)
    return () => clearTimeout(timer)
  }, [activeTab])

  // GSAP ScrollTrigger reveals
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // 1. Reveal main WHO AM I title letters/words
      gsap.fromTo('.about-title-word', 
        { y: 35, opacity: 0, rotate: 3 }, 
        {
          y: 0, opacity: 1, rotate: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: mainCardRef.current,
            start: 'top 85%',
          }
        }
      )

      // 2. Main card reveal
      gsap.fromTo(mainCardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      )

      // 3. Tab panel card reveal
      gsap.fromTo(tabCardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: tabCardRef.current,
            start: 'top 80%',
          }
        }
      )

      // 4. Bento cards stagger reveal
      gsap.fromTo([journeyCardRef.current, academicsCardRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          stagger: 0.15,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: journeyCardRef.current,
            start: 'top 85%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-slate-100 dark:bg-[#050507] text-slate-950 dark:text-white transition-colors duration-300 overflow-hidden border-t-2 border-slate-950 dark:border-neutral-800 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_-20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* ========================================================================= */}
        {/* HERO BANNER - BRUTALIST CARD (LIGHT & DARK RESPONSIVE)                   */}
        {/* ========================================================================= */}
        <div className="max-w-4xl mx-auto mb-20 relative">
          {/* Offset brutalist shadow box layer */}
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-none pointer-events-none transition-transform" />

          {/* Main Card Container */}
          <div
            ref={mainCardRef}
            className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-8 sm:p-12 md:p-16 shadow-2xl text-left transition-colors duration-300"
          >
            {/* Title: WHO AM I? with underline beneath "WHO" */}
            <h2 className="font-mono text-5xl sm:text-7xl md:text-8xl font-black tracking-wider text-slate-950 dark:text-white uppercase leading-none select-none">
              <span className="relative inline-block about-title-word">
                WHO
                <span className="absolute left-0 -bottom-2 sm:-bottom-3 w-full h-[4px] sm:h-[5px] bg-slate-950 dark:bg-white" />
              </span>{' '}
              <span className="about-title-word inline-block">AM</span>{' '}
              <span className="about-title-word inline-block">I?</span>
            </h2>

            {/* Subtitle with left vertical accent line */}
            <div className="border-l-[3px] border-slate-950 dark:border-white pl-4 sm:pl-6 my-6 sm:my-8">
              <p className="text-slate-900 dark:text-white text-lg sm:text-2xl md:text-3xl font-bold tracking-tight leading-snug font-sans">
                Architecting at the intersection of Artificial Intelligence, clean code, and intuitive design
              </p>
            </div>

            {/* 3 Interactive Tilted Square Cards at Bottom Left */}
            <div className="absolute -bottom-6 left-6 sm:left-12 flex items-center gap-3 z-30">
              {tabs.map((tab, idx) => {
                const isActive = activeTab === idx
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    title={`Switch to ${tab.title}`}
                    className={`w-9 h-9 sm:w-11 sm:h-11 border-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] cursor-pointer transition-all duration-300 flex items-center justify-center font-mono text-xs font-black ${
                      tab.squareBg
                    } ${
                      isActive
                        ? 'scale-115 rotate-0 ring-2 ring-purple-600 dark:ring-cyan-400 z-40 shadow-[6px_6px_0px_0px_rgba(124,58,237,0.5)] dark:shadow-[6px_6px_0px_0px_rgba(56,189,248,0.5)]'
                        : `${tab.rotate} ${tab.hoverRotate} opacity-90 hover:opacity-100 hover:scale-105`
                    }`}
                  >
                    {idx === 0 ? (
                      <Code className="w-4 h-4" />
                    ) : idx === 1 ? (
                      <Sparkles className="w-4 h-4" />
                    ) : (
                      <GraduationCap className="w-4 h-4" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE TAB PANEL CARD - LIGHT & DARK RESPONSIVE                      */}
        {/* ========================================================================= */}
        <div ref={tabCardRef} className="mb-16 relative group">
          {/* Offset brutalist shadow box layer */}
          <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-6 sm:p-10 shadow-2xl text-slate-950 dark:text-white transition-colors duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b-2 border-slate-950/20 dark:border-neutral-800">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-purple-500/10 border border-purple-700/40 dark:border-purple-500/40 text-purple-800 dark:text-cyan-400 text-xs font-mono font-black tracking-wider uppercase mb-2">
                    {tabs[activeTab].tag}
                  </div>
                  <h3 className="font-heading text-2xl sm:text-4xl font-black text-slate-950 dark:text-white">
                    {tabs[activeTab].subtitle}
                  </h3>
                </div>

                {/* Tab Switcher Indicator Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {tabs.map((t, idx) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveTab(idx)}
                      className={`px-4 py-2 text-xs font-mono font-black uppercase border-2 transition-all cursor-pointer ${
                        activeTab === idx
                          ? 'bg-slate-950 text-white border-slate-950 dark:bg-white dark:text-black dark:border-white shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[3px_3px_0px_0px_rgba(56,189,248,0.6)]'
                          : 'bg-slate-100 text-slate-900 border-slate-950 hover:bg-slate-950 hover:text-white dark:bg-[#141418] dark:text-slate-300 dark:border-neutral-700 dark:hover:border-white dark:hover:text-white'
                      }`}
                    >
                      0{idx + 1}. {t.id}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6">
                <div className="md:col-span-7 flex flex-col justify-between">
                  <p className="text-base sm:text-lg text-slate-900 dark:text-slate-200 leading-relaxed font-body font-bold mb-6">
                    {tabs[activeTab].description}
                  </p>

                  <ul className="space-y-3">
                    {tabs[activeTab].highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm font-bold text-slate-900 dark:text-slate-200">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tab Preview Box */}
                <div className="md:col-span-5">
                  {activeTab === 0 && (
                    <div className="p-4 rounded-none bg-slate-950 dark:bg-[#040406] text-cyan-300 font-mono text-xs border-2 border-slate-950 dark:border-neutral-700 shadow-xl">
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800 text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
                          <span className="ml-2 text-[10px] font-bold text-slate-300">harsh.config.py</span>
                        </div>
                        <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      </div>
                      <pre className="leading-relaxed font-bold overflow-x-auto whitespace-pre-wrap sm:whitespace-pre text-[9px] xs:text-[11px] sm:text-xs">
{`class Developer:
    name = "Harsh"
    degree = "BCA (Data Science)"
    focus = "Self-Taught AI & Full-Stack"
    stack = ["Python", "PyTorch", "React"]
    
    def status(self):
        return "Creating clean, performant code 🚀"`}
                      </pre>
                    </div>
                  )}

                  {activeTab === 1 && (
                    <div className="p-6 rounded-none bg-slate-100 dark:bg-[#121216] border-2 border-slate-950 dark:border-neutral-700 flex flex-col justify-between h-full">
                      <div className="flex items-center gap-3 text-purple-700 dark:text-purple-400 mb-4">
                        <Sparkles className="w-6 h-6" />
                        <span className="font-mono text-xs font-black uppercase tracking-wider">Aesthetic Philosophy</span>
                      </div>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-200 leading-relaxed italic">
                        "Great code deserves an equally exceptional interface. User experience is refined through contrast, typography, and motion."
                      </p>
                      <div className="mt-4 pt-3 border-t border-slate-950/20 dark:border-neutral-800 flex items-center justify-between text-xs font-mono font-bold text-purple-800 dark:text-cyan-400">
                        <span>Modern UI/UX</span>
                        <span>100% Dynamic</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 2 && (
                    <div className="p-6 rounded-none bg-slate-950 dark:bg-[#040406] text-white border-2 border-slate-950 dark:border-neutral-700 flex flex-col justify-between h-full">
                      <div className="flex items-center justify-between mb-4">
                        <GraduationCap className="w-6 h-6 text-yellow-400" />
                        <span className="font-mono text-xs font-black text-emerald-400 uppercase">Academic &amp; Self-Taught</span>
                      </div>
                      <div>
                        <h4 className="font-heading text-lg font-black text-white">BCA — Data Science Specialization</h4>
                        <p className="text-xs font-mono text-slate-400 mt-1">Formal Data Science foundation + Self-Taught AI/ML Systems</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300">
                        <span>Current Focus</span>
                        <span className="text-yellow-400 font-black">Data Science &amp; AI</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ========================================================================= */}
        {/* BENTO GRID: DETAILS & JOURNEY                                            */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Card 1: Journey & Bio (7 Cols) */}
          <div
            ref={journeyCardRef}
            className="md:col-span-7 relative group"
          >
            {/* Offset brutalist shadow box layer */}
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-8 h-full flex flex-col justify-between shadow-2xl text-left transition-colors duration-300">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-950/20 dark:border-neutral-800">
                  <span className="font-mono text-xs text-purple-700 dark:text-cyan-400 font-black uppercase tracking-wider">
                    01 // THE JOURNEY
                  </span>
                  <span className="font-mono text-xs font-black text-slate-700 dark:text-slate-400">harsh.profile.py</span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-black text-slate-950 dark:text-white mb-4">
                  BCA Specialization in Data Science &amp; Self-Taught AI Developer
                </h3>

                <p className="text-sm sm:text-base text-slate-900 dark:text-slate-200 leading-relaxed font-body font-bold">
                  My academic foundation is rooted in <span className="bg-yellow-400 text-black px-1.5 py-0.5 font-black uppercase border border-slate-950">Data Science</span>, complemented by a self-driven pursuit of Artificial Intelligence and Machine Learning. Whether it's analyzing complex datasets, fine-tuning deep learning models, or building responsive React applications, I focus on code that works <span className="bg-slate-950 dark:bg-white text-white dark:text-black px-1.5 py-0.5 -rotate-1 inline-block font-black uppercase border border-slate-950">reliably</span> in production.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t-2 border-slate-950/20 dark:border-neutral-800 flex items-center justify-between text-xs font-mono text-slate-950 dark:text-slate-300">
                <span className="font-black text-slate-700 dark:text-slate-400">Specialization</span>
                <span className="text-purple-800 dark:text-cyan-400 font-black uppercase">Data Science &amp; Self-Taught AI</span>
              </div>
            </div>
          </div>

          {/* Card 2: Academics (5 Cols) */}
          <div
            ref={academicsCardRef}
            className="md:col-span-5 relative group"
          >
            {/* Offset brutalist shadow box layer */}
            <div className="absolute inset-0 bg-slate-950 dark:bg-[#18181c] border-2 border-slate-950 dark:border-neutral-800 translate-x-3 translate-y-3 rounded-none pointer-events-none group-hover:translate-x-4 group-hover:translate-y-4 transition-transform duration-300" />

            <div className="relative bg-white dark:bg-[#09090b] border-2 border-slate-950 dark:border-neutral-700/80 p-8 h-full flex flex-col justify-between shadow-2xl text-left transition-colors duration-300">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-slate-950/20 dark:border-neutral-800">
                  <span className="font-mono text-xs text-purple-700 dark:text-purple-400 font-black uppercase tracking-wider">
                    02 // ACADEMICS
                  </span>
                  <GraduationCap className="w-5 h-5 text-purple-700 dark:text-purple-400 stroke-[2.5]" />
                </div>

                <div className="space-y-6 text-left">
                  {/* BCA */}
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h3 className="font-heading text-lg font-black text-slate-950 dark:text-white leading-snug">
                        Bachelor of Computer Applications
                      </h3>
                      <span className="font-mono text-[9px] bg-slate-950 text-white dark:bg-white dark:text-black px-1.5 py-0.5 font-black shrink-0 shadow-[2px_2px_0px_0px_rgba(124,58,237,0.5)] dark:shadow-[2px_2px_0px_0px_rgba(56,189,248,0.5)]">
                        2023 - 2026
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-purple-800 dark:text-cyan-400 mb-3 font-black uppercase">
                      Specialization: Data Science (Self-Taught AI/ML)
                    </p>
                    
                    <ul className="space-y-2">
                      {[
                        { title: 'Data Analytics & Statistics', desc: 'Exploratory data analysis, predictive modeling, data pipelines' },
                        { title: 'Self-Taught AI & Neural Nets', desc: 'Transformer architectures, PyTorch, model fine-tuning' },
                      ].map((item, idx) => (
                        <li key={idx} className="p-2.5 rounded-none bg-slate-100 dark:bg-[#141418] border-2 border-slate-950 dark:border-neutral-700/80 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]">
                          <div className="flex items-center gap-2 text-xs font-black text-slate-950 dark:text-white">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
                            <span>{item.title}</span>
                          </div>
                          <p className="text-[11px] text-slate-800 dark:text-slate-300 mt-0.5 pl-6 font-bold leading-tight">{item.desc}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Japanese Diploma */}
                  <div className="pt-4 border-t-2 border-slate-950/10 dark:border-neutral-800">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h3 className="font-heading text-lg font-black text-slate-950 dark:text-white leading-snug">
                        One Year P.G. Intensive Diploma in Japanese Language
                      </h3>
                      <span className="font-mono text-[9px] bg-slate-950 text-white dark:bg-white dark:text-black px-1.5 py-0.5 font-black shrink-0 shadow-[2px_2px_0px_0px_rgba(124,58,237,0.5)] dark:shadow-[2px_2px_0px_0px_rgba(56,189,248,0.5)]">
                        2026 - 2027
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-purple-800 dark:text-cyan-400 mb-2 font-black uppercase leading-tight">
                      University of Delhi · Department of East Asian Studies
                    </p>
                    <p className="text-[11px] text-slate-800 dark:text-slate-300 font-bold leading-relaxed">
                      Intensive post-graduate program specializing in Japanese linguistics, reading comprehension, and professional translation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t-2 border-slate-950/20 dark:border-neutral-800 flex items-center justify-between text-xs font-mono text-slate-950 dark:text-slate-300">
                <span className="font-black text-slate-700 dark:text-slate-400">Status</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-black uppercase">In Progress</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
